import 'dart:async';
import 'dart:convert';

import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// What a bookmark is for.
enum MarkKind {
  reading('تلاوة'),
  memorising('حفظ'),
  review('مراجعة');

  const MarkKind(this.label);
  final String label;
}

@immutable
class Mark {
  const Mark(this.ayah, this.kind);
  final int ayah;
  final MarkKind kind;
}

/// A wird that is one surah, read whole every day.
@immutable
class SurahWird {
  const SurahWird(this.number, this.from, this.upTo);
  factory SurahWird.fromJson(Map<String, dynamic> json) => SurahWird(
    json['number'] as int,
    json['from'] as int,
    json['upTo'] as int,
  );
  final int number;

  /// Its first and last page.
  final int from;
  final int upTo;

  int get pages => upTo - from + 1;
  Map<String, int> toJson() => {'number': number, 'from': from, 'upTo': upTo};
}

/// "2027-01-05", in the phone's own time zone.
String dayKey(DateTime day) =>
    '${day.year}-${'${day.month}'.padLeft(2, '0')}-'
    '${'${day.day}'.padLeft(2, '0')}';

/// Where the reader stands: last page, bookmarks, daily wird and khatma.
@immutable
class Reading {
  const Reading({
    this.lastPage = 1,
    this.target = 5,
    this.surah,
    this.wirdPage,
    this.hasChosen = false,
    this.marks = const [],
    this.days = const {},
    this.khatma = const {},
    this.khatmas = 0,
    this.nightPaper = false,
    this.isOrnate = false,
    this.isCream = false,
  });

  factory Reading.fromJson(Map<String, dynamic> json) => Reading(
    lastPage: json['lastPage'] as int,
    target: json['target'] as int,
    surah: switch (json['surah']) {
      final Map<String, dynamic> surah => SurahWird.fromJson(surah),
      _ => null,
    },
    wirdPage: json['wirdPage'] as int?,
    hasChosen: json['hasChosen'] as bool? ?? false,
    marks: [
      for (final row in json['marks'] as List<dynamic>)
        Mark(
          (row as List<dynamic>)[0] as int,
          MarkKind.values.byName(row[1] as String),
        ),
    ],
    days: {
      for (final entry in (json['days'] as Map<String, dynamic>).entries)
        entry.key: (entry.value as List<dynamic>).cast<int>().toSet(),
    },
    khatma: (json['khatma'] as List<dynamic>).cast<int>().toSet(),
    khatmas: json['khatmas'] as int,
    nightPaper: json['nightPaper'] as bool,
    isOrnate: json['ornate'] as bool? ?? false,
    isCream: json['cream'] as bool? ?? false,
  );

  final int lastPage;

  /// Pages a day; for a surah, as many as it has.
  final int target;

  /// The surah chosen as the wird, or null for pages of any kind.
  final SurahWird? surah;

  /// Where the wird stopped, when it was read from a session.
  final int? wirdPage;

  /// Whether the reader picked a wird, rather than being given one.
  final bool hasChosen;

  /// Newest first.
  final List<Mark> marks;

  /// Pages read on each day, by [dayKey].
  final Map<String, Set<int>> days;

  /// Pages read since the current khatma began.
  final Set<int> khatma;

  /// Khatmas completed.
  final int khatmas;
  final bool nightPaper;

  /// Framed surah names and dark ayah numbers, as in older prints.
  final bool isOrnate;

  /// Cream paper by day instead of white.
  final bool isCream;

  /// Pages of the wird read on [day].
  int readOn(DateTime day) {
    final pages = days[dayKey(day)] ?? const <int>{};
    final surah = this.surah;
    if (surah == null) return pages.length;
    return pages.where((p) => p >= surah.from && p <= surah.upTo).length;
  }

  bool isDoneOn(DateTime day) => readOn(day) >= target;

  /// The page to open for the rest of today's wird.
  int wirdStart(DateTime today) {
    final surah = this.surah;
    if (surah == null) return wirdPage ?? lastPage;
    for (var page = surah.from; page <= surah.upTo; page++) {
      if (!isRead(page, today)) return page;
    }
    return surah.from;
  }

  bool isRead(int page, DateTime day) =>
      days[dayKey(day)]?.contains(page) ?? false;

  /// Days in a row with the wird done; today counts once it is done.
  int streak(DateTime today) {
    var day = DateTime(today.year, today.month, today.day);
    if (readOn(day) < target) day = _dayBefore(day);
    var count = 0;
    while (readOn(day) >= target) {
      count++;
      day = _dayBefore(day);
    }
    return count;
  }

  static DateTime _dayBefore(DateTime day) =>
      DateTime(day.year, day.month, day.day - 1);

