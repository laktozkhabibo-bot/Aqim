import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:aqim/app.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/places.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/features/hadith_screen.dart';
import 'package:aqim/features/istighfar_screen.dart';
import 'package:aqim/data/adhans.dart';
import 'package:aqim/features/intro.dart';
import 'package:aqim/features/majlis/majlis_form.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:aqim/features/quran/quran_search.dart';
import 'package:aqim/features/settings_screen.dart';
import 'package:aqim/features/sound_settings.dart';
import 'package:aqim/features/tasbih_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

class FakeSystem implements AqimSystem {
  FakeSystem({this.compass = true, this.granted = const {}});
  final bool compass;
  final Set<Permit> granted;
  String? scheduled;
  String? shared;
  int? tested;
  ({bool fajr, String name})? used;

  @override
  Future<void> schedule(String times, Settings settings) async =>
      scheduled = times;
  @override
  Future<int> nextVerse() async => 262;
  @override
  Future<void> setNextVerse(int ayah) async {}
  @override
  Future<bool> tryVerse() async => false;
  @override
  Future<int> takeAyah() async => 0;
  @override
  Future<void> share(String text) async => shared = text;
  @override
  Future<void> keepAwake({required bool on}) async {}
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
  Future<void> useSound({
    required bool fajr,
    required String path,
    required String name,
  }) async => used = (fajr: fajr, name: name);
  @override
  Future<void> preview(String? path) async {}
  @override
  Future<void> stopPreview() async {}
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

final _mushaf = Mushaf.parse(
  File('assets/quran/mushaf.json').readAsStringSync(),
);

final _today = DateTime(2027, 1, 7, 13, 40);

final _reading = Reading(
  lastPage: 293,
  marks: const [Mark(262, MarkKind.memorising), Mark(2141, MarkKind.reading)],
  days: {
    '2027-01-06': {288, 289, 290, 291, 292},
    '2027-01-07': {293, 294, 295},
  },
  khatma: {for (var page = 1; page < 296; page++) page},
);

/// What the server answers, with one member of each sort.
final Map<String, dynamic> _session = () {
  final day = epochDay(_today);
  final at = _today.millisecondsSinceEpoch;
  Map<String, dynamic> member(
    String id,
    String name,
    int target,
    List<int> read, [
    int? page,
  ]) => {
    'id': id,
    'name': name,
    'hidden': false,
    'target': target,
    'total': read.fold(0, (a, b) => a + b),
    'days': {
      for (final (i, count) in read.indexed)
        if (count > 0) '${day - i}': count,
    },
    'reading': page,
  };
  return {
    'code': 'ABCDEFGH',
    'name': 'ورد العائلة',
    'owner': 'a',
    'round': 2,
    'covered': '${'1' * 141}${'0' * 40}${'1' * 12}${'0' * 389}${'1' * 22}',
    'claims': {'9': 'b', '10': 'a', '30': 'c'},
    'serverTime': at,
    'members': [
      member('a', 'أحمد', 5, [3, 5]),
      member('b', 'سارة عبد الرحمن', 20, [20, 20, 21, 20], 182),
      member('c', 'يوسف', 2, [0, 2]),
      {'id': 'd', 'name': 'أم خالد', 'hidden': true},
    ],
    'events': [
      for (final (i, event) in <Map<String, dynamic>>[
        {'kind': 'cheer', 'name': 'سارة', 'toName': 'أحمد', 'phrase': 1},
        {'kind': 'read', 'name': 'سارة', 'from': 162, 'upTo': 181, 'count': 20},
        {'kind': 'goal', 'name': 'سارة'},
        {'kind': 'claimed', 'name': 'يوسف', 'juz': 30},
        {'kind': 'juz', 'name': 'أحمد', 'juz': 7},
        {'kind': 'khatma', 'round': 1},
        {'kind': 'joined', 'name': 'أم خالد'},
      ].indexed)
        {...event, 'at': at - i * i * 1700000},
    ],
  };
}();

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
  DateTime? now,
  bool intro = false,
  DateTime Function()? clock,
}) async {
  tester.view
    ..physicalSize = size * 2
    ..devicePixelRatio = 2;
  tester.platformDispatcher.textScaleFactorTestValue = textScale;
  addTearDown(tester.view.reset);
  addTearDown(tester.platformDispatcher.clearAllTestValues);
  SharedPreferences.setMockInitialValues({
    'settings': jsonEncode(settings.toJson()),
    'reading': jsonEncode(_reading.toJson()),
    'majalis': jsonEncode(const [
      Seat(code: 'ABCDEFGH', id: 'a', token: 't', name: 'ورد العائلة'),
    ]),
  });
  final preferences = await SharedPreferences.getInstance();
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        preferencesProvider.overrideWithValue(preferences),
        systemProvider.overrideWithValue(system),
        clockProvider.overrideWithValue(
          clock ?? () => now ?? DateTime(2027, 1, 7, 13, 40),
        ),
        scheduleEncoderProvider.overrideWithValue(
          (now, place, settings) async => encodeSchedule(now, place, settings),
        ),
        adhanLibraryProvider.overrideWithValue(_ReadyLibrary()),
        gazetteerProvider.overrideWithValue(Future.value(_gazetteer)),
        hadithsProvider.overrideWith((ref) => _collection),
        mushafProvider.overrideWith((ref) => _mushaf),
        majlisApiProvider.overrideWithValue(
          MajlisApi(
            MockClient(
              (_) async =>
                  http.Response.bytes(utf8.encode(jsonEncode(_session)), 200),
            ),
          ),
        ),
      ],
      child: AqimApp(intro: intro),
    ),
  );
  await tester.pump();
  await tester.pump(const Duration(seconds: 1));
}

