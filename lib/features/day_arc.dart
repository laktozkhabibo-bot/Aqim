import 'dart:math';

import 'package:aqim/core/theme.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:material_ui/material_ui.dart';

/// The day as the sun draws it: prayers sit on its path, "now" glows.
class DayArc extends StatelessWidget {
  const DayArc({
    required this.day,
    required this.now,
    required this.next,
    super.key,
  });
  final DayTimes day;
  final DateTime now;
  final Salah? next;

  @override
  Widget build(BuildContext context) => ExcludeSemantics(
    child: SizedBox(
      height: 148,
      width: double.infinity,
      child: CustomPaint(painter: _ArcPainter(day, now, next)),
    ),
  );
}

class _ArcPainter extends CustomPainter {
  const _ArcPainter(this.day, this.now, this.next);
  final DayTimes day;
  final DateTime now;
  final Salah? next;

  static const _margin = 26.0;

  double get _start => day[Salah.fajr].millisecondsSinceEpoch.toDouble();
  double get _end => day[Salah.isha].millisecondsSinceEpoch.toDouble();
  double get _rise => day.sunrise.millisecondsSinceEpoch.toDouble();
  double get _set => day[Salah.maghrib].millisecondsSinceEpoch.toDouble();

  /// Right to left, like the reader's eye; above the horizon between
  /// sunrise and sunset.
  Offset _point(double time, Size size) {
    final x =
        size.width -
        _margin -
        (time - _start) / (_end - _start) * (size.width - 2 * _margin);
    final height = sin(pi * (time - _rise) / (_set - _rise));
    return Offset(x, size.height * 0.62 - height * size.height * 0.5);
  }

  @override
  void paint(Canvas canvas, Size size) {
    final horizon = size.height * 0.62;
    canvas.drawLine(
      Offset(0, horizon),
      Offset(size.width, horizon),
      Paint()..color = AqimColors.line,
    );
    final time = now.millisecondsSinceEpoch.toDouble().clamp(_start, _end);
    _path(canvas, size, _start, _end, AqimColors.line);
    _path(canvas, size, _start, time, AqimColors.dawn);
    for (final salah in Salah.values) {
      final at = day[salah].millisecondsSinceEpoch.toDouble();
      final point = _point(at, size);
      final passed = at <= now.millisecondsSinceEpoch;
      canvas
        ..drawCircle(point, 5.5, Paint()..color = AqimColors.ink)
        ..drawCircle(
          point,
          4,
          Paint()..color = passed ? AqimColors.dawn : AqimColors.muted,
        );
    }
    if (time > _start && time < _end) {
      final sun = _point(time, size);
      canvas
        ..drawCircle(sun, 15, Paint()..color = const Color(0x33E8B26A))
        ..drawCircle(sun, 8, Paint()..color = AqimColors.dawn);
    }
    for (final salah in Salah.values) {
      final at = day[salah].millisecondsSinceEpoch.toDouble();
      _label(canvas, size, salah, _point(at, size));
    }
  }

  void _path(Canvas canvas, Size size, double from, double to, Color color) {
    if (to <= from) return;
    final path = Path();
    const steps = 72;
    for (var i = 0; i <= steps; i++) {
      final point = _point(from + (to - from) * i / steps, size);
      i == 0
          ? path.moveTo(point.dx, point.dy)
          : path.lineTo(point.dx, point.dy);
    }
    canvas.drawPath(
      path,
      Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.5
        ..strokeCap = StrokeCap.round,
    );
  }

  void _label(Canvas canvas, Size size, Salah salah, Offset point) {
    final isNext = salah == next;
    final text = TextPainter(
      text: TextSpan(
        text: salah.labelOn(now),
        style: TextStyle(
          fontFamily: 'Alexandria',
          fontSize: 12,
          fontWeight: isNext ? FontWeight.w700 : FontWeight.w400,
          color: isNext ? AqimColors.dawn : AqimColors.muted,
        ),
      ),
      textDirection: TextDirection.rtl,
    )..layout();
    // Afternoon labels move inside the arc, clear of the falling line.
    final inside = salah == Salah.asr || salah == Salah.maghrib;
    final x = (inside ? point.dx + 2 : point.dx - text.width / 2).clamp(
      0.0,
      size.width - text.width,
    );
    text.paint(canvas, Offset(x, point.dy + 12));
  }

  @override
  bool shouldRepaint(_ArcPainter old) =>
      old.now.minute != now.minute || old.day != day || old.next != next;
}
