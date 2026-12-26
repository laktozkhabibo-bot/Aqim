import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// What a book says about a word or a phrase of an ayah.
class WordNote {
  const WordNote({
    required this.first,
    required this.span,
    required this.source,
    required this.phrase,
    required this.meaning,
  });

  /// Place of its first word in the ayah, from 0; -1 when the books' wording
  /// could not be matched to the page.
  final int first;
  final int span;
  final String source;
  final String phrase;
  final String meaning;

  bool covers(int word) => first >= 0 && word >= first && word < first + span;
}

/// Meanings of the Quran's less familiar words, from two books.
class WordNotes {
  const WordNotes(this._sources, this._rows);

  factory WordNotes.parse(String source) {
    final json = jsonDecode(source) as Map<String, dynamic>;
    return WordNotes(
      (json['sources'] as List<dynamic>).cast<String>(),
      json['ayahs'] as Map<String, dynamic>,
    );
  }
  final List<String> _sources;
  final Map<String, dynamic> _rows;

  List<WordNote> of(int ayah) => [
    for (final row in _rows['$ayah'] as List<dynamic>? ?? const [])
      if (row case [
        final int first,
        final int span,
        final int source,
        final String phrase,
        final String meaning,
      ])
        WordNote(
          first: first,
          span: span,
          source: _sources[source],
          phrase: phrase,
          meaning: meaning,
        ),
  ];
}

const tafsirSource = 'التفسير الميسر، مجمع الملك فهد';
const occasionSource = 'صحيح أسباب النزول، إبراهيم محمد العلي';

/// The occasions narrated for an ayah's revelation.
class Occasion {
  const Occasion(this.ayahs, this.texts);

  /// All the ayahs it is told of.
  final List<int> ayahs;
  final List<String> texts;
}

List<Occasion> parseOccasions(String source) => [
  for (final row in (jsonDecode(source) as List<dynamic>).cast<List<dynamic>>())
    Occasion(
      (row[0] as List<dynamic>).cast<int>(),
      (row[1] as List<dynamic>).cast<String>(),
    ),
];

List<String> parseTafsir(String source) =>
    (jsonDecode(source) as List<dynamic>).cast<String>();

String unpack(Uint8List packed) => utf8.decode(gzip.decode(packed));

T _unpackWith<T>((Uint8List, T Function(String)) job) => job.$2(unpack(job.$1));

Future<T> _load<T>(String name, T Function(String) parse) async {
  final data = await rootBundle.load('assets/data/$name.json.gz');
  return compute(_unpackWith<T>, (data.buffer.asUint8List(), parse));
}

final wordNotesProvider = FutureProvider<WordNotes>(
  (ref) => _load('words', WordNotes.parse),
);

/// One text for each ayah, in order.
final tafsirProvider = FutureProvider<List<String>>(
  (ref) => _load('tafsir', parseTafsir),
);

final occasionsProvider = FutureProvider<List<Occasion>>(
  (ref) => _load('occasions', parseOccasions),
);

/// The words of an ayah's text, without the signs that stand between words.
List<String> ayahWords(String text) => [
  for (final word in text.split(' '))
    if (word.isNotEmpty && word != '۞' && word != '۩') word,
];
