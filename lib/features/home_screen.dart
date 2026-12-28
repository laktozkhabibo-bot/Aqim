import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/adhkar_screen.dart';
import 'package:aqim/features/hadith_screen.dart';
import 'package:aqim/features/names/medallion.dart';
import 'package:aqim/features/names/names_screen.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:aqim/features/settings_screen.dart';
import 'package:aqim/features/sky_scene.dart';
import 'package:aqim/features/sky_timeline.dart';
import 'package:aqim/features/tasbih_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hijri/hijri_calendar.dart';
import 'package:material_ui/material_ui.dart';

/// Opens [page] on top of the tabs.
Future<void> push(BuildContext context, Widget page) =>
    Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) => PageBody(
    children: [
      const _TopBar(),
      const _PermitWarning(),
      const Entrance(child: NextPrayerHeader()),
      const SizedBox(height: 28),
      const Entrance(order: 1, child: _NameOfDay()),
      const SizedBox(height: 14),
      const Entrance(order: 2, child: _HadithOfDay()),
      const SizedBox(height: 14),
      Entrance(
        order: 3,
        child: IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Expanded(
                child: _Shortcut(
                  title: 'المسبحة',
                  detail: 'سبِّح وعدَّ تسبيحك',
                  icon: Sign.tasbih,
                  onTap: () => push(context, const TasbihScreen()),
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: _Shortcut(
                  title: 'الأذكار',
                  detail: 'لكل وقت وحال',
                  icon: Sign.dua,
                  onTap: () => push(context, const AdhkarScreen()),
                ),
              ),
            ],
          ),
        ),
      ),
    ],
  );
}

class _TopBar extends ConsumerWidget {
  const _TopBar();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final today = ref.watch(todayProvider);
    HijriCalendar.setLocal('ar');
    final hijri = HijriCalendar.fromDate(today);
    return Row(
      children: [
        Image.asset(
          'assets/images/logo.png',
          height: 52,
          color: AqimColors.paper,
          semanticLabel: 'أقم',
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                '${hijri.hDay} ${hijri.longMonthName} ${hijri.hYear}',
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
              Muted(formatDay(today)),
            ],
          ),
        ),
        IconButton(
          tooltip: 'الإعدادات',
          onPressed: () => push(context, const SettingsScreen()),
          icon: const SignIcon(Sign.settings),
        ),
      ],
    );
  }
}

class _PermitWarning extends ConsumerWidget {
  const _PermitWarning();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final ready = ref.watch(permitsProvider).value?.readyFor(settings) ?? true;
    if (ready) return const SizedBox(height: 20);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 16),
      child: Panel(
        color: AqimColors.raised,
        onTap: () => push(context, const PermitsScreen()),
        child: Row(
          children: [
            SignIcon(Sign.bellOff, color: AqimColors.alert),
            SizedBox(width: 14),
            Expanded(child: Text('بعض الأذونات ناقصة. أكملها ليعمل كل شيء.')),
            SignIcon(Sign.next),
          ],
        ),
      ),
    );
  }
}

/// The countdown and the living sky.
class NextPrayerHeader extends ConsumerWidget {
  const NextPrayerHeader({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final place = settings.place;
    if (place == null) return const SizedBox.shrink();
    final now = ref.watch(nowProvider).value ?? ref.watch(clockProvider)();
    final next = nextPrayer(now, place, settings);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Muted('${next.salah.labelOn(next.at)} ${formatTime(next.at)}، بعد'),
        Text(
          formatCountdown(next.at.difference(now)),
          textDirection: TextDirection.ltr,
          style: const TextStyle(
            fontSize: 56,
            height: 1.25,
            fontWeight: FontWeight.w700,
            fontFeatures: [FontFeature.tabularFigures()],
          ),
        ),
        const SizedBox(height: 12),
        SkyScene(
          timeline: SkyTimeline.at(now, place, settings),
          today: calculateDay(now, place, settings),
          now: now,
          next: next,
        ),
      ],
    );
  }
}

/// Leads to the Names of Allah, by way of today's.
class _NameOfDay extends ConsumerWidget {
  const _NameOfDay();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final names = ref.watch(divineNamesProvider).value;
    final today = ref.watch(todaysNameProvider);
    final name = names == null || today == null ? null : names.names[today];
    return Panel(
      onTap: () => push(context, const NamesScreen()),
      child: Row(
        children: [
          SizedBox.square(
            dimension: 92,
            child: name == null ? null : Medallion(today!, name.name, size: 92),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'أسماء الله الحسنى',
                  style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 4),
                Text(
                  name?.brief?.text ?? 'اسم تتعلّمه كل يوم بشرحه ودليله',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: scriptureStyle.copyWith(
                    fontSize: 17,
                    height: 1.7,
                    color: AqimColors.muted,
                  ),
                ),
              ],
            ),
          ),
          SignIcon(Sign.next, color: AqimColors.muted),
        ],
      ),
    );
  }
}

class _HadithOfDay extends ConsumerWidget {
  const _HadithOfDay();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final collection = ref.watch(hadithsProvider);
    return switch (collection) {
      AsyncData(:final value) => _HadithCard(
        collection: value,
        index: value.indexFor(ref.watch(todayProvider)),
      ),
      AsyncError() => const Panel(child: Muted('تعذّر فتح ملف الأحاديث.')),
      _ => const Panel(child: SizedBox(height: 160)),
    };
  }
}

class _HadithCard extends StatelessWidget {
  const _HadithCard({required this.collection, required this.index});
  final HadithCollection collection;
  final int index;

  @override
  Widget build(BuildContext context) {
    final hadith = collection.items[index];
    return Panel(
      onTap: () => push(
        context,
        HadithScreen(collection: collection, initialIndex: index),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'حديث اليوم',
            style: TextStyle(
              color: AqimColors.dawn,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 10),
          Text(
            hadith.text,
            maxLines: 6,
            overflow: TextOverflow.ellipsis,
            style: scriptureStyle.copyWith(fontSize: 21),
          ),
          const SizedBox(height: 10),
          Muted('${hadith.grade} · ${hadith.attribution}'),
          const SizedBox(height: 6),
          Text(
            'اقرأ الشرح',
            style: TextStyle(
              color: AqimColors.dawn,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}

class _Shortcut extends StatelessWidget {
  const _Shortcut({
    required this.title,
    required this.detail,
    required this.icon,
    required this.onTap,
  });
  final String title;
  final String detail;
  final Sign icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Panel(
    onTap: onTap,
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SignIcon(icon, color: AqimColors.dawn, size: 34),
        const SizedBox(height: 14),
        Text(
          title,
          style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
        ),
        Muted(detail),
      ],
    ),
  );
}
