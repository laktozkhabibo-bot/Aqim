import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/desktop.dart';
import 'package:aqim/features/outside_settings.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:aqim/features/sound_settings.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final isDesktop = ref.watch(systemProvider).isDesktop;
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    return Scaffold(
      appBar: AppBar(title: const Text('الإعدادات')),
      body: PageBody(
        children: [
          const _Section('المظهر'),
          const _LookSettings(),
          if (isDesktop) ...[
            const _Section('على الحاسوب'),
            const DesktopSettings(),
          ] else ...[
            const _Section('عند الأذان'),
            const HoldSettings(),
            const _Section('خارج التطبيق'),
            const OutsideSettings(),
            const _Section('التذكيرات'),
            const ReminderSettings(),
          ],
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
          if (!isDesktop) ...[const _Section('الأذونات'), const PermitList()],
          const SizedBox(height: 24),
          TextButton(
            onPressed: () => unawaited(
              showDialog<void>(
                context: context,
                builder: (_) => const _MakerDialog(),
              ),
            ),
            child: const Text('المطور والمبرمج'),
          ),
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

/// The colours of the app, and how the mushaf is printed.
class _LookSettings extends ConsumerWidget {
  const _LookSettings();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final reading = ref.watch(readingProvider);
    final mushaf = ref.read(readingProvider.notifier);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        _Options<AppTheme>(
          label: 'ألوان التطبيق',
          options: {for (final theme in AppTheme.values) theme: theme.label},
          chosen: settings.theme,
          onChosen: (theme) => unawaited(
            ref
                .read(settingsProvider.notifier)
                .update(settings.copyWith(theme: theme)),
          ),
        ),
        _Options<bool>(
          label: 'شكل صفحة المصحف',
          options: const {false: 'بسيط', true: 'مزخرف'},
          chosen: reading.isOrnate,
          onChosen: (value) => mushaf.setStyle(isOrnate: value),
        ),
        _Options<bool>(
          label: 'لون صفحة المصحف',
          options: const {false: 'أبيض', true: 'سكري'},
          chosen: reading.isCream,
          onChosen: (value) => mushaf.setStyle(isCream: value),
        ),
        const Muted('وللقراءة ليلًا زر القمر داخل المصحف.'),
      ],
    );
  }
}

class _Options<T> extends StatelessWidget {
  const _Options({
    required this.label,
    required this.options,
    required this.chosen,
    required this.onChosen,
  });
  final String label;
  final Map<T, String> options;
  final T chosen;
  final ValueChanged<T> onChosen;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 16),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(label),
        const SizedBox(height: 8),
        SegmentedButton<T>(
          segments: [
            for (final option in options.entries)
              ButtonSegment(value: option.key, label: Text(option.value)),
          ],
          selected: {chosen},
          showSelectedIcon: false,
          onSelectionChanged: (values) => onChosen(values.single),
        ),
      ],
    ),
  );
}

class _MakerDialog extends StatelessWidget {
  const _MakerDialog();

  @override
  Widget build(BuildContext context) => AlertDialog(
    backgroundColor: AqimColors.deep,
    title: const Text('المطور والمبرمج', textAlign: TextAlign.center),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Image.asset(
          'assets/images/logo.png',
          height: 72,
          color: AqimColors.paper,
          excludeFromSemantics: true,
        ),
        const SizedBox(height: 20),
        const Text(
          'ميسرة العيساوي',
          style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 4),
        Text(
          'Vibe Coder',
          textDirection: TextDirection.ltr,
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w600,
            color: AqimColors.dawn,
          ),
        ),
      ],
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.of(context).pop(),
        child: const Text('إغلاق'),
      ),
    ],
  );
}

class _Section extends StatelessWidget {
  const _Section(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 28, bottom: 14),
    child: Text(
      text,
      style: TextStyle(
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
        icon: const SignIcon(Sign.minus),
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
        icon: const SignIcon(Sign.plus),
      ),
    ],
  );
}
