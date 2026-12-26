import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Whether the prayer page holds the phone, and for how long.
class HoldSettings extends ConsumerStatefulWidget {
  const HoldSettings({super.key});

  @override
  ConsumerState<HoldSettings> createState() => _HoldSettingsState();
}

class _HoldSettingsState extends ConsumerState<HoldSettings> {
  static const _longest = 60;
  double? _dragged;

  void _save(Settings next) =>
      unawaited(ref.read(settingsProvider.notifier).update(next));

  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final minutes = _dragged?.round() ?? settings.holdMinutes;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('أوقف الهاتف للصلاة'),
          subtitle: Text(
            settings.holdsPhone
                ? 'تغطي صفحة الصلاة هاتفك مع الأذان مدة $minutes دقيقة'
                : 'يأتيك الأذان إشعارًا، ويبقى هاتفك بين يديك',
          ),
          value: settings.holdsPhone,
          onChanged: (on) => _save(settings.copyWith(holdsPhone: on)),
        ),
        if (settings.holdsPhone)
          Row(
            children: [
              Expanded(
                child: Slider(
                  min: 1,
                  max: _longest.toDouble(),
                  divisions: _longest - 1,
                  value: minutes.toDouble(),
                  label: '$minutes',
                  onChanged: (value) => setState(() => _dragged = value),
                  onChangeEnd: (value) {
                    setState(() => _dragged = null);
                    _save(settings.copyWith(holdMinutes: value.round()));
                  },
                ),
              ),
              SizedBox(
                width: 44,
                child: Text(
                  '$minutes د',
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
              ),
            ],
          ),
      ],
    );
  }
}

/// The ayah the next unlock will show.
final _nextVerseProvider = FutureProvider.autoDispose<int>(
  (ref) => ref.watch(systemProvider).nextVerse(),
);

/// The prayer bar in the shade, and the ayah after each unlock.
class OutsideSettings extends ConsumerWidget {
  const OutsideSettings({super.key});

  Future<void> _try(BuildContext context, WidgetRef ref) async {
    final shown = await ref.read(systemProvider).tryVerse();
    ref.invalidate(_nextVerseProvider);
    // Only the missing permit stops it, so lead there.
    if (!shown && context.mounted) await push(context, const PermitsScreen());
  }

  Future<void> _restart(BuildContext context, WidgetRef ref) async {
    final sure = await confirm(
      context,
      title: 'العودة إلى أول آية؟',
      text: 'يبدأ العرض من الفاتحة من جديد.',
      action: 'ابدأ من الفاتحة',
    );
    if (!sure) return;
    await ref.read(systemProvider).setNextVerse(1);
    ref.invalidate(_nextVerseProvider);
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final next = ref.watch(_nextVerseProvider).value;
    final mushaf = ref.watch(mushafProvider).value;
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('شريط الصلاة في الإشعارات'),
          subtitle: const Text('كم بقي على القادمة، وكم مضى على السابقة'),
          value: settings.showsBar,
          onChanged: (on) => save(settings.copyWith(showsBar: on)),
        ),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('آية كلما فتحت هاتفك'),
          subtitle: const Text('من أول المصحف إلى آخره، آية بعد آية'),
          value: settings.showsVerse,
          onChanged: (on) => save(settings.copyWith(showsVerse: on)),
        ),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('وآية كلما فتحت التطبيق'),
          value: settings.showsVerseInApp,
          onChanged: (on) => save(settings.copyWith(showsVerseInApp: on)),
        ),
        if (settings.showsVerse || settings.showsVerseInApp) ...[
          if (next != null && mushaf != null)
            Muted('الآية القادمة: ${mushaf.reference(next)}'),
          Wrap(
            children: [
              if (settings.showsVerse)
                TextButton(
                  onPressed: () => unawaited(_try(context, ref)),
                  child: const Text('أرني الآية الآن'),
                ),
              if (next != null && next > 1)
                TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: AqimColors.muted,
                  ),
                  onPressed: () => unawaited(_restart(context, ref)),
                  child: const Text('ابدأ من الفاتحة'),
                ),
            ],
          ),
        ],
        const _DhikrSettings(),
        const _SalawatSettings(),
      ],
    );
  }
}

/// The short dhikr that slides in, and how often.
class _DhikrSettings extends ConsumerStatefulWidget {
  const _DhikrSettings();

  @override
  ConsumerState<_DhikrSettings> createState() => _DhikrSettingsState();
}

class _DhikrSettingsState extends ConsumerState<_DhikrSettings> {
  static const _shortest = 5;
  static const _longest = 60;
  double? _dragged;

  void _save(Settings next) =>
      unawaited(ref.read(settingsProvider.notifier).update(next));

