import 'dart:async';
import 'dart:math';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/sky.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/system.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

final _hasCompassProvider = FutureProvider.autoDispose<bool>(
  (ref) => ref.watch(systemProvider).hasCompass(),
);

final _headingProvider = StreamProvider.autoDispose<Heading>((ref) {
  final place = ref.watch(settingsProvider.select((s) => s.place));
  if (place == null) return const Stream.empty();
  return ref.watch(systemProvider).headings(place.lat, place.lon);
});

/// Points at the Kaaba with the compass, or with the sun when there is none.
class QiblaScreen extends ConsumerWidget {
  const QiblaScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final place = ref.watch(settingsProvider.select((s) => s.place));
    if (place == null) return const SizedBox.shrink();
    final bearing = qiblaBearing(place.lat, place.lon);
    final hasCompass = ref.watch(_hasCompassProvider).value;
    return PageBody(
      children: [
        const SizedBox(height: 8),
        if (hasCompass ?? true)
          _LiveCompass(bearing: bearing)
        else
          _StillDial(bearing: bearing),
        const SizedBox(height: 24),
        _Facts(place: place, bearing: bearing),
        const SizedBox(height: 14),
        _SunGuide(place: place, bearing: bearing),
      ],
    );
  }
}

class _LiveCompass extends ConsumerStatefulWidget {
  const _LiveCompass({required this.bearing});
  final double bearing;

  @override
  ConsumerState<_LiveCompass> createState() => _LiveCompassState();
}

class _LiveCompassState extends ConsumerState<_LiveCompass> {
  static const _alignedDegrees = 2;
  bool _wasAligned = false;

  @override
  Widget build(BuildContext context) {
    ref.listen(_headingProvider, (_, next) {
      final heading = next.value;
      if (heading == null) return;
      final aligned =
          turnBetween(heading.degrees, widget.bearing).abs() <= _alignedDegrees;
      if (aligned && !_wasAligned) unawaited(HapticFeedback.mediumImpact());
      _wasAligned = aligned;
    });
    final heading = ref.watch(_headingProvider).value;
    if (heading == null) {
      return const SizedBox(
        height: 340,
        child: Center(child: CircularProgressIndicator()),
      );
    }
    final turn = turnBetween(heading.degrees, widget.bearing);
    final aligned = turn.abs() <= _alignedDegrees;
    return Column(
      children: [
        Text(
          aligned
              ? 'أنت باتجاه القبلة'
              : 'استدر ${turn > 0 ? 'يمينًا' : 'يسارًا'} ${turn.abs().round()}°',
          style: TextStyle(
            fontSize: 26,
            fontWeight: FontWeight.w700,
            color: aligned ? AqimColors.dawn : AqimColors.paper,
          ),
        ),
        const SizedBox(height: 16),
        QiblaDial(
          heading: heading.degrees,
          bearing: widget.bearing,
          aligned: aligned,
        ),
        const SizedBox(height: 12),
        Muted(_advice(heading), align: TextAlign.center),
      ],
    );
  }

  String _advice(Heading heading) {
    if (heading.tilt > 35) return 'ضع الهاتف أفقيًا كأنه على طاولة.';
    if (heading.fieldError > 15) {
      return 'يوجد معدن أو مغناطيس قريب يشوّش البوصلة. ابتعد عنه.';
    }
    if (heading.accuracy < 2) {
      return 'البوصلة تحتاج معايرة: حرّك الهاتف على شكل رقم 8 عدة مرات.';
    }
    return 'البوصلة مستقرة. أبعد الهاتف عن المعادن والأغطية المغناطيسية.';
  }
}

class _StillDial extends StatelessWidget {
  const _StillDial({required this.bearing});
  final double bearing;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      QiblaDial(heading: 0, bearing: bearing, aligned: false),
      const SizedBox(height: 12),
      const Muted(
        'لا بوصلة في هذا الجهاز. وجّه أعلى الدائرة نحو الشمال، '
        'أو استعن بالشمس في الأسفل.',
        align: TextAlign.center,
      ),
    ],
  );
}

/// A dial whose top is where the phone points.
class QiblaDial extends StatelessWidget {
  const QiblaDial({
    required this.heading,
    required this.bearing,
    required this.aligned,
    super.key,
  });
  final double heading;
  final double bearing;
  final bool aligned;

