import 'dart:async';
import 'dart:io';

import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/recitation.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:just_audio/just_audio.dart';
import 'package:just_audio_background/just_audio_background.dart';

/// One surah, ready to be heard.
typedef Track = ({Uri uri, String id, String title, String reciter});

/// What the sound is doing. [track] counts from the first of the list.
typedef Playback = ({
  int track,
  Duration position,
  bool isPlaying,
  bool isWaiting,
  bool isOver,
});

/// Plays a list of surahs, on with the screen off.
abstract interface class RecitationPlayer {
  /// Throws an [Exception] when the track cannot be opened.
  Future<void> open(List<Track> tracks, int index, Duration at);
  Future<void> play();
  Future<void> pause();
  Future<void> seek(int track, Duration at);
  Future<void> stop();
  Stream<Playback> get playback;

  /// A track that stopped midway, for one: the connection dropped.
  Stream<Object> get failures;
}

class DevicePlayer implements RecitationPlayer {
  late final AudioPlayer _player = AudioPlayer();

  @override
  Future<void> open(List<Track> tracks, int index, Duration at) =>
      _player.setAudioSources(
        [
          for (final track in tracks)
            AudioSource.uri(
              track.uri,
              tag: MediaItem(
                id: track.id,
                title: track.title,
                artist: track.reciter,
              ),
            ),
        ],
        initialIndex: index,
        initialPosition: at,
      );

  /// The player's own future ends with the sound, which nobody waits for.
  @override
  Future<void> play() async => unawaited(_player.play());
  @override
  Future<void> pause() => _player.pause();
  @override
  Future<void> seek(int track, Duration at) => _player.seek(at, index: track);
  @override
  Future<void> stop() => _player.stop();

  @override
  Stream<Playback> get playback => _player
      .createPositionStream(
        minPeriod: const Duration(milliseconds: 100),
        maxPeriod: const Duration(milliseconds: 200),
      )
      .map(
        (position) => (
          track: _player.currentIndex ?? 0,
          position: position,
          isPlaying: _player.playing,
          isWaiting: switch (_player.processingState) {
            ProcessingState.loading || ProcessingState.buffering => true,
            _ => false,
          },
          isOver: _player.processingState == ProcessingState.completed,
        ),
      );

  @override
  Stream<Object> get failures => Platform.isWindows
      ? _player.errorStream.asyncExpand(_unlessItGoesOn)
      : _player.errorStream;

  /// On Windows one damaged frame counts as an error, though the sound goes on.
  Stream<Object> _unlessItGoesOn(Object error) async* {
    final before = _player.position;
    await Future<void>.delayed(const Duration(seconds: 3));
    if (_player.position == before) yield error;
  }
}

final recitationPlayerProvider = Provider<RecitationPlayer>(
  (ref) => DevicePlayer(),
);

final recitationStoreProvider = Provider<RecitationStore>(
  (ref) => RecitationStore(),
);

/// The reciters to choose from; new ones on the site join when it is reached.
class RecitersNotifier extends AsyncNotifier<List<Reciter>> {
  @override
  Future<List<Reciter>> build() =>
      ref.watch(recitationStoreProvider).reciters();

  Future<void> refresh() async {
    final fresh = await ref.read(recitationStoreProvider).refreshReciters();
    if (fresh != null && ref.mounted) state = AsyncData(fresh);
  }
}

final recitersProvider = AsyncNotifierProvider<RecitersNotifier, List<Reciter>>(
  RecitersNotifier.new,
);

/// The voice the user chose.
class ReciterChoice extends Notifier<int> {
  static const _key = 'reciter';

  @override
  int build() =>
      ref.watch(preferencesProvider).getInt(_key) ?? builtInReciterId;

  Future<void> choose(int id) async {
    state = id;
    await ref.read(preferencesProvider).setInt(_key, id);
  }
}

final reciterChoiceProvider = NotifierProvider<ReciterChoice, int>(
  ReciterChoice.new,
);

/// What is being recited. Null in its provider when nothing is.
@immutable
class Recital {
  const Recital({
    required this.reciter,
    required this.surah,
    this.ayah,
    this.isPlaying = true,
    this.isWaiting = true,
    this.problem,
  });

  final Reciter reciter;

  /// 1 to 114.
  final int surah;

  /// The ayah heard now, 1 to 6236; null in a basmalah, or when unknown.
  final int? ayah;
  final bool isPlaying;

  /// Opening, or waiting for the network.
  final bool isWaiting;

  /// Why it is silent, for the user to read.
  final String? problem;

  Recital copyWith({
    int? surah,
    int? Function()? ayah,
    bool? isPlaying,
    bool? isWaiting,
    String? Function()? problem,
  }) => Recital(
    reciter: reciter,
    surah: surah ?? this.surah,
    ayah: ayah == null ? this.ayah : ayah(),
    isPlaying: isPlaying ?? this.isPlaying,
    isWaiting: isWaiting ?? this.isWaiting,
    problem: problem == null ? this.problem : problem(),
  );

