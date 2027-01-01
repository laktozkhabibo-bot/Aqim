import 'dart:convert';

import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/majlis/majlis_chat.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// A tiny stand-in for the server: one session, one member.
class _Server {
  bool isOnline = true;
  int status = 200;
  int target = 5;
  int? surah;
  final requests = <(String, String, Map<String, dynamic>)>[];

  Map<String, dynamic> get _state => {
    'code': 'ABCDEFGH',
    'name': 'ورد العائلة',
    'owner': 'me',
    'events': [
      {'n': 2, 'at': 0, 'kind': 'something_new'},
      {'n': 1, 'at': 0, 'kind': 'joined', 'by': 'me', 'name': 'سارة'},
      {
        'n': 5,
        'at': 2,
        'kind': 'cheer',
        'by': 'x',
        'name': 'أحمد',
        'to': 'me',
        'toName': 'سارة',
        'phrase': 1,
      },
    ],
    'chat': [
      {
        'n': 3,
        'at': 1,
        'by': 'me',
        'text': 'السلام عليكم @الجميع',
        'to': ['all'],
      },
      {'n': 4, 'at': 3, 'by': 'gone', 'text': 'x', 'to': <String>[]},
    ],
    'serverTime': 0,
    'members': [
      {
        'id': 'me',
        'name': 'سارة',
        'hidden': false,
        'joinedAt': 0,
        'target': target,
        'surah': surah,
        'total': 0,
        'days': <String, dynamic>{},
        'reading': null,
        'seenAt': 0,
      },
    ],
  };

  Future<http.Response> answer(http.Request request) async {
    if (!isOnline) throw http.ClientException('offline');
    final body = request.body.isEmpty
        ? <String, dynamic>{}
        : jsonDecode(request.body) as Map<String, dynamic>;
    final path = request.url.path.replaceFirst('/v1/sessions', '');
    requests.add((request.method, path, body));
    if (request.method == 'PATCH') {
      target = body['target'] as int;
      surah = (body['surah'] as Map<String, dynamic>?)?['number'] as int?;
    }
    final reply = status == 200
        ? {..._state, 'id': 'me', 'token': 'secret'}
        : {'error': 'not_member'};
    return http.Response.bytes(utf8.encode(jsonEncode(reply)), status);
  }

  List<Map<String, dynamic>> get reads => [
    for (final (_, path, body) in requests)
      if (path.endsWith('/read')) body,
  ];
}