  @override
  Widget build(BuildContext context) => Semantics(
    label: 'القبلة على ${bearing.toStringAsFixed(1)} درجة من الشمال',
    child: Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 340),
        child: AspectRatio(
          aspectRatio: 1,
          child: CustomPaint(painter: _DialPainter(heading, bearing, aligned)),
        ),
      ),
    ),
  );
}

class _DialPainter extends CustomPainter {
  const _DialPainter(this.heading, this.bearing, this.aligned);
  final double heading;
  final double bearing;
  final bool aligned;

  Offset _at(Offset center, double radius, double degrees) {
    final angle = (degrees - heading - 90) * pi / 180;
    return center + Offset(cos(angle), sin(angle)) * radius;
  }

  @override
  void paint(Canvas canvas, Size size) {
    final center = size.center(Offset.zero);
    final radius = size.width / 2 - 14;
    final face = Rect.fromCircle(center: center, radius: radius);
    canvas
      ..drawCircle(
        center,
        radius,
        Paint()
          ..shader = const RadialGradient(
            colors: [Color(0xFF294452), AqimColors.deep],
          ).createShader(face),
      )
      ..drawCircle(
        center,
        radius,
        Paint()
          ..color = aligned ? AqimColors.dawn : AqimColors.line
          ..style = PaintingStyle.stroke
          ..strokeWidth = aligned ? 3 : 1.5,
      );
    final tick = Paint()
      ..strokeWidth = 2
      ..strokeCap = StrokeCap.round;
    for (var degrees = 0; degrees < 360; degrees += 5) {
      final major = degrees % 30 == 0;
      if (_nearQibla(degrees, 13)) continue;
      tick.color = major ? AqimColors.muted : AqimColors.line;
      canvas.drawLine(
        _at(center, radius - 8, degrees.toDouble()),
        _at(center, radius - (major ? 19 : 13), degrees.toDouble()),
        tick,
      );
    }
    const names = {0: 'شمال', 90: 'شرق', 180: 'جنوب', 270: 'غرب'};
    for (final MapEntry(:key, :value) in names.entries) {
      if (_nearQibla(key, 24)) continue;
      _text(canvas, value, _at(center, radius - 38, key.toDouble()));
    }
    _arrow(canvas, center, radius);
    _kaaba(canvas, _at(center, radius - 36, bearing), radius * 0.17);
    _pointer(canvas, center, radius);
  }

  /// Marks this close to the Kaaba give way to it.
  bool _nearQibla(int degrees, int gap) =>
      turnBetween(degrees.toDouble(), bearing).abs() < gap;

  /// A folded-paper arrow: one half catches the light.
  void _arrow(Canvas canvas, Offset center, double radius) {
    final length = radius * 0.52;
    final half = radius * 0.2;
    canvas
      ..save()
      ..translate(center.dx, center.dy)
      ..rotate((bearing - heading) * pi / 180);
    Path side(double sign) => Path()
      ..moveTo(0, -length)
      ..lineTo(sign * half, length * 0.62)
      ..lineTo(0, length * 0.36)
      ..close();
    final outline = Path()
      ..addPath(side(-1), Offset.zero)
      ..addPath(side(1), Offset.zero);
    canvas
      ..drawPath(
        outline,
        Paint()
          ..color = AqimColors.dawn.withValues(alpha: aligned ? 0.75 : 0.28)
          ..maskFilter = MaskFilter.blur(BlurStyle.normal, aligned ? 16 : 9),
      )
      ..drawPath(side(-1), Paint()..color = const Color(0xFFFFD391))
      ..drawPath(side(1), Paint()..color = const Color(0xFFCF8F45))
      ..restore();
  }

