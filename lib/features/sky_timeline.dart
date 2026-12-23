import 'dart:math';

import 'package:aqim/data/models.dart';
import 'package:aqim/data/prayer_calculator.dart';

/// The half of the day being drawn: sun from fajr, moon from maghrib.
class SkyTimeline {
  const SkyTimeline._({
    required this.isNight,
    required this.start,
    required this.end,
    required this.rise,
    required this.set,
    required this.stops,
  });

  factory SkyTimeline.at(DateTime now, Place place, Settings settings) {
    DayTimes day(int offset) => calculateDay(
      DateTime(now.year, now.month, now.day + offset),
      place,
      settings,
    );
    final today = day(0);
    if (now.isBefore(today[Salah.fajr])) {
      return SkyTimeline._night(day(-1), today);
    }
    if (!now.isBefore(today[Salah.maghrib])) {
      return SkyTimeline._night(today, day(1));
    }
    return SkyTimeline._(
      isNight: false,
      start: today[Salah.fajr],
      end: today[Salah.isha],
      rise: today.sunrise,
      set: today[Salah.maghrib],
      stops: [
        for (final salah in Salah.values) (salah: salah, at: today[salah]),
      ],
    );
  }

  factory SkyTimeline._night(DayTimes evening, DayTimes morning) {
    final start = evening[Salah.maghrib];
    final end = morning[Salah.fajr];
    return SkyTimeline._(
      isNight: true,
      start: start,
      end: end,
      rise: start,
      set: end,
      stops: [
        (salah: Salah.maghrib, at: start),
        (salah: Salah.isha, at: evening[Salah.isha]),
        (salah: Salah.fajr, at: end),
      ],
    );
  }

  final bool isNight;
  final DateTime start;
  final DateTime end;

  /// When the sun or moon crosses the horizon.
  final DateTime rise;
  final DateTime set;
  final List<({Salah salah, DateTime at})> stops;

  /// 0 at [start], 1 at [end].
  double fraction(DateTime time) =>
      (time.difference(start).inSeconds / end.difference(start).inSeconds)
          .clamp(0.0, 1.0);

  /// Height at a [fraction]: 0 on the horizon, 1 at the peak, negative below.
  double elevation(double fraction) {
    final seconds = fraction * end.difference(start).inSeconds;
    final up = seconds - rise.difference(start).inSeconds;
    return sin(pi * up / set.difference(rise).inSeconds);
  }

  @override
  bool operator ==(Object other) =>
      other is SkyTimeline && other.start == start && other.end == end;

  @override
  int get hashCode => Object.hash(start, end);
}
