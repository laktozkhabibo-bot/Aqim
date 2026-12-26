import 'package:flutter/widgets.dart';

part 'icons.g.dart';

/// One of the app's own icons: a soft fill under a rounded line.
class SignIcon extends StatelessWidget {
  const SignIcon(
    this.sign, {
    this.size,
    this.color,
    this.semanticLabel,
    super.key,
  });
  static const _fill = 0.26;
  final Sign sign;
  final double? size;
  final Color? color;
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final ink = color ?? IconTheme.of(context).color;
    return Semantics(
      label: semanticLabel,
      child: ExcludeSemantics(
        child: Stack(
          alignment: Alignment.center,
          children: [
            Icon(
              sign.fill,
              size: size,
              color: ink?.withValues(alpha: ink.a * _fill),
            ),
            Icon(sign.line, size: size, color: ink),
          ],
        ),
      ),
    );
  }
}
