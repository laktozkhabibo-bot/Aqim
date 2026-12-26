import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:aqim/data/reading.dart';
import 'package:aqim/data/names.dart' show epochDay;
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/http.dart' as http;

/// Encouragements a member can send. The server stores only the position, so
/// the order must never change; Friends.kt has the same list.
const cheerPhrases = [
  'تقبّل الله منك',
  'بارك الله فيك',
  'زادك الله نورًا',
  'ثبّتك الله',
  'نفتقدك في الجلسة',
  'هلمّ نتمّ وردنا معًا',
  'أعانك الله على وردك',
  'عد إلينا، حفظك الله',
  'تعاونّا على البر والتقوى',
];

/// One reader as the session shows them. Hidden members have no numbers.
@immutable
class Member {
  const Member({
    required this.id,
    required this.name,
    required this.isHidden,
    required this.target,
    required this.total,
    required this.days,
    required this.readingPage,
    required this.joinedDay,
    this.surah,
  });

  factory Member.fromJson(Map<String, dynamic> json) => Member(
    id: json['id'] as String,
    name: json['name'] as String,
    isHidden: json['hidden'] as bool,
    target: json['target'] as int?,
    total: json['total'] as int? ?? 0,
    days: {
      for (final day
          in (json['days'] as Map<String, dynamic>? ?? const {}).entries)
        int.parse(day.key): day.value as int,
    },
    readingPage: json['reading'] as int?,
    joinedDay: epochDay(
      DateTime.fromMillisecondsSinceEpoch(json['joinedAt'] as int),
    ),
    surah: json['surah'] as int?,
  );

  final String id;
  final String name;
  final bool isHidden;

  /// Null when the member hides their reading from me.
  final int? target;
  final int total;

  /// Pages read, by [epochDay].
  final Map<int, int> days;

  /// The page open right now, if any.
  final int? readingPage;

  /// The [epochDay] they joined on.
  final int joinedDay;

  /// The surah that is their daily wird, or null for pages of any kind.
  final int? surah;

  int readOn(DateTime day) => days[epochDay(day)] ?? 0;

  bool finishedOn(DateTime day) => target != null && readOn(day) >= target!;

  /// Whole days since they last read; 0 or 1 is nothing to ask about.
  int daysAway(DateTime today) {
    if (target == null) return 0;
    var last = joinedDay;
    for (final day in days.entries) {
      if (day.value > 0 && day.key > last) last = day.key;
    }
    return epochDay(today) - last;
  }

  /// Days in a row with the wird done; today counts once it is done.
  int streak(DateTime today) {
    final goal = target;
    if (goal == null) return 0;
    var day = epochDay(today);
    if ((days[day] ?? 0) < goal) day--;
    var count = 0;
    while ((days[day] ?? 0) >= goal) {
      count++;
      day--;
    }
    return count;
  }
}

enum NewsKind { joined, read, goal, cheer }

/// One line of the session's feed.
@immutable
class News {
  const News({
    required this.kind,
    required this.at,
    this.by,
    this.name,
    this.toName,
    this.from,
    this.upTo,
    this.count,
    this.phrase,
  });

  /// Null for a kind this version does not know.
  static News? tryParse(Map<String, dynamic> json) {
    final kind = NewsKind.values.asNameMap()[json['kind']];
    if (kind == null) return null;
    return News(
      kind: kind,
      at: DateTime.fromMillisecondsSinceEpoch(json['at'] as int),
      by: json['by'] as String?,
      name: json['name'] as String?,
      toName: json['toName'] as String?,
      from: json['from'] as int?,
      upTo: json['upTo'] as int?,
      count: json['count'] as int?,
      phrase: json['phrase'] as int?,
    );
  }

  final NewsKind kind;
  final DateTime at;
  final String? by;
  final String? name;
  final String? toName;
  final int? from;
  final int? upTo;
  final int? count;
  final int? phrase;
}

/// Everything a session shows at one moment.
@immutable
class Majlis {
  const Majlis({
    required this.code,
    required this.name,
    required this.owner,
    required this.news,
    required this.members,
    required this.serverTime,
  });

  factory Majlis.fromJson(Map<String, dynamic> json) => Majlis(
    code: json['code'] as String,
    name: json['name'] as String,
    owner: json['owner'] as String,
    news: [
      for (final row
          in (json['events'] as List<dynamic>).cast<Map<String, dynamic>>())
        ?News.tryParse(row),
    ],
    members: [
      for (final row
          in (json['members'] as List<dynamic>).cast<Map<String, dynamic>>())
        Member.fromJson(row),
    ],
    serverTime: DateTime.fromMillisecondsSinceEpoch(json['serverTime'] as int),
  );

