import 'dart:io';

import 'package:aqim/data/adhans.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/features/sky_timeline.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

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

  group('adhan downloads', () {
    late Directory folder;
    setUp(() => folder = Directory.systemTemp.createTempSync('adhans'));
    tearDown(() => folder.deleteSync(recursive: true));
    final voice = adhanVoices.firstWhere((v) => v.url != null);

    test('are kept, so the second use is offline', () async {
      var calls = 0;
      final library = AdhanLibrary(
        folder: folder,
        client: MockClient((_) async {
          calls++;
          return http.Response.bytes([1, 2, 3], 200);
        }),
      );
      final file = await library.fetch(voice);
      expect(file.readAsBytesSync(), [1, 2, 3]);
      await library.fetch(voice);
      expect(calls, 1);
    });

    test('a refusal leaves nothing behind', () async {
      final library = AdhanLibrary(
        folder: folder,
        client: MockClient((_) async => http.Response('busy', 429)),
      );
      await expectLater(
        library.fetch(voice),
        throwsA(isA<http.ClientException>()),
      );
      expect(folder.listSync(), isEmpty);
    });
  });
}
