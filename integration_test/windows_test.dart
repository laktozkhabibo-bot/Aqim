import 'dart:async';
import 'dart:io';

import 'package:aqim/data/providers.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:just_audio_media_kit/just_audio_media_kit.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../test/still_pages.dart';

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

  testWidgets('the mushaf turns without a tremble', (tester) async {
    final preferences = await SharedPreferences.getInstance();
    await tester.pumpWidget(
      ProviderScope(
        overrides: [preferencesProvider.overrideWithValue(preferences)],
        child: const MaterialApp(
          home: Directionality(
            textDirection: TextDirection.rtl,
            child: MushafScreen(page: 51),
          ),
        ),
      ),
    );
    // Opened, and the pages around it printed.
    for (var i = 0; i < 25; i++) {
      await tester.pump(const Duration(milliseconds: 200));
    }
    final size = tester.view.physicalSize / tester.view.devicePixelRatio;
    final perView = size.width > size.height * 1.15 ? 2 : 1;
    final pages = StillPages();
    var frames = 0;
    for (final key in [
      for (var i = 0; i < 6; i++) LogicalKeyboardKey.arrowLeft,
      for (var i = 0; i < 6; i++) LogicalKeyboardKey.arrowRight,
    ]) {
      await tester.sendKeyEvent(key);
      final time = Stopwatch()..start();
      while (time.elapsedMilliseconds < 1500) {
        await tester.pump();
        pages.look(atLeast: perView);
        frames++;
      }
    }
    debugPrint('$frames frames of $perView pages on $size');
    expect(frames, greaterThan(200));
    expect(pages.faults, isEmpty);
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
