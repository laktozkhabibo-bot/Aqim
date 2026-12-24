import 'package:adhan_dart/adhan_dart.dart' hide Prayer;
import 'package:adhan_dart/adhan_dart.dart' as lib show Prayer;
import 'package:aqim/data/models.dart';
import 'package:hijri/hijri_calendar.dart';

/// One day of prayer times, in the device's time zone.
class DayTimes {
  const DayTimes({required this.sunrise, required this.times});

  final DateTime sunrise;

  /// Indexed by [Salah].
  final List<DateTime> times;

  DateTime operator [](Salah salah) => times[salah.index];
}

/// Past this latitude the sun may not rise or set for weeks, so the times of
/// the nearest latitude that keeps a normal day are used, as fiqh councils advise.
const _lastNormalLatitude = 64.0;

const _ramadan = 9;

/// Umm al-Qura delays Isha by half an hour in Ramadan.
const _ramadanIshaDelayMinutes = 30;

/// Prayer times for the calendar day [day] at [place].
DayTimes calculateDay(DateTime day, Place place, Settings settings) {
  final method = settings.effectiveMethod;
  final minutes = settings.adjustments;
  final ramadanDelay =
      method == Method.ummAlQura &&
          HijriCalendar.fromDate(DateTime(day.year, day.month, day.day))
                  .hMonth ==
              _ramadan
      ? _ramadanIshaDelayMinutes
      : 0;
  final parameters = method.parameters()
    ..madhab = settings.hanafi ? Madhab.hanafi : Madhab.shafi
    ..adjustments = {
      lib.Prayer.fajr: minutes[0],
      lib.Prayer.dhuhr: minutes[1],
      lib.Prayer.asr: minutes[2],
      lib.Prayer.maghrib: minutes[3],
      lib.Prayer.isha: minutes[4] + ramadanDelay,
    };
  // Far north the twilight can last all night; bound it by the angle rule.
  if (place.lat.abs() > 48) {
    parameters.highLatitudeRule = HighLatitudeRule.twilightAngle;
  }
  final result = PrayerTimes(
    date: DateTime.utc(day.year, day.month, day.day),
    coordinates: Coordinates(
      place.lat.clamp(-_lastNormalLatitude, _lastNormalLatitude),
      place.lon,
    ),
    calculationParameters: parameters,
  );
  return DayTimes(
    sunrise: result.sunrise.toLocal(),
    times: [
      result.fajr.toLocal(),
      result.dhuhr.toLocal(),
      result.asr.toLocal(),
      result.maghrib.toLocal(),
      result.isha.toLocal(),
    ],
  );
}

/// The first prayer after [now].
({Salah salah, DateTime at}) nextPrayer(
  DateTime now,
  Place place,
  Settings settings,
) {
  for (var offset = -1; ; offset++) {
    final day = calculateDay(
      DateTime(now.year, now.month, now.day + offset),
      place,
      settings,
    );
    for (final salah in Salah.values) {
      if (day[salah].isAfter(now)) return (salah: salah, at: day[salah]);
    }
  }
}

/// A year ahead for the native alarm: "epochSeconds:prayer,…", ascending.
/// Opens with the prayer already in, which the prayer bar counts from.
String encodeSchedule(
  DateTime now,
  Place place,
  Settings settings, {
  int days = 400,
}) {
  final entries = <(int, int)>[];
  for (var offset = -1; offset < days; offset++) {
    final day = calculateDay(
      DateTime(now.year, now.month, now.day + offset),
      place,
      settings,
    );
    for (final salah in Salah.values) {
      entries.add((day[salah].millisecondsSinceEpoch ~/ 1000, salah.index));
    }
  }
  entries.sort((a, b) => a.$1.compareTo(b.$1));
  final second = now.millisecondsSinceEpoch ~/ 1000;
  final current = entries.lastIndexWhere((e) => e.$1 <= second);
  return entries
      .skip(current < 0 ? 0 : current)
      .map((e) => '${e.$1}:${e.$2}')
      .join(',');
}
