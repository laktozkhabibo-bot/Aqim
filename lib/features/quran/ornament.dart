import 'dart:math';

import 'package:aqim/core/format.dart';
import 'package:material_ui/material_ui.dart';

/// The browns of the printed ornaments, on light paper or at night.
class Dyes {
  const Dyes({
    required this.dark,
    required this.warm,
    required this.vine,
    required this.paper,
    required this.ink,
  });

  static const day = Dyes(
    dark: Color(0xFF1F1712),
    warm: Color(0xFF7D4E2D),
    vine: Color(0xFFC9A27A),
    paper: Color(0xFFFFFDF0),
    ink: Color(0xFF17130F),
  );
  static const night = Dyes(
    dark: Color(0xFF0D161C),
    warm: Color(0xFF8A6A45),
    vine: Color(0xFFB99B70),
    paper: Color(0xFF1B2B35),
    ink: Color(0xFFE9E4D6),
  );

  final Color dark;
  final Color warm;
  final Color vine;

  /// Fills the name's place and the two medallions.
  final Color paper;
  final Color ink;
}

TextPainter _write(String text, double size, Color color, {double? height}) =>
    TextPainter(
      text: TextSpan(
        text: text,
        style: TextStyle(
          fontFamily: 'Amiri',
          fontWeight: FontWeight.w700,
          fontSize: size,
          height: height,
          color: color,
        ),
      ),
      textAlign: TextAlign.center,
      textDirection: TextDirection.rtl,
    )..layout();

/// The number that closes an ayah: a dark rosette with a point above and below.
void paintAyahNumber(Canvas canvas, Offset centre, double height, int number) {
  final half = height / 2;
  Path rosette(double scale) {
    final path = Path();
    const steps = 96;
    for (var i = 0; i <= steps; i++) {
      final turn = i / steps * 2 * pi;
      // Eight lobes, and the poles drawn out to a point.
      final lobe = 1 + 0.045 * cos(turn * 8);
      final pole = pow(sin(turn).abs(), 22) * 0.2;
      final at =
          centre +
          Offset(
                cos(turn) * half * 0.76 * lobe,
                sin(turn) * half * (0.82 * lobe + pole),
              ) *
              scale;
      i == 0 ? path.moveTo(at.dx, at.dy) : path.lineTo(at.dx, at.dy);
    }
    return path..close();
  }

  const dyes = Dyes.day;
  final core = half * 0.55;
  canvas
    ..drawPath(rosette(1), Paint()..color = dyes.dark)
    ..drawPath(rosette(0.88), Paint()..color = dyes.warm);
  // Beads between the ring and the rim.
  final bead = Paint()..color = dyes.vine;
  for (var i = 0; i < 8; i++) {
    final turn = (i + 0.5) / 8 * 2 * pi;
    canvas.drawCircle(
      centre + Offset(cos(turn) * half * 0.61, sin(turn) * half * 0.66),
      half * 0.045,
      bead,
    );
  }
  canvas
    ..drawOval(
      Rect.fromCenter(center: centre, width: core * 2, height: core * 2.1),
      Paint()..color = dyes.dark,
    )
    ..drawOval(
      Rect.fromCenter(center: centre, width: core * 2, height: core * 2.1),
      Paint()
        ..color = dyes.vine
        ..style = PaintingStyle.stroke
        ..strokeWidth = height * 0.018,
    );
  final digits = arabicDigits(number);
  final text = _write(
    digits,
    height * (digits.length > 2 ? 0.36 : 0.46),
    Colors.white,
    height: 1,
  );
  // The digits stand on the baseline; their own middle is what is centred.
  final base = text.computeDistanceToActualBaseline(TextBaseline.alphabetic);
  text
    ..paint(
      canvas,
      centre +
          Offset(
            -text.width / 2,
            height * (digits.length > 2 ? 0.105 : 0.135),
          ) -
          Offset(0, base),
    )
    ..dispose();
}

