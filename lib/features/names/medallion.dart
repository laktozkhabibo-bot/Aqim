import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:material_ui/material_ui.dart';

const _nameStyle = TextStyle(
  fontFamily: 'AqimNames',
  fontSize: 100,
  height: 1.1,
);

/// A Name as drawn in Thuluth; the drawings stand in the order of the Names.
class DrawnName extends StatelessWidget {
  const DrawnName(this.index, this.name, {this.color, super.key});
  final int index;
  final String name;
  final Color? color;

  @override
  Widget build(BuildContext context) => FittedBox(
    child: Text(
      String.fromCharCode(0xE000 + index),
      semanticsLabel: name,
      textScaler: TextScaler.noScaling,
      style: _nameStyle.copyWith(color: color ?? AqimColors.paper),
    ),
  );
}

/// A Name in a plain thin circle.
class Medallion extends StatelessWidget {
  const Medallion(this.index, this.name, {this.size = 260, super.key});
  final int index;
  final String name;
  final double size;

  /// The largest size of this drawing whose corners stay in a circle of
  /// [diameter].
  Size _within(double diameter) {
    final painter = TextPainter(
      text: TextSpan(
        text: String.fromCharCode(0xE000 + index),
        style: _nameStyle,
      ),
      textDirection: TextDirection.rtl,
    )..layout();
    final drawn = painter.size;
    painter.dispose();
    return drawn * (diameter / drawn.bottomRight(Offset.zero).distance);
  }

  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
    tween: Tween(begin: reducedMotion(context) ? 1 : 0, end: 1),
    duration: const Duration(milliseconds: 700),
    curve: Curves.easeOutCubic,
    builder: (_, shown, child) => Opacity(
      opacity: shown,
      child: Transform.scale(scale: 0.94 + 0.06 * shown, child: child),
    ),
    child: Container(
      width: size,
      height: size,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(color: AqimColors.dawn, width: size > 150 ? 1.6 : 1),
      ),
      child: SizedBox.fromSize(
        size: _within(size * 0.86),
        child: DrawnName(index, name),
      ),
    ),
  );
}
