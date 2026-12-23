import 'package:aqim/app.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  LicenseRegistry.addLicense(() async* {
    yield const LicenseEntryWithLineBreaks([
      'الأذان',
    ], '"Beautiful adhan.ogg" by Adam-synagda, Wikimedia Commons, CC0 1.0.');
    yield const LicenseEntryWithLineBreaks([
      'الأحاديث وشروحها',
    ], 'موسوعة الأحاديث النبوية، HadeethEnc.com، الإصدار v1.8.0، دون تعديل.');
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
  final preferences = await SharedPreferences.getInstance();
  runApp(
    ProviderScope(
      overrides: [preferencesProvider.overrideWithValue(preferences)],
      child: const AqimApp(),
    ),
  );
}
