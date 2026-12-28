import 'package:aqim/core/motion.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

/// One set of the app's colours; the light and the dark are each other turned over.
class Palette {
  const Palette({
    required this.brightness,
    required this.ink,
    required this.deep,
    required this.raised,
    required this.line,
    required this.paper,
    required this.muted,
    required this.dawn,
    required this.alert,
  });

  static const light = Palette(
    brightness: Brightness.light,
    ink: Color(0xFFE7ECEF),
    deep: Color(0xFFF8FAFB),
    raised: Color(0xFFD6DFE4),
    line: Color(0xFFBDCAD1),
    paper: Color(0xFF223843),
    muted: Color(0xFF4F6672),
    dawn: Color(0xFF8A5510),
    alert: Color(0xFFA8321F),
  );
  static const dark = Palette(
    brightness: Brightness.dark,
    ink: Color(0xFF223843),
    deep: Color(0xFF1A2C36),
    raised: Color(0xFF2C4653),
    line: Color(0xFF3D5966),
    paper: Color(0xFFE7ECEF),
    muted: Color(0xFFA9BAC2),
    dawn: Color(0xFFE8B26A),
    alert: Color(0xFFF2A08A),
  );

  final Brightness brightness;

  /// The ground of every page.
  final Color ink;

  /// Cards and sheets.
  final Color deep;

  /// What stands out from a card.
  final Color raised;
  final Color line;

  /// Text.
  final Color paper;
  final Color muted;

  /// The one warm accent.
  final Color dawn;
  final Color alert;
}

/// The colours in use, from the logo. [AqimApp] picks the palette and rebuilds
/// every widget when it changes.
abstract final class AqimColors {
  static Palette palette = Palette.light;

  static Color get ink => palette.ink;
  static Color get deep => palette.deep;
  static Color get raised => palette.raised;
  static Color get line => palette.line;
  static Color get paper => palette.paper;
  static Color get muted => palette.muted;
  static Color get dawn => palette.dawn;
  static Color get alert => palette.alert;
}

/// Clock and buttons of the phone that can be read over [ground].
SystemUiOverlayStyle barsOver(Color ground) {
  final isLight = ground.computeLuminance() > 0.4;
  return (isLight ? SystemUiOverlayStyle.dark : SystemUiOverlayStyle.light)
      .copyWith(
        statusBarColor: Colors.transparent,
        systemNavigationBarColor: ground,
        systemNavigationBarIconBrightness: isLight
            ? Brightness.dark
            : Brightness.light,
      );
}

/// Naskh face for Quran, hadith and dhikr; the interface uses Alexandria.
TextStyle get scriptureStyle => TextStyle(
  fontFamily: 'Amiri',
  fontSize: 23,
  height: 1.95,
  color: AqimColors.paper,
);

/// The theme in the colours of [AqimColors.palette].
ThemeData buildTheme() {
  final isLight = AqimColors.palette.brightness == Brightness.light;
  // By day a button is the logo's ink; by night, the warm accent.
  final action = isLight ? AqimColors.paper : AqimColors.dawn;
  final scheme = ColorScheme(
    brightness: AqimColors.palette.brightness,
    primary: action,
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
      style: ButtonStyle(
        foregroundBuilder: press,
        foregroundColor: WidgetStateProperty.resolveWith(
          (states) => states.contains(WidgetState.disabled)
              ? AqimColors.muted
              : AqimColors.dawn,
        ),
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: ButtonStyle(foregroundBuilder: press),
    ),
    iconButtonTheme: IconButtonThemeData(
      style: ButtonStyle(foregroundBuilder: press),
    ),
    iconTheme: IconThemeData(color: AqimColors.paper),
    scaffoldBackgroundColor: AqimColors.ink,
    appBarTheme: AppBarTheme(
      backgroundColor: AqimColors.ink,
      systemOverlayStyle: barsOver(AqimColors.ink),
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
    navigationRailTheme: NavigationRailThemeData(
      backgroundColor: AqimColors.deep,
      indicatorColor: AqimColors.raised,
      selectedIconTheme: IconThemeData(color: AqimColors.dawn),
      unselectedIconTheme: IconThemeData(color: AqimColors.muted),
    ),
    dividerTheme: DividerThemeData(color: AqimColors.line, space: 1),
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
