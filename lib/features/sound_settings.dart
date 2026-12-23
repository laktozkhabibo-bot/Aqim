import 'dart:async';
import 'dart:io';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/adhans.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/system.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/http.dart' as http;
import 'package:material_ui/material_ui.dart';

final adhanLibraryProvider = Provider<AdhanLibrary>((ref) => AdhanLibrary());

/// The two adhan choices and a one-minute rehearsal.
class SoundSettings extends ConsumerWidget {
  const SoundSettings({super.key});

  Future<void> _test(BuildContext context, WidgetRef ref, Salah salah) async {
    final messenger = ScaffoldMessenger.of(context);
    await ref.read(systemProvider).test(salah.index);
    messenger.showSnackBar(
      const SnackBar(
        content: Text(
          'يبدأ الأذان بعد 10 ثوانٍ وتستمر الصفحة دقيقة. أقفل الهاتف الآن '
          'أو افتح تطبيقًا آخر.',
        ),
      ),
    );
  }

  void _choose(BuildContext context, {required bool fajr}) => unawaited(
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      showDragHandle: true,
      backgroundColor: AqimColors.deep,
      builder: (_) => VoiceSheet(fajr: fajr),
    ),
  );

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final sounds = ref.watch(soundsProvider).value ?? const AdhanSounds();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        _Choice(
          label: 'أذان الفجر',
          value: sounds.fajr ?? 'مثل بقية الصلوات',
          onTap: () => _choose(context, fajr: true),
        ),
        const SizedBox(height: 10),
        _Choice(
          label: 'أذان بقية الصلوات',
          value: sounds.regular ?? builtInVoice.name,
          onTap: () => _choose(context, fajr: false),
        ),
        const SizedBox(height: 16),
        Wrap(
          spacing: 12,
          runSpacing: 8,
          children: [
            OutlinedButton(
              onPressed: () => unawaited(_test(context, ref, Salah.dhuhr)),
              child: const Text('جرّب الأذان'),
            ),
            OutlinedButton(
              onPressed: () => unawaited(_test(context, ref, Salah.fajr)),
              child: const Text('جرّب أذان الفجر'),
            ),
          ],
        ),
      ],
    );
  }
}

/// The recording inside the app.
final AdhanVoice builtInVoice = adhanVoices.firstWhere((v) => v.url == null);

class _Choice extends StatelessWidget {
  const _Choice({
    required this.label,
    required this.value,
    required this.onTap,
  });
  final String label;
  final String value;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Panel(
    onTap: onTap,
    child: Row(
      children: [
        const Icon(Icons.volume_up_outlined, color: AqimColors.dawn),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
              Muted(value),
            ],
          ),
        ),
        const Icon(Icons.expand_more, color: AqimColors.muted),
      ],
    ),
  );
}

/// Lists the recordings to hear and choose, and the user's own file.
class VoiceSheet extends ConsumerStatefulWidget {
  const VoiceSheet({required this.fajr, super.key});
  final bool fajr;

  @override
  ConsumerState<VoiceSheet> createState() => _VoiceSheetState();
}

class _VoiceSheetState extends ConsumerState<VoiceSheet> {
  late final AqimSystem _system = ref.read(systemProvider);
  AdhanVoice? _playing;
  AdhanVoice? _loading;
  double _progress = 0;
  String? _error;

  @override
  void dispose() {
    unawaited(_system.stopPreview());
    super.dispose();
  }

  /// Downloads when needed; null after telling the user why it failed.
  Future<File?> _file(AdhanVoice voice) async {
    setState(() {
      _loading = voice;
      _progress = 0;
      _error = null;
    });
    try {
      return await ref
          .read(adhanLibraryProvider)
          .fetch(
            voice,
            onProgress: (value) {
              if (mounted) setState(() => _progress = value);
            },
          );
    } on Exception catch (error) {
      // Offline, refused, timed out or no space: all end in "try again".
      debugPrint('Adhan download failed: $error');
      if (error is! http.ClientException &&
          error is! IOException &&
          error is! TimeoutException) {
        rethrow;
      }
      _fail('تعذّر تنزيل هذا الأذان. تحقق من الإنترنت ثم أعد المحاولة.');
      return null;
    } finally {
      if (mounted) setState(() => _loading = null);
    }
  }

  void _fail(String message) {
    if (mounted) setState(() => _error = message);
  }

