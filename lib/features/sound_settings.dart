import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/system.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The adhan that ships inside the app.
const builtInAdhan = 'أذان الشيخ الألباني';

/// The adhan of the app, or a file of the user's own; and a rehearsal.
class SoundSettings extends ConsumerStatefulWidget {
  const SoundSettings({super.key});

  @override
  ConsumerState<SoundSettings> createState() => _SoundSettingsState();
}

class _SoundSettingsState extends ConsumerState<SoundSettings> {
  late final AqimSystem _system = ref.read(systemProvider);

  /// The adhan being heard: fajr's or the general one.
  bool? _playing;
  String? _error;

  @override
  void dispose() {
    if (_playing != null) unawaited(_system.stopPreview());
    super.dispose();
  }

  Future<void> _listen({required bool fajr}) async {
    if (_playing == fajr) {
      await _system.stopPreview();
      return;
    }
    setState(() {
      _playing = fajr;
      _error = null;
    });
    try {
      await _system.preview(fajr: fajr);
    } on PlatformException {
      if (mounted) setState(() => _error = 'تعذّر تشغيل هذا الأذان.');
    }
    if (mounted && _playing == fajr) setState(() => _playing = null);
  }

  Future<void> _pick({required bool fajr}) async {
    setState(() => _error = null);
    try {
      await _system.pickSound(fajr: fajr);
      ref.invalidate(soundsProvider);
    } on PlatformException {
      if (!mounted) return;
      setState(() => _error = 'تعذّر تشغيل هذا الملف. اختر ملفًا آخر.');
    }
  }

  Future<void> _clear({required bool fajr}) async {
    await _system.stopPreview();
    await _system.clearSound(fajr: fajr);
    ref.invalidate(soundsProvider);
  }

  Future<void> _test() async {
    final messenger = ScaffoldMessenger.of(context);
    await _system.test(Salah.dhuhr.index);
    messenger.showSnackBar(
      SnackBar(
        content: Text(
          'يبدأ الأذان بعد 10 ثوانٍ. '
          '${_system.isDesktop ? 'أغلق النافذة إن شئت.' : 'أقفل الهاتف الآن أو افتح تطبيقًا آخر.'}',
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final sounds = ref.watch(soundsProvider).value ?? const AdhanSounds();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final (fajr, label, own, usual) in [
          (false, 'الأذان', sounds.regular, builtInAdhan),
          (true, 'أذان الفجر', sounds.fajr, 'مثل بقية الصلوات'),
        ]) ...[
          _Adhan(
            label: label,
            name: own ?? usual,
            isOwn: own != null,
            isPlaying: _playing == fajr,
            onListen: () => unawaited(_listen(fajr: fajr)),
            onPick: () => unawaited(_pick(fajr: fajr)),
            onClear: () => unawaited(_clear(fajr: fajr)),
          ),
          const SizedBox(height: 10),
        ],
        if (_error case final error?)
          Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: Text(error, style: TextStyle(color: AqimColors.alert)),
          ),
        Align(
          alignment: AlignmentDirectional.centerStart,
          child: OutlinedButton(
            onPressed: () => unawaited(_test()),
            child: const Text('جرّب الأذان بعد 10 ثوانٍ'),
          ),
        ),
      ],
    );
  }
}

class _Adhan extends StatelessWidget {
  const _Adhan({
    required this.label,
    required this.name,
    required this.isOwn,
    required this.isPlaying,
    required this.onListen,
    required this.onPick,
    required this.onClear,
  });
  final String label;
  final String name;

  /// A file the user added, not the adhan of the app.
  final bool isOwn;
  final bool isPlaying;
  final VoidCallback onListen;
  final VoidCallback onPick;
  final VoidCallback onClear;

  @override
  Widget build(BuildContext context) => Panel(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    label,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  Muted(name),
                ],
              ),
            ),
            IconButton(
              tooltip: isPlaying ? 'إيقاف $label' : 'استمع إلى $label',
              onPressed: onListen,
              icon: SignIcon(
                isPlaying ? Sign.stop : Sign.play,
                color: AqimColors.dawn,
              ),
            ),
          ],
        ),
        Wrap(
          children: [
            TextButton(
              onPressed: onPick,
              child: Text(isOwn ? 'غيّر الملف' : 'أضف أذانًا من جهازك'),
            ),
            if (isOwn)
              TextButton(
                onPressed: onClear,
                child: const Text('أعد أذان التطبيق'),
              ),
          ],
        ),
      ],
    ),
  );
}
