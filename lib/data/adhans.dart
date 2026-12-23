import 'dart:io';

import 'package:http/http.dart' as http;

/// A recording whose licence allows this app to offer it.
class AdhanVoice {
  const AdhanVoice({
    required this.name,
    required this.detail,
    required this.credit,
    this.url,
    this.isFajr = false,
  });

  final String name;
  final String detail;
  final String credit;

  /// Null for the recording that ships inside the app.
  final String? url;

  /// Recorded at fajr, so it is offered for fajr only.
  final bool isFajr;
}

const _commons = 'https://upload.wikimedia.org/wikipedia/commons';
const _malmo =
    'Eid_al-Fitr_Fajr_azan_at_Malm%C3%B6_Mosque_-_19_August_2012.webm';

/// Every recording was picked for its licence on Wikimedia Commons.
const adhanVoices = [
  AdhanVoice(
    name: 'بسيم عظيمي',
    detail: 'أذان فجر من مسجد مالمو',
    credit:
        '"Eid al-Fitr Fajr azan at Malmö Mosque" by Islamic Center Malmö, '
        'CC BY 3.0. Offered as Commons\' 240p copy.',
    url: '$_commons/transcoded/b/b1/$_malmo/$_malmo.240p.vp9.webm',
    isFajr: true,
  ),
  AdhanVoice(
    name: 'الأذان الأساسي',
    detail: 'دقيقتان ونصف، داخل التطبيق بلا إنترنت',
    credit: '"Beautiful adhan.ogg" by Adam-synagda, CC0 1.0.',
  ),
  AdhanVoice(
    name: 'من الحرم المكي',
    detail: '3 دقائق وربع، تسجيل حي من المسجد الحرام',
    credit:
        '"Adhan, Great Mosque of Mecca - Jan 21, 2013" by Seyfula Islam, '
        'CC BY 3.0.',
    url:
        '$_commons/a/a7/'
        'Adhan%2C_Great_Mosque_of_Mecca_-_Jan_21%2C_2013.webm',
  ),
  AdhanVoice(
    name: 'عاقب عزيز',
    detail: 'دقيقة ونصف',
    credit:
        '"The Adhan - Muslim Call to Prayer - Aaqib Azeez" by Atcovi, CC0 1.0.',
    url:
        '$_commons/7/7d/'
        'The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3',
  ),
  AdhanVoice(
    name: 'أذان مسجّل',
    detail: '3 دقائق، نشره Andrewler',
    credit: '"Azan.ogg" by Andrewler, CC BY-SA 4.0.',
    url: '$_commons/8/86/Azan.ogg',
  ),
];

/// Fetches a recording once and keeps it for next time.
class AdhanLibrary {
  AdhanLibrary({http.Client? client, Directory? folder})
    : _client = client ?? http.Client(),
      _folder = folder ?? Directory.systemTemp;

  final http.Client _client;
  final Directory _folder;

  /// The local file for [voice]. Throws when offline or refused.
  Future<File> fetch(
    AdhanVoice voice, {
    void Function(double fraction)? onProgress,
  }) async {
    final uri = Uri.parse(voice.url!);
    final file = File(
      '${_folder.path}/adhan-${Uri.encodeComponent(uri.pathSegments.last)}',
    );
    if (file.existsSync()) return file;
    final response = await _client.send(
      http.Request('GET', uri)..headers['User-Agent'] = 'AqimPrayerApp/1.1',
    );
    if (response.statusCode != 200) {
      throw http.ClientException('HTTP ${response.statusCode}', uri);
    }
    final draft = File('${file.path}.part');
    final sink = draft.openWrite();
    var received = 0;
    try {
      await for (final chunk in response.stream.timeout(
        const Duration(seconds: 30),
      )) {
        sink.add(chunk);
        received += chunk.length;
        final total = response.contentLength;
        if (total != null) onProgress?.call(received / total);
      }
    } finally {
      await sink.close();
    }
    final total = response.contentLength;
    if (total != null && received != total) {
      throw http.ClientException('Cut off at $received of $total bytes', uri);
    }
    return draft.rename(file.path);
  }
}