  @override
  bool operator ==(Object other) =>
      other is Recital &&
      other.reciter.id == reciter.id &&
      other.surah == surah &&
      other.ayah == ayah &&
      other.isPlaying == isPlaying &&
      other.isWaiting == isWaiting &&
      other.problem == problem;

  @override
  int get hashCode =>
      Object.hash(reciter.id, surah, ayah, isPlaying, isWaiting, problem);
}

class RecitalNotifier extends Notifier<Recital?> {
  final _times = <int, AyahTimes>{};

  /// The last ayah known to have been heard, to begin again from.
  int _last = 1;

  /// Counts the calls to [play], so that a late one knows it was replaced.
  int _turn = 0;
  bool _isOpen = false;
  Mushaf? _mushaf;

  RecitationStore get _store => ref.read(recitationStoreProvider);
  RecitationPlayer get _player => ref.read(recitationPlayerProvider);

  @override
  Recital? build() {
    final player = ref.watch(recitationPlayerProvider);
    final heard = player.playback.listen(_heard);
    final failed = player.failures.listen((_) => _fail());
    ref
      ..onDispose(heard.cancel)
      ..onDispose(failed.cancel);
    return null;
  }

  /// Recites from [ayah] to the end of the mushaf, in the chosen voice.
  Future<void> play(int ayah) async {
    final turn = ++_turn;
    _isOpen = false;
    final Mushaf mushaf = _mushaf ?? await ref.read(mushafProvider.future);
    _mushaf = mushaf;
    final reciters = await ref.read(recitersProvider.future);
    final choice = ref.read(reciterChoiceProvider);
    final reciter =
        reciters.where((r) => r.id == choice).firstOrNull ??
        reciters.firstWhere((r) => r.isBuiltIn);
    if (turn != _turn) return;
    final surah = mushaf.surahOf(ayah);
    if (state?.reciter.id != reciter.id) _times.clear();
    _last = ayah;
    state = Recital(reciter: reciter, surah: surah.number, ayah: ayah);
    final times = await _timesOf(reciter, surah.number);
    final tracks = <Track>[
      for (final surah in mushaf.surahs)
        (
          uri: await _store.source(reciter, surah.number),
          id: '${reciter.id}/${surah.number}',
          title: 'سورة ${surah.name}',
          reciter: reciter.name,
        ),
    ];
    if (turn != _turn) return;
    try {
      await _player.open(
        tracks,
        surah.number - 1,
        times.startOf(ayah - surah.firstAyah + 1),
      );
      if (turn != _turn) return;
      _isOpen = true;
      await _player.play();
    } on Exception {
      if (turn == _turn) _fail();
    }
  }

  Future<AyahTimes> _timesOf(Reciter reciter, int surah) async {
    final known = _times[surah];
    if (known != null) return known;
    final times = await _store.times(reciter, surah);
    // Not kept when empty: the network may be back at the next try.
    if (!times.isEmpty && state?.reciter.id == reciter.id) {
      _times[surah] = times;
    }
    return times;
  }

  void _heard(Playback now) {
    final recital = state;
    final mushaf = _mushaf;
    if (!_isOpen || recital == null || mushaf == null) return;
    if (now.isOver) {
      unawaited(stop());
      return;
    }
    final surah = now.track + 1;
    if (surah != recital.surah && !_times.containsKey(surah)) {
      unawaited(_timesOf(recital.reciter, surah));
    }
    final number = _times[surah]?.ayahAt(now.position);
    final ayah = number == null
        ? null
        : mushaf.surahs[surah - 1].firstAyah + number - 1;
    _last = ayah ?? mushaf.surahs[surah - 1].firstAyah;
    state = recital.copyWith(
      surah: surah,
      ayah: () => ayah,
      isPlaying: now.isPlaying,
      isWaiting: now.isWaiting,
      problem: now.isPlaying && !now.isWaiting ? () => null : null,
    );
  }

  void _fail() {
    _isOpen = false;
    state = state?.copyWith(
      isPlaying: false,
      isWaiting: false,
      problem: () => 'تعذّر تشغيل التلاوة. تحقق من الإنترنت.',
    );
  }

  Future<void> toggle() async {
    final recital = state;
    if (recital == null) return;
    if (!_isOpen) {
      if (!recital.isWaiting) await play(_last);
    } else if (recital.isPlaying) {
      await _player.pause();
    } else {
      await _player.play();
    }
  }

  /// To the next ayah, or the one before with [by] = -1.
  Future<void> skip(int by) async {
    final mushaf = _mushaf;
    final reciter = state?.reciter;
    if (mushaf == null || reciter == null || !_isOpen) return;
    final ayah = _last + by;
    if (ayah < 1 || ayah > mushaf.surahs.last.firstAyah + 5) return;
    final surah = mushaf.surahOf(ayah);
    final times = await _timesOf(reciter, surah.number);
    if (!_isOpen) return;
    _last = ayah;
    await _player.seek(
      surah.number - 1,
      times.startOf(ayah - surah.firstAyah + 1),
    );
  }

  Future<void> stop() async {
    _turn++;
    _isOpen = false;
    state = null;
    await _player.stop();
  }
}

final recitalProvider = NotifierProvider<RecitalNotifier, Recital?>(
  RecitalNotifier.new,
);
