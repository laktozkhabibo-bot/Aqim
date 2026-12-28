import 'dart:async';
import 'dart:math';
import 'dart:ui' as ui;

import 'package:aqim/core/asset_image.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Completes when the logo's animation has left the screen.
final introDoneProvider = Provider<Completer<void>>((ref) => Completer<void>());

/// Plays the logo coming to its feet over the app, then gets out of the way.
///
/// "Aqim" means "establish", from the root of "stand": the alif lies asleep,
/// the sun comes up, and it stands; the other letters join it.
class IntroGate extends ConsumerStatefulWidget {
  const IntroGate({required this.child, super.key});
  final Widget child;

  @override
  ConsumerState<IntroGate> createState() => _IntroGateState();
}

class _IntroGateState extends ConsumerState<IntroGate>
    with SingleTickerProviderStateMixin {
  /// The point at which the page underneath starts to show.
  static const _reveal = 0.86;

  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 2700),
  )..addStatusListener(_onStatus);
  ui.Image? _logo;
  bool _done = false;
  bool _started = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_started) return;
    _started = true;
    if (reducedMotion(context)) {
      _done = true;
      _finish();
    } else {
      unawaited(_begin());
    }
  }

  Future<void> _begin() async {
    final logo = await decodeAsset('assets/images/logo.png');
    if (!mounted) return logo.dispose();
    setState(() => _logo = logo);
    await _controller.forward().orCancel.catchError((Object _) {});
  }

  void _onStatus(AnimationStatus status) {
    if (!status.isCompleted) return;
    setState(() => _done = true);
    _finish();
  }

  void _finish() {
    final done = ref.read(introDoneProvider);
    if (!done.isCompleted) done.complete();
  }

  /// A tap skips to the reveal.
  void _skip() {
    if (_controller.value < _reveal) _controller.value = _reveal;
  }

  @override
  void dispose() {
    _controller.dispose();
    _logo?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
    animation: _controller,
    builder: (context, page) {
      final revealing = _done || _controller.value >= _reveal;
      return Stack(
        fit: StackFit.expand,
        children: [
          // The page is ready but holds its own entrance until it is seen.
          TickerMode(enabled: revealing, child: page!),
          if (!_done)
            Opacity(
              opacity: 1 - Interval(_reveal, 1).transform(_controller.value),
              child: GestureDetector(
                behavior: HitTestBehavior.opaque,
                onTap: _skip,
                child: ColoredBox(
                  color: AqimColors.ink,
                  child: CustomPaint(
                    painter: IntroPainter(_logo, _controller.value),
                  ),
                ),
              ),
            ),
        ],
      );
    },
    child: widget.child,
  );
}

/// One frame of the intro at time [t], 0 to 1.
class IntroPainter extends CustomPainter {
  const IntroPainter(this.logo, this.t);
  final ui.Image? logo;
  final double t;

  /// The logo's square canvas, and the foot the alif stands on.
  static const _side = 1024.0;
  static const _foot = Offset(905, 903);

  static const _alif = Rect.fromLTRB(830, 350, 970, 912);
  static const _hamza = Rect.fromLTRB(795, 136, 985, 310);
  static const _fatha = Rect.fromLTRB(798, 0, 968, 78);
  static const _firstDot = Rect.fromLTRB(630, 400, 750, 522);
  static const _secondDot = Rect.fromLTRB(510, 400, 630, 522);
  static const _sukun = Rect.fromLTRB(198, 350, 318, 476);
  static const _kasra = Rect.fromLTRB(534, 946, 704, 1024);

  double _at(double from, double to, [Curve curve = Curves.easeOutCubic]) =>
      Interval(from, to, curve: curve).transform(t);

