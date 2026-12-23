import 'dart:math';

import 'package:material_ui/material_ui.dart';

/// Every colour of the scene for one height of the sun.
///
/// [light] is 1 with the sun overhead, 0 as it touches the horizon, and
/// -0.4 or less in full night.
class SkyLook {
  SkyLook(this.light) {
    final at = light.clamp(_keys.first.at, _keys.last.at);
    var i = 1;
    while (at > _keys[i].at) {
      i++;
    }
    final from = _keys[i - 1];
    final to = _keys[i];
    final t = (at - from.at) / (to.at - from.at);
    top = Color.lerp(from.top, to.top, t)!;
    middle = Color.lerp(from.middle, to.middle, t)!;
    low = Color.lerp(from.low, to.low, t)!;
    cloud = Color.lerp(from.cloud, to.cloud, t)!;
    land = [
      for (var c = 0; c < 4; c++)
        from.land[c] + (to.land[c] - from.land[c]) * t,
    ];
  }

  final double light;
  late final Color top;
  late final Color middle;
  late final Color low;
  late final Color cloud;

  /// Red, green and blue gain on the photo, then its saturation.
  late final List<double> land;

  /// 0 by day, 1 in full night.
  double get darkness => ((-light - 0.06) / 0.3).clamp(0.0, 1.0);

  /// Strength of the glow around a low sun.
  double get ember => (1 - (light - 0.02).abs() / 0.34).clamp(0.0, 1.0);

  static const _keys = [
    (
      at: -0.4,
      top: Color(0xFF060D1C),
      middle: Color(0xFF0E1C33),
      low: Color(0xFF1D3049),
      cloud: Color(0x3D8FA3C0),
      land: [0.13, 0.18, 0.29, 0.45],
    ),
    (
      at: -0.2,
      top: Color(0xFF14233F),
      middle: Color(0xFF3A4465),
      low: Color(0xFF9A6A6B),
      cloud: Color(0x80A58BA0),
      land: [0.26, 0.27, 0.37, 0.6],
    ),
    (
      at: 0.0,
      top: Color(0xFF2F4C77),
      middle: Color(0xFF9A8093),
      low: Color(0xFFF7A061),
      cloud: Color(0xCCFFB58E),
      land: [0.72, 0.52, 0.46, 0.85],
    ),
    (
      at: 0.22,
      top: Color(0xFF3E72AC),
      middle: Color(0xFF93B0CB),
      low: Color(0xFFFBD9A6),
      cloud: Color(0xE6FFE9CF),
      land: [1.06, 0.9, 0.72, 1.0],
    ),
    (
      at: 0.55,
      top: Color(0xFF2F74BE),
      middle: Color(0xFF6CA8DC),
      low: Color(0xFFC9E1F0),
      cloud: Color(0xF2FFFFFF),
      land: [1.02, 1.0, 0.95, 1.0],
    ),
    (
      at: 1.0,
      top: Color(0xFF2469B8),
      middle: Color(0xFF5B9FDC),
      low: Color(0xFFBCDcF2),
      cloud: Color(0xFFFFFFFF),
      land: [1.03, 1.03, 1.0, 1.04],
    ),
  ];

  /// Relights the noon photo for this moment.
  ColorFilter get landFilter {
    final [red, green, blue, saturation] = land;
    const weights = [0.2126, 0.7152, 0.0722];
    double cell(int row, int column) =>
        (1 - saturation) * weights[column] + (row == column ? saturation : 0);
    return ColorFilter.matrix([
      for (final (row, gain) in [red, green, blue].indexed) ...[
        for (var column = 0; column < 3; column++) gain * cell(row, column),
        0,
        0,
      ],
      0,
      0,
      0,
      1,
      0,
    ]);
  }
}

/// A small disc in a soft glow: the sun and the moon alike.
void paintDisc(
  Canvas canvas,
  Offset at,
  Color color, {
  required Color glow,
  required double radius,
  required double beat,
  double opacity = 1,
}) {
  final reach = radius * (4.6 + 0.35 * sin(beat * 24));
  canvas
    ..drawCircle(
      at,
      reach,
      Paint()
        ..shader = RadialGradient(
          colors: [
            glow.withValues(alpha: 0.6 * opacity),
            glow.withValues(alpha: 0.2 * opacity),
            glow.withValues(alpha: 0.05 * opacity),
            glow.withValues(alpha: 0),
          ],
          stops: const [0.16, 0.36, 0.65, 1],
        ).createShader(Rect.fromCircle(center: at, radius: reach)),
    )
    ..drawCircle(
      at,
      radius,
      Paint()
        ..color = color.withValues(alpha: opacity)
        // A real disc has no hard edge.
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 0.7),
    );
}

/// Pin-point stars that thin out toward the horizon and barely shimmer.
void paintStars(Canvas canvas, Size size, double beat, double strength) {
  final random = Random(7);
  final paint = Paint();
  final count = (size.width / 4).round().clamp(70, 180);
  for (var i = 0; i < count; i++) {
    final height = pow(random.nextDouble(), 1.5).toDouble();
    final at = Offset(
      random.nextDouble() * size.width,
      height * size.height * 0.58,
    );
    final bright = pow(random.nextDouble(), 3).toDouble();
    final shimmer = 0.82 + 0.18 * sin(beat * (18 + random.nextInt(22)) + i);
    final warm = random.nextBool();
    paint.color = (warm ? const Color(0xFFFFF1DC) : const Color(0xFFDCE8FF))
        .withValues(
          alpha:
              strength * shimmer * (0.22 + 0.7 * bright) * (1 - height * 0.7),
        );
    canvas.drawCircle(at, 0.4 + 0.75 * bright, paint);
  }
}
