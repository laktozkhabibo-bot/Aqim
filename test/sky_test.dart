import 'package:aqim/data/models.dart';
import 'package:aqim/features/sky_timeline.dart';
import 'package:flutter_test/flutter_test.dart';

const _cairo = Place(
  name: 'القاهرة',
  lat: 30.0444,
  lon: 31.2357,
  country: 'EG',
);

void main() {
  SkyTimeline at(DateTime now) =>
      SkyTimeline.at(now, _cairo, const Settings(place: _cairo));

  test('sun by day, moon from maghrib to fajr across midnight', () {
    expect(at(DateTime(2027, 1, 7, 12)).isNight, isFalse);
    final evening = at(DateTime(2027, 1, 7, 22));
    expect(evening.isNight, isTrue);
    expect(at(DateTime(2027, 1, 8, 3)), evening);
    expect(evening.fraction(DateTime(2027, 1, 8, 3)), greaterThan(0.5));
  });

  test('the sun is on the horizon at sunrise and highest midway', () {
    final day = at(DateTime(2027, 1, 7, 12));
    expect(day.elevation(day.fraction(day.rise)), closeTo(0, 0.01));
    final noon = day.rise.add(day.set.difference(day.rise) ~/ 2);
    expect(day.elevation(day.fraction(noon)), greaterThan(0.99));
    expect(day.elevation(0), isNegative);
  });
}
