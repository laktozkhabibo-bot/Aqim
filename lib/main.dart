import 'package:aqim/app.dart';
import 'package:aqim/data/adhans.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  LicenseRegistry.addLicense(() async* {
    yield LicenseEntryWithLineBreaks(
      const ['الأذان'],
      [
        'Recordings from Wikimedia Commons (commons.wikimedia.org):',
        for (final voice in adhanVoices) voice.credit,
        'https://creativecommons.org/licenses/by/3.0/',
        'https://creativecommons.org/licenses/by-sa/4.0/',
      ].join('\n\n'),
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
  final preferences = await SharedPreferences.getInstance();
  runApp(
    ProviderScope(
      overrides: [preferencesProvider.overrideWithValue(preferences)],
      child: const AqimApp(),
    ),
  );
}
