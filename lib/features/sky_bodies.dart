import 'dart:math';

import 'package:material_ui/material_ui.dart';

/// The sun: a small disc in a soft glow, pale at noon and ember when low.
void paintSun(Canvas canvas, Offset at, double beat, double elevation) {
  final high = sqrt(elevation.clamp(0.0, 1.0));
  final color = Color.lerp(
    const Color(0xFFFF9A5C),
    const Color(0xFFFFE9A8),
    high,
  )!;
  _glowingDisc(canvas, at, color, radius: 11 - 1.5 * high, beat: beat);
}

/// The moon: the same small disc, in silver.
void paintMoon(Canvas canvas, Offset at, double beat) =>
    _glowingDisc(canvas, at, const Color(0xFFF1F3EC), radius: 9, beat: beat);

void _glowingDisc(
  Canvas canvas,
  Offset at,
  Color color, {
  required double radius,
  required double beat,
}) {
  final reach = radius * (3.4 + 0.3 * sin(beat * 24));
  canvas
    ..drawCircle(
      at,
      reach,
      Paint()
        ..shader = RadialGradient(
          colors: [
            color.withValues(alpha: 0.5),
            color.withValues(alpha: 0.14),
            color.withValues(alpha: 0),
          ],
          stops: const [0.2, 0.55, 1],
        ).createShader(Rect.fromCircle(center: at, radius: reach)),
    )
    ..drawCircle(at, radius, Paint()..color = color);
}

/// Twinkling stars and, once in a while, a falling one.
void paintStars(Canvas canvas, Size size, double beat, double strength) {
  final random = Random(7);
  final paint = Paint();
  for (var i = 0; i < 34; i++) {
    final at = Offset(
      random.nextDouble() * size.width,
      random.nextDouble() * size.height * 0.6,
    );
    final pace = 14 + random.nextInt(16);
    final glow = 0.55 + 0.45 * sin(beat * pace + i * 2.1);
    paint.color = const Color(
      0xFFFFF6DC,
    ).withValues(alpha: strength * glow * (0.35 + random.nextDouble() * 0.55));
    if (i % 6 != 0) {
      canvas.drawCircle(at, 0.7 + random.nextDouble() * 0.7, paint);
      continue;
    }
    final reach = 3.2 + glow;
    canvas.drawPath(
      Path()
        ..moveTo(at.dx, at.dy - reach)
        ..quadraticBezierTo(at.dx, at.dy, at.dx + reach, at.dy)
        ..quadraticBezierTo(at.dx, at.dy, at.dx, at.dy + reach)
        ..quadraticBezierTo(at.dx, at.dy, at.dx - reach, at.dy)
        ..quadraticBezierTo(at.dx, at.dy, at.dx, at.dy - reach),
      paint,
    );
  }
  // Six falls per loop, each under a second.
  final fall = (beat / (2 * pi) * 6 % 1) * 24;
  if (fall > 1) return;
  final head = Offset(
    size.width * (0.78 - fall * 0.3),
    size.height * (0.08 + fall * 0.22),
  );
  final tail = head + Offset(size.width * 0.09, -size.height * 0.066);
  canvas.drawLine(
    head,
    tail,
    Paint()
      ..strokeWidth = 1.6
      ..strokeCap = StrokeCap.round
      ..shader = LinearGradient(
        colors: [
          Colors.white.withValues(alpha: strength * sin(pi * fall)),
          const Color(0x00FFFFFF),
        ],
        begin: Alignment.bottomLeft,
        end: Alignment.topRight,
      ).createShader(Rect.fromPoints(head, tail)),
  );
}

/// Soft clouds that cross the sky once per loop.
void paintClouds(Canvas canvas, Size size, double loop, double strength) {
  for (final (start, height, scale, laps) in const [
    (0.12, 0.17, 1.0, 1),
    (0.55, 0.32, 0.7, 2),
    (0.82, 0.12, 0.55, 1),
  ]) {
    final span = size.width + 120;
    final x = (start + loop * laps) % 1 * span - 60;
    _cloud(canvas, Offset(x, size.height * height), scale, strength);
  }
}

void _cloud(Canvas canvas, Offset at, double scale, double strength) {
  final shape = Path()
    ..addRRect(
      RRect.fromRectAndRadius(
        Rect.fromCenter(center: at, width: 58 * scale, height: 13 * scale),
        Radius.circular(7 * scale),
      ),
    );
  for (final (x, y, r) in const [
    (-13.0, -6.0, 10.0),
    (2.0, -11.0, 13.0),
    (16.0, -5.0, 9.0),
  ]) {
    shape.addOval(
      Rect.fromCircle(center: at + Offset(x, y) * scale, radius: r * scale),
    );
  }
  canvas.drawPath(
    shape,
    Paint()..color = Colors.white.withValues(alpha: 0.2 * strength),
  );
}