  @override
  void paint(Canvas canvas, Size size) {
    final image = logo;
    if (image == null) return;
    final scale = min(size.width * 0.52, size.height * 0.36) / _side;
    canvas
      ..save()
      ..translate(size.width / 2, size.height / 2)
      ..scale(scale)
      ..translate(-_side / 2, -_side / 2);
    _sunrise(canvas);
    _standingAlif(canvas, image);
    _slidingBody(canvas, image);
    _drop(canvas, image, _hamza, 0.40, 0.54);
    _drop(canvas, image, _fatha, 0.47, 0.61);
    _pop(canvas, image, _firstDot, 0.50);
    _pop(canvas, image, _secondDot, 0.55);
    _pop(canvas, image, _sukun, 0.60);
    _pop(canvas, image, _kasra, 0.64);
    canvas.restore();
  }

  void _sunrise(Canvas canvas) {
    final rise = _at(0.04, 0.52, Curves.easeInOutCubic);
    final centre = Offset(_side / 2, 1150 - 560 * rise);
    final radius = 1150 * (0.7 + 0.3 * rise);
    canvas.drawCircle(
      centre,
      radius,
      Paint()
        ..shader = RadialGradient(
          colors: [
            AqimColors.dawn.withValues(alpha: 0.42 * rise),
            AqimColors.dawn.withValues(alpha: 0.12 * rise),
            AqimColors.dawn.withValues(alpha: 0),
          ],
          stops: const [0, 0.45, 1],
        ).createShader(Rect.fromCircle(center: centre, radius: radius)),
    );
  }

  void _standingAlif(Canvas canvas, ui.Image image) {
    final shown = _at(0, 0.08);
    // Two sleepy nudges, then up, with a little sway at the top.
    final nudge = 0.06 * sin(_at(0.08, 0.2, Curves.linear) * 2 * pi).abs();
    final stand = _at(0.2, 0.44, Curves.easeOutBack);
    final angle = -pi / 2 * (1 - stand) + nudge * (1 - stand);
    canvas
      ..save()
      ..translate(_foot.dx, _foot.dy)
      ..rotate(angle)
      ..translate(-_foot.dx, -_foot.dy);
    _part(canvas, image, _alif, shown);
    canvas.restore();
  }

  void _slidingBody(Canvas canvas, ui.Image image) {
    final arrive = _at(0.34, 0.56, Curves.easeOutBack);
    if (arrive <= 0) return;
    // The kasra shares this box, so it is cut out and drawn on its own.
    final cut = Path.combine(
      PathOperation.difference,
      Path()..addRect(const Rect.fromLTRB(36, 548, 790, 1008)),
      Path()..addRect(_kasra),
    );
    canvas
      ..save()
      ..translate(-260 * (1 - arrive), 0)
      ..clipPath(cut)
      ..drawImage(image, Offset.zero, _ink(_at(0.34, 0.44)))
      ..restore();
  }

  void _drop(Canvas canvas, ui.Image image, Rect part, double from, double to) {
    final fall = _at(from, to, Curves.easeOutBack);
    canvas
      ..save()
      ..translate(0, -190 * (1 - fall));
    _part(canvas, image, part, _at(from, from + 0.05));
    canvas.restore();
  }

  void _pop(Canvas canvas, ui.Image image, Rect part, double from) {
    final grow = _at(from, from + 0.13, Curves.easeOutBack);
    if (grow <= 0) return;
    canvas
      ..save()
      ..translate(part.center.dx, part.center.dy)
      ..scale(grow)
      ..translate(-part.center.dx, -part.center.dy);
    _part(canvas, image, part, 1);
    canvas.restore();
  }

  void _part(Canvas canvas, ui.Image image, Rect part, double opacity) {
    if (opacity > 0) canvas.drawImageRect(image, part, part, _ink(opacity));
  }

  Paint _ink(double opacity) => Paint()
    ..filterQuality = FilterQuality.medium
    ..colorFilter = ColorFilter.mode(
      AqimColors.paper.withValues(alpha: opacity),
      BlendMode.srcIn,
    );

  @override
  bool shouldRepaint(IntroPainter old) => old.t != t || old.logo != logo;
}
