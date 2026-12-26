import 'dart:convert';

import 'package:aqim/data/notes.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Days since 1970 in the phone's own calendar; the sessions count so too.
int epochDay(DateTime day) =>
    DateTime.utc(day.year, day.month, day.day).millisecondsSinceEpoch ~/
    Duration.millisecondsPerDay;

/// The day that showed this reader the first Name; set the first time.
int firstNameDay(SharedPreferences preferences, DateTime now) {
  const key = 'first_name_day';
  final saved = preferences.getInt(key);
  if (saved != null) return saved;
  final today = epochDay(now);
  preferences.setInt(key, today);
  return today;
}

/// Words copied from a book, and the book.
class Quote {
  const Quote(this.text, this.source);
  factory Quote.fromJson(List<dynamic> json) =>
      Quote(json[0] as String, json[1] as String);
  final String text;
  final String source;
}

/// One of Allah's Names with what scholars wrote of it.
class DivineName {
  const DivineName({
    required this.name,
    this.brief,
    this.detail = const [],
    this.explained = const [],
    this.ayahs = const [],
    this.hadith,
    this.said,
  });

  factory DivineName.fromJson(Map<String, dynamic> json) {
    Quote? quote(String key) => switch (json[key]) {
      final List<dynamic> row => Quote.fromJson(row),
      _ => null,
    };
    List<Quote> quotes(String key) => [
      for (final row in json[key] as List<dynamic>? ?? const [])
        Quote.fromJson(row as List<dynamic>),
    ];
    return DivineName(
      name: json['name'] as String,
      brief: quote('brief'),
      detail: quotes('detail'),
      explained: quotes('explained'),
      ayahs: (json['ayahs'] as List<dynamic>? ?? const []).cast<int>(),
      hadith: json['hadith'] as String?,
      said: quote('said'),
    );
  }

  /// With its vowels: "الرَّحْمَن".
  final String name;
  final Quote? brief;
  final List<Quote> detail;

  /// Whole sections on it from books about the Names.
  final List<Quote> explained;

  /// Ayahs that carry it, counted across the mushaf.
  final List<int> ayahs;

  /// The hadith it is known by, in the app's collection.
  final String? hadith;

  /// A hadith quoted from outside that collection.
  final Quote? said;
}

/// The 99 Names Ibn Uthaymin gathered from the Quran and the Sunnah.
class DivineNames {
  const DivineNames({
    required this.about,
    required this.how,
    required this.names,
  });

  factory DivineNames.parse(String source) {
    final json = jsonDecode(source) as Map<String, dynamic>;
    return DivineNames(
      about: [
        for (final row in json['about'] as List<dynamic>)
          Quote.fromJson(row as List<dynamic>),
      ],
      how: Quote.fromJson(json['how'] as List<dynamic>),
      names: [
        for (final row in json['names'] as List<dynamic>)
          DivineName.fromJson(row as Map<String, dynamic>),
      ],
    );
  }

  /// "Allah has ninety-nine Names; whoever keeps them enters Paradise".
  static const promise = '64673';
  static const list = 'القواعد المثلى، الشيخ ابن عثيمين';
  final List<Quote> about;

  /// How to call on Allah by them.
  final Quote how;
  final List<DivineName> names;

  /// The Name of [day] for a reader who began on [first]; after the last, the
  /// first again.
  int indexFor(DateTime day, int first) =>
      (epochDay(day) - first) % names.length;

  /// The Name to learn now: that of [day], or the first after it that is not
  /// yet [learned].
  int current(DateTime day, int first, Set<String> learned) {
    final start = indexFor(day, first);
    for (var step = 0; step < names.length; step++) {
      final index = (start + step) % names.length;
      if (!learned.contains(names[index].name)) return index;
    }
    return start;
  }
}

final divineNamesProvider = FutureProvider<DivineNames>((ref) async {
  final data = await rootBundle.load('assets/data/names.json.gz');
  return compute(_unpack, data.buffer.asUint8List());
});

DivineNames _unpack(Uint8List packed) => DivineNames.parse(unpack(packed));