void main() {
  late _Server server;
  late ProviderContainer container;

  setUp(() async {
    WidgetsFlutterBinding.ensureInitialized();
    server = _Server();
    SharedPreferences.setMockInitialValues({});
    final preferences = await SharedPreferences.getInstance();
    container = ProviderContainer.test(
      overrides: [
        preferencesProvider.overrideWithValue(preferences),
        clockProvider.overrideWithValue(() => DateTime(2027, 1, 7, 13)),
        majlisApiProvider.overrideWithValue(
          MajlisApi(MockClient(server.answer)),
        ),
      ],
    );
  });

  MajalisNotifier notifier() => container.read(majalisProvider.notifier);
  Seat seat() => container.read(majalisProvider).seats.single;
  Future<void> join() =>
      notifier().join('ABCDEFGH', nick: 'سارة', isHidden: false);

  test('pages read today before joining are carried in', () async {
    container.read(readingProvider.notifier).markRead(7);
    await join();
    expect(await notifier().refresh('ABCDEFGH'), isNull);
    expect(server.reads.single, {
      'day': '2027-01-07',
      'pages': [7],
      'undo': <int>[],
    });
    expect(seat().unsent, isEmpty);
  });

  test('pages read offline wait, survive a restart, then arrive', () async {
    await join();
    server.isOnline = false;
    notifier()
      ..pageRead(10)
      ..pageRead(11)
      ..takeBack(11);
    expect(await notifier().refresh('ABCDEFGH'), MajlisProblem.offline);
    container.invalidate(majalisProvider);
    expect(seat().unsent, {
      '2027-01-07': {10: true, 11: false},
    });
    server.isOnline = true;
    expect(await notifier().refresh('ABCDEFGH'), isNull);
    expect(server.reads.single['pages'], [10]);
    expect(server.reads.single['undo'], [11]);
    expect(seat().unsent, isEmpty);
  });

  test('a new wird target reaches the session', () async {
    await join();
    container.read(readingProvider.notifier).setTarget(20);
    await notifier().refresh('ABCDEFGH');
    expect(server.target, 20);
  });

  test(
    'a surah as the wird reaches the session, and so does leaving it',
    () async {
      await join();
      final reading = container.read(readingProvider.notifier)
        ..setSurah(const SurahWird(67, 562, 564));
      await notifier().refresh('ABCDEFGH');
      expect((server.target, server.surah), (3, 67));
      reading.setTarget(3);
      await notifier().refresh('ABCDEFGH');
      expect((server.target, server.surah), (3, null));
    },
  );

  test('names after @ are the members they call, the longest first', () {
    Member member(String id, String name) => Member.fromJson({
      'id': id,
      'name': name,
      'hidden': true,
      'joinedAt': 0,
    });
    final members = [member('1', 'عبد'), member('2', 'عبد الله')];
    expect(calledIn('@عبد الله كيف حالك؟', members), ['2']);
    expect(calledIn('@عبد و@عبد الله', members), unorderedEquals(['1', '2']));
    expect(calledIn('يا @الجميع', members), [Message.everyone]);
    expect(calledIn('عبد الله', members), isEmpty);
  });

  test('days away count from the last reading, or from joining', () {
    final today = DateTime(2027, 1, 7, 13);
    Member member(Map<String, int> days) => Member.fromJson({
      'id': 'x',
      'name': 'خالد',
      'hidden': false,
      'joinedAt': DateTime(2027, 1, 3).millisecondsSinceEpoch,
      'target': 5,
      'surah': null,
      'total': 0,
      'days': days,
      'reading': null,
    });
    final day = epochDay(today);
    expect(member({}).daysAway(today), 4);
    expect(member({'${day - 2}': 1, '${day - 1}': 0}).daysAway(today), 2);
    expect(member({'$day': 1}).daysAway(today), 0);
  });

  test(
    'the chat joins messages and kind words, and leaves other events',
    () async {
      await join();
      final majlis = container.read(majalisProvider).live['ABCDEFGH']!;
      expect(majlis.chat.map((m) => m.text), [
        'السلام عليكم @الجميع',
        '@سارة بارك الله فيك',
      ]);
      expect(majlis.chat.first.calls('me'), isFalse);
      expect(majlis.chat.last.calls('me'), isTrue);
    },
  );

  test('a member removed by the owner loses the seat here too', () async {
    await join();
    server.status = 401;
    expect(await notifier().refresh('ABCDEFGH'), MajlisProblem.notMember);
    expect(container.read(majalisProvider).seats, isEmpty);
  });

  test('leaving offline keeps the seat, so nothing is left behind', () async {
    await join();
    server.isOnline = false;
    expect(await notifier().leave('ABCDEFGH'), MajlisProblem.offline);
    expect(container.read(majalisProvider).seats, hasLength(1));
  });

  test(
    'this phone keeps one number, and sends it with what it writes',
    () async {
      SharedPreferences.setMockInitialValues({});
      final preferences = await SharedPreferences.getInstance();
      String? phone() => ProviderContainer.test(
        overrides: [preferencesProvider.overrideWithValue(preferences)],
      ).read(majlisApiProvider).phone;
      final first = phone();
      expect(first, matches(RegExp(r'^[0-9a-f]{32}$')));
      expect(phone(), first);

      final api = MajlisApi(MockClient(server.answer), first);
      await api.call('POST', '/ABCDEFGH/say', 'me.secret', {'text': 'x'});
      expect(server.requests.single.$3, {'text': 'x', 'phone': first});
    },
  );

  test('blocking, reporting and barring reach the server', () async {
    await join();
    server.requests.clear();
    expect(await notifier().block('ABCDEFGH', 'x', on: true), isNull);
    expect(await notifier().reportMember('ABCDEFGH', 'x', 2), isNull);
    await notifier().reportMember('ABCDEFGH', 'x', 0, message: 4);
    await notifier().removeMember('ABCDEFGH', 'x', bar: true);
    expect(server.requests.map((r) => (r.$2, r.$3.toString())), [
      ('/ABCDEFGH/block', '{id: x, on: true}'),
      ('/ABCDEFGH/report', '{id: x, reason: 2}'),
      ('/ABCDEFGH/report', '{id: x, n: 4, reason: 0}'),
      ('/ABCDEFGH/remove', '{id: x, bar: true}'),
    ]);
  });
}
