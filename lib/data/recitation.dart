import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;
import 'package:path_provider/path_provider.dart';

const surahCount = 114;

/// The voice until the user chooses another: Maher al-Muaiqly.
const defaultReciterId = 102;

/// One complete recitation, riwayah of Hafs. A reciter may have several.
class Reciter {
  const Reciter({
    required this.id,
    required this.name,
    required this.style,
    required this.folder,
  });

  final int id;
  final String name;

  /// "مرتل", "المصحف المجود", ...
  final String style;

  /// The address its files are under.
  final String folder;

  bool get isDefault => id == defaultReciterId;

  Uri urlOf(int surah) => Uri.parse('$folder${_number(surah)}.mp3');
}

String _number(int surah) => '$surah'.padLeft(3, '0');

/// Reads the site's list, keeping what this mushaf can follow: whole
/// recitations of the riwayah it is printed in.
List<Reciter> parseReciters(String source) {
  const hafs = 1;
  final json = jsonDecode(source) as Map<String, dynamic>;
  return [
    for (final reciter
        in (json['reciters'] as List).cast<Map<String, dynamic>>())
      for (final moshaf
          in (reciter['moshaf'] as List).cast<Map<String, dynamic>>())
        if (moshaf['rewaya_id'] == hafs && moshaf['surah_total'] == surahCount)
          Reciter(
            id: moshaf['id'] as int,
            name: (reciter['name'] as String).trim(),
            style: (moshaf['name'] as String).split(' - ').skip(1).join('، '),
            folder: moshaf['server'] as String,
          ),
  ];
}

/// When each ayah of a surah is heard.
class AyahTimes {
  const AyahTimes(this._starts);

  factory AyahTimes.parse(String source) {
    final starts = <int, int>{
      for (final row
          in (jsonDecode(source) as List).cast<Map<String, dynamic>>())
        row['ayah'] as int: (row['start_time'] as num).toInt(),
    };
    return AyahTimes([
      for (var ayah = 1; starts.containsKey(ayah); ayah++) starts[ayah]!,
    ]);
  }

  /// In milliseconds, the first ayah's at index 0.
  final List<int> _starts;

  bool get isEmpty => _starts.isEmpty;

  /// Where to begin for [ayah]; the surah's first one brings its basmalah.
  Duration startOf(int ayah) => ayah <= 1 || ayah > _starts.length
      ? Duration.zero
      : Duration(milliseconds: _starts[ayah - 1]);

  /// The ayah heard at [position]; null during the basmalah.
  int? ayahAt(Duration position) {
    final now = position.inMilliseconds;
    var low = 0;
    var high = _starts.length;
    while (low < high) {
      final middle = (low + high) >> 1;
      _starts[middle] <= now ? low = middle + 1 : high = middle;
    }
    return low == 0 ? null : low;
  }
}

/// The recitations on this device: one folder each, a file for every surah.
class RecitationStore {
  RecitationStore({
    http.Client? client,
    Future<Directory> Function()? root,
    AssetBundle? assets,
    bool? hasDefaultInside,
  }) : _client = client ?? http.Client(),
       _root = root ?? getApplicationSupportDirectory,
       _assets = assets ?? rootBundle,
       _hasDefaultInside = hasDefaultInside ?? Platform.isWindows;

  static const _site = 'https://www.mp3quran.net/api/v3';
  static const _patience = Duration(seconds: 12);
  final http.Client _client;
  final Future<Directory> Function() _root;
  final AssetBundle _assets;

  /// The computer's version comes with the default voice, a phone's fetches it.
  final bool _hasDefaultInside;

  bool isInside(Reciter reciter) => reciter.isDefault && _hasDefaultInside;

  /// Under the application support folder, where the downloader writes.
  static String folderOf(int reciter) => 'recitations/$reciter';
  static String fileOf(int surah) => '${_number(surah)}.mp3';
  static String timesFileOf(int surah) => '${_number(surah)}.json';
  static Uri timesUrl(int reciter, int surah) =>
      Uri.parse('$_site/ayat_timing?surah=$surah&read=$reciter');

  Future<File> _file(int reciter, String name) async =>
      File('${(await _root()).path}/${folderOf(reciter)}/$name');

  /// The list kept from the site, or the one the app came with.
  Future<List<Reciter>> reciters() async {
    final kept = File('${(await _root()).path}/reciters.json');
    if (kept.existsSync()) {
      try {
        return parseReciters(await kept.readAsString());
      } on FormatException {
        // Written halfway; the site is asked again.
        await kept.delete();
      }
    }
    return parseReciters(await _assets.loadString('assets/data/reciters.json'));
  }

