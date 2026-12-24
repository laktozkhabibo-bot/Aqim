import 'dart:io';

import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  final mushaf = Mushaf.parse(
    File('assets/quran/mushaf.json').readAsStringSync(),
  );
  List<String> lines(String name) =>
      File('assets/quran/$name.txt').readAsLinesSync();

  test('the mushaf is whole: every ayah, in order, across 604 pages', () {
    expect(mushaf.pages, hasLength(mushafPages));
    expect(mushaf.surahs, hasLength(114));
    final last = mushaf.surahs.last;
    expect(last.firstAyah + last.ayahCount - 1, ayahTotal);
    var seen = 0;
    for (final page in mushaf.pages) {
      for (final line in page.lines) {
        if (line.kind == LineKind.text) {
          expect(line.glyphs.runes, hasLength(line.ayahs.length));
        }
        for (final ayah in line.ayahs) {
          expect(ayah, anyOf(seen, seen + 1), reason: 'page ${page.number}');
          seen = ayah;
        }
      }
      expect(mushaf.pageOf(page.firstAyah), lessThanOrEqualTo(page.number));
    }
    expect(seen, ayahTotal);
    for (final name in ['ayahs', 'text', 'search']) {
      expect(lines(name), hasLength(ayahTotal), reason: name);
    }
  });

  test('known places are where the printed mushaf has them', () {
    final kursi = mushaf.surahs[1].firstAyah + 254;
    expect(mushaf.reference(kursi), 'البقرة 255');
    expect(mushaf.pageOf(kursi), 42);
    expect(mushaf.surahs[17].page, 293); // Al-Kahf
    expect(mushaf.surahs[35].page, 440); // Ya-Sin
    expect(mushaf.juzPages(30), (582, 604));
    expect(mushaf.juzPages(1), (1, 21));
    expect(mushaf.juzOf(ayahTotal), 30);
    expect(mushaf.quarterOf(1), 1);
    expect(mushaf.quarterOf(ayahTotal), 240);
  });

  test('the unlock window names ayahs from the same surah list', () {
    expect(lines('surahs'), [
      for (final surah in mushaf.surahs) '${surah.name}|${surah.ayahCount}',
    ]);
  });

  test('unlock ayahs carry the same words as the pages', () {
    final byAyah = List.filled(ayahTotal + 1, '');
    for (final page in mushaf.pages) {
      for (final line in page.lines) {
        final glyphs = line.glyphs.runes.toList();
        for (final (i, ayah) in line.ayahs.indexed) {
          byAyah[ayah] += String.fromCharCode(glyphs[i]);
        }
      }
    }
    for (final (i, row) in lines('ayahs').indexed) {
      final words = row.split('|').map((r) => r.split(':').last).join();
      final ayah = i + 1;
      final printed = byAyah[ayah];
      // Pages open a quarter with its ornament, which is not part of the ayah.
      final opensQuarter =
          ayah > 1 && mushaf.quarterOf(ayah) != mushaf.quarterOf(ayah - 1);
      expect(
        words,
        opensQuarter && printed.length > words.length
            ? printed.substring(1)
            : printed,
        reason: 'ayah $ayah',
      );
    }
  });

  group('wird', () {
    late DateTime now;
    late ProviderContainer container;
    late SharedPreferences preferences;

    setUp(() async {
      WidgetsFlutterBinding.ensureInitialized();
      now = DateTime(2027, 1, 7, 13);
      SharedPreferences.setMockInitialValues({});
      preferences = await SharedPreferences.getInstance();
      container = ProviderContainer.test(
        overrides: [
          preferencesProvider.overrideWithValue(preferences),
          clockProvider.overrideWithValue(() => now),
        ],
      );
      container.read(readingProvider.notifier).setTarget(2);
    });

    test('counts a page once a day, and says when the wird is done', () {
      final notifier = container.read(readingProvider.notifier);
      expect(notifier.markRead(3), PageOutcome.counted);
      expect(notifier.markRead(3), PageOutcome.nothingNew);
      expect(notifier.markRead(4), PageOutcome.wirdDone);
      expect(notifier.markRead(5), PageOutcome.counted);
      notifier.unmarkRead(5);
      expect(container.read(readingProvider).readOn(now), 2);
      expect(container.read(readingProvider).khatma, {3, 4});
    });

    test('the streak survives until a day passes without the wird', () {
      final notifier = container.read(readingProvider.notifier);
      for (var day = 7; day < 10; day++) {
        now = DateTime(2027, 1, day, 23);
        notifier
          ..markRead(day)
          ..markRead(day + 100);
      }
      expect(container.read(readingProvider).streak(now), 3);
      now = DateTime(2027, 1, 10, 9);
      expect(container.read(readingProvider).streak(now), 3);
      now = DateTime(2027, 1, 11, 9);
      expect(container.read(readingProvider).streak(now), 0);
    });

    test('reading all 604 pages completes a khatma and starts another', () {
      final notifier = container.read(readingProvider.notifier);
      for (var page = 1; page < mushafPages; page++) {
        notifier.markRead(page);
      }
      expect(notifier.markRead(mushafPages), PageOutcome.khatmaDone);
      final reading = container.read(readingProvider);
      expect(reading.khatmas, 1);
      expect(reading.khatma, isEmpty);
    });

    test('everything survives a restart', () async {
      container.read(readingProvider.notifier)
        ..markRead(9)
        ..open(9)
        ..mark(262, MarkKind.memorising)
        ..setNightPaper(on: true);
      final before = container.read(readingProvider).toJson();
      container.invalidate(readingProvider);
      expect(container.read(readingProvider).toJson(), before);
    });
  });

  test('a code is found in whatever was pasted', () {
    expect(parseCode('abcd efgh'), 'ABCDEFGH');
    expect(parseCode(' XY23-ZK9P\n'), 'XY23ZK9P');
    expect(parseCode('ABC'), isNull);
  });
}
