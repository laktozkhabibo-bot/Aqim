import 'dart:async';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:aqim/features/desktop.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/names/name_page.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/intro.dart';
import 'package:aqim/features/onboarding_screen.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/features/qibla_screen.dart';
import 'package:aqim/features/quran/quran_screen.dart';
import 'package:aqim/features/times_screen.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

class AqimApp extends ConsumerWidget {
  const AqimApp({this.intro = true, super.key});

  /// Whether to play the logo animation; screen tests skip it.
  final bool intro;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final onboarded = ref.watch(settingsProvider.select((s) => s.onboarded));
    final theme = ref.watch(settingsProvider.select((s) => s.theme));
    final isDark = theme.isDark(MediaQuery.platformBrightnessOf(context));
    final palette = isDark ? Palette.dark : Palette.light;
    if (AqimColors.palette != palette) {
      AqimColors.palette = palette;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (context.mounted) _repaintAll(context);
      });
    }
    return MaterialApp(
      title: 'أَقِمْ',
      debugShowCheckedModeBanner: false,
      theme: buildTheme(),
      // The palette switches at once, so the theme must not lag behind it.
      themeAnimationDuration: Duration.zero,
      locale: const Locale('ar'),
      supportedLocales: const [Locale('ar')],
      localizationsDelegates: GlobalMaterialLocalizations.delegates,
      scrollBehavior: const _AnyPointer(),
      builder: (_, page) {
        final whole = intro ? IntroGate(child: page!) : page!;
        final system = ref.watch(systemProvider);
        return AnnotatedRegion(
          value: barsOver(AqimColors.ink),
          child: system is WindowsSystem
              ? AdhanBar(system: system, child: whole)
              : whole,
        );
      },
      home: onboarded ? const HomeShell() : const OnboardingScreen(),
    );
  }

  /// Colours are read from [AqimColors], not inherited, so a change must reach
  /// every widget, constant ones too. Screens and what they hold stay as is.
  static void _repaintAll(BuildContext context) {
    void visit(Element element) {
      element
        ..markNeedsBuild()
        ..renderObject?.markNeedsPaint()
        ..visitChildren(visit);
    }

    context.visitChildElements(visit);
  }
}

/// A mouse drags pages and lists too, as a finger does.
class _AnyPointer extends MaterialScrollBehavior {
  const _AnyPointer();

  @override
  Set<PointerDeviceKind> get dragDevices => PointerDeviceKind.values.toSet();
}

/// The four tabs; a rail replaces the bar on tablets and laptops.
class HomeShell extends ConsumerStatefulWidget {
  const HomeShell({super.key});

  @override
  ConsumerState<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends ConsumerState<HomeShell> {
  static const _tabs = [
    (label: 'الرئيسية', icon: Sign.home),
    (label: 'المواقيت', icon: Sign.times),
    (label: 'القرآن', icon: Sign.quran),
    (label: 'القبلة', icon: Sign.qibla),
  ];

  /// Away for less than this is a glance elsewhere, not opening the app again.
  static const _glance = Duration(seconds: 20);

  late final AppLifecycleListener _lifecycle;
  int _index = 0;
  DateTime? _hiddenAt;
  bool _isOpening = true;

  @override
  void initState() {
    super.initState();
    _lifecycle = AppLifecycleListener(
      onHide: () => _hiddenAt = ref.read(clockProvider)(),
      onResume: _refresh,
    );
    WidgetsBinding.instance.addPostFrameCallback((_) => _refresh());
  }

  void _refresh() {
    ref.invalidate(permitsProvider);
    unawaited(ref.read(settingsProvider.notifier).refresh());
    unawaited(_arrive());
  }

  /// Goes where a notification or the unlock window asked; otherwise greets
  /// the reader with the next ayah.
  Future<void> _arrive() async {
    final hiddenAt = _hiddenAt;
    final isOpening =
        _isOpening ||
        (hiddenAt != null &&
            ref.read(clockProvider)().difference(hiddenAt) > _glance);
    _isOpening = false;
    _hiddenAt = null;
    final system = ref.read(systemProvider);
    final ayah = await system.takeAyah();
    final open = await system.takeOpen();
    if (!mounted) return;
    if (ayah != 0) {
      final mushaf = await ref.read(mushafProvider.future);
      if (mounted) await openAyah(context, mushaf, ayah);
    } else if (open != null) {
      await _open(open);
    } else if (isOpening) {
      // The logo's animation has the screen until it says otherwise.
      await ref.read(introDoneProvider).future;
      if (mounted) await system.greet();
    }
  }

  Future<void> _open(String place) async {
    if (place == 'name') {
      final names = await ref.read(divineNamesProvider.future);
      if (!mounted) return;
      final index = names.indexFor(
        ref.read(clockProvider)(),
        firstNameDay(ref.read(preferencesProvider), ref.read(clockProvider)()),
      );
      await push(context, NameScreen(names: names, index: index));
    } else if (place == 'wird') {
      final reading = ref.read(readingProvider);
      // Pages are ticked by hand only for those who read with a session.
      final isWird = ref.read(majalisProvider).seats.isNotEmpty;
      await push(
        context,
        MushafScreen(
          page: reading.wirdStart(ref.read(clockProvider)()),
          isWird: isWird,
        ),
      );
    } else if (place.startsWith('session:')) {
      await push(context, MajlisScreen(code: place.substring(8)));
    }
  }

  @override
  void dispose() {
    _lifecycle.dispose();
    super.dispose();
  }

  void _select(int index) => setState(() => _index = index);

  @override
  Widget build(BuildContext context) {
    // The compass must stop when its tab is hidden, so tabs are not kept alive.
    final page = switch (_index) {
      0 => const HomeScreen(),
      1 => const TimesScreen(),
      2 => const QuranScreen(),
      _ => const QiblaScreen(),
    };
    if (MediaQuery.sizeOf(context).width >= 720) {
      return Scaffold(
        body: Row(
          children: [
            SafeArea(
              child: NavigationRail(
                selectedIndex: _index,
                onDestinationSelected: _select,
                labelType: NavigationRailLabelType.all,
                destinations: [
                  for (final tab in _tabs)
                    NavigationRailDestination(
                      icon: SignIcon(tab.icon, size: 28),
                      selectedIcon: PopIcon(tab.icon, size: 28),
                      label: Text(tab.label),
                    ),
                ],
              ),
            ),
            Expanded(child: TabFade(child: page)),
          ],
        ),
      );
    }
    return Scaffold(
      body: TabFade(child: page),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _index,
        onDestinationSelected: _select,
        destinations: [
          for (final tab in _tabs)
            NavigationDestination(
              icon: SignIcon(tab.icon, size: 28),
              selectedIcon: PopIcon(tab.icon, size: 28),
              label: tab.label,
            ),
        ],
      ),
    );
  }
}
