import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:aqim/app.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/places.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/features/hadith_screen.dart';
import 'package:aqim/features/istighfar_screen.dart';
import 'package:aqim/features/settings_screen.dart';
import 'package:aqim/features/tasbih_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

class FakeSystem implements AqimSystem {
  FakeSystem({this.compass = true, this.granted = const {}});
  final bool compass;
  final Set<Permit> granted;
  String? scheduled;
  int? tested;

  @override
  Future<void> schedule(String times, String city) async => scheduled = times;
  @override
  Future<void> test(int prayer) async => tested = prayer;
  @override
  Future<PermitStatus> permits() async => PermitStatus(granted, 'samsung');
  @override
  Future<void> request(String name) async {}
  @override
  Future<AdhanSounds> sounds() async => const AdhanSounds();
  @override
  Future<bool> pickSound({required bool fajr}) async => false;
  @override
  Future<void> clearSound({required bool fajr}) async {}
  @override
  Future<bool> hasCompass() async => compass;
  @override
  Stream<Heading> headings(double lat, double lon) =>
      Stream.value((degrees: 100, accuracy: 3, fieldError: 2, tilt: 4));
}

final _collection = HadithCollection('مصدر', [
  Hadith.fromJson(const {
    'id': 1,
    'text': 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    'attribution': 'متفق عليه',
    'grade': 'صحيح',
    'explanation': 'نص تجريبي للاختبار فقط.',
    'hints': ['فائدة تجريبية.'],
  }),
]);

const _gazetteer = Gazetteer(
  [
    City('القاهرة', 'Cairo', 'EG', 30.0626, 31.2497),
    City('', 'Oslo', 'NO', 59.9127, 10.7461),
  ],
  {'EG': 'مصر', 'NO': 'النرويج'},
);

const cairo = Place(
  name: 'شارع التحرير، الدقي، الجيزة، مصر',
  lat: 30.0444,
  lon: 31.2357,
  country: 'EG',
);

Future<void> _pump(
  WidgetTester tester,
  FakeSystem system, {
  Size size = const Size(390, 844),
  double textScale = 1,
  Settings settings = const Settings(place: cairo, onboarded: true),
}) async {
  tester.view
    ..physicalSize = size * 2
    ..devicePixelRatio = 2;
  tester.platformDispatcher.textScaleFactorTestValue = textScale;
  addTearDown(tester.view.reset);
  addTearDown(tester.platformDispatcher.clearAllTestValues);
  SharedPreferences.setMockInitialValues({
    'settings': jsonEncode(settings.toJson()),
  });
  final preferences = await SharedPreferences.getInstance();
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        preferencesProvider.overrideWithValue(preferences),
        systemProvider.overrideWithValue(system),
        clockProvider.overrideWithValue(() => DateTime(2027, 1, 7, 13, 40)),
        scheduleEncoderProvider.overrideWithValue(
          (now, place, settings) async => encodeSchedule(now, place, settings),
        ),
        gazetteerProvider.overrideWithValue(Future.value(_gazetteer)),
        hadithsProvider.overrideWith((ref) => _collection),
      ],
      child: const AqimApp(),
    ),
  );
  await tester.pump();
  await tester.pump(const Duration(seconds: 1));
}

Future<void> _loadFonts() async {
  for (final (family, files) in [
    ('Alexandria', ['Alexandria-400', 'Alexandria-600', 'Alexandria-700']),
    ('Amiri', ['Amiri-400', 'Amiri-700']),
  ]) {
    final loader = FontLoader(family);
    for (final file in files) {
      loader.addFont(rootBundle.load('assets/fonts/$file.ttf'));
    }
    await loader.load();
  }
  final icons = File(
    '${Platform.environment['FLUTTER_ROOT']}/bin/cache/artifacts/'
    'material_fonts/MaterialIcons-Regular.otf',
  );
  if (icons.existsSync()) {
    final loader = FontLoader('MaterialIcons')
      ..addFont(icons.readAsBytes().then(ByteData.sublistView));
    await loader.load();
  }
}

