import 'dart:io';

import 'package:aqim/data/downloads.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/recitation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'recitation_fakes.dart';

class _Files extends CachingAssetBundle {
  @override
  Future<ByteData> load(String key) async =>
      ByteData.sublistView(File(key).readAsBytesSync());
}

final _mushaf = Mushaf.parse(
  File('assets/quran/mushaf.json').readAsStringSync(),
);
const _times =
    '[{"ayah":0,"start_time":0},{"ayah":1,"start_time":4000},'
    '{"ayah":2,"start_time":9000}]';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late Directory root;
  late FakePlayer player;
  late FakeCourier courier;
  late RecitationStore store;
  late List<Uri> requests;
  late ProviderContainer container;

  setUp(() async {
    root = Directory.systemTemp.createTempSync('recitation');
    player = FakePlayer();
    courier = FakeCourier();
    requests = [];
    store = RecitationStore(
      root: () async => root,
      assets: _Files(),
      client: MockClient((request) async {
        requests.add(request.url);
        return http.Response(
          _times,
          200,
          headers: {'content-length': '80000000'},
        );
      }),
    );
    SharedPreferences.setMockInitialValues({});
    final preferences = await SharedPreferences.getInstance();
    container = ProviderContainer.test(
      overrides: [
        preferencesProvider.overrideWithValue(preferences),
        mushafProvider.overrideWith((ref) => _mushaf),
        recitationPlayerProvider.overrideWithValue(player),
        recitationStoreProvider.overrideWithValue(store),
        courierProvider.overrideWithValue(courier),
      ],
    );
  });
  tearDown(() => root.deleteSync(recursive: true));

  void keep(int reciter, int surah) =>
      File('${root.path}/recitations/$reciter/${'$surah'.padLeft(3, '0')}.mp3')
        ..createSync(recursive: true)
        ..writeAsBytesSync([1, 2, 3]);

  test(
    'many reciters come with the app, Maher al-Muaiqly the default',
    () async {
      final reciters = await store.reciters();
      expect(reciters.length, greaterThan(150));
      final maher = reciters.singleWhere((r) => r.isDefault);
      expect(maher.name, 'ماهر المعيقلي');
      expect(maher.style, 'مرتل');
      expect('${maher.urlOf(7)}', endsWith('/007.mp3'));
      expect(reciters.map((r) => r.id).toSet().length, reciters.length);
    },
  );

  test('his times cover every ayah in order', () async {
    final maher = (await store.reciters()).singleWhere((r) => r.isDefault);
    for (final surah in _mushaf.surahs) {
      final times = await store.times(maher, surah.number);
      var before = Duration.zero;
      for (var ayah = 2; ayah <= surah.ayahCount; ayah++) {
        final start = times.startOf(ayah);
        expect(start, greaterThan(before), reason: '${surah.number}:$ayah');
        expect(times.ayahAt(start), ayah);
        before = start;
      }
      expect(times.startOf(surah.ayahCount + 1), Duration.zero);
    }
    expect(requests, isEmpty);
  });

  test('the computer has him inside, a phone fetches him', () async {
    final maher = (await store.reciters()).singleWhere((r) => r.isDefault);
    expect(store.isInside(maher), isFalse);
    expect('${await store.source(maher, 2)}', '${maher.urlOf(2)}');
    keep(maher.id, 2);
    expect((await store.source(maher, 2)).path, endsWith('/002.mp3'));
    expect(await store.estimate(maher), 709000000);

    final computer = RecitationStore(
      root: () async => root,
      assets: _Files(),
      hasDefaultInside: true,
    );
    expect(computer.isInside(maher), isTrue);
    expect((await computer.source(maher, 2)).path, endsWith('/002.ogg'));
  });

  test('a surah starts at its basmalah, which is no ayah', () {
    final times = AyahTimes.parse(_times);
    expect(times.startOf(1), Duration.zero);
    expect(times.ayahAt(Duration.zero), isNull);
    expect(times.ayahAt(const Duration(seconds: 4)), 1);
    expect(times.ayahAt(const Duration(hours: 1)), 2);
  });

  test('a surah on the device is preferred to the site', () async {
    final other = (await store.reciters()).firstWhere((r) => !r.isDefault);
    keep(other.id, 2);
    expect((await store.source(other, 1)).scheme, 'https');
    expect((await store.source(other, 2)).scheme, 'file');
    await store.times(other, 1);
    await store.times(other, 1);
    expect(requests, hasLength(1), reason: 'the times are kept');
  });

  test('recites from an ayah and follows it', () async {
    final notifier = container.read(recitalProvider.notifier);
    // Al-Baqarah 5.
    await notifier.play(12);
    final maher = container.read(recitalProvider)!.reciter;
    final times = await store.times(maher, 2);
    final start = times.startOf(5).inMilliseconds;
    expect(player.calls, ['open 1 $start', 'play']);
    expect(player.tracks, hasLength(114));

    player.at(1, start + 10);
    expect(container.read(recitalProvider)!.ayah, 12);
    await notifier.skip(1);
    expect(player.calls.last, 'seek 1 ${times.startOf(6).inMilliseconds}');

    // Into the next surah: its basmalah first, then its first ayah.
    player.at(2, 0);
    await pumpEventQueue();
    player.at(2, 10);
    expect(container.read(recitalProvider)!.surah, 3);
    expect(container.read(recitalProvider)!.ayah, isNull);
    await notifier.skip(-1);
    expect(
      player.calls.last,
      'seek 1 ${times.startOf(286).inMilliseconds}',
      reason: 'back over the edge of the surah',
    );

    player.at(113, 1, isOver: true);
    expect(container.read(recitalProvider), isNull);
  });

  test('a lost connection says so and can be tried again', () async {
    final notifier = container.read(recitalProvider.notifier);
    player.refuses = true;
    await notifier.play(8);
    expect(container.read(recitalProvider)!.problem, isNotNull);
    player.refuses = false;
    await notifier.toggle();
    expect(player.calls, ['open 1 0', 'play']);
    player.at(1, 100000);
    expect(container.read(recitalProvider)!.problem, isNull);
    player.broken.add('gone');
    expect(container.read(recitalProvider)!.isPlaying, isFalse);
    expect(container.read(recitalProvider)!.problem, isNotNull);
  });

  test('only what is missing is fetched, and deleting frees it', () async {
    final other = (await store.reciters()).firstWhere((r) => !r.isDefault);
    keep(other.id, 1);
    keep(other.id, 114);
    container.listen(downloadsProvider, (_, _) {});
    final downloads = container.read(downloadsProvider.notifier);
    Shelf? shelf() => container.read(downloadsProvider)[other.id];
    Future<void> until(bool Function() ready) async {
      for (var i = 0; i < 200 && !ready(); i++) {
        await Future<void>.delayed(const Duration(milliseconds: 20));
      }
    }

    await until(() => shelf() != null);
    expect(shelf()!.surahs, 2);
    expect(shelf()!.bytes, 6);

    await downloads.download(other);
    expect(courier.asked, [for (var s = 2; s < 114; s++) s]);
    expect(shelf()!.isLoading, isTrue);

    for (var surah = 2; surah < 114; surah++) {
      keep(other.id, surah);
    }
    courier.onTheWay = 0;
    courier.arrived.add(other.id);
    await until(() => shelf()!.isWhole && !shelf()!.isLoading);
    expect(shelf()!.isWhole, isTrue);
    expect(shelf()!.isLoading, isFalse);

    await downloads.delete(other.id);
    expect(shelf(), isNull);
    expect((await store.kept(other.id)).surahs, isEmpty);
    // The size is known; that of a reciter the site added is worked out.
    expect(await store.estimate(other), 725000000);
    final added = Reciter(
      id: 99999,
      name: other.name,
      style: other.style,
      folder: other.folder,
    );
    expect(await store.estimate(added), 1000000000);
  });
}
