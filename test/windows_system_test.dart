import 'dart:async';
import 'dart:io';

import 'package:aqim/data/models.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _Speaker implements AdhanSpeaker {
  final heard = <Uri>[];
  Completer<void>? _sounding;
  bool likes = true;
  String? cannotPlay;

  @override
  Future<void> play(Uri sound) {
    heard.add(sound);
    if (sound.path.endsWith('${cannotPlay ?? '?'}')) throw Exception('broken');
    return (_sounding = Completer()).future;
  }

  @override
  Future<void> stop() async => _sounding?.complete();
  @override
  Future<bool> accepts(Uri sound) async => likes;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  const channel = MethodChannel('aqim/desktop');
  final messenger =
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;
  late List<MethodCall> calls;
  late Directory folder;
  late _Speaker speaker;
  String? picked;

  setUp(() {
    calls = [];
    folder = Directory.systemTemp.createTempSync('windows');
    speaker = _Speaker();
    messenger.setMockMethodCallHandler(channel, (call) async {
      calls.add(call);
      return call.method == 'pickSound' ? picked : null;
    });
  });
  tearDown(() => folder.deleteSync(recursive: true));

  final start = DateTime(2027, 1, 7, 12);
  String at(Map<int, Salah> minutes) => [
    for (final MapEntry(key: minute, value: salah) in minutes.entries)
      '${start.add(Duration(minutes: minute)).millisecondsSinceEpoch ~/ 1000}'
          ':${salah.index}',
  ].join(',');

  testWidgets('calls each prayer once, on time', (tester) async {
    SharedPreferences.setMockInitialValues({});
    var now = start;
    final system = WindowsSystem(
      await SharedPreferences.getInstance(),
      speaker: speaker,
      clock: () => now,
      folder: () async => folder,
    );
    Future<void> pass(Duration time) async {
      now = now.add(time);
      await tester.pump(const Duration(seconds: 1));
      await tester.pump();
    }

    await system.schedule(
      at({-5: Salah.dhuhr, 3: Salah.asr, 60: Salah.maghrib}),
      const Settings(),
      0,
    );
    await pass(const Duration(minutes: 2, seconds: 59));
    expect(speaker.heard, isEmpty);
    await pass(const Duration(seconds: 1));
    expect(system.calling.value, Salah.asr);
    expect(speaker.heard, hasLength(1));
    expect(speaker.heard.single.path, endsWith('assets/audio/adhan.ogg'));
    final note = calls.firstWhere((c) => c.method == 'notify');
    expect((note.arguments as Map)['title'], contains('العصر'));

    // The tray menu stops it.
    await messenger.handlePlatformMessage(
      channel.name,
      channel.codec.encodeMethodCall(const MethodCall('stopAdhan')),
      (_) {},
    );
    await tester.pump();
    expect(system.calling.value, isNull);
    await pass(const Duration(seconds: 5));
    expect(speaker.heard, hasLength(1));

    // A file of the user that went bad gives way to the one in the app.
    File('${folder.path}\\adhan').writeAsStringSync('x');
    speaker
      ..heard.clear()
      ..cannotPlay = 'adhan';
    await system.schedule(at({4: Salah.asr}), const Settings(), 0);
    await pass(const Duration(minutes: 1));
    expect(speaker.heard, hasLength(2));
    expect(speaker.heard.last.path, endsWith('assets/audio/adhan.ogg'));
    await system.stopAdhan();
    await tester.pump();
    speaker.heard
      ..clear()
      ..add(Uri());
    await system.schedule(at({60: Salah.maghrib}), const Settings(), 0);

    // Asleep through maghrib: it is not called when the lid opens.
    await pass(const Duration(hours: 3));
    expect(speaker.heard, hasLength(1));
    system.dispose();
  }, timeout: const Timeout(Duration(seconds: 20)));

  test('a file of the user is kept, a broken one refused', () async {
    SharedPreferences.setMockInitialValues({});
    final system = WindowsSystem(
      await SharedPreferences.getInstance(),
      speaker: speaker,
      folder: () async => folder,
    );
    picked = (File('${folder.path}/mine.mp3')..writeAsStringSync('x')).path;
    speaker.likes = false;
    await expectLater(
      system.pickSound(fajr: true),
      throwsA(isA<PlatformException>()),
    );
    expect((await system.sounds()).fajr, isNull);
    speaker.likes = true;
    expect(await system.pickSound(fajr: true), isTrue);
    expect((await system.sounds()).fajr, 'mine.mp3');
    expect((await system.sounds()).regular, isNull);
    await system.clearSound(fajr: true);
    expect((await system.sounds()).fajr, isNull);
    system.dispose();
  });
}