  /// The Kaaba in three faces, kept upright: black cloth, gold band, door.
  void _kaaba(Canvas canvas, Offset at, double half) {
    final depth = half * 0.42;
    final tall = half * 1.12;
    Offset p(double x, double y) => at + Offset(x * half, y);
    Path face(List<Offset> points) => Path()..addPolygon(points, true);
    // Height along a side wall, 0 at the roof and 1 at the ground.
    Path band(double from, double to, double sign) => face([
      p(0, -tall + depth * 2 + (tall * 2 - depth * 2) * from),
      p(sign, -tall + depth + (tall * 2 - depth * 2) * from),
      p(sign, -tall + depth + (tall * 2 - depth * 2) * to),
      p(0, -tall + depth * 2 + (tall * 2 - depth * 2) * to),
    ]);
    canvas
      ..drawCircle(
        at,
        half * 1.55,
        Paint()
          ..color = AqimColors.dawn.withValues(alpha: aligned ? 0.5 : 0.2)
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 10),
      )
      ..drawPath(band(0, 1, -1), Paint()..color = const Color(0xFF1B1B1E))
      ..drawPath(band(0, 1, 1), Paint()..color = const Color(0xFF0C0C0E))
      ..drawPath(
        face([
          p(0, -tall),
          p(1, -tall + depth),
          p(0, -tall + depth * 2),
          p(-1, -tall + depth),
        ]),
        Paint()..color = const Color(0xFF4A4A50),
      )
      ..drawPath(band(0.2, 0.34, -1), Paint()..color = const Color(0xFFF0C26B))
      ..drawPath(band(0.2, 0.34, 1), Paint()..color = const Color(0xFFB98236));
    // The gold door on the lit wall.
    Offset wall(double along, double height) => Offset.lerp(
      p(0, -tall + depth * 2 + (tall * 2 - depth * 2) * height),
      p(-1, -tall + depth + (tall * 2 - depth * 2) * height),
      along,
    )!;
    final edges = Paint()
      ..color = const Color(0x80F0C26B)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1;
    canvas
      ..drawPath(
        face([
          wall(0.28, 0.5),
          wall(0.56, 0.5),
          wall(0.56, 0.92),
          wall(0.28, 0.92),
        ]),
        Paint()..color = const Color(0xFFE0AC55),
      )
      ..drawPath(band(0, 1, -1), edges)
      ..drawPath(band(0, 1, 1), edges);
  }

  void _pointer(Canvas canvas, Offset center, double radius) {
    final top = Offset(center.dx, center.dy - radius);
    canvas.drawPath(
      Path()
        ..moveTo(top.dx, top.dy + 10)
        ..lineTo(top.dx - 11, top.dy - 12)
        ..lineTo(top.dx + 11, top.dy - 12)
        ..close(),
      Paint()..color = aligned ? AqimColors.dawn : AqimColors.paper,
    );
  }

  void _text(Canvas canvas, String text, Offset at) {
    final painter = TextPainter(
      text: TextSpan(
        text: text,
        style: const TextStyle(
          fontFamily: 'Alexandria',
          fontSize: 13,
          color: AqimColors.paper,
        ),
      ),
      textDirection: TextDirection.rtl,
    )..layout();
    painter.paint(canvas, at - Offset(painter.width / 2, painter.height / 2));
  }

  @override
  bool shouldRepaint(_DialPainter old) =>
      old.heading != heading ||
      old.bearing != bearing ||
      old.aligned != aligned;
}

class _Facts extends StatelessWidget {
  const _Facts({required this.place, required this.bearing});
  final Place place;
  final double bearing;

  @override
  Widget build(BuildContext context) => Text(
    'القبلة على ${bearing.toStringAsFixed(1)}° من الشمال الحقيقي، '
    'والكعبة على بُعد ${kaabaDistanceKm(place.lat, place.lon).round()} كم',
    textAlign: TextAlign.center,
    style: const TextStyle(height: 1.7),
  );
}

/// The sun needs no calibration: it is the most exact check of all.
class _SunGuide extends ConsumerWidget {
  const _SunGuide({required this.place, required this.bearing});
  final Place place;
  final double bearing;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final sun = sunPosition(ref.watch(clockProvider)(), place.lat, place.lon);
    final turn = turnBetween(sun.azimuth, bearing);
    final text = switch (sun.altitude) {
      < 1 => 'الشمس غائبة الآن. نهارًا سترى هنا اتجاه القبلة نسبةً إليها.',
      > 80 => 'الشمس فوق رأسك تقريبًا. عُد بعد ساعة للتأكد بها.',
      _ =>
        'قف مواجهًا جهة الشمس، ثم استدر '
            '${turn > 0 ? 'يمينًا' : 'يسارًا'} ${turn.abs().round()}°. '
            'لا تنظر إلى الشمس مباشرة.',
    };
    return Panel(
      child: Row(
        children: [
          const SignIcon(Sign.sun, color: AqimColors.dawn),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'تأكد بالشمس',
                  style: TextStyle(fontWeight: FontWeight.w600),
                ),
                Muted(text),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
