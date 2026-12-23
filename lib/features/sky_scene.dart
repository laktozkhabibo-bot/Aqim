import 'dart:async';
import 'dart:math';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/features/sky_bodies.dart';
import 'package:aqim/features/sky_timeline.dart';
import 'package:aqim/features/village.dart';
import 'package:material_ui/material_ui.dart';

/// A small living sky over a village: the sun walks a dotted path through the
/// prayers by day, and the moon does so by night.
class SkyScene extends StatefulWidget {
  const SkyScene({
    required this.timeline,
    required this.now,
    required this.next,
    super.key,
  });
  final SkyTimeline timeline;
  final DateTime now;
  final Salah next;

  @override
  State<SkyScene> createState() => _SkySceneState();
}

class _SkySceneState extends State<SkyScene> with TickerProviderStateMixin {
  /// Long, so slow clouds and quick twinkles share one seamless loop.
  late final AnimationController _idle = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 120),
  );
  late final AnimationController _travel = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1900),
  );

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (reducedMotion(context)) {
      _idle.stop();
      _travel.value = 1;
      return;
    }
    if (!_idle.isAnimating) unawaited(_idle.repeat());
    if (_travel.value == 0) unawaited(_travel.forward());
  }

  @override
  void didUpdateWidget(SkyScene old) {
    super.didUpdateWidget(old);
    if (old.timeline != widget.timeline && !reducedMotion(context)) {
      unawaited(_travel.forward(from: 0));
    }
  }

  @override
  void dispose() {
    _idle.dispose();
    _travel.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final view = _SkyView(widget.timeline, widget.now, widget.next);
    return ExcludeSemantics(
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: SizedBox(
          height: 216,
          width: double.infinity,
          child: Stack(
            fit: StackFit.expand,
            children: [
              CustomPaint(painter: _BackPainter(view)),
              RepaintBoundary(
                child: CustomPaint(painter: _LivePainter(view, _idle, _travel)),
              ),
              CustomPaint(painter: _FrontPainter(view)),
            ],
          ),
        ),
      ),
    );
  }
}

/// Geometry and colour shared by the three layers.
class _SkyView {
  _SkyView(this.timeline, this.now, this.next)
    : progress = timeline.fraction(now);
  final SkyTimeline timeline;
  final DateTime now;
  final Salah next;
  final double progress;

  static const _margin = 34.0;
  static const _horizon = 0.7;

  double horizon(Size size) => size.height * _horizon;

  /// Right to left, as the page reads.
  Offset point(double fraction, Size size) {
    final height = timeline.elevation(fraction);
    // The dip below the horizon is flattened to keep labels in view.
    final reach = height > 0 ? 0.48 : 0.17;
    return Offset(
      size.width - _margin - fraction * (size.width - 2 * _margin),
      horizon(size) - height * size.height * reach,
    );
  }

  double get elevation => timeline.elevation(progress);

  (Color, Color) get sky {
    if (timeline.isNight) {
      return (const Color(0xFF111F28), const Color(0xFF2A4656));
    }
    const stops = [
      (-0.45, Color(0xFF162831), Color(0xFF2B4857)),
      (-0.12, Color(0xFF203B4A), Color(0xFF8C6A62)),
      (0.06, Color(0xFF2C5265), Color(0xFFDD9468)),
      (0.38, Color(0xFF2D6278), Color(0xFF86A9A6)),
      (1.0, Color(0xFF2B6B86), Color(0xFF6BA5B8)),
    ];
    final at = elevation.clamp(stops.first.$1, stops.last.$1);
    for (var i = 1; i < stops.length; i++) {
      final (from, fromTop, fromLow) = stops[i - 1];
      final (to, toTop, toLow) = stops[i];
      if (at > to) continue;
      final t = (at - from) / (to - from);
      return (Color.lerp(fromTop, toTop, t)!, Color.lerp(fromLow, toLow, t)!);
    }
    return (stops.last.$2, stops.last.$3);
  }

  double get darkness =>
      timeline.isNight ? 1 : (-elevation * 2.4).clamp(0.0, 1.0);

  bool sameAs(_SkyView other) =>
      other.timeline == timeline &&
      other.next == next &&
      other.now.minute == now.minute;
}

/// Draws the barely visible dots of the path on one side of the horizon.
void _paintDots(
  Canvas canvas,
  Size size,
  _SkyView view, {
  required bool above,
}) {
  const gap = 9.0;
  final ahead = Paint()..color = const Color(0x4DFFFFFF);
  final walked = Paint()..color = const Color(0x99FFD98A);
  var last = view.point(0, size);
  var run = gap;
  for (var i = 0; i <= 600; i++) {
    final fraction = i / 600;
    final point = view.point(fraction, size);
    run += (point - last).distance;
    last = point;
    if (run < gap) continue;
    run = 0;
    if (view.timeline.elevation(fraction) >= 0 != above) continue;
    canvas.drawCircle(point, 1.3, fraction <= view.progress ? walked : ahead);
  }
}

