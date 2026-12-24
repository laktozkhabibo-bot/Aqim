import 'dart:async';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/intro.dart';
import 'package:aqim/features/onboarding_screen.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/features/qibla_screen.dart';
import 'package:aqim/features/quran/quran_screen.dart';
import 'package:aqim/features/times_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

class AqimApp extends ConsumerWidget {
  const AqimApp({this.intro = true, super.key});

  /// Whether to play the logo animation; screen tests skip it.
  final bool intro;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final onboarded = ref.watch(settingsProvider.select((s) => s.onboarded));
    return MaterialApp(
      title: 'أَقِمْ',
      debugShowCheckedModeBanner: false,
      theme: buildTheme(),
      locale: const Locale('ar'),
      supportedLocales: const [Locale('ar')],
      localizationsDelegates: GlobalMaterialLocalizations.delegates,
      builder: (_, page) => intro ? IntroGate(child: page!) : page!,
      home: onboarded ? const HomeShell() : const OnboardingScreen(),
    );
  }
}

/// The four tabs; a rail replaces the bar on tablets and laptops.
class HomeShell extends ConsumerStatefulWidget {
  const HomeShell({super.key});

  @override
  ConsumerState<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends ConsumerState<HomeShell> {
  static const _tabs = [
    (label: 'الرئيسية', icon: Icons.home_outlined, active: Icons.home),
    (
      label: 'المواقيت',
      icon: Icons.schedule_outlined,
      active: Icons.watch_later,
    ),
    (label: 'القرآن', icon: Icons.menu_book_outlined, active: Icons.menu_book),
    (label: 'القبلة', icon: Icons.explore_outlined, active: Icons.explore),
  ];

  late final AppLifecycleListener _lifecycle;
  int _index = 0;

  @override
  void initState() {
    super.initState();
    _lifecycle = AppLifecycleListener(onResume: _refresh);
    WidgetsBinding.instance.addPostFrameCallback((_) => _refresh());
  }

  void _refresh() {
    ref.invalidate(permitsProvider);
    unawaited(ref.read(settingsProvider.notifier).refresh());
    unawaited(_openRequestedAyah());
  }

  /// "Open in the mushaf" on the unlock window leads here.
  Future<void> _openRequestedAyah() async {
    final ayah = await ref.read(systemProvider).takeAyah();
    if (ayah == 0) return;
    final mushaf = await ref.read(mushafProvider.future);
    if (mounted) await openAyah(context, mushaf, ayah);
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
                      icon: Icon(tab.icon),
                      selectedIcon: PopIcon(tab.active),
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
              icon: Icon(tab.icon),
              selectedIcon: PopIcon(tab.active),
              label: tab.label,
            ),
        ],
      ),
    );
  }
}
