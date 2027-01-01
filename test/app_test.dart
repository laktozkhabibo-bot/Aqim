import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:aqim/app.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/adhkar.dart';
import 'package:aqim/data/downloads.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/learned.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/notes.dart';
import 'package:aqim/data/places.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/recitation.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:aqim/features/adhkar_screen.dart';
import 'package:aqim/features/hadith_screen.dart';
import 'package:aqim/features/intro.dart';
import 'package:aqim/features/majlis/majlis_chat.dart';
import 'package:aqim/features/majlis/majlis_form.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:aqim/features/quran/quran_search.dart';
import 'package:aqim/features/quran/reciters_screen.dart';
import 'package:aqim/features/names/name_page.dart';
import 'package:aqim/features/names/names_screen.dart';
import 'package:aqim/features/privacy_screen.dart';
import 'package:aqim/features/settings_screen.dart';
import 'package:aqim/features/tasbih_screen.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'still_pages.dart';

import 'recitation_fakes.dart';

class FakeSystem implements AqimSystem {
  FakeSystem({this.compass = true, this.granted = const {}});
  final bool compass;
  final Set<Permit> granted;
  String? scheduled;
  String? opens;
  int greetings = 0;
  String? shared;
  int? tested;
  bool? picked;
  @override
  bool isDesktop = false;
  bool? cleared;
  AdhanSounds chosen = const AdhanSounds();

  @override
  Future<void> schedule(String times, Settings settings, int first) async =>
      scheduled = times;
  @override
  Future<bool> tryDhikr() async => true;

  @override
  Future<void> trySalawat() async {}
  @override
  Future<void> greet() async => greetings++;
  @override
  Future<String?> takeOpen() async {
    final place = opens;
    opens = null;
    return place;
  }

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
  Future<AdhanSounds> sounds() async => chosen;
  @override
  Future<bool> pickSound({required bool fajr}) async {
    picked = fajr;
    return true;
  }

  @override
  Future<void> clearSound({required bool fajr}) async => cleared = fajr;
  @override
  Future<void> preview({required bool fajr}) async {}
  @override
  Future<void> stopPreview() async {}
  @override
  Future<bool> hasCompass() async => compass;
  @override
  Stream<Heading> headings(double lat, double lon) =>
      Stream.value((degrees: 100, accuracy: 3, fieldError: 2, tilt: 4));
}

/// Two recitations on the device: one whole, one on its way.
class _Shelves extends RecitationStore {
  _Shelves()
    : super(
        root: () async => Directory.systemTemp,
        client: MockClient((_) async => http.Response('', 503)),
      );

  static final _all = parseReciters(
    File('assets/data/reciters.json').readAsStringSync(),
  );
  static int _named(String name) => _all.firstWhere((r) => r.name == name).id;