/// A surah's plaque: its name between two panels of vines, each with a
/// medallion: the surah's place in the mushaf, and how many ayahs it has.
class SurahPlaque {
  const SurahPlaque({
    required this.box,
    required this.order,
    required this.ayahs,
    required this.dyes,
  });
  final Rect box;
  final int order;
  final int ayahs;
  final Dyes dyes;

  /// The place left for the name.
  double get nameHalf => box.width * 0.225;

  void paint(Canvas canvas) {
    final height = box.height;
    final rule = Paint()
      ..style = PaintingStyle.stroke
      ..color = dyes.ink;
    canvas
      ..drawRect(box, Paint()..color = dyes.paper)
      ..drawRect(box.deflate(height * 0.02), rule..strokeWidth = height * 0.04)
      ..drawRect(
        box.deflate(height * 0.075),
        rule..strokeWidth = height * 0.018,
      );
    final inner = box.deflate(height * 0.115);
    canvas
      ..save()
      ..clipRect(inner)
      ..drawRect(inner, Paint()..color = dyes.dark);
    for (final side in [-1.0, 1.0]) {
      canvas
        ..save()
        ..translate(box.center.dx, box.center.dy)
        ..scale(side, 1);
      _vines(canvas, inner.width / 2, inner.height / 2);
      canvas.restore();
    }
    canvas.restore();
    _cartouche(canvas, inner);
    final reach = inner.width / 2 * 0.665;
    _medallion(canvas, box.center + Offset(reach, 0), 'ترتيبها', order);
    _medallion(canvas, box.center - Offset(reach, 0), 'آياتها', ayahs);
  }

  /// One half, drawn from the middle outwards, above and below alike.
  void _vines(Canvas canvas, double half, double rise) {
    // Lit from behind the medallion, so the panel is not one flat brown.
    canvas.drawRect(
      Rect.fromLTRB(0, -rise, half, rise),
      Paint()
        ..shader = RadialGradient(
          colors: [dyes.warm, dyes.dark],
          stops: const [0.2, 1],
          radius: 1.5,
        ).createShader(Rect.fromLTRB(half * 0.45, -rise, half * 0.9, rise)),
    );
    for (final fold in [1.0, -1.0]) {
      canvas
        ..save()
        ..scale(1, fold);
      for (final (x, y, size, turn) in [
        (half - rise * 0.5, 0.5, 0.42, 1.0),
        (half - rise * 1.28, 0.66, 0.34, -1.0),
        (half - rise * 1.0, 0.16, 0.2, 1.0),
        (half - rise * 1.92, 0.8, 0.2, 1.0),
        (half * 0.665 - rise * 1.02, 0.7, 0.3, 1.0),
        (half * 0.665 - rise * 1.62, 0.8, 0.22, -1.0),
        (half * 0.665 - rise * 0.98, 0.18, 0.18, -1.0),
      ]) {
        _scroll(canvas, Offset(x, rise * y), rise * size, turn);
      }
      canvas.restore();
    }
    // Buds on the axis at the outer edge, where the two folds meet.
    _leaf(canvas, Offset(half, 0), pi, rise * 0.62, rise * 0.24);
    final pearl = Paint()..color = dyes.vine;
    for (var x = half - rise * 0.78; x > half - rise * 1.5; x -= rise * 0.2) {
      canvas.drawCircle(Offset(x, 0), rise * 0.045, pearl);
    }
  }

  /// A stem that coils in on itself, with leaves along its back.
  void _scroll(Canvas canvas, Offset centre, double radius, double turn) {
    const coils = 1.45;
    const steps = 40;
    Offset at(double t) {
      final angle = turn * (t * coils * 2 * pi - pi / 2);
      return centre + Offset(cos(angle), sin(angle)) * radius * (1 - t * 0.82);
    }

    final edge = Paint()
      ..color = dyes.dark
      ..strokeCap = StrokeCap.round;
    final stem = Paint()
      ..color = dyes.vine
      ..strokeCap = StrokeCap.round;
    for (final (paint, width) in [(edge, 0.3), (stem, 0.13)]) {
      for (var i = 0; i < steps; i++) {
        final t = i / steps;
        paint.strokeWidth = radius * width * (1 - t * 0.45);
        canvas.drawLine(at(t), at(t + 1 / steps), paint);
      }
    }
    for (final t in [0.02, 0.2, 0.38, 0.56]) {
      final from = at(t);
      final out = (from - centre).direction + turn * 0.7;
      _leaf(canvas, from, out, radius * 0.62 * (1 - t * 0.5), radius * 0.26);
    }
    canvas.drawCircle(at(1), radius * 0.15, Paint()..color = dyes.vine);
  }

