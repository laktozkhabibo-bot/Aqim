import 'dart:async';
import 'dart:convert';

import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// My place in one session, kept on this phone.
@immutable
class Seat {
  const Seat({
    required this.code,
    required this.id,
    required this.token,
    required this.name,
    this.unsent = const {},
  });

  factory Seat.fromJson(Map<String, dynamic> json) => Seat(
    code: json['code'] as String,
    id: json['id'] as String,
    token: json['token'] as String,
    name: json['name'] as String,
    unsent: {
      for (final day in (json['unsent'] as Map<String, dynamic>).entries)
        day.key: {
          for (final page in (day.value as Map<String, dynamic>).entries)
            int.parse(page.key): page.value as bool,
        },
    },
  );

  final String code;
  final String id;

  /// Proves to the server that this phone holds the seat.
  final String token;

  /// The session's name, shown before the first answer arrives.
  final String name;

  /// Pages the server has not confirmed, by day: true read, false taken back.
  final Map<String, Map<int, bool>> unsent;

  String get key => '$id.$token';

  Seat withUnsent(Map<String, Map<int, bool>> unsent) =>
      Seat(code: code, id: id, token: token, name: name, unsent: unsent);

  Map<String, dynamic> toJson() => {
    'code': code,
    'id': id,
    'token': token,
    'name': name,
    'unsent': {
      for (final day in unsent.entries)
        day.key: {
          for (final page in day.value.entries) '${page.key}': page.value,
        },
    },
  };
}

@immutable
class Majalis {
  const Majalis({this.seats = const [], this.live = const {}});
  final List<Seat> seats;

  /// The last answer for each session, by code.
  final Map<String, Majlis> live;

  Seat? seat(String code) => seats.where((s) => s.code == code).firstOrNull;
}

final majalisProvider = NotifierProvider<MajalisNotifier, Majalis>(
  MajalisNotifier.new,
);

/// Owns my sessions. Reading is saved here first and sent when possible, so
/// pages read offline still arrive.
class MajalisNotifier extends Notifier<Majalis> {
  static const _key = 'majalis';
  static const _settle = Duration(milliseconds: 1500);

  /// The server refuses reading older than this.
  static const _oldestDays = 7;

  Timer? _soon;
  int? _openPage;
  final _sending = <String>{};

  @override
  Majalis build() {
    ref.onDispose(() => _soon?.cancel());
    final saved = ref.watch(preferencesProvider).getString(_key);
    if (saved == null) return const Majalis();
    try {
      return Majalis(
        seats: [
          for (final row in jsonDecode(saved) as List<dynamic>)
            Seat.fromJson(row as Map<String, dynamic>),
        ],
      );
    } on Object catch (error) {
      debugPrint('Stored sessions unreadable, starting fresh: $error');
      return const Majalis();
    }
  }

  MajlisApi get _api => ref.read(majlisApiProvider);

  void _setSeats(List<Seat> seats) {
    state = Majalis(seats: seats, live: state.live);
    unawaited(ref.read(preferencesProvider).setString(_key, jsonEncode(seats)));
  }

  void _show(Majlis majlis) {
    if (state.seat(majlis.code) == null) return;
    state = Majalis(
      seats: state.seats,
      live: {...state.live, majlis.code: majlis},
    );
  }

  Future<String> create({
    required String name,
    required String nick,
    required bool isHidden,
  }) async => _sit(
    await _api.create(
      name: name,
      nick: nick,
      reading: ref.read(readingProvider),
      isHidden: isHidden,
    ),
  );

  /// Joining twice keeps the first seat.
  Future<String> join(
    String code, {
    required String nick,
    required bool isHidden,
  }) async {
    if (state.seat(code) != null) return code;
    return _sit(
      await _api.join(
        code,
        nick: nick,
        reading: ref.read(readingProvider),
        isHidden: isHidden,
      ),
    );
  }

