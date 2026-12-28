import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// Keeps what it holds on whole screen pixels while it moves. Between pixels
/// fine script is blurred on one frame and sharp on the next, and trembles.
class OnPixels extends StatelessWidget {
  const OnPixels({required this.child, super.key});
  final Widget child;

  @override
  Widget build(BuildContext context) => _OnPixels(
    scale: MediaQuery.devicePixelRatioOf(context),
    child: RepaintBoundary(child: child),
  );
}

class _OnPixels extends SingleChildRenderObjectWidget {
  const _OnPixels({required this.scale, super.child});
  final double scale;

  @override
  RenderObject createRenderObject(BuildContext context) =>
      _RenderOnPixels(scale);

  @override
  void updateRenderObject(BuildContext context, _RenderOnPixels object) =>
      object.scale = scale;
}

class _RenderOnPixels extends RenderProxyBox {
  _RenderOnPixels(this._scale);

  /// Screen pixels in one unit.
  double _scale;
  set scale(double value) {
    if (value == _scale) return;
    _scale = value;
    markNeedsPaint();
  }

  /// From where layout put it to the nearest pixel, less than one away.
  Offset _nudge = Offset.zero;

  double _whole(double value) => (value * _scale).roundToDouble() / _scale;

  @override
  void paint(PaintingContext context, Offset offset) {
    final whole = Offset(_whole(offset.dx), _whole(offset.dy));
    _nudge = whole - offset;
    super.paint(context, whole);
  }

  @override
  void applyPaintTransform(RenderObject child, Matrix4 transform) =>
      transform.translateByDouble(_nudge.dx, _nudge.dy, 0, 1);
}
