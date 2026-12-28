import 'dart:async';
import 'dart:io';

import 'package:aqim/data/models.dart';
import 'package:aqim/data/system.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:media_kit/media_kit.dart';
import 'package:path_provider/path_provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Sounds one adhan at a time.
abstract interface class AdhanSpeaker {
  /// Completes when it ends or is stopped. Throws an [Exception] on a bad file.
  Future<void> play(Uri sound);
  Future<void> stop();

  /// Whether [sound] can be played at all.
  Future<bool> accepts(Uri sound);
}

/// Plays with the media engine itself: just_audio takes any complaint of the
/// engine, such as one damaged frame, for the end of the sound.
class DeviceSpeaker implements AdhanSpeaker {
  Completer<void>? _stopped;

  static Future<Player> _player() async {
    final player = Player();
    // With no sound device the adhan still takes its time, and is shown.
    if (player.platform case final NativePlayer engine) {
      await engine.setProperty('audio-fallback-to-null', 'yes');
    }
    return player;
  }

  /// Opens [sound] and gives its length. A bad file never gets one.
  static Future<Duration> _open(
    Player player,
    Uri sound, {
    required bool play,
  }) {
    final length = player.stream.duration.firstWhere((d) => d > Duration.zero);
    final refused = player.stream.error.first.then((error) async {
      await Future<void>.delayed(const Duration(seconds: 3));
      throw FormatException(error);
    });
    unawaited(player.open(Media(sound.toString()), play: play));
    return Future.any([length, refused]).timeout(const Duration(seconds: 10));
  }

  @override
  Future<void> play(Uri sound) async {
    await stop();
    final stopped = _stopped = Completer();
    final player = await _player();
    try {
      final ended = player.stream.completed.firstWhere((isOver) => isOver)
        ..ignore();
      final length = await _open(player, sound, play: true);
      await Future.any([ended, stopped.future])
          .timeout(length + const Duration(seconds: 30), onTimeout: () => null);
    } finally {
      await player.dispose();
    }
  }

  @override
  Future<void> stop() async {
    if (_stopped case final stopped? when !stopped.isCompleted) {
      stopped.complete();
    }
  }

  @override
  Future<bool> accepts(Uri sound) async {
    final probe = await _player();
    try {
      await _open(probe, sound, play: false);
      return true;
    } on Exception {
      return false;
    } finally {
      await probe.dispose();
    }
  }
}

/// The app on a computer: it calls the adhan while it runs, from beside the
/// clock when its window is closed. The rest of the phone's side has no place
/// here. Talks to windows/runner/desktop.cpp.
class WindowsSystem implements AqimSystem {
  WindowsSystem(
    this._preferences, {
    AdhanSpeaker? speaker,
    DateTime Function()? clock,
    Future<Directory> Function()? folder,
  }) : _speaker = speaker ?? DeviceSpeaker(),
       _clock = clock ?? DateTime.now,
       _folder = folder ?? getApplicationSupportDirectory {
    _channel.setMethodCallHandler((call) async {
      if (call.method == 'stopAdhan') await stopAdhan();
    });
    _watch = Timer.periodic(_beat, (_) => _look());
  }

  static const _channel = MethodChannel('aqim/desktop');

  /// Often enough to call on time, also right after the computer wakes.
  static const _beat = Duration(seconds: 1);

  /// A prayer that came in while the computer slept is not called later.
  static const _late = Duration(minutes: 2);

  final SharedPreferences _preferences;
  final AdhanSpeaker _speaker;
  final DateTime Function() _clock;
  final Future<Directory> Function() _folder;

  /// The prayer being called now, for the window to show.
  final ValueNotifier<Salah?> calling = ValueNotifier(null);

  late final Timer _watch;

  /// Stops watching the clock.
  void dispose() => _watch.cancel();

  /// Times still to come, soonest first.
  List<({DateTime at, Salah salah})> _times = const [];

  @override
  bool get isDesktop => true;

  @override
  Future<void> schedule(String times, Settings settings, int first) async {
    final now = _clock();
    _times = [
      for (final entry in times.split(','))
        if (entry.split(':') case [final second, final salah])
          (
            at: DateTime.fromMillisecondsSinceEpoch(int.parse(second) * 1000),
            salah: Salah.values[int.parse(salah)],
          ),
    ].where((time) => time.at.isAfter(now)).toList();
  }

  void _look() {
    final now = _clock();
    if (_times.isEmpty || now.isBefore(_times.first.at)) return;
    final due = _times.lastWhere((time) => !time.at.isAfter(now));
    _times = _times.where((time) => time.at.isAfter(now)).toList();
    if (now.difference(due.at) < _late) unawaited(_call(due.salah));
  }