  /// Asks the site for new reciters. Null when offline.
  Future<List<Reciter>?> refreshReciters() async {
    final body = await _fetch(Uri.parse('$_site/reciters?language=ar'));
    if (body == null) return null;
    final reciters = parseReciters(body);
    if (reciters.length < 50) return null;
    final file = File('${(await _root()).path}/reciters.json');
    await file.parent.create(recursive: true);
    await file.writeAsString(body, flush: true);
    return reciters;
  }

  /// Null when offline or refused: every caller has something to fall back on.
  Future<String?> _fetch(Uri url) async {
    try {
      final response = await _client.get(url).timeout(_patience);
      return response.statusCode == 200
          ? utf8.decode(response.bodyBytes)
          : null;
    } on Exception {
      return null;
    }
  }

  /// What to play for [surah]: from the app, this device, or the site.
  Future<Uri> source(Reciter reciter, int surah) async {
    if (isInside(reciter)) {
      final app = File(Platform.resolvedExecutable).parent.path;
      final name = '${_number(surah)}.ogg';
      return Uri.file('$app/data/flutter_assets/assets/recitation/$name');
    }
    final file = await _file(reciter.id, fileOf(surah));
    return file.existsSync() ? file.uri : reciter.urlOf(surah);
  }

  /// Empty when unknown: the surah still plays, but no ayah is pointed out.
  Future<AyahTimes> times(Reciter reciter, int surah) async {
    if (reciter.isDefault) {
      final all = _defaultTimes ??= _loadDefaultTimes();
      return (await all)[surah - 1];
    }
    final file = await _file(reciter.id, timesFileOf(surah));
    final kept = file.existsSync() ? await file.readAsString() : null;
    final body = kept ?? await _fetch(timesUrl(reciter.id, surah));
    if (body == null) return const AyahTimes([]);
    try {
      final times = AyahTimes.parse(body);
      if (kept == null) {
        await file.parent.create(recursive: true);
        await file.writeAsString(body);
      }
      return times;
    } on Object {
      // Not the answer expected; without times the surah still plays.
      return const AyahTimes([]);
    }
  }

  Future<List<AyahTimes>>? _defaultTimes;

  Future<List<AyahTimes>> _loadDefaultTimes() async {
    final source = await _assets.loadString(
      'assets/data/recitation_times.json',
    );
    return [
      for (final starts in (jsonDecode(source) as List).cast<List<dynamic>>())
        AyahTimes(starts.cast<int>()),
    ];
  }

  /// The surahs of [reciter] on this device, and the room they take.
  Future<({Set<int> surahs, int bytes})> kept(int reciter) async {
    final folder = Directory('${(await _root()).path}/${folderOf(reciter)}');
    final surahs = <int>{};
    var bytes = 0;
    if (!folder.existsSync()) return (surahs: surahs, bytes: bytes);
    await for (final file in folder.list()) {
      if (file is! File || !file.path.endsWith('.mp3')) continue;
      final surah = int.tryParse(file.uri.pathSegments.last.split('.').first);
      if (surah == null) continue;
      surahs.add(surah);
      bytes += await file.length();
    }
    return (surahs: surahs, bytes: bytes);
  }

  /// Every reciter with a folder here.
  Future<List<int>> keptReciters() async {
    final folder = Directory('${(await _root()).path}/recitations');
    if (!folder.existsSync()) return const [];
    return [
      await for (final entry in folder.list())
        if (entry is Directory)
          ?int.tryParse(entry.uri.pathSegments.lastWhere((s) => s.isNotEmpty)),
    ];
  }

  Future<void> delete(int reciter) async {
    final folder = Directory('${(await _root()).path}/${folderOf(reciter)}');
    if (folder.existsSync()) await folder.delete(recursive: true);
  }

  /// How many bytes the whole recitation is, or null when that needs a
  /// connection and there is none.
  Future<int?> estimate(Reciter reciter) async {
    final sizes = jsonDecode(
      await _assets.loadString('assets/data/recitation_sizes.json'),
    ) as Map<String, dynamic>;
    // In megabytes; a reciter the site added since is judged by one surah.
    if (sizes['${reciter.id}'] case final int size) return size * 1000000;
    const surah = 2;
    try {
      final response = await _client
          .head(reciter.urlOf(surah))
          .timeout(_patience);
      final length = int.tryParse(response.headers['content-length'] ?? '');
      if (response.statusCode != 200 || length == null) return null;
      return length * 25 ~/ 2;
    } on Exception {
      return null;
    }
  }
}
