import 'dart:async';
import 'dart:convert';

import 'package:aqim/core/icons.dart';
import 'package:aqim/data/names.dart' show epochDay;
import 'package:aqim/data/notes.dart' show unpack;
import 'package:aqim/data/providers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Words of remembrance as a book prints them.
class Dhikr {
  const Dhikr(this.text, this.times, this.note);

  factory Dhikr.fromJson(List<dynamic> row) =>
      Dhikr(row[0] as String, row[1] as int, row[2] as String);

  final String text;

  /// How often it is said.
  final int times;

  /// Its virtue and where it was related.
  final String note;
}

/// Adhkar that share a heading.
typedef DhikrSection = ({String title, List<Dhikr> items});

/// The occasions of remembrance, in the order they are shown.
enum DhikrOccasion {
  sabah(Sign.sunny, isCounted: true),
  masa(Sign.fullMoon, isCounted: true),
  after(Sign.rug, isCounted: true),
  salah(Sign.sitting),
  sleep(Sign.sleep, isCounted: true),
  wake(Sign.sunClock, isCounted: true),
  wudu(Sign.tap),
  tasbih(Sign.handBeads),
  quran(Sign.rehal),
  dua(Sign.dua),
  hajj(Sign.pilgrim),
  masjid(Sign.mosque),
  home(Sign.house),
  food(Sign.food),
  travel(Sign.travel),
  distress(Sign.distress),
  ruqyah(Sign.shield),
  sick(Sign.sick),
  rain(Sign.rain),
  misc(Sign.tulips),
  virtue(Sign.virtue);

  const DhikrOccasion(this.icon, {this.isCounted = false});
  final Sign icon;

  /// Whether it is a set said through from first to last.
  final bool isCounted;
}

class DhikrGroup {
  DhikrGroup(this.occasion, this.title, this.sections);

  factory DhikrGroup.fromJson(Map<String, dynamic> json) => DhikrGroup(
    DhikrOccasion.values.byName(json['id'] as String),
    json['title'] as String,
    [
      for (final section in json['sections'] as List<dynamic>)
        (
          title: (section as Map<String, dynamic>)['title'] as String,
          items: [
            for (final row in section['items'] as List<dynamic>)
              Dhikr.fromJson(row as List<dynamic>),
          ],
        ),
    ],
  );

  final DhikrOccasion occasion;
  final String title;
  final List<DhikrSection> sections;

  late final List<Dhikr> items = [for (final s in sections) ...s.items];
}

final adhkarProvider = FutureProvider<List<DhikrGroup>>((ref) async {
  final data = await rootBundle.load('assets/data/azkar.json.gz');
  return compute(_unpack, data.buffer.asUint8List());
});

List<DhikrGroup> _unpack(Uint8List packed) => parseAdhkar(unpack(packed));

List<DhikrGroup> parseAdhkar(String source) => [
  for (final group in jsonDecode(source) as List<dynamic>)
    DhikrGroup.fromJson(group as Map<String, dynamic>),
];

/// How often each dhikr of an occasion was said, by its place in it.
typedef Said = Map<int, int>;

/// What was said today; a new day starts from nothing.
final saidProvider = NotifierProvider.autoDispose
    .family<SaidNotifier, Said, DhikrOccasion>(SaidNotifier.new);

class SaidNotifier extends Notifier<Said> {
  SaidNotifier(this.occasion);
  final DhikrOccasion occasion;

  /// Prayers follow each other within the day, so theirs are kept less long.
  static const _untilNextPrayer = Duration(minutes: 45);

  String get _key => 'said_${occasion.name}';

  @override
  Said build() {
    final today = ref.watch(todayProvider);
    final kept = ref.watch(preferencesProvider).getStringList(_key);
    if (kept == null || kept.isEmpty) return const {};
    final at = DateTime.fromMillisecondsSinceEpoch(int.parse(kept.first));
    final isOld = occasion == DhikrOccasion.after
        ? ref.read(clockProvider)().difference(at) > _untilNextPrayer
        : epochDay(at) != epochDay(today);
    if (isOld) return const {};
    return {
      for (final entry in kept.skip(1))
        int.parse(entry.split(':').first): int.parse(entry.split(':').last),
    };
  }

  /// Counts one more; true when that completes [dhikr].
  bool say(int index, Dhikr dhikr) {
    final count = state[index] ?? 0;
    if (count >= dhikr.times) return false;
    _keep({...state, index: count + 1});
    return count + 1 == dhikr.times;
  }

  void restart() => _keep(const {});

  void _keep(Said said) {
    state = said;
    unawaited(
      ref.read(preferencesProvider).setStringList(_key, [
        '${ref.read(clockProvider)().millisecondsSinceEpoch}',
        for (final MapEntry(:key, :value) in said.entries) '$key:$value',
      ]),
    );
  }
}
