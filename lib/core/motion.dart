import 'package:aqim/core/icons.dart';
import 'package:material_ui/material_ui.dart';

/// True when the user asked the phone to reduce motion.
bool reducedMotion(BuildContext context) =>
    MediaQuery.disableAnimationsOf(context);

/// Sinks a little under the finger and springs back.
class Pressable extends StatefulWidget {
  const Pressable({required this.child, super.key});
  final Widget child;

  @override
  State<Pressable> createState() => _PressableState();
}

class _PressableState extends State<Pressable> {
  bool _down = false;

  void _set(bool down) => setState(() => _down = down);

  @override
  Widget build(BuildContext context) => Listener(
    onPointerDown: (_) => _set(true),
    onPointerUp: (_) => _set(false),
    onPointerCancel: (_) => _set(false),
    child: PressScale(pressed: _down, child: widget.child),
  );
}

/// The scale behind every press in the app.
class PressScale extends StatelessWidget {
  const PressScale({required this.pressed, required this.child, super.key});
  final bool pressed;
  final Widget child;

  @override
  Widget build(BuildContext context) => AnimatedScale(
    scale: pressed && !reducedMotion(context) ? 0.965 : 1,
    duration: Duration(milliseconds: pressed ? 90 : 320),
    curve: pressed ? Curves.easeOut : Curves.easeOutBack,
    child: child,
  );
}

/// Fades and rises into place once; [order] staggers neighbours.
class Entrance extends StatefulWidget {
  const Entrance({required this.child, this.order = 0, super.key});
  final Widget child;
  final int order;

  @override
  State<Entrance> createState() => _EntranceState();
}

class _EntranceState extends State<Entrance>
    with SingleTickerProviderStateMixin {
  static const _stepMillis = 70;
  static const _riseMillis = 420;

  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: Duration(milliseconds: _riseMillis + widget.order * _stepMillis),
  )..forward();

  late final Animation<double> _curve = CurvedAnimation(
    parent: _controller,
    curve: Interval(
      widget.order * _stepMillis / (_riseMillis + widget.order * _stepMillis),
      1,
      curve: Curves.easeOutCubic,
    ),
  );

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (reducedMotion(context)) return widget.child;
    return FadeTransition(
      opacity: _curve,
      child: AnimatedBuilder(
        animation: _curve,
        builder: (_, child) => Transform.translate(
          offset: Offset(0, 18 * (1 - _curve.value)),
          child: child,
        ),
        child: widget.child,
      ),
    );
  }
}

/// An icon that pops when it appears, for the selected tab.
class PopIcon extends StatelessWidget {
  const PopIcon(this.icon, {this.size, super.key});
  final Sign icon;
  final double? size;

  @override
  Widget build(BuildContext context) => TweenAnimationBuilder<double>(
    tween: Tween(begin: reducedMotion(context) ? 1 : 0.6, end: 1),
    duration: const Duration(milliseconds: 420),
    curve: Curves.easeOutBack,
    builder: (_, scale, child) => Transform.scale(scale: scale, child: child),
    child: SignIcon(icon, size: size),
  );
}

/// Cross-fades tabs with a small rise.
class TabFade extends StatelessWidget {
  const TabFade({required this.child, super.key});
  final Widget child;

  @override
  Widget build(BuildContext context) => AnimatedSwitcher(
    duration: Duration(milliseconds: reducedMotion(context) ? 0 : 260),
    switchInCurve: Curves.easeOutCubic,
    switchOutCurve: Curves.easeInCubic,
    layoutBuilder: (current, previous) =>
        Stack(fit: StackFit.expand, children: [...previous, ?current]),
    transitionBuilder: _fadeRise,
    child: child,
  );
}

Widget _fadeRise(Widget child, Animation<double> animation) => FadeTransition(
  opacity: animation,
  child: SlideTransition(
    position: Tween(
      begin: const Offset(0, 0.025),
      end: Offset.zero,
    ).animate(animation),
    child: child,
  ),
);

/// Pages rise gently over the one below.
class RisePageTransitions extends PageTransitionsBuilder {
  const RisePageTransitions();

  @override
  Widget buildTransitions<T>(
    PageRoute<T> route,
    BuildContext context,
    Animation<double> animation,
    Animation<double> secondaryAnimation,
    Widget child,
  ) {
    if (reducedMotion(context)) return child;
    final curve = CurvedAnimation(
      parent: animation,
      curve: Curves.easeOutCubic,
      reverseCurve: Curves.easeInCubic,
    );
    return FadeTransition(
      opacity: curve,
      child: SlideTransition(
        position: Tween(
          begin: const Offset(0, 0.06),
          end: Offset.zero,
        ).animate(curve),
        child: child,
      ),
    );
  }
}