  Reading copyWith({
    int? lastPage,
    int? target,
    SurahWird? Function()? surah,
    int? wirdPage,
    bool? hasChosen,
    List<Mark>? marks,
    Map<String, Set<int>>? days,
    Set<int>? khatma,
    int? khatmas,
    bool? nightPaper,
    bool? isOrnate,
    bool? isCream,
  }) => Reading(
    lastPage: lastPage ?? this.lastPage,
    target: target ?? this.target,
    surah: surah == null ? this.surah : surah(),
    wirdPage: wirdPage ?? this.wirdPage,
    hasChosen: hasChosen ?? this.hasChosen,
    marks: marks ?? this.marks,
    days: days ?? this.days,
    khatma: khatma ?? this.khatma,
    khatmas: khatmas ?? this.khatmas,
    nightPaper: nightPaper ?? this.nightPaper,
    isOrnate: isOrnate ?? this.isOrnate,
    isCream: isCream ?? this.isCream,
  );

  Map<String, dynamic> toJson() => {
    'lastPage': lastPage,
    'target': target,
    'surah': surah?.toJson(),
    'wirdPage': wirdPage,
    'hasChosen': hasChosen,
    'marks': [
      for (final mark in marks) [mark.ayah, mark.kind.name],
    ],
    'days': {for (final e in days.entries) e.key: e.value.toList()},
    'khatma': khatma.toList(),
    'khatmas': khatmas,
    'nightPaper': nightPaper,
    'ornate': isOrnate,
    'cream': isCream,
  };
}

final readingProvider = NotifierProvider<ReadingNotifier, Reading>(
  ReadingNotifier.new,
);

/// What counting a page led to.
enum PageOutcome { nothingNew, counted, wirdDone, khatmaDone }

/// Owns the reading record; every change is saved at once.
class ReadingNotifier extends Notifier<Reading> {
  static const _key = 'reading';
  static const _daysKept = 400;

  @override
  Reading build() {
    final saved = ref.watch(preferencesProvider).getString(_key);
    if (saved == null) return const Reading();
    try {
      return Reading.fromJson(jsonDecode(saved) as Map<String, dynamic>);
    } on Object catch (error) {
      debugPrint('Stored reading unreadable, starting fresh: $error');
      return const Reading();
    }
  }

  void _save(Reading next) {
    state = next;
    unawaited(
      ref.read(preferencesProvider).setString(_key, jsonEncode(next.toJson())),
    );
  }

  void open(int page) => _save(state.copyWith(lastPage: page));

  /// The wird is [pages] of the reader's choosing every day.
  void setTarget(int pages) =>
      _save(state.copyWith(target: pages, surah: () => null, hasChosen: true));

  /// The wird is this surah every day.
  void setSurah(SurahWird surah) => _save(
    state.copyWith(target: surah.pages, surah: () => surah, hasChosen: true),
  );

  /// Remembers where the wird goes on after [page].
  void wirdReached(int page) =>
      _save(state.copyWith(wirdPage: page % mushafPages + 1));

  void setStyle({bool? isOrnate, bool? isCream}) =>
      _save(state.copyWith(isOrnate: isOrnate, isCream: isCream));

  void setNightPaper({required bool on}) =>
      _save(state.copyWith(nightPaper: on));

  /// Adds the mark, or changes the kind of the one already on [ayah].
  void mark(int ayah, MarkKind kind) => _save(
    state.copyWith(
      marks: [Mark(ayah, kind), ...state.marks.where((m) => m.ayah != ayah)],
    ),
  );

  void unmark(int ayah) => _save(
    state.copyWith(marks: [...state.marks.where((m) => m.ayah != ayah)]),
  );

  /// Counts [page] for today, once.
  PageOutcome markRead(int page) {
    final today = ref.read(clockProvider)();
    if (state.isRead(page, today)) return PageOutcome.nothingNew;
    final wasDone = state.isDoneOn(today);
    final oldest = dayKey(
      DateTime(today.year, today.month, today.day - _daysKept),
    );
    final khatma = {...state.khatma, page};
    final finished = khatma.length == mushafPages;
    _save(
      state.copyWith(
        days: {
          for (final entry in state.days.entries)
            if (entry.key.compareTo(oldest) >= 0) entry.key: entry.value,
          dayKey(today): {...?state.days[dayKey(today)], page},
        },
        khatma: finished ? const {} : khatma,
        khatmas: state.khatmas + (finished ? 1 : 0),
      ),
    );
    if (finished) return PageOutcome.khatmaDone;
    return !wasDone && state.isDoneOn(today)
        ? PageOutcome.wirdDone
        : PageOutcome.counted;
  }

  /// Takes back a page counted by mistake today.
  void unmarkRead(int page) {
    final today = dayKey(ref.read(clockProvider)());
    _save(
      state.copyWith(
        days: {
          ...state.days,
          today: {...?state.days[today]}..remove(page),
        },
        khatma: {...state.khatma}..remove(page),
      ),
    );
  }

  void restartKhatma() => _save(state.copyWith(khatma: const {}));
}