void main() {
  setUpAll(() async {
    TestWidgetsFlutterBinding.ensureInitialized();
    await _loadFonts();
  });

  testWidgets('opening the app arms the alarm', (tester) async {
    final system = FakeSystem();
    await _pump(tester, system);
    expect(system.scheduled, isNotEmpty);
    expect(find.textContaining('الأذان قد لا يظهر'), findsOneWidget);
  });

  testWidgets('warning disappears once permits are granted', (tester) async {
    await _pump(tester, FakeSystem(granted: Permit.values.toSet()));
    expect(find.textContaining('الأذان قد لا يظهر'), findsNothing);
  });

  testWidgets('first run asks for the address, then permits, then sound', (
    tester,
  ) async {
    final system = FakeSystem();
    await _pump(tester, system, settings: const Settings());
    await tester.enterText(find.byType(TextField), 'قاهره');
    await tester.pumpAndSettle();
    await tester.tap(find.text('القاهرة، مصر'));
    await tester.pumpAndSettle();
    expect(system.scheduled, isNotEmpty);
    await tester.scrollUntilVisible(find.text('متابعة'), 200);
    await tester.tap(find.text('متابعة'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('جرّب أذان الفجر'));
    expect(system.tested, 0);
    await tester.scrollUntilVisible(find.text('ادخل إلى أقم'), 200);
    await tester.tap(find.text('ادخل إلى أقم'));
    await tester.pump(const Duration(seconds: 1));
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('حديث اليوم'), findsOneWidget);
  });

  testWidgets('tasbih counts and wraps at the target', (tester) async {
    await _pump(tester, FakeSystem());
    final container = ProviderScope.containerOf(
      tester.element(find.byType(HomeShell)),
    );
    final notifier = container.read(tasbihProvider.notifier);
    for (var i = 1; i < 33; i++) {
      expect(notifier.tap(), isFalse);
    }
    expect(notifier.tap(), isTrue);
    expect(container.read(tasbihProvider).total, 33);
  });

  // Every screen on every class of device, at normal and large text.
  // Overflow fails the test; SHOTS=1 also writes screenshots for review.
  const devices = {
    'small': Size(320, 568),
    'phone': Size(390, 844),
    'landscape': Size(844, 390),
    'tablet': Size(820, 1180),
    'laptop': Size(1366, 768),
  };
  final screens = <String, Widget? Function()>{
    'home': () => null,
    'times': () => null,
    'qibla': () => null,
    'hadith': () => HadithScreen(collection: _collection, initialIndex: 0),
    'tasbih': () => const TasbihScreen(),
    'istighfar': () => const IstighfarScreen(),
    'settings': () => const SettingsScreen(),
  };
  for (final device in devices.entries) {
    for (final scale in [1.0, 1.6]) {
      testWidgets('all screens fit ${device.key} at ${scale}x', (tester) async {
        await _pump(tester, FakeSystem(), size: device.value, textScale: scale);
        for (final screen in screens.entries) {
          final page = screen.value();
          if (page != null) {
            unawaited(
              tester
                  .state<NavigatorState>(find.byType(Navigator))
                  .push(MaterialPageRoute<void>(builder: (_) => page)),
            );
          } else if (screen.key != 'home') {
            final label = screen.key == 'times' ? 'المواقيت' : 'القبلة';
            await tester.tap(find.text(label).last);
          }
          for (var i = 0; i < 4; i++) {
            await tester.pump(const Duration(milliseconds: 400));
          }
          expect(tester.takeException(), isNull, reason: screen.key);
          if (Platform.environment['SHOTS'] == '1' && scale == 1) {
            await tester.runAsync(
              () => precacheImage(
                const AssetImage('assets/images/logo.png'),
                tester.element(find.byType(MaterialApp)),
              ),
            );
            await tester.pump();
            await expectLater(
              find.byType(MaterialApp),
              matchesGoldenFile(
                '../build/shots/${device.key}-${screen.key}.png',
              ),
            );
          }
          if (page != null) {
            Navigator.of(tester.element(find.byType(page.runtimeType))).pop();
            await tester.pump(const Duration(seconds: 1));
          }
        }
      });
    }
  }
}
