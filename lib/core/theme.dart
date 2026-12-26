import 'package:aqim/core/motion.dart';
import 'package:material_ui/material_ui.dart';

/// Colours sampled from the logo, plus one warm accent for "now".
abstract final class AqimColors {
  static const ink = Color(0xFF223843);
  static const deep = Color(0xFF1A2C36);
  static const raised = Color(0xFF2C4653);
  static const line = Color(0xFF3D5966);
  static const paper = Color(0xFFE7ECEF);
  static const muted = Color(0xFFA9BAC2);
  static const dawn = Color(0xFFE8B26A);
  static const alert = Color(0xFFF2A08A);
}

/// Naskh face for Quran, hadith and dhikr; the interface uses Alexandria.
const scriptureStyle = TextStyle(
  fontFamily: 'Amiri',
  fontSize: 23,
  height: 1.95,
  color: AqimColors.paper,
);

/// The app has one theme: the logo's dark ground.
ThemeData buildTheme() {
  const scheme = ColorScheme.dark(
    primary: AqimColors.dawn,
    onPrimary: AqimColors.deep,
    secondary: AqimColors.paper,
    onSecondary: AqimColors.ink,
    surface: AqimColors.ink,
    onSurface: AqimColors.paper,
    onSurfaceVariant: AqimColors.muted,
    surfaceContainerHighest: AqimColors.raised,
    surfaceContainer: AqimColors.deep,
    outline: AqimColors.line,
    outlineVariant: AqimColors.line,
    error: AqimColors.alert,
    onError: AqimColors.deep,
  );
  final base = ThemeData(
    colorScheme: scheme,
    fontFamily: 'Alexandria',
    // Has the signs Alexandria lacks, such as ﷺ.
    fontFamilyFallback: const ['Amiri'],
  );
  Widget press(BuildContext _, Set<WidgetState> states, Widget? child) =>
      PressScale(
        pressed: states.contains(WidgetState.pressed),
        child: child ?? const SizedBox.shrink(),
      );
  return base.copyWith(
    pageTransitionsTheme: const PageTransitionsTheme(
      builders: {TargetPlatform.android: RisePageTransitions()},
    ),
    textButtonTheme: TextButtonThemeData(
      style: ButtonStyle(foregroundBuilder: press),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: ButtonStyle(foregroundBuilder: press),
    ),
    iconButtonTheme: IconButtonThemeData(
      style: ButtonStyle(foregroundBuilder: press),
    ),
    scaffoldBackgroundColor: AqimColors.ink,
    appBarTheme: const AppBarTheme(
      backgroundColor: AqimColors.ink,
      surfaceTintColor: Colors.transparent,
      centerTitle: false,
      titleTextStyle: TextStyle(
        fontFamily: 'Alexandria',
        fontSize: 20,
        fontWeight: FontWeight.w600,
        color: AqimColors.paper,
      ),
    ),
    navigationBarTheme: NavigationBarThemeData(
      backgroundColor: AqimColors.deep,
      indicatorColor: AqimColors.raised,
      iconTheme: WidgetStateProperty.resolveWith(
        (states) => IconThemeData(
          color: states.contains(WidgetState.selected)
              ? AqimColors.dawn
              : AqimColors.muted,
        ),
      ),
    ),
    navigationRailTheme: const NavigationRailThemeData(
      backgroundColor: AqimColors.deep,
      indicatorColor: AqimColors.raised,
      selectedIconTheme: IconThemeData(color: AqimColors.dawn),
      unselectedIconTheme: IconThemeData(color: AqimColors.muted),
    ),
    dividerTheme: const DividerThemeData(color: AqimColors.line, space: 1),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(64, 52),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        textStyle: const TextStyle(
          fontFamily: 'Alexandria',
          fontSize: 16,
          fontWeight: FontWeight.w600,
        ),
      ).copyWith(foregroundBuilder: press),
    ),
    inputDecorationTheme: InputDecorationThemeData(
      filled: true,
      fillColor: AqimColors.deep,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(14),
        borderSide: BorderSide.none,
      ),
    ),
  );
}