  Future<void> _try() async {
    final shown = await ref.read(systemProvider).tryDhikr();
    if (!shown && mounted) await push(context, const PermitsScreen());
  }

  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final minutes = _dragged?.round() ?? settings.dhikrMinutes;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('ذكر قصير أعلى الشاشة'),
          subtitle: Text(
            settings.showsDhikr
                ? 'يمرّ من اليمين ${every(minutes)}، والضغط عليه يخفيه'
                : 'يذكّرك وأنت على هاتفك',
          ),
          value: settings.showsDhikr,
          onChanged: (on) => _save(settings.copyWith(showsDhikr: on)),
        ),
        if (settings.showsDhikr) ...[
          Row(
            children: [
              Expanded(
                child: Slider(
                  min: _shortest.toDouble(),
                  max: _longest.toDouble(),
                  divisions: (_longest - _shortest) ~/ 5,
                  value: minutes.toDouble(),
                  label: '$minutes',
                  onChanged: (value) => setState(() => _dragged = value),
                  onChangeEnd: (value) {
                    setState(() => _dragged = null);
                    _save(settings.copyWith(dhikrMinutes: value.round()));
                  },
                ),
              ),
              SizedBox(
                width: 44,
                child: Text(
                  '$minutes د',
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
              ),
            ],
          ),
          TextButton(
            onPressed: () => unawaited(_try()),
            child: const Text('أرني ذكرًا الآن'),
          ),
        ],
      ],
    );
  }
}

/// The spoken prayer upon the Prophet, and how often.
class _SalawatSettings extends ConsumerStatefulWidget {
  const _SalawatSettings();

  @override
  ConsumerState<_SalawatSettings> createState() => _SalawatSettingsState();
}

class _SalawatSettingsState extends ConsumerState<_SalawatSettings> {
  static const _paces = [5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 360];
  int? _dragged;

  void _save(Settings next) =>
      unawaited(ref.read(settingsProvider.notifier).update(next));

  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final chosen = _paces.indexWhere((m) => m >= settings.salawatMinutes);
    final index = _dragged ?? (chosen < 0 ? _paces.length - 1 : chosen);
    final pace = every(_paces[index]);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('الصلاة على النبي ﷺ بالصوت'),
          subtitle: Text(
            settings.saysSalawat
                ? 'تسمعها $pace، ويسكتها الوضع الصامت'
                : 'صوت قصير يذكّرك بها على مدار اليوم',
          ),
          value: settings.saysSalawat,
          onChanged: (on) => _save(settings.copyWith(saysSalawat: on)),
        ),
        if (settings.saysSalawat) ...[
          Slider(
            max: _paces.length - 1,
            divisions: _paces.length - 1,
            value: index.toDouble(),
            label: pace,
            semanticFormatterCallback: (value) => every(_paces[value.round()]),
            onChanged: (value) => setState(() => _dragged = value.round()),
            onChangeEnd: (value) {
              setState(() => _dragged = null);
              _save(settings.copyWith(salawatMinutes: _paces[value.round()]));
            },
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('تسكت وقت النوم'),
            subtitle: const Text('من 11 ليلًا إلى 5 فجرًا'),
            value: settings.salawatRestsAtNight,
            onChanged: (on) =>
                _save(settings.copyWith(salawatRestsAtNight: on)),
          ),
          TextButton(
            onPressed: () => unawaited(ref.read(systemProvider).trySalawat()),
            child: const Text('أسمعني الآن'),
          ),
        ],
      ],
    );
  }
}

/// The wird's reminder and the daily Name.
class ReminderSettings extends ConsumerWidget {
  const ReminderSettings({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    final time = TimeOfDay(
      hour: settings.nameMinute ~/ 60,
      minute: settings.nameMinute % 60,
    );
    Future<void> pickTime() async {
      final chosen = await showTimePicker(context: context, initialTime: time);
      if (chosen == null) return;
      save(settings.copyWith(nameMinute: chosen.hour * 60 + chosen.minute));
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('تذكير الورد'),
          subtitle: const Text(
            'بعد المغرب بنصف ساعة إن لم تتمّ وردك، '
            'وإذا انقطع رفيق في جلسة ورد أو ناداك فيها',
          ),
          value: settings.remindsWird,
          onChanged: (on) => save(settings.copyWith(remindsWird: on)),
        ),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('اسم من أسماء الله كل يوم'),
          subtitle: const Text('إشعار بالاسم ومعناه، وتفتح منه شرحه ودليله'),
          value: settings.teachesName,
          onChanged: (on) => save(settings.copyWith(teachesName: on)),
        ),
        if (settings.teachesName)
          ListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('وقته'),
            trailing: Text(
              formatTime(DateTime(2026, 1, 1, time.hour, time.minute)),
              style: const TextStyle(
                color: AqimColors.dawn,
                fontSize: 16,
                fontWeight: FontWeight.w600,
              ),
            ),
            onTap: () => unawaited(pickTime()),
          ),
      ],
    );
  }
}
