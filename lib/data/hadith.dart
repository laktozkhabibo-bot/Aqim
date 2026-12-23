import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

/// A hadith with its explanation, exactly as its source publishes it.
class Hadith {
  const Hadith({
    required this.id,
    required this.title,
    required this.text,
    required this.attribution,
    required this.grade,
    required this.explanation,
    required this.words,
    required this.hints,
  });

  factory Hadith.fromJson(Map<String, dynamic> json) => Hadith(
    id: '${json['id']}',
    title: json['title'] as String? ?? '',
    text: json['text'] as String,
    attribution: json['attribution'] as String? ?? '',
    grade: json['grade'] as String? ?? '',
    explanation: json['explanation'] as String? ?? '',
    words: json['words'] as String? ?? '',
    hints: (json['hints'] as List<dynamic>? ?? const []).cast<String>(),
  );

  final String id;
  final String title;
  final String text;
  final String attribution;
  final String grade;
  final String explanation;

  /// Glosses for difficult words, or empty.
  final String words;
  final List<String> hints;
}

/// Where the collection came from, shown beside every hadith.
class HadithCollection {
  const HadithCollection(this.source, this.items);
  final String source;
  final List<Hadith> items;

  /// The same hadith for everyone on a given date, never repeating in a cycle.
  int indexFor(DateTime day) {
    final number = DateTime.utc(
      day.year,
      day.month,
      day.day,
    ).difference(DateTime.utc(2026)).inDays;
    return number % items.length;
  }
}

/// Reads the bundled collection off the UI thread.
Future<HadithCollection> loadHadiths() async {
  final data = await rootBundle.load('assets/data/hadith.json.gz');
  return compute(parseHadiths, data.buffer.asUint8List());
}

/// Unpacks the collection built by tool/build_hadiths.py.
HadithCollection parseHadiths(Uint8List packed) {
  final json =
      jsonDecode(utf8.decode(gzip.decode(packed))) as Map<String, dynamic>;
  return HadithCollection(json['source'] as String, [
    for (final item in json['items'] as List<dynamic>)
      Hadith.fromJson(item as Map<String, dynamic>),
  ]);
}