  String _sit(Joined joined) {
    final majlis = joined.majlis;
    final today = dayKey(ref.read(clockProvider)());
    final already = ref.read(readingProvider).days[today] ?? const {};
    _setSeats([
      Seat(
        code: majlis.code,
        id: joined.id,
        token: joined.token,
        name: majlis.name,
        // Today's wird counts here even if it was read before joining.
        unsent: already.isEmpty
            ? const {}
            : {
                today: {for (final page in already) page: true},
              },
      ),
      ...state.seats,
    ]);
    _show(majlis);
    _sendSoon();
    return majlis.code;
  }

  void pageRead(int page) => _record(page, isRead: true);
  void takeBack(int page) => _record(page, isRead: false);

  void _record(int page, {required bool isRead}) {
    if (state.seats.isEmpty) return;
    final day = dayKey(ref.read(clockProvider)());
    final oldest = _oldestDay();
    _setSeats([
      for (final seat in state.seats)
        seat.withUnsent({
          for (final entry in seat.unsent.entries)
            if (entry.key.compareTo(oldest) >= 0) entry.key: entry.value,
          day: {...?seat.unsent[day], page: isRead},
        }),
    ]);
    _sendSoon();
  }

  String _oldestDay() {
    final now = ref.read(clockProvider)();
    return dayKey(DateTime(now.year, now.month, now.day - _oldestDays));
  }

  /// Lets friends see which page is open.
  void readingAt(int page) {
    if (state.seats.isEmpty) return;
    _openPage = page;
    _sendSoon();
  }

  void wirdChanged() {
    if (state.seats.isNotEmpty) _sendSoon();
  }

  /// Gathers quick page turns and target steps into one request.
  void _sendSoon() {
    _soon?.cancel();
    _soon = Timer(_settle, () {
      final page = _openPage;
      _openPage = null;
      for (final seat in state.seats) {
        unawaited(_sync(seat.code, openPage: page));
      }
    });
  }

  /// Fetches every session once, for the list on the Quran tab.
  Future<void> refreshAll() =>
      Future.wait([for (final seat in state.seats) refresh(seat.code)]);

  /// Null when all went well.
  Future<MajlisProblem?> refresh(String code) => _sync(code);

  /// Sends what is waiting, or just asks for news, then settles my wird.
  Future<MajlisProblem?> _sync(String code, {int? openPage}) async {
    final seat = state.seat(code);
    if (seat == null) return null;
    if (!_sending.add(code)) {
      // Another request is on its way; this one's news follows it.
      if (openPage != null) _openPage ??= openPage;
      if (openPage != null || seat.unsent.isNotEmpty) _sendSoon();
      return null;
    }
    try {
      var majlis = await _sendReading(seat, openPage);
      final reading = ref.read(readingProvider);
      final me = majlis.member(seat.id);
      if (me?.target != reading.target || me?.surah != reading.surah?.number) {
        majlis = await _api.call(
          'PATCH',
          '/$code/me',
          seat.key,
          wirdOf(reading),
        );
      }
      _show(majlis);
      return null;
    } on MajlisException catch (error) {
      _dropIfGone(code, error.problem);
      return error.problem;
    } finally {
      _sending.remove(code);
    }
  }

  Future<Majlis> _sendReading(Seat seat, int? openPage) async {
    final path = '/${seat.code}/read';
    final today = dayKey(ref.read(clockProvider)());
    Majlis? answer;
    final oldest = _oldestDay();
    for (final MapEntry(key: day, value: pages) in seat.unsent.entries) {
      if (day.compareTo(oldest) < 0) continue;
      answer = await _api.call('POST', path, seat.key, {
        'day': day,
        'pages': [
          for (final page in pages.entries)
            if (page.value) page.key,
        ],
        'undo': [
          for (final page in pages.entries)
            if (!page.value) page.key,
        ],
      });
      _confirm(seat.code, day, pages);
    }
    if (openPage != null) {
      answer = await _api.call('POST', path, seat.key, {
        'day': today,
        'pages': const <int>[],
        'now': openPage,
      });
    }
    return answer ?? await _api.call('GET', '/${seat.code}', seat.key);
  }

