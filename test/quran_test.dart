import 'dart:io';
import 'dart:typed_data';

import 'package:aqim/data/adhkar.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/notes.dart';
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

  group('red words, meanings and Names', () {
    final texts = File('assets/quran/text.txt').readAsLinesSync();
    final red = File('assets/quran/red.txt').readAsLinesSync();
    String read(String name) =>
        unpack(File('assets/data/$name.json.gz').readAsBytesSync());

    test('the page and the unlock window print the same words red', () {
      final onPages = <int, int>{};
      for (final page in mushaf.pages) {
        for (final line in page.lines) {
          for (final glyph in line.red) {
            if (line.ayahs.isEmpty) continue;
            onPages.update(line.ayahs[glyph], (n) => n + 1, ifAbsent: () => 1);
          }
        }
      }
      for (var ayah = 1; ayah <= ayahTotal; ayah++) {
        final row = ayah <= red.length ? red[ayah - 1].trim() : '';
        final count = row.isEmpty ? 0 : row.split(' ').length;
        expect(count, onPages[ayah] ?? 0, reason: 'ayah $ayah');
      }
    });

    test('every ayah has a tafsir, and notes point inside their ayah', () {
      expect(parseTafsir(read('tafsir')), hasLength(ayahTotal));
      final notes = WordNotes.parse(read('words'));
      for (var ayah = 1; ayah <= ayahTotal; ayah++) {
        final words = ayahWords(texts[ayah - 1]).length;
        for (final note in notes.of(ayah)) {
          expect(note.meaning, isNotEmpty);
          expect(note.first + note.span, lessThanOrEqualTo(words));
        }
      }
      // The meaning is found from the word that was touched.
      final kursi = mushaf.surahs[1].firstAyah + 254;
      expect(ayahWords(texts[kursi - 1])[6], contains('قَي'));
      expect(notes.of(kursi).where((n) => n.covers(6)), isNotEmpty);
    });

    test('there are 99 different Names, each with a named source', () {
      final names = DivineNames.parse(read('names'));
      final hadiths = {
        for (final h in parseHadiths(
          File('assets/data/hadith.json.gz').readAsBytesSync(),
        ).items)
          h.id,
      };
      expect({for (final n in names.names) n.name}, hasLength(99));
      expect(hadiths, contains(DivineNames.promise));
      for (final name in names.names) {
        expect(
          name.brief != null || name.said != null || name.hadith != null,
          isTrue,
          reason: name.name,
        );
        if (name.hadith case final id?) expect(hadiths, contains(id));
        for (final quote in [?name.brief, ...name.detail, ?name.said]) {
          expect(quote.source, isNotEmpty);
        }
      }
      final first = epochDay(DateTime(2027));
      expect(names.indexFor(DateTime(2027, 1, 1, 23), first), 0);
      expect(names.indexFor(DateTime(2027, 4, 10), first), 0);
      final day = DateTime(2027);
      final all = [for (final n in names.names) n.name];
      expect(names.current(day, first, {}), 0);
      expect(names.current(day, first, {all[0], all[1]}), 2);
      expect(names.current(DateTime(2027, 1, 2), first, {all[0]}), 1);
      expect(names.current(day, first, all.toSet()), 0);
    });

    test(
      'the adhkar are whole, sourced, and their ayahs are the mushaf\'s',
      () {
        final groups = parseAdhkar(read('azkar'));
        expect([for (final g in groups) g.occasion], DhikrOccasion.values);
        final all = [for (final g in groups) ...g.items];
        expect(all.length, greaterThan(450));
        // Without spaces and marks of waqf, which differ between the two files.
        String bare(String text) =>
            text.replaceAll(RegExp('[\\s\u06d6-\u06ed\u0660-\u0669]'), '');
        final whole = bare(lines('text').join());
        for (final dhikr in all) {
          expect(dhikr.note, isNotEmpty, reason: dhikr.text);
          expect(dhikr.times, greaterThan(0));
          expect(dhikr.text, isNot(matches(RegExp(r'[{}⟦⟧*]|\(\('))));
          for (final m in RegExp('﴿([^﴾]*)﴾').allMatches(dhikr.text)) {
            // Two adhkar name a surah by its opening letters.
            if (m[1] == 'الم') continue;
            expect(whole, contains(bare(m[1]!)));
          }
        }
        String said(DhikrOccasion o) =>
            groups[o.index].items.map((d) => d.text).join();
        expect(
          said(DhikrOccasion.sabah),
          isNot(contains('أَمْسَيْنَا وَأَمْسَى')),
        );
        expect(
          said(DhikrOccasion.masa),
          isNot(contains('أَصْبَحْنَا وَأَصْبَحَ')),
        );
        expect(said(DhikrOccasion.masa), isNot(contains('إذا أصبحَ')));
      },
    );

    test('the Names are explained at length from named books', () {
      for (final name in DivineNames.parse(read('names')).names) {
        for (final quote in name.explained) {
          expect(quote.text.length, greaterThan(100), reason: name.name);
          expect(quote.source, isNotEmpty);
        }
        // The books found have no section on this one.
        if (name.name != 'الحَفِيّ') expect(name.explained, isNotEmpty);
      }
    });

    test('every Name has its drawing in the font', () {
      final font = File('assets/fonts/AqimNames.ttf').readAsBytesSync();
      final data = ByteData.sublistView(font);
      final tables = {
        for (var i = 0; i < data.getUint16(4); i++)
          String.fromCharCodes(font, 12 + 16 * i, 16 + 16 * i): data.getUint32(
            20 + 16 * i,
          ),
      };
      // The Names, and the empty glyph every font starts with.
      expect(data.getUint16(tables['maxp']! + 4), 100);
    });

    test('each short dhikr is in the hadith it names', () {
      final hadiths = {
        for (final h in parseHadiths(
          File('assets/data/hadith.json.gz').readAsBytesSync(),
        ).items)
          h.id: h.text.replaceAll(RegExp(r'\s+'), ' '),
      };
      for (final row in File('assets/data/adhkar.txt').readAsLinesSync()) {
        final [text, id] = row.split('|');
        expect(hadiths[id], contains(text));
      }
    });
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

    test('a surah as the wird counts only its own pages', () {
      final notifier = container.read(readingProvider.notifier)
        ..setSurah(const SurahWird(67, 562, 564));
      Reading reading() => container.read(readingProvider);
      notifier
        ..markRead(10)
        ..markRead(562);
      expect(reading().readOn(now), 1);
      expect(reading().wirdStart(now), 563);
      notifier.markRead(563);
      expect(notifier.markRead(564), PageOutcome.wirdDone);
      expect(reading().isDoneOn(now), isTrue);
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