  Future<void> _call(Salah salah) async {
    calling.value = salah;
    await _tell('حان وقت صلاة ${salah.label}', 'الله أكبر، الله أكبر');
    await _channel.invokeMethod<void>('adhanMenu', {'on': true});
    // A file of the user that went bad does not silence the adhan.
    for (final sound in await _soundsOf(fajr: salah == Salah.fajr)) {
      try {
        await _speaker.play(sound);
        break;
      } on Exception catch (error) {
        debugPrint('Cannot sound the adhan: $error');
      }
    }
    calling.value = null;
    await _channel.invokeMethod<void>('adhanMenu', {'on': false});
  }

  Future<void> stopAdhan() => _speaker.stop();

  Future<void> _tell(String title, String text) =>
      _channel.invokeMethod('notify', {'title': title, 'text': text});

  Future<File> _own({required bool fajr}) async =>
      File('${(await _folder()).path}\\adhan${fajr ? '_fajr' : ''}');

  static String _nameKey({required bool fajr}) => 'soundName$fajr';

  /// The user's own, if any, before the one in the app.
  Future<List<Uri>> _soundsOf({required bool fajr}) async {
    final app = File(Platform.resolvedExecutable).parent.path;
    return [
      for (final isFajr in {fajr, false})
        if (await _own(fajr: isFajr) case final own when own.existsSync())
          own.uri,
      Uri.file('$app/data/flutter_assets/assets/audio/adhan.ogg'),
    ];
  }

  @override
  Future<void> test(int prayer) async {
    _times = [
      (
        at: _clock().add(const Duration(seconds: 10)),
        salah: Salah.values[prayer],
      ),
      ..._times,
    ];
  }

  @override
  Future<AdhanSounds> sounds() async {
    Future<String?> name({required bool fajr}) async =>
        (await _own(fajr: fajr)).existsSync()
        ? _preferences.getString(_nameKey(fajr: fajr))
        : null;
    return AdhanSounds(
      regular: await name(fajr: false),
      fajr: await name(fajr: true),
    );
  }

  @override
  Future<bool> pickSound({required bool fajr}) async {
    final path = await _channel.invokeMethod<String>('pickSound');
    if (path == null) return false;
    final picked = File(path);
    if (!await _speaker.accepts(picked.uri)) {
      throw PlatformException(code: 'bad_sound');
    }
    final own = await _own(fajr: fajr);
    await own.parent.create(recursive: true);
    await picked.copy(own.path);
    await _preferences.setString(
      _nameKey(fajr: fajr),
      picked.uri.pathSegments.last,
    );
    return true;
  }

  @override
  Future<void> clearSound({required bool fajr}) async {
    final own = await _own(fajr: fajr);
    if (own.existsSync()) await own.delete();
  }

  @override
  Future<void> preview({required bool fajr}) async {
    try {
      await _speaker.play((await _soundsOf(fajr: fajr)).first);
    } on Exception catch (error) {
      throw PlatformException(code: 'bad_sound', message: '$error');
    }
  }

  @override
  Future<void> stopPreview() => _speaker.stop();

  /// Whether the app opens, beside the clock, when the computer starts.
  Future<bool> startsWithWindows() async =>
      await _channel.invokeMethod<bool>('startsWithWindows') ?? false;

  Future<void> setStartsWithWindows({required bool on}) =>
      _channel.invokeMethod('setStartsWithWindows', {'on': on});

  @override
  Future<void> keepAwake({required bool on}) =>
      _channel.invokeMethod('keepAwake', {'on': on});

  /// A computer has no share sheet to rely on: the text is ready to paste.
  @override
  Future<void> share(String text) async {
    await Clipboard.setData(ClipboardData(text: text));
    await _tell('نُسخ النص', 'ألصقه حيث تريد مشاركته.');
  }

  @override
  Future<PermitStatus> permits() async =>
      PermitStatus(Permit.values.toSet(), 'windows');
  @override
  Future<void> request(String name) async {}
  @override
  Future<int> nextVerse() async => 1;
  @override
  Future<void> setNextVerse(int ayah) async {}
  @override
  Future<bool> tryVerse() async => false;
  @override
  Future<bool> tryDhikr() async => false;
  @override
  Future<void> trySalawat() async {}
  @override
  Future<void> greet() async {}
  @override
  Future<String?> takeOpen() async => null;
  @override
  Future<int> takeAyah() async => 0;
  @override
  Future<bool> hasCompass() async => false;
  @override
  Stream<Heading> headings(double lat, double lon) => const Stream.empty();
}
