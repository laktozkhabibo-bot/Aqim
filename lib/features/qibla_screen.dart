import 'dart:async';
import 'dart:math';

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
    canvas.drawCircle(center, radius, Paint()..color = AqimColors.deep);
    final tick = Paint()..strokeWidth = 2;
    for (var degrees = 0; degrees < 360; degrees += 5) {
      final major = degrees % 30 == 0;
      tick.color = major ? AqimColors.muted : AqimColors.line;
      canvas.drawLine(
        _at(center, radius - 6, degrees.toDouble()),
        _at(center, radius - (major ? 18 : 12), degrees.toDouble()),
        tick,
      );
    }
    const names = {0: 'شمال', 90: 'شرق', 180: 'جنوب', 270: 'غرب'};
    for (final MapEntry(:key, :value) in names.entries) {
      _text(canvas, value, _at(center, radius - 40, key.toDouble()));
    }
    _needle(canvas, center, radius);
    _pointer(canvas, center, radius);
  }

  void _needle(Canvas canvas, Offset center, double radius) {
    final tip = _at(center, radius - 62, bearing);
    canvas
      ..drawLine(
        center,
        tip,
        Paint()
          ..color = AqimColors.dawn
          ..strokeWidth = 6
          ..strokeCap = StrokeCap.round,
      )
      ..drawCircle(center, 9, Paint()..color = AqimColors.dawn);
    // A small Kaaba at the tip, kept upright.
    final cube = Rect.fromCenter(center: tip, width: 34, height: 34);
    canvas
      ..drawRRect(
        RRect.fromRectAndRadius(cube, const Radius.circular(5)),
        Paint()..color = AqimColors.paper,
      )
      ..drawRect(
        Rect.fromLTWH(cube.left, cube.top + 8, 34, 5),
        Paint()..color = AqimColors.dawn,
      );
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
          const Icon(Icons.wb_sunny_outlined, color: AqimColors.dawn),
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
