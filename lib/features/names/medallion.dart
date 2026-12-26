import 'dart:math';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:material_ui/material_ui.dart';

/// A Name inside two interlaced squares, the figure mushafs open quarters with.
class Medallion extends StatelessWidget {
  const Medallion(this.name, {this.size = 260, super.key});
  final String name;
  final double size;

  @override
  Widget build(BuildContext context) => SizedBox.square(
    dimension: size,
    child: TweenAnimationBuilder<double>(
      tween: Tween(begin: reducedMotion(context) ? 1 : 0, end: 1),
      duration: const Duration(milliseconds: 900),
      curve: Curves.easeOutCubic,
      builder: (_, drawn, child) => CustomPaint(
        painter: _MedallionPainter(drawn),
        child: Opacity(opacity: drawn, child: child),
      ),
      child: Center(
        child: SizedBox(
          width: size * 0.6,
          child: FittedBox(
            fit: BoxFit.scaleDown,
            child: Text(
              name,
              maxLines: 1,
              textScaler: TextScaler.noScaling,
              style: TextStyle(
                fontFamily: 'Amiri',
                fontWeight: FontWeight.w700,
                fontSize: size * 0.21,
                height: 1.7,
                color: AqimColors.paper,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

class _MedallionPainter extends CustomPainter {
  const _MedallionPainter(this.drawn);

  /// The squares turn into place as this goes from 0 to 1.
  final double drawn;

  Path _square(double half) => Path()
    ..addRRect(
      RRect.fromRectAndRadius(
        Rect.fromCircle(center: Offset.zero, radius: half),
        Radius.circular(half * 0.05),
      ),
    );

  @override
  void paint(Canvas canvas, Size size) {
    final half = size.width / 2;
    final side = half * 0.68;
    canvas.translate(half, half);
    final turned = Matrix4.rotationZ(pi / 4 * drawn).storage;
    final star = Path.combine(
      PathOperation.union,
      _square(side),
      _square(side).transform(turned),
    );
    canvas.drawPath(
      star,
      Paint()
        ..shader = const RadialGradient(
          colors: [AqimColors.raised, AqimColors.deep],
        ).createShader(Rect.fromCircle(center: Offset.zero, radius: half)),
    );
    final gold = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.6
      ..color = AqimColors.dawn.withValues(alpha: drawn);
    canvas
      ..drawPath(_square(side), gold)
      ..drawPath(_square(side).transform(turned), gold)
      ..drawCircle(
        Offset.zero,
        side * 0.93,
        gold
          ..strokeWidth = 0.8
          ..color = AqimColors.dawn.withValues(alpha: 0.5 * drawn),
      );
    final dot = Paint()..color = AqimColors.dawn.withValues(alpha: drawn);
    for (var i = 0; i < 8; i++) {
      final angle = i * pi / 4;
      canvas.drawCircle(Offset(cos(angle), sin(angle)) * side * 1.24, 2.4, dot);
    }
  }

  @override
  bool shouldRepaint(_MedallionPainter old) => old.drawn != drawn;
}
