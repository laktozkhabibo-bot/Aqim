import 'dart:async';

import 'package:aqim/data/recital.dart';
import 'package:aqim/data/recitation.dart';
import 'package:background_downloader/background_downloader.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// How much of a reciter's mushaf is on the device.
@immutable
class Shelf {
  const Shelf({this.surahs = 0, this.bytes = 0, this.isLoading = false});
  final int surahs;
  final int bytes;
  final bool isLoading;

  bool get isWhole => surahs == surahCount;
}

/// Fetches files while the app is closed too.
abstract interface class Courier {
  Future<void> fetch(Reciter reciter, Iterable<int> surahs);
  Future<void> cancel(int reciter);

  /// How many surahs of [reciter] are still on their way.
  Future<int> pending(int reciter);

  /// Names the reciter whenever one of their surahs has come or been given up.
  Stream<int> get arrivals;
}

class BackgroundCourier implements Courier {
  BackgroundCourier() {
    _ready = _prepare();
  }

  static const _prefix = 'recitation-';
  static const _notesPrefix = 'times-';
  final _downloader = FileDownloader();
  late final Future<void> _ready;

  Future<void> _prepare() async {
    await _downloader.configure(
      globalConfig: (Config.holdingQueue, (4, null, 3)),
    );
    await _downloader.start(doTrackTasks: false);
  }

  static String _group(int reciter) => '$_prefix$reciter';

  @override
  Future<void> fetch(Reciter reciter, Iterable<int> surahs) async {
    await _ready;
    final group = _group(reciter.id);
    _downloader.configureNotificationForGroup(
      group,
      running: TaskNotification(
        'تنزيل مصحف ${reciter.name}',
        '{numFinished} من {numTotal} سورة',
      ),
      complete: TaskNotification('مصحف ${reciter.name}', 'اكتمل التنزيل'),
      error: TaskNotification(
        'مصحف ${reciter.name}',
        'بقي {numFailed} من السور. أكملها من مكتبة التلاوات.',
      ),
      progressBar: true,
      groupNotificationId: group,
    );
    final folder = RecitationStore.folderOf(reciter.id);
    await _downloader.enqueueAll([
      for (final surah in surahs) ...[
        // The app has those of the default voice.
        if (!reciter.isDefault)
          DownloadTask(
            taskId: '$_notesPrefix${reciter.id}-$surah',
            url: '${RecitationStore.timesUrl(reciter.id, surah)}',
            filename: RecitationStore.timesFileOf(surah),
            directory: folder,
            baseDirectory: BaseDirectory.applicationSupport,
            group: '$_notesPrefix${reciter.id}',
            retries: 3,
          ),
        DownloadTask(
          taskId: '$group-$surah',
          url: '${reciter.urlOf(surah)}',
          filename: RecitationStore.fileOf(surah),
          directory: folder,
          baseDirectory: BaseDirectory.applicationSupport,
          group: group,
          updates: Updates.status,
          retries: 5,
          // Lets a long surah on a slow line outlive Android's time limit.
          allowPause: true,
        ),
      ],
    ]);
  }

  @override
  Future<void> cancel(int reciter) async {
    await _ready;
    await _downloader.cancelAll(group: '$_notesPrefix$reciter');
    await _downloader.cancelAll(group: _group(reciter));
  }

  @override
  Future<int> pending(int reciter) async {
    await _ready;
    return (await _downloader.allTaskIds(group: _group(reciter))).length;
  }

  @override
  Stream<int> get arrivals async* {
    await for (final update in _downloader.updates) {
      final group = update.task.group;
      if (update is! TaskStatusUpdate || !group.startsWith(_prefix)) continue;
      if (!update.status.isFinalState) continue;
      final reciter = int.tryParse(group.substring(_prefix.length));
      if (reciter != null) yield reciter;
    }
  }
}

final courierProvider = Provider<Courier>((ref) => BackgroundCourier());

/// The recitations kept on the device, by reciter.
class DownloadsNotifier extends Notifier<Map<int, Shelf>> {
  RecitationStore get _store => ref.read(recitationStoreProvider);
  Courier get _courier => ref.read(courierProvider);

  /// Reciters whose folder is being counted, and whether to count it again.
  final _counting = <int, bool>{};

  @override
  Map<int, Shelf> build() {
    final arrivals = ref.watch(courierProvider).arrivals.listen(_count);
    ref.onDispose(arrivals.cancel);
    unawaited(_scan());
    return const {};
  }

  Future<void> _scan() async {
    for (final reciter in await _store.keptReciters()) {
      await _count(reciter);
    }
  }

  void _set(int reciter, Shelf shelf) {
    if (ref.mounted) state = {...state, reciter: shelf};
  }

  /// The files themselves say what is here, whoever wrote them and when.
  Future<void> _count(int reciter) async {
    if (_counting.containsKey(reciter)) {
      _counting[reciter] = true;
      return;
    }
    _counting[reciter] = false;
    try {
      do {
        _counting[reciter] = false;
        final (:surahs, :bytes) = await _store.kept(reciter);
        final pending = await _courier.pending(reciter);
        if (!ref.mounted) return;
        _set(
          reciter,
          Shelf(surahs: surahs.length, bytes: bytes, isLoading: pending > 0),
        );
      } while (_counting[reciter]!);
    } finally {
      _counting.remove(reciter);
    }
  }

  /// Fetches the surahs that are missing.
  Future<void> download(Reciter reciter) async {
    final (:surahs, :bytes) = await _store.kept(reciter.id);
    _set(
      reciter.id,
      Shelf(surahs: surahs.length, bytes: bytes, isLoading: true),
    );
    await _courier.fetch(reciter, [
      for (var surah = 1; surah <= surahCount; surah++)
        if (!surahs.contains(surah)) surah,
    ]);
  }

  /// Stops fetching; what has arrived stays.
  Future<void> cancel(int reciter) async {
    await _courier.cancel(reciter);
    await _count(reciter);
  }

  Future<void> delete(int reciter) async {
    await _courier.cancel(reciter);
    await _store.delete(reciter);
    if (ref.mounted) state = {...state}..remove(reciter);
  }
}

final downloadsProvider = NotifierProvider<DownloadsNotifier, Map<int, Shelf>>(
  DownloadsNotifier.new,
);
