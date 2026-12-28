import 'dart:async';
import 'dart:io';

import 'package:aqim/data/windows_system.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:just_audio_media_kit/just_audio_media_kit.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Runs on a real Windows, against windows/runner/desktop.cpp and the player.
void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();
  JustAudioMediaKit.ensureInitialized(linux: false, windows: true);
  const channel = MethodChannel('aqim/desktop');

  testWidgets('starts with Windows only when asked to', (tester) async {
    final system = WindowsSystem(await SharedPreferences.getInstance());
    await system.setStartsWithWindows(on: true);
    expect(await system.startsWithWindows(), isTrue);
    await system.setStartsWithWindows(on: false);
    expect(await system.startsWithWindows(), isFalse);
    system.dispose();
  });

  testWidgets('notifies, and stays awake while reading', (tester) async {
    await channel.invokeMethod<void>('notify', {'title': 'أقم', 'text': '…'});
    await channel.invokeMethod<void>('keepAwake', {'on': true});
    await channel.invokeMethod<void>('keepAwake', {'on': false});
  });

  testWidgets('the player reads the adhan, and refuses what is no sound', (
    tester,
  ) async {
    final speaker = DeviceSpeaker();
    final adhan = File('assets/audio/adhan.ogg').absolute;
    expect(adhan.existsSync(), isTrue);
    expect(await speaker.accepts(adhan.uri), isTrue);
    final folder = Directory.systemTemp.createTempSync('أذان المسجد ');
    // Kept without its extension, as a file of the user is.
    final own = await adhan.copy('${folder.path}\\adhan');
    expect(await speaker.accepts(own.uri), isTrue);
    final broken = File('${folder.path}\\broken.mp3')
      ..writeAsStringSync('not a sound');
    expect(await speaker.accepts(broken.uri), isFalse);
  });

  testWidgets('the adhan is played to its end, unless stopped', (tester) async {
    final speaker = DeviceSpeaker();
    final adhan = File('assets/audio/adhan.ogg').absolute.uri;
    final time = Stopwatch()..start();
    await speaker.play(adhan);
    expect(time.elapsed.inSeconds, inInclusiveRange(77, 90));

    time.reset();
    Timer(const Duration(seconds: 4), speaker.stop);
    await speaker.play(adhan);
    expect(time.elapsed.inSeconds, inInclusiveRange(3, 8));
  }, timeout: const Timeout(Duration(minutes: 3)));
}
