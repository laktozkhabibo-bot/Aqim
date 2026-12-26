import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/place_screen.dart';
import 'package:aqim/features/settings_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The day's prayers, with arrows to look ahead.
class TimesScreen extends ConsumerStatefulWidget {
  const TimesScreen({super.key});

  @override
  ConsumerState<TimesScreen> createState() => _TimesScreenState();
}

class _TimesScreenState extends ConsumerState<TimesScreen> {
  int _offset = 0;

  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final place = settings.place;
    if (place == null) return const SizedBox.shrink();
    // Once a minute is enough to move the mark to the next prayer.
    ref.watch(nowProvider.select((now) => now.value?.minute));
    final now = ref.watch(clockProvider)();
    final day = DateTime(now.year, now.month, now.day + _offset);
    final times = calculateDay(day, place, settings);
    final next = nextPrayer(now, place, settings);
    return PageBody(
      children: [
        Panel(
          onTap: () => push(context, const PlaceScreen()),
          child: Row(
            children: [
              const SignIcon(Sign.place, color: AqimColors.dawn),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      place.name,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                    Muted(describePrecision(place)),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              const Text('تغيير', style: TextStyle(color: AqimColors.dawn)),
            ],
          ),
        ),
        if (_zoneMismatch(place, now)) ...[
          const SizedBox(height: 12),
          const Muted(
            'العنوان المختار بعيد عن منطقة هاتفك الزمنية. الأوقات معروضة '
            'بتوقيت الهاتف.',
          ),
        ],
        const SizedBox(height: 16),
        Row(
          children: [
            IconButton(
              tooltip: 'اليوم السابق',
              onPressed: () => setState(() => _offset--),
              icon: const SignIcon(Sign.previous),
            ),
            Expanded(
              child: TextButton(
                onPressed: () => setState(() => _offset = 0),
                child: Text(
                  _offset == 0 ? 'اليوم، ${formatDay(day)}' : formatDay(day),
                  textAlign: TextAlign.center,
                ),
              ),
            ),
            IconButton(
              tooltip: 'اليوم التالي',
              onPressed: () => setState(() => _offset++),
              icon: const SignIcon(Sign.next),
            ),
          ],
        ),
        for (final salah in Salah.values) ...[
          _TimeRow(
            label: salah.labelOn(day),
            time: times[salah],
            isNext: times[salah] == next.at,
          ),
          if (salah == Salah.fajr)
            _TimeRow(label: 'الشروق', time: times.sunrise, quiet: true),
        ],
        const SizedBox(height: 12),
        TextButton(
          onPressed: () => push(context, const SettingsScreen()),
          child: Text(
            'طريقة الحساب: ${settings.effectiveMethod.label}',
            textAlign: TextAlign.center,
          ),
        ),
        const Muted(
          'إن خالفت الأوقات مسجدك بدقائق فعدّلها من الإعدادات.',
          align: TextAlign.center,
        ),
      ],
    );
  }

  bool _zoneMismatch(Place place, DateTime now) =>
      (place.lon / 15 - now.timeZoneOffset.inMinutes / 60).abs() > 3.5;
}

/// "± 8 م" for a GPS fix, coordinates otherwise.
String describePrecision(Place place) {
  final accuracy = place.accuracyMeters;
  return accuracy == null
      ? '${place.lat.toStringAsFixed(5)}، ${place.lon.toStringAsFixed(5)}'
      : 'محدد بالموقع، بدقة ${accuracy.ceil()} مترًا';
}

class _TimeRow extends StatelessWidget {
  const _TimeRow({
    required this.label,
    required this.time,
    this.isNext = false,
    this.quiet = false,
  });
  final String label;
  final DateTime time;
  final bool isNext;
  final bool quiet;

  @override
  Widget build(BuildContext context) {
    final color = isNext
        ? AqimColors.dawn
        : quiet
        ? AqimColors.muted
        : AqimColors.paper;
    final style = TextStyle(
      fontSize: quiet ? 15 : 21,
      fontWeight: quiet ? FontWeight.w400 : FontWeight.w600,
      color: color,
    );
    return MergeSemantics(
      child: DecoratedBox(
        decoration: const BoxDecoration(
          border: Border(bottom: BorderSide(color: AqimColors.line)),
        ),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: quiet ? 10 : 17),
          child: Row(
            children: [
              Expanded(child: Text(label, style: style)),
              if (isNext)
                const Padding(
                  padding: EdgeInsetsDirectional.only(end: 14),
                  child: Text(
                    'التالية',
                    style: TextStyle(color: AqimColors.dawn),
                  ),
                ),
              Text(formatTime(time), style: style),
            ],
          ),
        ),
      ),
    );
  }
}