  Future<void> _listen(AdhanVoice voice) async {
    if (_playing == voice) {
      await _system.stopPreview();
      return;
    }
    String? path;
    if (voice.url != null) {
      final file = await _file(voice);
      if (file == null) return;
      path = file.path;
    }
    if (!mounted) return;
    setState(() => _playing = voice);
    try {
      await _system.preview(path);
    } on PlatformException {
      _fail('تعذّر تشغيل هذا الأذان على هاتفك. اختر غيره.');
    }
    if (mounted && _playing == voice) setState(() => _playing = null);
  }

  Future<void> _use(AdhanVoice voice) async {
    try {
      if (voice.url == null) {
        await _useBuiltIn();
      } else {
        final file = await _file(voice);
        if (file == null) return;
        await _system.useSound(
          fajr: widget.fajr,
          path: file.path,
          name: voice.name,
        );
      }
      ref.invalidate(soundsProvider);
    } on PlatformException {
      _fail('تعذّر تشغيل هذا الأذان على هاتفك. اختر غيره.');
    }
  }

  /// For fajr, no file of its own means "the same as the other prayers".
  Future<void> _useBuiltIn() => _system.clearSound(fajr: widget.fajr);

  Future<void> _pick() async {
    setState(() => _error = null);
    try {
      await _system.pickSound(fajr: widget.fajr);
      ref.invalidate(soundsProvider);
    } on PlatformException {
      _fail('تعذّر تشغيل هذا الملف. اختر ملفًا آخر.');
    }
  }

  @override
  Widget build(BuildContext context) {
    final sounds = ref.watch(soundsProvider).value ?? const AdhanSounds();
    final chosen = widget.fajr ? sounds.fajr : sounds.regular;
    final voices = [
      for (final voice in adhanVoices)
        if (widget.fajr ? voice.url != null : !voice.isFajr) voice,
    ];
    final isOwn = chosen != null && voices.every((v) => v.name != chosen);
    return ListView(
      shrinkWrap: true,
      padding: const EdgeInsets.fromLTRB(12, 0, 12, 24),
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 0, 12, 10),
          child: Text(
            widget.fajr ? 'أذان الفجر' : 'أذان بقية الصلوات',
            style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700),
          ),
        ),
        if (widget.fajr)
          _Row(
            title: 'مثل بقية الصلوات',
            detail: sounds.regular ?? builtInVoice.name,
            selected: chosen == null,
            onTap: () async {
              await _useBuiltIn();
              ref.invalidate(soundsProvider);
            },
          ),
        for (final voice in voices)
          _Row(
            title: voice.name,
            detail: voice.detail,
            selected: voice.url == null ? chosen == null : chosen == voice.name,
            onTap: _loading == null ? () => unawaited(_use(voice)) : null,
            trailing: _loading == voice
                ? SizedBox.square(
                    dimension: 48,
                    child: Padding(
                      padding: const EdgeInsets.all(13),
                      child: CircularProgressIndicator(
                        value: _progress == 0 ? null : _progress,
                        strokeWidth: 2.5,
                      ),
                    ),
                  )
                : IconButton(
                    tooltip: _playing == voice ? 'إيقاف' : 'استمع',
                    onPressed: _loading == null
                        ? () => unawaited(_listen(voice))
                        : null,
                    icon: Icon(
                      _playing == voice
                          ? Icons.stop_circle_outlined
                          : Icons.play_circle_outline,
                      color: AqimColors.dawn,
                    ),
                  ),
          ),
        _Row(
          title: 'صوت من هاتفك',
          detail: isOwn ? chosen : 'اختياري، لمن أراد أذانًا بعينه',
          selected: isOwn,
          onTap: () => unawaited(_pick()),
          trailing: const SizedBox.square(
            dimension: 48,
            child: Icon(Icons.folder_open_outlined, color: AqimColors.muted),
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
          child: _error == null
              ? const Muted('يُنزَّل الأذان مرة واحدة ثم يعمل بلا إنترنت.')
              : Text(_error!, style: const TextStyle(color: AqimColors.alert)),
        ),
      ],
    );
  }
}

class _Row extends StatelessWidget {
  const _Row({
    required this.title,
    required this.detail,
    required this.selected,
    required this.onTap,
    this.trailing,
  });
  final String title;
  final String detail;
  final bool selected;
  final VoidCallback? onTap;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) => Material(
    type: MaterialType.transparency,
    child: ListTile(
      selected: selected,
      selectedTileColor: AqimColors.raised,
      selectedColor: AqimColors.paper,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      contentPadding: const EdgeInsetsDirectional.only(start: 12, end: 4),
      leading: Icon(
        selected ? Icons.check_circle : Icons.circle_outlined,
        color: selected ? AqimColors.dawn : AqimColors.line,
      ),
      title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
      subtitle: Muted(detail),
      trailing: trailing,
      onTap: onTap,
    ),
  );
}
