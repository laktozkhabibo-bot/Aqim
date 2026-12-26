import 'dart:io';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/sky.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:flutter_test/flutter_test.dart';

const makkah = Place(name: 'مكة', lat: 21.4225, lon: 39.8262, country: 'SA');
const cairo = Place(name: 'القاهرة', lat: 30.0444, lon: 31.2357, country: 'EG');
const oslo = Place(name: 'أوسلو', lat: 59.9139, lon: 10.7522, country: 'NO');
const tromso = Place(name: 'ترومسو', lat: 69.6496, lon: 18.956, country: 'NO');

void main() {
  test('a pace is told in words', () {
    expect([5, 15, 60, 90, 120, 180, 360].map(every), [
      'كل 5 دقائق',
      'كل 15 دقيقة',
      'كل ساعة',
      'كل ساعة ونصف',
      'كل ساعتين',
      'كل 3 ساعات',
      'كل 6 ساعات',
    ]);
  });

  test('every place and day gives five ordered prayers', () {
    for (final place in [makkah, cairo, oslo, tromso]) {
      for (var i = 0; i < 365; i += 5) {
        final day = calculateDay(
          DateTime(2027, 1, 1 + i),
          place,
          Settings(place: place),
        );
        for (var p = 1; p < 5; p++) {
          expect(
            day.times[p].isAfter(day.times[p - 1]),
            isTrue,
            reason: '${place.name} day $i ${day.times}',
          );
        }
        expect(day.sunrise.isAfter(day[Salah.fajr]), isTrue);
      }
    }
  });

  test('the sun is where each prayer needs it (independent ephemeris)', () {
    for (final day in [
      DateTime(2027, 1, 15),
      DateTime(2027, 4, 15),
      DateTime(2027, 7, 15),
      DateTime(2027, 10, 15),
    ]) {
      final times = calculateDay(day, cairo, const Settings(place: cairo));
      double altitude(DateTime t) =>
          sunPosition(t, cairo.lat, cairo.lon).altitude;
      // One minute of rounding moves the sun by at most 0.25 degrees.
      expect(altitude(times[Salah.fajr]), closeTo(-19.5, 0.3));
      expect(altitude(times.sunrise), closeTo(-0.833, 0.3));
      expect(altitude(times[Salah.maghrib]), closeTo(-0.833, 0.3));
      expect(altitude(times[Salah.isha]), closeTo(-17.5, 0.3));
      final noon = sunPosition(
        times[Salah.dhuhr].subtract(const Duration(minutes: 1)),
        cairo.lat,
        cairo.lon,
      );
      expect(noon.azimuth, closeTo(180, 2));
    }
  });

  test('Umm al-Qura isha is 90 minutes after maghrib, 120 in Ramadan', () {
    int gap(DateTime day) {
      final times = calculateDay(day, makkah, const Settings(place: makkah));
      return times[Salah.isha].difference(times[Salah.maghrib]).inMinutes;
    }

    expect(gap(DateTime(2027, 1, 10)), 90);
    expect(gap(DateTime(2027, 2, 20)), 120); // 13 Ramadan 1448
  });

  test('Hanafi asr is later and adjustments move one prayer', () {
    final day = DateTime(2027, 3, 3);
    final base = calculateDay(day, cairo, const Settings(place: cairo));
    final hanafi = calculateDay(
      day,
      cairo,
      const Settings(place: cairo, hanafi: true),
    );
    final moved = calculateDay(
      day,
      cairo,
      const Settings(place: cairo, adjustments: [0, 0, 0, -3, 0]),
    );
    expect(hanafi[Salah.asr].isAfter(base[Salah.asr]), isTrue);
    expect(
      base[Salah.maghrib].difference(moved[Salah.maghrib]),
      const Duration(minutes: 3),
    );
    expect(moved[Salah.isha], base[Salah.isha]);
  });

  test('the native schedule is ascending, complete, and opens with the prayer already in', () {
    final now = DateTime(2027, 1, 1, 12);
    final rows = encodeSchedule(
      now,
      cairo,
      const Settings(place: cairo),
    ).split(',').map((e) => e.split(':').map(int.parse).toList()).toList();
    expect(rows.length, inInclusiveRange(1996, 2006));
    final millis = now.millisecondsSinceEpoch;
    expect(rows[0][0] * 1000, lessThanOrEqualTo(millis));
    expect(rows[1][0] * 1000, greaterThan(millis));
    for (var i = 1; i < rows.length; i++) {
      expect(rows[i][0], greaterThan(rows[i - 1][0]));
      expect(rows[i][1], (rows[i - 1][1] + 1) % 5);
    }
    final next = nextPrayer(now, cairo, const Settings(place: cairo));
    expect(rows[1][1], next.salah.index);
  });

  test('qibla bearings match published values', () {
    expect(qiblaBearing(30.0444, 31.2357), closeTo(136.1, 0.3)); // Cairo
    expect(qiblaBearing(51.5074, -0.1278), closeTo(119, 0.3)); // London
    expect(qiblaBearing(40.7128, -74.006), closeTo(58.5, 0.3)); // New York
    expect(qiblaBearing(-6.2088, 106.8456), closeTo(295.2, 0.3)); // Jakarta
  });

  test('at the Kaaba solar transit the sun marks the qibla everywhere', () {
    // The sun stands over the Kaaba on 28 May at 09:18 UTC.
    final moment = DateTime.utc(2027, 5, 28, 9, 18);
    expect(sunPosition(moment, 21.4225, 39.8262).altitude, greaterThan(89.4));
    final sun = sunPosition(moment, 51.5074, -0.1278);
    expect(sun.azimuth, closeTo(qiblaBearing(51.5074, -0.1278), 0.6));
  });

  test('turns take the short way round', () {
    expect(turnBetween(350, 10), 20);
    expect(turnBetween(10, 350), -20);
  });

  test('settings survive a round trip', () {
    const original = Settings(
      place: cairo,
      method: Method.karachi,
      hanafi: true,
      adjustments: [1, -2, 0, 3, 0],
      onboarded: true,
    );
    final copy = Settings.fromJson(original.toJson());
    expect(copy.toJson(), original.toJson());
    expect(copy.effectiveMethod, Method.karachi);
  });

  test('the bundled hadiths are all sahih, explained, and yearly unique', () {
    final file = File('assets/data/hadith.json.gz');
    final collection = parseHadiths(file.readAsBytesSync());
    expect(collection.source, contains('HadeethEnc.com'));
    expect(collection.items.length, greaterThan(1000));
    for (final hadith in collection.items) {
      expect(hadith.grade.trim(), 'صحيح');
      expect(hadith.explanation, isNotEmpty);
    }
    final year = {
      for (var i = 0; i < 365; i++)
        collection.items[collection.indexFor(DateTime(2027, 1, 1 + i))].id,
    };
    expect(year.length, 365);
  });

  test('time and search text formatting', () {
    expect(formatTime(DateTime(2027, 1, 1, 0, 5)), '12:05 ص');
    expect(formatTime(DateTime(2027, 1, 1, 12)), '12:00 م');
    expect(formatCountdown(const Duration(hours: 1, seconds: 5)), '1:00:05');
    expect(foldArabic('الإسكندريّة'), 'الاسكندريه');
  });
}