  final String code;
  final String name;
  final String owner;

  /// Newest first.
  final List<News> news;
  final List<Member> members;
  final DateTime serverTime;

  Member? member(String? id) => members.where((m) => m.id == id).firstOrNull;
}

/// Why the server or the network refused.
enum MajlisProblem {
  offline('لا اتصال بالإنترنت الآن. حاول بعد قليل.'),
  noSession('لا جلسة بهذا الرمز. راجع الرمز مع من أرسله.'),
  notMember('لم تعد عضوًا في هذه الجلسة.'),
  full('اكتملت الجلسة، وأقصى عدد فيها 50.'),
  slowDown('مهلًا، حاول بعد دقيقة.'),
  badName('اكتب اسمًا أقصر.'),
  other('تعذّر ذلك الآن. حاول بعد قليل.');

  const MajlisProblem(this.message);
  final String message;

  static MajlisProblem fromCode(Object? code) => switch (code) {
    'no_session' => noSession,
    'not_member' => notMember,
    'full' => full,
    'slow_down' => slowDown,
    'bad_name' => badName,
    _ => other,
  };
}

class MajlisException implements Exception {
  const MajlisException(this.problem);
  final MajlisProblem problem;

  @override
  String toString() => 'MajlisException(${problem.name})';
}

/// A wird as the server keeps it.
Map<String, Object?> wirdOf(Reading reading) => {
  'target': reading.target,
  'surah': reading.surah?.toJson(),
};

typedef Joined = ({Majlis majlis, String id, String token});

/// Talks to the session server, which keeps nicknames and page numbers only.
class MajlisApi {
  MajlisApi([http.Client? client]) : _client = client ?? http.Client();

  static const _base = 'https://aqim-wird.meysarasalem.workers.dev/v1/sessions';
  static const _patience = Duration(seconds: 15);
  final http.Client _client;

  Future<Joined> create({
    required String name,
    required String nick,
    required Reading reading,
    required bool isHidden,
  }) async => _joined(
    await _send('POST', '', {
      'name': name,
      'nick': nick,
      ...wirdOf(reading),
      'hidden': isHidden,
    }),
  );

  Future<Joined> join(
    String code, {
    required String nick,
    required Reading reading,
    required bool isHidden,
  }) async => _joined(
    await _send('POST', '/$code/join', {
      'nick': nick,
      ...wirdOf(reading),
      'hidden': isHidden,
    }),
  );

  /// A call by a member; [key] is their "id.token".
  Future<Majlis> call(
    String method,
    String path,
    String key, [
    Map<String, Object?>? body,
  ]) async => Majlis.fromJson(await _send(method, path, body, key));

  Future<void> leave(String code, String key) =>
      _send('DELETE', '/$code/me', null, key);

  Joined _joined(Map<String, dynamic> json) => (
    majlis: Majlis.fromJson(json),
    id: json['id'] as String,
    token: json['token'] as String,
  );

  Future<Map<String, dynamic>> _send(
    String method,
    String path,
    Map<String, Object?>? body, [
    String? key,
  ]) async {
    final request = http.Request(method, Uri.parse('$_base$path'));
    if (key != null) request.headers['authorization'] = 'Bearer $key';
    if (body != null) {
      request
        ..headers['content-type'] = 'application/json; charset=utf-8'
        ..body = jsonEncode(body);
    }
    try {
      final response = await http.Response.fromStream(
        await _client.send(request),
      ).timeout(_patience);
      final json =
          jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, dynamic>;
      if (response.statusCode == HttpStatus.ok) return json;
      throw MajlisException(MajlisProblem.fromCode(json['error']));
    } on http.ClientException {
      throw const MajlisException(MajlisProblem.offline);
    } on IOException {
      throw const MajlisException(MajlisProblem.offline);
    } on TimeoutException {
      throw const MajlisException(MajlisProblem.offline);
    } on FormatException {
      // A captive portal or an error page answered instead of the server.
      throw const MajlisException(MajlisProblem.other);
    }
  }
}

final majlisApiProvider = Provider<MajlisApi>((ref) => MajlisApi());

/// Letters and digits the server uses in codes.
final _codeLetters = RegExp('[^A-HJ-NP-Z2-9]');

/// The code inside typed or pasted text; null when it is not complete.
String? parseCode(String text) {
  final code = text.toUpperCase().replaceAll(_codeLetters, '');
  return code.length == 8 ? code : null;
}
