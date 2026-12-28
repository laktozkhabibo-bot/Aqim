import 'dart:io';

import 'package:aqim/app.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:just_audio_background/just_audio_background.dart';
import 'package:just_audio_media_kit/just_audio_media_kit.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  LicenseRegistry.addLicense(() async* {
    yield const LicenseEntryWithLineBreaks([
      'الأذان',
    ], 'أذان الشيخ محمد ناصر الدين الألباني.');
    yield const LicenseEntryWithLineBreaks(
      ['التلاوات'],
      'التلاوات وأوقات آياتها من المكتبة الصوتية للقرآن الكريم (mp3quran.net).',
    );
    yield const LicenseEntryWithLineBreaks([
      'الأحاديث وشروحها',
    ], 'موسوعة الأحاديث النبوية، HadeethEnc.com، الإصدار v1.8.0، دون تعديل.');
    yield const LicenseEntryWithLineBreaks(
      ['الأذكار', 'أسماء الله الحسنى'],
      'الأذكار: «حصن المسلم من أذكار الكتاب والسنة» و«الدعاء من الكتاب '
      'والسنة»، سعيد بن علي بن وهف القحطاني.\n\n'
      'شرح الأسماء: «شرح أسماء الله الحسنى» للقحطاني، '
      '«موسوعة شرح أسماء الله الحسنى» لنوال العيد، «تفسير أسماء الله '
      'الحسنى» للسعدي.\n\n'
      'نصوص الكتب من المكتبة الشاملة (shamela.ws).',
    );
    yield const LicenseEntryWithLineBreaks([
      'GeoNames',
    ], 'City data from GeoNames (geonames.org), CC BY 4.0.');
    yield const LicenseEntryWithLineBreaks([
      'OpenStreetMap',
    ], 'Address search © OpenStreetMap contributors, ODbL.');
    yield const LicenseEntryWithLineBreaks([
      'Alexandria',
      'Amiri',
    ], 'Fonts licensed under the SIL Open Font License 1.1.');
  });
  LicenseRegistry.addLicense(() async* {
    yield const LicenseEntryWithLineBreaks(
      ['المصحف'],
      'مصحف المدينة النبوية برواية حفص عن عاصم. خطوط المصحف © مجمع الملك فهد '
      'لطباعة المصحف الشريف، وجميع الحقوق محفوظة له.\n\n'
      'Page data prepared from quran-qcf4 and quran_library.',
    );
  });
  if (Platform.isAndroid) {
    await JustAudioBackground.init(
      androidNotificationChannelId: 'com.aqim.aqim.recitation',
      androidNotificationChannelName: 'التلاوة',
      androidNotificationIcon: 'drawable/ic_stat_aqim',
      androidNotificationOngoing: true,
    );
  }
  JustAudioMediaKit.title = 'أقم';
  JustAudioMediaKit.ensureInitialized(linux: false, windows: true);
  final preferences = await SharedPreferences.getInstance();
  runApp(
    ProviderScope(
      overrides: [preferencesProvider.overrideWithValue(preferences)],
      child: const AqimApp(),
    ),
  );
}