/// Pictures decode outside the fake clock, one await at a time.
Future<void> _decodePhotos(WidgetTester tester) async {
  for (var i = 0; i < 8; i++) {
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 40)),
    );
    await tester.pump();
  }
}

/// With SHOTS=1, writes a screenshot for review.
Future<void> _shoot(WidgetTester tester, String name) async {
  if (Platform.environment['SHOTS'] != '1') return;
  await expectLater(
    find.byType(MaterialApp),
    matchesGoldenFile('../build/shots/$name.png'),
  );
}

/// Pretends every recording is already on the phone.
class _ReadyLibrary extends AdhanLibrary {
  @override
  Future<File> fetch(
    AdhanVoice voice, {
    void Function(double fraction)? onProgress,
  }) async => File('ready');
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
  // Mushaf pages wait for these; the fake clock cannot load them later.
  for (final page in {1, 2, 293, 294, 604}) {
    await loadPageFonts(_mushaf.page(page));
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
    expect(find.textContaining('بعض الأذونات ناقصة'), findsOneWidget);
  });

  testWidgets('warning disappears once permits are granted', (tester) async {
    await _pump(tester, FakeSystem(granted: Permit.values.toSet()));
    expect(find.textContaining('بعض الأذونات ناقصة'), findsNothing);
  });

  testWidgets('the date turns over at midnight while the app is open', (
    tester,
  ) async {
    var time = DateTime(2027, 1, 7, 23, 59, 58);
    await _pump(tester, FakeSystem(), clock: () => time);
    expect(find.text('الخميس 7 يناير'), findsOneWidget);
    time = DateTime(2027, 1, 8, 0, 0, 1);
    await tester.pump(const Duration(seconds: 1));
    await tester.pump();
    expect(find.text('الجمعة 8 يناير'), findsOneWidget);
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

  testWidgets('turning a page moves the bookmark and the tick counts it', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(
              builder: (_) => const MushafScreen(page: 1),
            ),
          ),
    );
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    final container = ProviderScope.containerOf(
      tester.element(find.byType(MushafScreen)),
    );
    Reading reading() => container.read(readingProvider);
    // Pages turn as in print: the next one comes from the left.
    await tester.fling(find.byType(PageView), const Offset(300, 0), 1500);
    await tester.pumpAndSettle();
    expect(reading().lastPage, 2);
    expect(reading().isRead(2, _today), isFalse);
    await tester.tap(find.text('قرأتها').first);
    await tester.pump();
    expect(reading().isRead(2, _today), isTrue);
    await tester.tap(find.text('قُرئت').first);
    await tester.pump();
    expect(reading().isRead(2, _today), isFalse);
    await tester.pump(const Duration(seconds: 26));
    expect(reading().isRead(2, _today), isTrue);
    // Holding a word opens its ayah.
    await _decodePhotos(tester);
    await tester.longPress(
      find.byWidgetPredicate(
        (w) => w is CustomPaint && w.painter is PagePainter,
      ),
    );
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('نسخ الآية'), findsOneWidget);
    expect(find.textContaining('سورة البقرة، الآية'), findsOneWidget);
    await tester.tap(find.text('حفظ'));
    await tester.pumpAndSettle();
    expect(reading().marks.first.kind, MarkKind.memorising);
    expect(reading().marks, hasLength(3));
  });

  testWidgets('a session shows friends and sends a dua', (tester) async {
    final system = FakeSystem();
    await _pump(tester, system, size: const Size(390, 2600));
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(
              builder: (_) => const MajlisScreen(code: 'ABCDEFGH'),
            ),
          ),
    );
    for (var i = 0; i < 5; i++) {
      await tester.pump(const Duration(milliseconds: 500));
    }
    expect(find.textContaining('في المصحف الآن'), findsOneWidget);
    expect(find.text('يقرأ في خفاء'), findsOneWidget);
    await _shoot(tester, 'majlis-long');
    await tester.tap(find.byTooltip('ادعُ أصحابك'));
    expect(system.shared, contains('ABCDEFGH'));
    await tester.tap(find.text('سارة عبد الرحمن').last);
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await _shoot(tester, 'member');
    await tester.tap(find.text('بارك الله فيك'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(find.textContaining('وصلت كلمتك'), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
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

  testWidgets('choosing a downloaded adhan hands its file to the alarm', (
    tester,
  ) async {
    final system = FakeSystem();
    await _pump(tester, system);
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(builder: (_) => const SettingsScreen()),
          ),
    );
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await tester.scrollUntilVisible(find.text('أذان بقية الصلوات'), 200);
    await tester.ensureVisible(find.text('أذان بقية الصلوات'));
    await tester.pump();
    await tester.tap(find.text('أذان بقية الصلوات'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    // A fajr recording says "prayer is better than sleep": never offered here.
    expect(find.text('بسيم عظيمي'), findsNothing);
    expect(find.text('صوت من هاتفك'), findsOneWidget);
    await _shoot(tester, 'voices');
    await tester.tap(find.text('من الحرم المكي'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(system.used, (fajr: false, name: 'من الحرم المكي'));
  });

  testWidgets('the intro plays once and leaves the home page', (tester) async {
    // Real decoding happens outside the fake clock.
    await tester.runAsync(() async {
      await _pump(tester, FakeSystem(), intro: true);
      await Future<void>.delayed(const Duration(milliseconds: 600));
    });
    await tester.pump();
    expect(find.byType(CustomPaint), findsWidgets);
    // With SHOTS=1 these are the frames of a 30 fps film of the intro.
    for (var frame = 0; frame < 96; frame++) {
      await tester.pump(const Duration(microseconds: 33333));
      await _shoot(tester, 'intro/${'$frame'.padLeft(3, '0')}');
    }
    await tester.pump(const Duration(seconds: 2));
    await tester.pump(const Duration(seconds: 1));
    expect(
      find.byWidgetPredicate(
        (w) => w is CustomPaint && w.painter is IntroPainter,
      ),
      findsNothing,
    );
    expect(find.text('حديث اليوم'), findsOneWidget);
  });

  for (final (name, now) in [
    ('dawn', DateTime(2027, 1, 7, 5, 40)),
    ('morning', DateTime(2027, 1, 7, 7, 40)),
    ('noon', DateTime(2027, 1, 7, 11, 50)),
    ('sunset', DateTime(2027, 1, 7, 16, 50)),
    ('evening', DateTime(2027, 1, 7, 18)),
    ('night', DateTime(2027, 1, 20, 1)),
  ]) {
    testWidgets('the sky draws at $name', (tester) async {
      await _pump(tester, FakeSystem(), now: now);
      await _decodePhotos(tester);
      await tester.pump(const Duration(seconds: 3));
      expect(tester.takeException(), isNull);
      await _shoot(tester, 'sky-$name');
    });
  }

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
    'quran': () => null,
    'qibla': () => null,
    'hadith': () => HadithScreen(collection: _collection, initialIndex: 0),
    'tasbih': () => const TasbihScreen(),
    'istighfar': () => const IstighfarScreen(),
    'settings': () => const SettingsScreen(),
    'mushaf': () => const MushafScreen(page: 293, ayah: 2141),
    'search': () => QuranSearch(mushaf: _mushaf),
    'majlis': () => const MajlisScreen(code: 'ABCDEFGH'),
    'create': () => const MajlisForm.create(),
    'join': () => const MajlisForm.join(),
  };
  for (final device in devices.entries) {
    for (final scale in [1.0, 1.6]) {
      testWidgets('all screens fit ${device.key} at ${scale}x', (tester) async {
        await _pump(tester, FakeSystem(), size: device.value, textScale: scale);
        await _decodePhotos(tester);
        for (final screen in screens.entries) {
          final page = screen.value();
          if (page != null) {
            unawaited(
              tester
                  .state<NavigatorState>(find.byType(Navigator))
                  .push(MaterialPageRoute<void>(builder: (_) => page)),
            );
          } else if (screen.key != 'home') {
            final label = switch (screen.key) {
              'times' => 'المواقيت',
              'quran' => 'القرآن',
              _ => 'القبلة',
            };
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
