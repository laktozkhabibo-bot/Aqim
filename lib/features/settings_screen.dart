import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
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
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    return Scaffold(
      appBar: AppBar(title: const Text('الإعدادات')),
      body: PageBody(
        children: [
          const _Section('عند الأذان'),
          const HoldSettings(),
          const _Section('خارج التطبيق'),
          const OutsideSettings(),
          const _Section('التذكيرات'),
          const ReminderSettings(),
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
