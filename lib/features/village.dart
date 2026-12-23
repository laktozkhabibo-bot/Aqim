import 'dart:math';

import 'package:material_ui/material_ui.dart';

/// One farmhouse: place across the scene, drop below the horizon, and size.
typedef _House = ({
  double x,
  double drop,
  double scale,
  bool chimney,
  int wall,
});

const List<_House> _houses = [
  (x: 0.27, drop: 5, scale: 0.72, chimney: false, wall: 1),
  (x: 0.71, drop: 5, scale: 0.76, chimney: true, wall: 0),
  (x: 0.61, drop: 9, scale: 0.92, chimney: false, wall: 2),
  (x: 0.37, drop: 12, scale: 1.12, chimney: true, wall: 0),
];

/// Trees as (place across, drop, scale), palms and round trees.
const _palms = [(0.485, 11.0, 1.0), (0.525, 9.0, 0.76), (0.8, 6.0, 0.7)];
const _trees = [(0.2, 6.0, 0.8), (0.445, 10.0, 0.72), (0.665, 9.0, 0.8)];

/// Day colours that sink to night as [darkness] goes to 1.
class _Shades {
  const _Shades(this.darkness);
  final double darkness;

  Color call(int day, int night) =>
      Color.lerp(Color(day), Color(night), darkness)!;
}

/// A quiet village on low hills; its windows light up after dark.
void paintVillage(Canvas canvas, Size size, double horizon, double darkness) {
  final shade = _Shades(darkness);
  Path hills(double top, double swell, double waves, double shift) {
    final path = Path()..moveTo(0, size.height);
    for (var i = 0; i <= 60; i++) {
      final lift = (1 - sin(i / 60 * 2 * pi * waves + shift)) / 2;
      path.lineTo(size.width * i / 60, top + swell * lift);
    }
    return path
      ..lineTo(size.width, size.height)
      ..close();
  }

  canvas
    ..drawPath(
      hills(horizon - 13, 14, 1.3, 2.2),
      Paint()..color = shade(0xFF5E8A78, 0xFF20363F),
    )
    ..drawPath(
      hills(horizon - 1, 6, 1.1, 0.4),
      Paint()..color = shade(0xFF4A7560, 0xFF1A2E35),
    );
  for (final (x, drop, scale) in _trees) {
    _tree(canvas, Offset(x * size.width, horizon + drop), scale, shade);
  }
  for (final (x, drop, scale) in _palms) {
    _palm(canvas, Offset(x * size.width, horizon + drop), scale, shade);
  }
  for (final house in _houses) {
    _house(canvas, _base(house, size, horizon), house, shade);
  }
  canvas.drawPath(
    hills(horizon + 11, 5, 1.4, 1.9),
    Paint()..color = shade(0xFF355A4B, 0xFF14252B),
  );
}

/// Thin smoke from the chimneys, drawn behind the houses.
void paintSmoke(Canvas canvas, Size size, double horizon, double loop) {
  for (final house in _houses.where((h) => h.chimney)) {
    final top =
        _base(house, size, horizon) + const Offset(9, -31) * house.scale;
    for (var i = 0; i < 5; i++) {
      final age = (loop * 20 + i / 5 + house.x) % 1;
      canvas.drawCircle(
        top + Offset(5 * age + 2.2 * sin(age * 6 + i), -26 * age),
        (1.4 + 3.6 * age) * house.scale,
        Paint()..color = Colors.white.withValues(alpha: 0.24 * sin(pi * age)),
      );
    }
  }
}

Offset _base(_House house, Size size, double horizon) =>
    Offset(house.x * size.width, horizon + house.drop);

void _house(Canvas canvas, Offset base, _House house, _Shades shade) {
  const walls = [
    (0xFFE9D3AE, 0xFF3A4A50),
    (0xFFDDBE95, 0xFF35454B),
    (0xFFF0E1C6, 0xFF405157),
  ];
  final (day, night) = walls[house.wall];
  final roof = Paint()..color = shade(0xFFA85F45, 0xFF2B3238);
  canvas
    ..save()
    ..translate(base.dx, base.dy)
    ..scale(house.scale);
  if (house.chimney) {
    canvas.drawRect(const Rect.fromLTRB(6.5, -31, 11.5, -18), roof);
  }
  canvas
    ..drawRect(
      const Rect.fromLTRB(-16, -16, 16, 6),
      Paint()..color = shade(day, night),
    )
    ..drawPath(
      Path()
        ..moveTo(-20, -15)
        ..lineTo(-11, -28)
        ..lineTo(11, -28)
        ..lineTo(20, -15)
        ..close(),
      roof,
    )
    ..drawRRect(
      RRect.fromRectAndCorners(
        const Rect.fromLTRB(-3.2, -10, 3.2, 6),
        topLeft: const Radius.circular(3.2),
        topRight: const Radius.circular(3.2),
      ),
      Paint()..color = shade(0xFF7A4E38, 0xFF222B30),
    );
  final window = Paint()..color = shade(0xFF6E8C93, 0xFFFFC96B);
  for (final x in const [-10.0, 10.0]) {
    if (shade.darkness > 0) {
      canvas.drawCircle(
        Offset(x, -8),
        8,
        Paint()
          ..color = const Color(0xFFFFC96B)
              .withValues(alpha: 0.2 * shade.darkness)
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 4),
      );
    }
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromCenter(center: Offset(x, -8), width: 5, height: 5.6),
        const Radius.circular(1),
      ),
      window,
    );
  }
  canvas.restore();
}

void _tree(Canvas canvas, Offset base, double scale, _Shades shade) {
  final leaf = Paint()..color = shade(0xFF3F6B4C, 0xFF182B2E);
  canvas
    ..save()
    ..translate(base.dx, base.dy)
    ..scale(scale)
    ..drawRect(
      const Rect.fromLTRB(-1.5, -12, 1.5, 6),
      Paint()..color = shade(0xFF6B4B36, 0xFF1C272B),
    )
    ..drawCircle(const Offset(0, -21), 9, leaf)
    ..drawCircle(const Offset(-6, -15), 6.5, leaf)
    ..drawCircle(const Offset(6, -15), 6.5, leaf)
    ..restore();
}

void _palm(Canvas canvas, Offset base, double scale, _Shades shade) {
  final leaf = Paint()..color = shade(0xFF3C6A47, 0xFF182C2D);
  const crown = Offset(2, -33);
  canvas
    ..save()
    ..translate(base.dx, base.dy)
    ..scale(scale)
    ..drawPath(
      Path()
        ..moveTo(0, 6)
        ..quadraticBezierTo(-1.5, -16, crown.dx, crown.dy),
      Paint()
        ..color = shade(0xFF7A5A40, 0xFF1D292D)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.6
        ..strokeCap = StrokeCap.round,
    );
  for (final (x, y, lift) in const [
    (-14.0, 5.0, -8.0),
    (-12.0, -5.0, -11.0),
    (-3.0, -13.0, -11.0),
    (7.0, -11.0, -11.0),
    (13.0, -3.0, -10.0),
    (13.0, 6.0, -7.0),
  ]) {
    final tip = crown + Offset(x, y);
    final arch = crown + Offset(x * 0.5, y * 0.5 + lift * 0.6);
    canvas.drawPath(
      Path()
        ..moveTo(crown.dx, crown.dy)
        ..quadraticBezierTo(arch.dx, arch.dy - 2, tip.dx, tip.dy)
        ..quadraticBezierTo(arch.dx, arch.dy + 3.5, crown.dx, crown.dy),
      leaf,
    );
  }
  canvas.restore();
}