  /// Forgets what the server confirmed, keeping changes made meanwhile.
  void _confirm(String code, String day, Map<int, bool> sent) => _setSeats([
    for (final seat in state.seats)
      if (seat.code != code)
        seat
      else
        seat.withUnsent({
          for (final entry in seat.unsent.entries)
            if (entry.key != day)
              entry.key: entry.value
            else if (_left(entry.value, sent) case final left
                when left.isNotEmpty)
              entry.key: left,
        }),
  ]);

  static Map<int, bool> _left(Map<int, bool> now, Map<int, bool> sent) => {
    for (final page in now.entries)
      if (sent[page.key] != page.value) page.key: page.value,
  };

  void _dropIfGone(String code, MajlisProblem problem) {
    if (problem == MajlisProblem.notMember ||
        problem == MajlisProblem.noSession) {
      _forget(code);
    }
  }

  void _forget(String code) {
    state = Majalis(seats: state.seats, live: {...state.live}..remove(code));
    _setSeats([...state.seats.where((s) => s.code != code)]);
  }

  /// Notes that the chat on screen was seen, so no notification repeats it.
  void sawChat(String code) {
    final at = state.live[code]?.serverTime.millisecondsSinceEpoch;
    if (at == null) return;
    unawaited(ref.read(preferencesProvider).setInt('seen_$code', at));
  }

  /// Messages from others since the chat was last open.
  int unreadIn(String code) {
    final seen = ref.read(preferencesProvider).getInt('seen_$code') ?? 0;
    final me = state.seat(code)?.id;
    return state.live[code]?.chat
            .where((m) => m.by != me && m.at.millisecondsSinceEpoch > seen)
            .length ??
        0;
  }

  /// A member's action; the answer replaces what is on screen.
  Future<MajlisProblem?> _act(
    String code,
    String method,
    String path,
    Map<String, Object?> body,
  ) async {
    final seat = state.seat(code);
    if (seat == null) return MajlisProblem.notMember;
    try {
      _show(await _api.call(method, '/$code/$path', seat.key, body));
      return null;
    } on MajlisException catch (error) {
      _dropIfGone(code, error.problem);
      return error.problem;
    }
  }

  Future<MajlisProblem?> cheer(String code, String member, int phrase) =>
      _act(code, 'POST', 'cheer', {'to': member, 'phrase': phrase});

  /// [to] holds the ids called with "@", or [Message.everyone].
  Future<MajlisProblem?> say(String code, String text, List<String> to) =>
      _act(code, 'POST', 'say', {'text': text, 'to': to});

  Future<MajlisProblem?> unsay(String code, int number) =>
      _act(code, 'POST', 'unsay', {'n': number});

  Future<MajlisProblem?> editMe(
    String code, {
    required String nick,
    required bool isHidden,
  }) => _act(code, 'PATCH', 'me', {'nick': nick, 'hidden': isHidden});

  /// With [bar], their phone cannot come back with the code.
  Future<MajlisProblem?> removeMember(
    String code,
    String member, {
    required bool bar,
  }) => _act(code, 'POST', 'remove', {'id': member, 'bar': bar});

  Future<MajlisProblem?> block(
    String code,
    String member, {
    required bool on,
  }) => _act(code, 'POST', 'block', {'id': member, 'on': on});

  /// [reason] is a place in [reportReasons].
  Future<MajlisProblem?> reportMember(
    String code,
    String member,
    int reason, {
    int? message,
  }) => _act(code, 'POST', 'report', {
    'id': member,
    'n': ?message,
    'reason': reason,
  });

  /// Leaves and erases my data there. Needs a connection, so that nothing of
  /// mine is left behind unnoticed.
  Future<MajlisProblem?> leave(String code) async {
    final seat = state.seat(code);
    if (seat == null) return null;
    try {
      await _api.leave(code, seat.key);
    } on MajlisException catch (error) {
      if (error.problem != MajlisProblem.notMember &&
          error.problem != MajlisProblem.noSession) {
        return error.problem;
      }
    }
    _forget(code);
    return null;
  }
}
