import 'dart:convert';

import 'package:aqim/core/format.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

const mushafPages = 604;
const ayahTotal = 6236;

/// A surah, with ayahs counted from 1 to [ayahTotal] across the mushaf.
class Surah {
  const Surah({
    required this.number,
    required this.name,
    required this.ayahCount,
    required this.isMakki,
    required this.firstAyah,
    required this.page,
  });
  final int number;
  final String name;
  final int ayahCount;
  final bool isMakki;
  final int firstAyah;
  final int page;
}

/// Closed outlines as x, y pairs in thousandths of an em, y upwards.
typedef Outline = List<List<num>>;

enum LineKind { text, surahHeader, basmala }

/// One of the fifteen lines of a page. Each character of [glyphs] is a word.
class MushafLine {
  const MushafLine({
    required this.slot,
    required this.kind,
    required this.glyphs,
    this.ayahs = const [],
    this.inkMiddle = 0,
    this.red = const {},
    this.blackIn = const {},
    this.ornament,
    this.name = const [],
  });

  /// 1 to 15, from the top.
  final int slot;
  final LineKind kind;
  final String glyphs;

  /// The ayah each glyph belongs to; empty for headers and basmalas.
  final List<int> ayahs;

  /// For a surah's name: how far its ink's middle is above the baseline, in ems.
  /// Names differ in tall letters and tails, so each is centred by its own.
  final double inkMiddle;

  /// Glyphs printed in red: the Name, and the pronouns that stand for it.
  final Set<int> red;

  /// Where a red word opens with "and": the part that stays black.
  final Map<int, Outline> blackIn;

  /// The glyph that is only a quarter's ornament, if the line has one.
  final int? ornament;

  /// In a basmala, which is one glyph: where the Name is.
  final Outline name;
}

class MushafPage {
  const MushafPage({
    required this.number,
    required this.font,
    required this.lines,
  });
  final int number;

  /// Which of the 47 text fonts holds this page's words.
  final int font;
  final List<MushafLine> lines;

  int get firstAyah => lines.firstWhere((l) => l.ayahs.isNotEmpty).ayahs.first;
  int get lastAyah => lines.lastWhere((l) => l.ayahs.isNotEmpty).ayahs.last;
}

/// The Madinah mushaf in the narration of Hafs: 604 pages of 15 lines.
class Mushaf {
  Mushaf._(
    this.surahs,
    this.pages,
    this._pageOf,
    this._juzStarts,
    this._quarterStarts,
  );

  factory Mushaf.parse(String source) {
    final json = jsonDecode(source) as Map<String, dynamic>;
    final pageOf = (json['pageOf'] as List<dynamic>).cast<int>();
    final surahs = <Surah>[];
    var next = 1;
    for (final row
        in (json['surahs'] as List<dynamic>).cast<Map<String, dynamic>>()) {
      final count = row['ayahs'] as int;
      surahs.add(
        Surah(
          number: surahs.length + 1,
          name: row['name'] as String,
          ayahCount: count,
          isMakki: row['makki'] as bool,
          firstAyah: next,
          page: pageOf[next - 1],
        ),
      );
      next += count;
    }
    final pages = <MushafPage>[
      for (final (index, row)
          in (json['pages'] as List<dynamic>)
              .cast<Map<String, dynamic>>()
              .indexed)
        MushafPage(
          number: index + 1,
          font: row['f'] as int,
          lines: [
            for (final line
                in (row['l'] as List<dynamic>).cast<Map<String, dynamic>>())
              _parseLine(line),
          ],
        ),
    ];
    return Mushaf._(
      surahs,
      pages,
      pageOf,
      (json['juz'] as List<dynamic>).cast<int>(),
      (json['quarters'] as List<dynamic>).cast<int>(),
    );
  }

  static Outline _outline(Object? json) => [
    for (final ring in json as List<dynamic>? ?? const [])
      (ring as List<dynamic>).cast<num>(),
  ];

  static MushafLine _parseLine(Map<String, dynamic> line) {
    final runs = (line['a'] as List<dynamic>? ?? const []).cast<int>();
    return MushafLine(
      slot: line['n'] as int,
      kind: line.containsKey('h')
          ? LineKind.surahHeader
          : line.containsKey('b')
          ? LineKind.basmala
          : LineKind.text,
      glyphs: line['t'] as String,
      inkMiddle: (line['c'] as num? ?? 0).toDouble(),
      red: (line['r'] as List<dynamic>? ?? const []).cast<int>().toSet(),
      blackIn: {
        for (final entry
            in (line['w'] as Map<String, dynamic>? ?? const {}).entries)
          int.parse(entry.key): _outline(entry.value),
      },
      ornament: line['o'] as int?,
      name: _outline(line['q']),
      ayahs: [
        for (var i = 0; i < runs.length; i += 2)
          for (var j = 0; j < runs[i + 1]; j++) runs[i],
      ],
    );
  }