class _BackPainter extends CustomPainter {
  const _BackPainter(this.view);
  final _SkyView view;

  @override
  void paint(Canvas canvas, Size size) {
    final (top, low) = view.sky;
    final area = Offset.zero & size;
    canvas.drawRect(
      area,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: const Alignment(0, 0.45),
          colors: [top, low],
        ).createShader(area),
    );
    if (!view.timeline.isNight && view.elevation < 0.45) {
      // Dawn and sunset gather where the sun meets the ground.
      final sun = view.point(view.progress, size);
      final centre = Offset(sun.dx, view.horizon(size));
      final strength = (1 - (view.elevation - 0.05).abs() / 0.5).clamp(
        0.0,
        1.0,
      );
      final glow = Rect.fromCircle(center: centre, radius: size.height * 0.75);
      canvas.drawRect(
        area,
        Paint()
          ..shader = RadialGradient(
            colors: [
              const Color(0xFFFFB56B).withValues(alpha: 0.65 * strength),
              const Color(0x00FFB56B),
            ],
          ).createShader(glow),
      );
    }
    _paintDots(canvas, size, view, above: true);
  }

  @override
  bool shouldRepaint(_BackPainter old) => !old.view.sameAs(view);
}

class _LivePainter extends CustomPainter {
  _LivePainter(this.view, this.idle, this.travel)
    : super(repaint: Listenable.merge([idle, travel]));
  final _SkyView view;
  final Animation<double> idle;
  final Animation<double> travel;

  @override
  void paint(Canvas canvas, Size size) {
    final beat = idle.value * 2 * pi;
    if (view.darkness > 0) paintStars(canvas, size, beat, view.darkness);
    if (view.darkness < 1) {
      paintClouds(canvas, size, idle.value, 1 - view.darkness);
    }
    paintSmoke(canvas, size, view.horizon(size), idle.value);
    final eased = Curves.easeInOutCubic.transform(travel.value);
    final fraction = view.progress * eased;
    final spot = view.point(fraction, size);
    if (view.timeline.isNight) {
      paintMoon(canvas, spot, beat);
    } else {
      paintSun(canvas, spot, beat, view.timeline.elevation(fraction));
    }
  }

  @override
  bool shouldRepaint(_LivePainter old) => !old.view.sameAs(view);
}

class _FrontPainter extends CustomPainter {
  const _FrontPainter(this.view);
  final _SkyView view;

  @override
  void paint(Canvas canvas, Size size) {
    paintVillage(canvas, size, view.horizon(size), view.darkness);
    _paintDots(canvas, size, view, above: false);
    for (final stop in view.timeline.stops) {
      _stop(canvas, size, stop.salah, stop.at);
    }
  }

  void _stop(Canvas canvas, Size size, Salah salah, DateTime at) {
    final point = view.point(view.timeline.fraction(at), size);
    final isNext = salah == view.next && at.isAfter(view.now);
    final passed = !at.isAfter(view.now);
    canvas
      ..drawCircle(point, 5, Paint()..color = const Color(0x66142129))
      ..drawCircle(
        point,
        3.4,
        Paint()
          ..color = passed || isNext
              ? const Color(0xFFFFD27A)
              : AqimColors.paper,
      );
    if (isNext) {
      canvas.drawCircle(
        point,
        8,
        Paint()
          ..color = const Color(0xCCFFD27A)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.5,
      );
    }
    final text = TextPainter(
      text: TextSpan(
        text: salah.labelOn(at),
        style: TextStyle(
          fontFamily: 'Alexandria',
          fontSize: 12.5,
          fontWeight: isNext ? FontWeight.w700 : FontWeight.w400,
          color: isNext ? const Color(0xFFFFD98F) : AqimColors.paper,
          shadows: const [Shadow(color: Color(0x99101C24), blurRadius: 5)],
        ),
      ),
      textDirection: TextDirection.rtl,
    )..layout();
    final x = (point.dx - text.width / 2).clamp(
      6.0,
      size.width - text.width - 6,
    );
    // By day maghrib and isha sit close together, so their names step apart.
    final apart = view.timeline.isNight
        ? Offset.zero
        : switch (salah) {
            Salah.maghrib => const Offset(12, -2),
            Salah.isha => const Offset(0, 9),
            _ => Offset.zero,
          };
    text.paint(canvas, Offset(x, point.dy + 11) + apart);
  }

  @override
  bool shouldRepaint(_FrontPainter old) => !old.view.sameAs(view);
}