  @override
  Future<List<Reciter>> reciters() async => _all;
  @override
  Future<List<Reciter>?> refreshReciters() async => null;
  @override
  Future<AyahTimes> times(Reciter reciter, int surah) async =>
      AyahTimes([for (var i = 0; i < 300; i++) i * 1000 + 500]);
  @override
  Future<List<int>> keptReciters() async => [
    _named('محمود خليل الحصري'),
    _named('محمد صديق المنشاوي'),
  ];
  @override
  Future<({Set<int> surahs, int bytes})> kept(int reciter) async =>
      reciter == _named('محمود خليل الحصري')
      ? (surahs: {for (var s = 1; s <= 114; s++) s}, bytes: 1240000000)
      : (surahs: {for (var s = 1; s <= 35; s++) s}, bytes: 300000000);
  @override
  Future<int?> estimate(Reciter reciter) async => 812000000;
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

String _unpacked(String name) =>
    unpack(File('assets/data/$name.json.gz').readAsBytesSync());

final _adhkar = parseAdhkar(_unpacked('azkar'));
final _names = DivineNames.parse(_unpacked('names'));
final _texts = File('assets/quran/text.txt').readAsLinesSync();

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
    int? surah,
  ]) => {
    'id': id,
    'name': name,
    'hidden': false,
    'joinedAt': at - const Duration(days: 40).inMilliseconds,
    'surah': surah,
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
    'serverTime': at,
    'members': [
      member('a', 'أحمد', 5, [3, 5]),
      member('b', 'سارة عبد الرحمن', 20, [20, 20, 21, 20], 182),
      member('c', 'يوسف', 2, [0, 0, 0, 2]),
      member('e', 'إسحاق', 3, [3], null, 67),
      {'id': 'd', 'name': 'أم خالد', 'hidden': true, 'joinedAt': at},
    ],
    'events': [
      for (final (i, event) in <Map<String, dynamic>>[
        {
          'kind': 'cheer',
          'by': 'b',
          'name': 'سارة',
          'to': 'a',
          'toName': 'أحمد',
          'phrase': 1,
        },
        {'kind': 'read', 'name': 'سارة', 'from': 162, 'upTo': 181, 'count': 20},
        {'kind': 'goal', 'name': 'سارة'},
        {'kind': 'joined', 'name': 'أم خالد'},
      ].indexed)
        {...event, 'at': at - i * i * 1700000},
    ],
    'chat': [
      for (final (i, (by, text, to)) in [
        ('c', 'السلام عليكم، من أتمّ ورده اليوم؟', <String>[]),
        ('b', 'وعليكم السلام، أتممته والحمد لله', <String>[]),
        ('b', '@أحمد كم بقي لك من وردك؟', ['a']),
        ('a', 'صفحتان إن شاء الله', <String>[]),
        ('e', '@الجميع نلتقي على سورة الكهف يوم الجمعة', ['all']),
      ].indexed)
        {
          'n': i + 1,
          'at': at - (5 - i) * 1300000,
          'by': by,
          'text': text,
          'to': to,
        },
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

/// What the app asked of the session server: the action, and its body.
final _sent = <(String, String)>[];

Future<void> _pump(
  WidgetTester tester,
  AqimSystem system, {
  Size size = const Size(390, 844),
  double textScale = 1,
  Settings settings = const Settings(place: cairo, onboarded: true),
  DateTime? now,
  bool intro = false,
  DateTime Function()? clock,
  FakePlayer? player,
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
        recitationPlayerProvider.overrideWithValue(player ?? FakePlayer()),
        courierProvider.overrideWithValue(FakeCourier()..onTheWay = 79),
        recitationStoreProvider.overrideWithValue(_Shelves()),
        gazetteerProvider.overrideWithValue(Future.value(_gazetteer)),
        hadithsProvider.overrideWith((ref) => _collection),
        mushafProvider.overrideWith((ref) => _mushaf),
        divineNamesProvider.overrideWith((ref) => _names),
        adhkarProvider.overrideWith((ref) => _adhkar),
        ayahTextsProvider.overrideWith((ref) => _texts),
        tafsirProvider.overrideWith((ref) => parseTafsir(_unpacked('tafsir'))),
        wordNotesProvider.overrideWith(
          (ref) => WordNotes.parse(_unpacked('words')),
        ),
        occasionsProvider.overrideWith(
          (ref) => parseOccasions(_unpacked('occasions')),
        ),
        majlisApiProvider.overrideWithValue(
          MajlisApi(
            MockClient((request) async {
              _sent.add((request.url.pathSegments.last, request.body));
              return http.Response.bytes(
                utf8.encode(jsonEncode(_session)),
                200,
              );
            }),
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

/// The whole screen, a number for every dot.
Future<Uint32List> _pixels(WidgetTester tester) async {
  final view = tester.binding.renderViews.single;
  final layer = view.debugLayer! as OffsetLayer;
  final bytes = await tester.runAsync(() async {
    final image = await layer.toImage(Offset.zero & tester.view.physicalSize);
    final data = await image.toByteData();
    image.dispose();
    return data;
  });
  return bytes!.buffer.asUint32List();
}

Future<void> _loadFonts() async {
  for (final (family, files) in [
    ('Alexandria', ['Alexandria-400', 'Alexandria-600', 'Alexandria-700']),
    ('Amiri', ['Amiri-400', 'Amiri-700']),
    ('AqimNames', ['AqimNames']),
    ('AqimIcons', ['AqimIcons']),
  ]) {
    final loader = FontLoader(family);
    for (final file in files) {
      loader.addFont(rootBundle.load('assets/fonts/$file.ttf'));
    }
    await loader.load();
  }
  // Mushaf pages wait for these; the fake clock cannot load them later.
  for (final page in {
    1,
    2,
    3,
    4,
    5,
    600,
    601,
    602,
    603,
    604,
    for (var p = 45; p < 66; p++) p,
    for (var p = 289; p < 298; p++) p,
    for (var p = 393; p < 400; p++) p,
  }) {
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
    await tester.tap(find.text('جرّب الأذان بعد 10 ثوانٍ'));
    expect(system.tested, isNotNull);
    await tester.scrollUntilVisible(find.text('ادخل إلى أقم'), 200);
    await tester.tap(find.text('ادخل إلى أقم'));
    await tester.pump(const Duration(seconds: 1));
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('حديث اليوم'), findsOneWidget);
  });

  Future<Reading Function()> openMushaf(
    WidgetTester tester, {
    required int page,
    bool isWird = false,
  }) async {
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(
              builder: (_) => MushafScreen(page: page, isWird: isWird),
            ),
          ),
    );
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    final container = ProviderScope.containerOf(
      tester.element(find.byType(MushafScreen)),
    );
    return () => container.read(readingProvider);
  }

  testWidgets('the mushaf counts a page by itself, without a button', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    final reading = await openMushaf(tester, page: 1);
    // Pages turn as in print: the next one comes from the left.
    await tester.fling(find.byType(PageView), const Offset(300, 0), 1500);
    await tester.pumpAndSettle();
    await tester.pump(const Duration(seconds: 1));
    expect(reading().lastPage, 2);
    expect(find.text('قرأتها'), findsNothing);
    expect(reading().isRead(2, _today), isFalse);
    await tester.pump(const Duration(seconds: 26));
    expect(reading().isRead(2, _today), isTrue);
  });

  testWidgets('a wird opened from a session is ticked by hand', (tester) async {
    await _pump(tester, FakeSystem());
    final reading = await openMushaf(tester, page: 1, isWird: true);
    await tester.pump(const Duration(seconds: 40));
    expect(reading().isRead(1, _today), isFalse);
    await tester.tap(find.text('قرأتها').first);
    await tester.pumpAndSettle();
    expect(reading().isRead(1, _today), isTrue);
    expect(reading().wirdPage, 2);
    await tester.pump(const Duration(seconds: 1));
    expect(reading().lastPage, 2);
  });

  for (final (style, isCream) in [('white', false), ('cream', true)]) {
    testWidgets('the mushaf prints in $style', (tester) async {
      await _pump(tester, FakeSystem());
      ProviderScope.containerOf(tester.element(find.byType(AqimApp)))
          .read(readingProvider.notifier)
          .setCream(on: isCream);
      for (final page in [396, 1, 604]) {
        await openMushaf(tester, page: page);
        await _decodePhotos(tester);
        expect(tester.takeException(), isNull);
        await _shoot(tester, 'print-$style-$page');
        tester.state<NavigatorState>(find.byType(Navigator)).pop();
        await tester.pump(const Duration(seconds: 1));
      }
    });
  }

  for (final (screen, size, ratio, perView) in [
    ('phone', const Size(1080, 2340), 2.625, 1),
    ('computer', const Size(1366, 768), 1.0, 2),
    ('computer enlarged to 125%', const Size(1536, 864), 1.25, 2),
  ]) {
    testWidgets('pages turn without a tremble on a $screen', (tester) async {
      await _pump(tester, FakeSystem(), size: size / ratio);
      tester.view
        ..physicalSize = size
        ..devicePixelRatio = ratio;
      await openMushaf(tester, page: 51);
      await _decodePhotos(tester);
      final pages = StillPages();
      final resting = pages.look(atLeast: perView);
      final still = await _pixels(tester);
      for (final (turn, key) in [
        for (var i = 0; i < 4; i++) LogicalKeyboardKey.arrowLeft,
        for (var i = 0; i < 4; i++) LogicalKeyboardKey.arrowRight,
      ].indexed) {
        await tester.sendKeyEvent(key);
        for (var frame = 0; frame < 24; frame++) {
          await tester.pump(const Duration(milliseconds: 16));
          expect(tester.takeException(), isNull);
          final places = pages.look(atLeast: perView);
          if (turn > 0 || frame != 1) continue;
          // Part of the way, the page is dot for dot the one that lay still.
          final by = (places[51]!.dx - resting[51]!.dx).round();
          expect(by, isNot(0));
          final moving = await _pixels(tester);
          final row = size.width.toInt();
          final left = resting[51]!.dx.round();
          var compared = 0;
          var changed = 0;
          for (var y = 100; y < 600; y++) {
            for (var x = left; x < left + row ~/ perView - 28 * ratio; x++) {
              if (x + by < 0 || x + by >= row) continue;
              compared++;
              if (still[y * row + x] != moving[y * row + x + by]) changed++;
            }
          }
          expect(compared, greaterThan(20000));
          expect(changed, 0);
        }
        // The reader looks at the page before turning on.
        await tester.pump(const Duration(milliseconds: 500));
        for (var i = 0; i < 12; i++) {
          await tester.pump(const Duration(milliseconds: 25));
        }
        await _decodePhotos(tester);
      }
      expect(pages.faults, isEmpty);
    });
  }

  testWidgets('holding a word offers its meaning, tafsir and a copy', (
    tester,
  ) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async {
        if (call.method == 'Clipboard.setData') {
          copied = (call.arguments as Map<Object?, Object?>)['text'] as String?;
        }
        return null;
      },
    );
    await _pump(tester, FakeSystem());
    final reading = await openMushaf(tester, page: 2);
    await _decodePhotos(tester);
    await _shoot(tester, 'page-2');
    Future<void> hold() async {
      await tester.longPress(
        find
            .byWidgetPredicate(
              (w) => w is CustomPaint && w.painter is PagePainter,
            )
            .first,
      );
      await tester.pump(const Duration(seconds: 1));
    }

    await hold();
    await _shoot(tester, 'ayah-sheet');
    for (final choice in ['المعنى', 'التفسير', 'سبب النزول']) {
      expect(find.textContaining(choice), findsWidgets, reason: choice);
    }
    await tester.tap(find.textContaining('التفسير').first);
    await tester.pumpAndSettle();
    await _shoot(tester, 'ayah-tafsir');
    expect(tester.takeException(), isNull);
    await tester.ensureVisible(find.text('حفظ'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('حفظ'));
    await tester.pumpAndSettle();
    expect(reading().marks.first.kind, MarkKind.memorising);
    expect(reading().marks, hasLength(3));
    await _decodePhotos(tester);
    await _shoot(tester, 'ribbon');
    await hold();
    await tester.tap(find.text('نسخ الآية'));
    await tester.pumpAndSettle();
    expect(copied, contains('البقرة'));
  });

  testWidgets('opening the app greets with an ayah, once the logo is done', (
    tester,
  ) async {
    final system = FakeSystem();
    await tester.runAsync(() async {
      await _pump(tester, system, intro: true);
      await Future<void>.delayed(const Duration(milliseconds: 600));
    });
    await tester.pump();
    expect(system.greetings, 0);
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 400));
    }
    await _decodePhotos(tester);
    expect(system.greetings, 1);
  });

  testWidgets('a tapped notification leads to its page', (tester) async {
    await _pump(tester, FakeSystem()..opens = 'name');
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('1 من 99'), findsOneWidget);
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
    expect(find.text('ورده مخفي'), findsOneWidget);
    expect(find.textContaining('انقطع الورد منذ 3 أيام'), findsOneWidget);
    expect(find.text('سورة الملك كل يوم'), findsOneWidget);
    expect(find.text('إلى المصحف'), findsOneWidget);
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

  testWidgets('manners come before words; a member is reported or barred', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    Future<void> settle() async {
      await tester.pump();
      await tester.runAsync(
        () => Future<void>.delayed(const Duration(milliseconds: 40)),
      );
      await tester.pump();
      await tester.pump(const Duration(seconds: 1));
    }

    List<String> sent(String action) => [
      for (final (path, body) in _sent)
        if (path == action) body,
    ];
    _sent.clear();
    final navigator = tester.state<NavigatorState>(find.byType(Navigator));
    unawaited(
      navigator.push(
        MaterialPageRoute<void>(
          builder: (_) => const ChatScreen(code: 'ABCDEFGH'),
        ),
      ),
    );
    await settle();
    await tester.enterText(find.byType(TextField), 'السلام عليكم');
    await tester.tap(find.byTooltip('أرسل'));
    await settle();
    expect(find.text('آداب الجلسات'), findsOneWidget);
    await _shoot(tester, 'manners');
    await tester.tapAt(const Offset(190, 20));
    await settle();
    expect(sent('say'), isEmpty);
    await tester.tap(find.byTooltip('أرسل'));
    await settle();
    await tester.tap(find.text('أوافق'));
    await settle();
    expect(sent('say'), hasLength(1));

    await tester.tap(find.textContaining('أتممته والحمد لله'));
    await settle();
    await _shoot(tester, 'message');
    await tester.tap(find.text('أبلغ عن الرسالة'));
    await settle();
    await tester.tap(find.text('كلام فاحش'));
    await tester.pump();
    await _shoot(tester, 'report');
    await tester.tap(find.text('أرسل البلاغ'));
    await settle();
    expect(sent('report').single, contains('"n":2,"reason":1'));
    expect(sent('block').single, contains('"on":true'));
    expect(find.textContaining('وصل بلاغك'), findsOneWidget);

    navigator.pop();
    await settle();
    unawaited(
      navigator.push(
        MaterialPageRoute<void>(
          builder: (_) => const MajlisScreen(code: 'ABCDEFGH'),
        ),
      ),
    );
    await settle();
    await tester.scrollUntilVisible(find.text('يوسف'), 200);
    await tester.tap(find.text('يوسف'));
    await settle();
    await _shoot(tester, 'member-owner');
    await tester.tap(find.text('إخراج من الجلسة'));
    await settle();
    await _shoot(tester, 'bar');
    await tester.tap(find.text('إخراج ومنع العودة'));
    await settle();
    expect(sent('remove').single, contains('"bar":true'));
    await tester.pumpWidget(const SizedBox());
  });

  testWidgets('a learned Name gives its place on the home page to the next', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    Text brief(int index) =>
        tester.widget(find.text(_names.names[index].brief!.text));
    expect(brief(0).data, isNotEmpty);
    ProviderScope.containerOf(tester.element(find.byType(AqimApp)))
        .read(learnedProvider.notifier)
        .toggle(_names.names[0].name);
    await tester.pump();
    expect(brief(1).data, isNotEmpty);
    await _shoot(tester, 'home-next-name');
  });

  testWidgets('a dhikr is counted down, then the ring closes', (tester) async {
    await _pump(tester, FakeSystem());
    await tester.scrollUntilVisible(find.text('الأذكار'), 200);
    await tester.ensureVisible(find.text('الأذكار'));
    await tester.pump();
    await tester.tap(find.text('الأذكار'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('أذكار الصباح'));
    await tester.pumpAndSettle();
    expect(find.text('مرة واحدة'), findsWidgets);
    await tester.tap(
      find.textContaining('لَا تَأۡخُذُهُۥ', findRichText: true),
    );
    await tester.pumpAndSettle();
    expect(find.text('تمّ', skipOffstage: false), findsOneWidget);
    // The second is said three times.
    for (final left in ['بقي 2', 'بقي 1']) {
      await tester.tap(find.textContaining('ٱلۡفَلَقِ', findRichText: true));
      await tester.pumpAndSettle();
      expect(find.text(left), findsOneWidget);
    }
    await _shoot(tester, 'sabah-counted');
    await tester.tap(find.byTooltip('ابدأ من جديد'));
    await tester.pumpAndSettle();
    expect(find.text('بقي 1'), findsNothing);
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

  Future<void> openSettings(WidgetTester tester, String upTo) async {
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(builder: (_) => const SettingsScreen()),
          ),
    );
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await tester.scrollUntilVisible(find.text(upTo), 200);
    await tester.ensureVisible(find.text(upTo));
    await tester.pump();
  }

  testWidgets('the adhan is the app\'s own or a file of the user', (
    tester,
  ) async {
    final system = FakeSystem();
    await _pump(tester, system);
    await openSettings(tester, 'أذان الشيخ الألباني');
    await _shoot(tester, 'adhan');
    await tester.tap(find.text('أضف أذانًا من جهازك').first);
    system.chosen = const AdhanSounds(regular: 'أذاني.mp3');
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(system.picked, isFalse);
    expect(find.text('أذاني.mp3'), findsOneWidget);
    await tester.tap(find.text('أعد أذان التطبيق'));
    system.chosen = const AdhanSounds();
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(system.cleared, isFalse);
    expect(find.text('أذان الشيخ الألباني'), findsOneWidget);
  });

  testWidgets('the colours and the mushaf are chosen in the settings', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    await openSettings(tester, 'المظهر');
    Color ground() =>
        Theme.of(tester.element(find.text('المظهر'))).scaffoldBackgroundColor;
    expect(ground(), Palette.light.ink);
    await _shoot(tester, 'look-light');
    await tester.tap(find.text('سكري'));
    await tester.tap(find.text('داكن'));
    for (var i = 0; i < 4; i++) {
      await tester.pump(const Duration(milliseconds: 300));
    }
    expect(ground(), Palette.dark.ink);
    await _shoot(tester, 'look-dark');
    final reading = ProviderScope.containerOf(
      tester.element(find.byType(AqimApp)),
    ).read(readingProvider);
    expect(reading.isCream, isTrue);
  });

  testWidgets('the maker stands above the licences', (tester) async {
    await _pump(tester, FakeSystem());
    await openSettings(tester, 'المصادر والتراخيص');
    expect(
      tester.getTopLeft(find.text('المطور والمبرمج')).dy,
      lessThan(tester.getTopLeft(find.text('المصادر والتراخيص')).dy),
    );
    await tester.tap(find.text('المطور والمبرمج'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('ميسرة العيساوي'), findsOneWidget);
    await _decodePhotos(tester);
    await _shoot(tester, 'maker');
  });

  testWidgets('the page follows the reciter', (tester) async {
    final player = FakePlayer();
    await _pump(tester, FakeSystem(), player: player);
    // Al-Kahf begins on the page this opens at, 293.
    await openMushaf(tester, page: 293);
    await tester.tapAt(const Offset(195, 400));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    await _shoot(tester, 'mushaf-tools');
    await tester.tap(find.byTooltip('استمع من هذه الصفحة'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(player.calls.last, 'play');
    // The first sound of a surah has its times fetched; the next is placed.
    player.at(17, 2600);
    await tester.pump();
    player.at(17, 2700);
    await tester.pump();
    await tester.tapAt(const Offset(195, 400));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    await _decodePhotos(tester);
    expect(find.text('ماهر المعيقلي'), findsOneWidget);
    expect(find.text('سورة الكهف، 3'), findsOneWidget);
    await _shoot(tester, 'mushaf-heard');
    // Ayah 6 is overleaf.
    player.at(17, 5600);
    for (var i = 0; i < 4; i++) {
      await tester.pump(const Duration(milliseconds: 300));
    }
    final reading = ProviderScope.containerOf(
      tester.element(find.byType(AqimApp)),
    ).read(readingProvider);
    expect(reading.lastPage, 294);
    await tester.tap(find.byTooltip('إنهاء التلاوة'));
    await tester.pump();
    expect(find.text('ماهر المعيقلي'), findsNothing);
  });

  testWidgets('a recitation is downloaded after saying how big it is', (
    tester,
  ) async {
    await _pump(tester, FakeSystem());
    unawaited(
      tester
          .state<NavigatorState>(find.byType(Navigator))
          .push(
            MaterialPageRoute<void>(builder: (_) => const RecitersScreen()),
          ),
    );
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await tester.enterText(find.byType(TextField), 'السديس');
    await tester.pump();
    await tester.tap(find.byTooltip('نزّل تلاوة عبدالرحمن السديس').first);
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(find.textContaining('812 م.ب'), findsOneWidget);
    await _shoot(tester, 'download');
    await tester.tap(find.text('نزّل'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    final courier = ProviderScope.containerOf(
      tester.element(find.byType(AqimApp)),
    ).read(courierProvider) as FakeCourier;
    expect(courier.asked, isNotEmpty);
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

  testWidgets('on a computer, the adhan stands over a waiting recitation', (
    tester,
  ) async {
    const channel = MethodChannel('aqim/desktop');
    var startsWithWindows = false;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(channel, (
      call,
    ) async {
      if (call.method == 'setStartsWithWindows') {
        startsWithWindows = (call.arguments as Map)['on'] as bool;
      }
      return call.method == 'startsWithWindows' ? startsWithWindows : null;
    });
    SharedPreferences.setMockInitialValues({});
    final system = WindowsSystem(await SharedPreferences.getInstance());
    final player = FakePlayer();
    await _pump(tester, system, size: const Size(1164, 761), player: player);
    await tester.pump(const Duration(seconds: 1));
    await _shoot(tester, 'desktop-home');

    await openMushaf(tester, page: 293);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowLeft);
    for (var i = 0; i < 8; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    expect(find.text('٢٩٥'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    for (var i = 0; i < 8; i++) {
      await tester.pump(const Duration(milliseconds: 60));
    }
    expect(find.text('٢٩٣'), findsOneWidget);

    final recital = ProviderScope.containerOf(
      tester.element(find.byType(MushafScreen)),
    ).read(recitalProvider.notifier);
    unawaited(recital.play(2141));
    await tester.pump();
    await tester.pump();
    player.at(17, 0);
    await tester.pump();
    system.calling.value = Salah.asr;
    await tester.pump();
    await tester.pump();
    expect(find.text('يؤذَّن الآن لصلاة العصر'), findsOneWidget);
    expect(player.calls.last, 'pause');
    player.at(17, 0, isPlaying: false);
    await tester.pump();
    await _shoot(tester, 'desktop-adhan');
    system.calling.value = null;
    await tester.pump();
    await tester.pump();
    expect(find.text('أوقف الأذان'), findsNothing);
    expect(player.calls.last, 'play');

    tester.state<NavigatorState>(find.byType(Navigator)).pop();
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    await tester.tap(find.byTooltip('الإعدادات'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('الأذونات'), findsNothing);
    await tester.scrollUntilVisible(find.text('ابدأ مع ويندوز'), 200);
    await tester.tap(find.text('ابدأ مع ويندوز'));
    await tester.pump(const Duration(milliseconds: 400));
    expect(startsWithWindows, isTrue);
    await _shoot(tester, 'desktop-settings');
    system.dispose();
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
    'quran': () => null,
    'qibla': () => null,
    'hadith': () => HadithScreen(collection: _collection, initialIndex: 0),
    'tasbih': () => const TasbihScreen(),
    'adhkar': () => const AdhkarScreen(),
    'sabah': () => DhikrGroupScreen(_adhkar.first),
    'ruqyah': () => DhikrGroupScreen(_adhkar[16]),
    'chat': () => const ChatScreen(code: 'ABCDEFGH'),
    'settings': () => const SettingsScreen(),
    'names': () => const NamesScreen(),
    'name': () => NameScreen(names: _names, index: 2),
    'mushaf': () => const MushafScreen(page: 293, ayah: 2141),
    'search': () => QuranSearch(mushaf: _mushaf),
    'reciters': () => const RecitersScreen(),
    'majlis': () => const MajlisScreen(code: 'ABCDEFGH'),
    'create': () => const MajlisForm.create(),
    'join': () => const MajlisForm.join(),
    'privacy': () => const PrivacyScreen(),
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