  final List<Surah> surahs;
  final List<MushafPage> pages;
  final List<int> _pageOf;
  final List<int> _juzStarts;
  final List<int> _quarterStarts;

  MushafPage page(int number) => pages[number - 1];
  int pageOf(int ayah) => _pageOf[ayah - 1];
  int juzStart(int juz) => _juzStarts[juz - 1];

  /// The first and last page of a juz.
  (int, int) juzPages(int juz) => (
    pageOf(juzStart(juz)),
    juz == 30 ? mushafPages : pageOf(juzStart(juz + 1)) - 1,
  );

  /// First and last page of [surah].
  (int, int) surahPages(Surah surah) =>
      (surah.page, pageOf(surah.firstAyah + surah.ayahCount - 1));

  Surah surahOf(int ayah) => surahs.lastWhere((s) => s.firstAyah <= ayah);
  int numberInSurah(int ayah) => ayah - surahOf(ayah).firstAyah + 1;
  int juzOf(int ayah) => _juzStarts.lastIndexWhere((a) => a <= ayah) + 1;

  /// Hizb quarter, 1 to 240.
  int quarterOf(int ayah) =>
      _quarterStarts.lastIndexWhere((a) => a <= ayah) + 1;

  /// "البقرة 255".
  String reference(int ayah) => '${surahOf(ayah).name} ${numberInSurah(ayah)}';

  /// Surahs named at the head of [page], from the one it opens with.
  String surahsOn(int page) {
    final first = surahOf(this.page(page).firstAyah).number;
    final last = surahOf(this.page(page).lastAyah).number;
    return [for (var s = first; s <= last; s++) surahs[s - 1].name].join('، ');
  }
}

Mushaf _parse(String source) => Mushaf.parse(source);

final mushafProvider = FutureProvider<Mushaf>(
  (ref) async => compute(
    _parse,
    await rootBundle.loadString('assets/quran/mushaf.json', cache: false),
  ),
);

/// Every ayah in Uthmani spelling, for copying and screen readers.
final ayahTextsProvider = FutureProvider<List<String>>(
  (ref) async => (await rootBundle.loadString(
    'assets/quran/text.txt',
    cache: false,
  )).split('\n'),
);

/// Every ayah in everyday spelling without vowels, folded for searching.
final _searchTextsProvider = FutureProvider<List<String>>(
  (ref) async => [
    for (final line in (await rootBundle.loadString(
      'assets/quran/search.txt',
      cache: false,
    )).split('\n'))
      foldArabic(line),
  ],
);

/// Ayah numbers whose text contains the query, in mushaf order.
final ayahSearchProvider = FutureProvider.autoDispose.family<List<int>, String>(
  (ref, query) async {
    final wanted = foldArabic(query);
    if (wanted.length < 2) return const [];
    final texts = await ref.watch(_searchTextsProvider.future);
    return [
      for (final (index, text) in texts.indexed)
        if (text.contains(wanted)) index + 1,
    ];
  },
);

const headerFont = 'QcfHeaders';
String pageFont(int number) => 'Qcf$number';

final _loadedFonts = <String, Future<void>>{};
final _readyFonts = <String>{};

/// Loads a mushaf font once; the engine keeps it afterwards.
Future<void> loadMushafFont(String family) =>
    _loadedFonts.putIfAbsent(family, () {
      final file = family == headerFont
          ? 'headers'
          : 'qcf${family.substring(3).padLeft(2, '0')}';
      final loader = FontLoader(family)
        ..addFont(rootBundle.load('assets/quran/fonts/$file.ttf'));
      return loader.load().then((_) => _readyFonts.add(family));
    });

/// Completes when everything drawn on [page] has its font.
Future<void> loadPageFonts(MushafPage page) =>
    Future.wait(_fontsOn(page).map(loadMushafFont));

/// Whether [page] can be drawn at once.
bool hasPageFonts(MushafPage page) =>
    _fontsOn(page).every(_readyFonts.contains);

List<String> _fontsOn(MushafPage page) => [
  pageFont(page.font),
  if (page.lines.any((l) => l.kind == LineKind.surahHeader)) headerFont,
  if (page.lines.any((l) => l.kind == LineKind.basmala)) pageFont(1),
];
