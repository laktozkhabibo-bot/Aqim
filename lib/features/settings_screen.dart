import 'dart:async';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    return Scaffold(
      appBar: AppBar(title: const Text('الإعدادات')),
      body: PageBody(
        children: [
          const _Section('حساب المواقيت'),
          DropdownButtonFormField<Method?>(
            initialValue: settings.method,
            isExpanded: true,
            dropdownColor: AqimColors.deep,
            decoration: const InputDecoration(labelText: 'طريقة الحساب'),
            items: [
              DropdownMenuItem(
                child: Text(
                  'حسب البلد: '
                  '${Method.forCountry(settings.place?.country ?? '').label}',
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              for (final method in Method.values)
                DropdownMenuItem(
                  value: method,
                  child: Text(method.label, overflow: TextOverflow.ellipsis),
                ),
            ],
            onChanged: (value) => save(settings.copyWith(method: () => value)),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('العصر على المذهب الحنفي'),
            subtitle: const Text('يتأخر العصر عن قول الجمهور'),
            value: settings.hanafi,
            onChanged: (value) => save(settings.copyWith(hanafi: value)),
          ),
          const _Section('تعديل بالدقائق'),
          const Muted('لمطابقة تقويم مسجدك إن اختلف بدقائق.'),
          for (final salah in Salah.values)
            _Adjuster(
              label: salah.label,
              minutes: settings.adjustments[salah.index],
              onChanged: (minutes) => save(
                settings.copyWith(
                  adjustments: [...settings.adjustments]
                    ..[salah.index] = minutes,
                ),
              ),
            ),
          const _Section('صوت الأذان'),
          const SoundSettings(),
          const _Section('الأذونات'),
          const PermitList(),
          const SizedBox(height: 24),
          TextButton(
            onPressed: () =>
                showLicensePage(context: context, applicationName: 'أَقِمْ'),
            child: const Text('المصادر والتراخيص'),
          ),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 28, bottom: 14),
    child: Text(
      text,
      style: const TextStyle(
        fontSize: 17,
        fontWeight: FontWeight.w700,
        color: AqimColors.dawn,
      ),
    ),
  );
}

class _Adjuster extends StatelessWidget {
  const _Adjuster({
    required this.label,
    required this.minutes,
    required this.onChanged,
  });
  static const _limit = 60;
  final String label;
  final int minutes;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => Row(
    children: [
      Expanded(child: Text(label)),
      IconButton(
        tooltip: 'تقديم $label دقيقة',
        onPressed: minutes > -_limit ? () => onChanged(minutes - 1) : null,
        icon: const Icon(Icons.remove),
      ),
      SizedBox(
        width: 48,
        child: Text(
          minutes > 0 ? '+$minutes' : '$minutes',
          textAlign: TextAlign.center,
          textDirection: TextDirection.ltr,
          style: const TextStyle(fontWeight: FontWeight.w600),
        ),
      ),
      IconButton(
        tooltip: 'تأخير $label دقيقة',
        onPressed: minutes < _limit ? () => onChanged(minutes + 1) : null,
        icon: const Icon(Icons.add),
      ),
    ],
  );
}

/// Chooses the two adhan files and runs a one-minute rehearsal.
class SoundSettings extends ConsumerWidget {
  const SoundSettings({super.key});

  Future<void> _pick(
    BuildContext context,
    WidgetRef ref, {
    required bool fajr,
  }) async {
    final messenger = ScaffoldMessenger.of(context);
    try {
      await ref.read(systemProvider).pickSound(fajr: fajr);
      ref.invalidate(soundsProvider);
    } on PlatformException {
      messenger.showSnackBar(
        const SnackBar(content: Text('تعذّر تشغيل هذا الملف. اختر ملفًا آخر.')),
      );
    }
  }

  Future<void> _clear(WidgetRef ref, {required bool fajr}) async {
    await ref.read(systemProvider).clearSound(fajr: fajr);
    ref.invalidate(soundsProvider);
  }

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

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final sounds = ref.watch(soundsProvider).value;
    if (sounds == null) return const SizedBox(height: 120);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (!sounds.complete)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Text(
              sounds.hasRegular
                  ? 'اختر ملف أذان الفجر من هاتفك. حتى تختاره يُرفع للفجر أذان '
                        'بقية الصلوات، دون «الصلاة خير من النوم».'
                  : 'اختر ملف الأذان من هاتفك. حتى تختاره سيُسمع صوت منبه '
                        'الهاتف.',
              style: const TextStyle(color: AqimColors.alert, height: 1.7),
            ),
          ),
        _SoundRow(
          label: 'أذان الفجر',
          file: sounds.fajr,
          fallback: sounds.bundledFajr
              ? 'الأذان المرفق'
              : sounds.hasRegular
              ? 'أذان بقية الصلوات'
              : 'صوت منبه الهاتف',
          onPick: () => unawaited(_pick(context, ref, fajr: true)),
          onClear: () => unawaited(_clear(ref, fajr: true)),
        ),
        _SoundRow(
          label: 'أذان بقية الصلوات',
          file: sounds.regular,
          fallback: sounds.bundledRegular ? 'الأذان المرفق' : 'صوت منبه الهاتف',
          onPick: () => unawaited(_pick(context, ref, fajr: false)),
          onClear: () => unawaited(_clear(ref, fajr: false)),
        ),
        const SizedBox(height: 12),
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

class _SoundRow extends StatelessWidget {
  const _SoundRow({
    required this.label,
    required this.file,
    required this.fallback,
    required this.onPick,
    required this.onClear,
  });
  final String label;
  final String? file;
  final String fallback;
  final VoidCallback onPick;
  final VoidCallback onClear;

  @override
  Widget build(BuildContext context) => Row(
    children: [
      Expanded(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
            Muted(file ?? fallback),
          ],
        ),
      ),
      if (file != null)
        IconButton(
          tooltip: 'إزالة الملف',
          onPressed: onClear,
          icon: const Icon(Icons.close),
        ),
      TextButton(onPressed: onPick, child: const Text('اختيار ملف')),
    ],
  );
}