  void _leaf(
    Canvas canvas,
    Offset from,
    double angle,
    double length,
    double w,
  ) {
    final leaf = Path()
      ..moveTo(0, 0)
      ..cubicTo(length * 0.25, -w, length * 0.7, -w * 0.8, length, 0)
      ..cubicTo(length * 0.6, w * 0.35, length * 0.25, w * 0.5, 0, 0);
    canvas
      ..save()
      ..translate(from.dx, from.dy)
      ..rotate(angle)
      ..drawPath(leaf, Paint()..color = dyes.vine)
      ..drawPath(
        leaf,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = w * 0.16
          ..color = dyes.dark,
      )
      ..restore();
  }

  void _cartouche(Canvas canvas, Rect inner) {
    Path shape(double grow) {
      final half = nameHalf + box.height * 0.1 + grow;
      final rise = inner.height / 2 + min(grow, 0);
      final c = box.center;
      final path = Path()..moveTo(c.dx - half * 0.86, c.dy - rise);
      // Each end: a shoulder, a hollow, then a rounded point.
      void end(double side, double down) {
        Offset p(double x, double y) =>
            Offset(c.dx + side * half * x, c.dy + down * rise * y);
        final points = [
          (p(0.9, -0.62), p(0.95, -0.6)),
          (p(1.02, -0.56), p(1.03, -0.3)),
          (p(1.06, -0.1), p(1.06, 0)),
          (p(1.06, 0.1), p(1.03, 0.3)),
          (p(1.02, 0.56), p(0.95, 0.6)),
          (p(0.9, 0.62), p(0.86, 1)),
        ];
        for (final (bend, to) in points) {
          path.quadraticBezierTo(bend.dx, bend.dy, to.dx, to.dy);
        }
      }

      path.lineTo(c.dx + half * 0.86, c.dy - rise);
      end(1, 1);
      path.lineTo(c.dx - half * 0.86, c.dy + rise);
      end(-1, -1);
      return path..close();
    }

    final h = box.height;
    canvas
      ..save()
      ..clipRect(inner)
      ..drawPath(shape(h * 0.02), Paint()..color = dyes.dark)
      ..drawPath(shape(-h * 0.015), Paint()..color = dyes.vine)
      ..drawPath(shape(-h * 0.05), Paint()..color = dyes.warm)
      ..drawPath(shape(-h * 0.085), Paint()..color = dyes.dark)
      ..drawPath(shape(-h * 0.105), Paint()..color = dyes.paper)
      ..restore();
  }

  void _medallion(Canvas canvas, Offset centre, String label, int value) {
    final radius = box.height * 0.335;
    canvas
      ..drawCircle(centre, radius * 1.16, Paint()..color = dyes.dark)
      ..drawCircle(centre, radius * 1.09, Paint()..color = dyes.vine)
      ..drawCircle(centre, radius * 1.02, Paint()..color = dyes.dark)
      ..drawCircle(centre, radius * 0.96, Paint()..color = dyes.paper);
    final above = _write(label, radius * 0.6, dyes.ink, height: 1);
    final below = _write(
      arabicDigits(value),
      radius * 0.74,
      dyes.ink,
      height: 1,
    );
    double base(TextPainter t) =>
        t.computeDistanceToActualBaseline(TextBaseline.alphabetic);
    above
      ..paint(
        canvas,
        centre + Offset(-above.width / 2, -radius * 0.02 - base(above)),
      )
      ..dispose();
    below
      ..paint(
        canvas,
        centre + Offset(-below.width / 2, radius * 0.66 - base(below)),
      )
      ..dispose();
  }
}
