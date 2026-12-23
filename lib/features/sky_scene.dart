import 'dart:async';
import 'dart:math';
import 'dart:ui' as ui;

import 'package:aqim/core/asset_image.dart';
import 'package:aqim/core/format.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/features/sky_look.dart';
import 'package:aqim/features/sky_timeline.dart';
import 'package:material_ui/material_ui.dart';

/// One fixed card: a real village under a sky that follows the clock, and the
/// five prayers of the day along its foot.
class SkyScene extends StatefulWidget {
  const SkyScene({
    required this.timeline,
    required this.today,
    required this.now,
    required this.next,
    super.key,
  });
  final SkyTimeline timeline;
  final DayTimes today;
  final DateTime now;
  final ({Salah salah, DateTime at}) next;

  @override
  State<SkyScene> createState() => _SkySceneState();
}

class _SkySceneState extends State<SkyScene> with TickerProviderStateMixin {
  /// Long, so drifting clouds and shimmering stars share one seamless loop.
  late final AnimationController _idle = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 180),
  );
  late final AnimationController _travel = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1900),
  );
  ui.Image? _village;
  ui.Image? _clouds;

  @override
  void initState() {
    super.initState();
    unawaited(_load());
  }

  Future<void> _load() async {
    final village = await decodeAsset('assets/sky/village.webp');
    final clouds = await decodeAsset('assets/sky/clouds.webp');
    if (!mounted) {
      village.dispose();
      clouds.dispose();
      return;
    }
    setState(() {
      _village = village;
      _clouds = clouds;
    });
  }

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
    _village?.dispose();
    _clouds?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final view = _SkyView(widget.timeline, widget.now);
    return ClipRRect(
      borderRadius: BorderRadius.circular(24),
      child: LayoutBuilder(
        builder: (context, box) => SizedBox(
          // Leaves room for the countdown above it on short screens.
          height: min(
            box.maxWidth * 0.84,
            MediaQuery.sizeOf(context).height * 0.4,
          ).clamp(210.0, 400.0),
          child: Stack(
            fit: StackFit.expand,
            children: [
              ExcludeSemantics(
                child: RepaintBoundary(
                  child: CustomPaint(
                    painter: _SkyPainter(view, _clouds, _idle, _travel),
                  ),
                ),
              ),
              ExcludeSemantics(
                child: RepaintBoundary(
                  child: CustomPaint(painter: _LandPainter(view, _village)),
                ),
              ),
              Align(
                alignment: Alignment.bottomCenter,
                child: _PrayerRow(
                  today: widget.today,
                  now: widget.now,
                  next: widget.next,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Geometry and light shared by the layers.
class _SkyView {
  _SkyView(this.timeline, this.now)
    : progress = timeline.fraction(now),
      look = SkyLook(timeline.light(now));
  final SkyTimeline timeline;
  final DateTime now;
  final double progress;
  final SkyLook look;

  static const _margin = 30.0;

  /// Where the photo's hills meet its sky, on the card and in the photo.
  static const _horizon = 0.53;
  static const _photoHorizon = 0.385;

  double horizon(Size size) => size.height * _horizon;

  /// Right to left, as the page reads.
  Offset point(double fraction, Size size) {
    final rise = horizon(size) - size.height * 0.13;
    return Offset(
      size.width - _margin - fraction * (size.width - 2 * _margin),
      horizon(size) + 6 - timeline.elevation(fraction) * rise,
    );
  }

  /// The photo spans the card, with its skyline on the card's horizon.
  Rect photo(Size size, ui.Image image) {
    // Tall cards need a wider photo so its foot still reaches the bottom.
    final width = max(
      size.width,
      size.height *
          (1 - _horizon) /
          (1 - _photoHorizon) *
          image.width /
          image.height,
    );
    final height = width * image.height / image.width;
    return Rect.fromLTWH(
      (size.width - width) / 2,
      horizon(size) - height * _photoHorizon,
      width,
      height,
    );
  }

  bool sameAs(_SkyView other) =>
      other.timeline == timeline && other.now.minute == now.minute;
}

class _SkyPainter extends CustomPainter {
  _SkyPainter(this.view, this.clouds, this.idle, this.travel)
    : super(repaint: Listenable.merge([idle, travel]));
  final _SkyView view;
  final ui.Image? clouds;
  final Animation<double> idle;
  final Animation<double> travel;

  @override
  void paint(Canvas canvas, Size size) {
    final look = view.look;
    final area = Offset.zero & size;
    final beat = idle.value * 2 * pi;
    canvas.drawRect(
      area,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [look.top, look.middle, look.low],
          stops: const [0, _SkyView._horizon * 0.55, _SkyView._horizon + 0.03],
        ).createShader(area),
    );
    if (look.darkness > 0) paintStars(canvas, size, beat, look.darkness);
    _ember(canvas, size, area);
    _dots(canvas, size);
    final eased = Curves.easeInOutCubic.transform(travel.value);
    final fraction = view.progress * eased;
    final spot = view.point(fraction, size);
    if (view.timeline.isNight) {
      paintDisc(
        canvas,
        spot,
        const Color(0xFFF3F1E6),
        glow: const Color(0xFFDDE6F5),
        radius: 9,
        beat: beat,
        opacity: 0.35 + 0.65 * look.darkness,
      );
    } else {
      final high = sqrt(view.timeline.elevation(fraction).clamp(0.0, 1.0));
      paintDisc(
        canvas,
        spot,
        Color.lerp(const Color(0xFFFFE2A0), const Color(0xFFFFFAE8), high)!,
        glow: Color.lerp(
          const Color(0xFFFF9A45),
          const Color(0xFFFFF0BF),
          high,
        )!,
        radius: 12 - 2 * high,
        beat: beat,
      );
    }
    _drift(canvas, size);
  }

  /// Dawn and sunset spread from where the sun meets the ground.
  void _ember(Canvas canvas, Size size, Rect area) {
    if (look.ember <= 0) return;
    final x = view.timeline.isNight
        ? _SkyView._margin * 1.6
        : view.point(view.progress, size).dx;
    final glow = Rect.fromCenter(
      center: Offset(x, view.horizon(size)),
      width: size.width * 1.5,
      height: size.height * 0.95,
    );
    canvas
      ..save()
      ..translate(glow.center.dx, glow.center.dy)
      ..scale(1, glow.height / glow.width)
      ..drawCircle(
        Offset.zero,
        glow.width / 2,
        Paint()
          ..shader =
              RadialGradient(
                colors: [
                  const Color(0xFFFFC27A).withValues(alpha: 0.75 * look.ember),
                  const Color(0xFFFF8A5B).withValues(alpha: 0.3 * look.ember),
                  const Color(0x00FF7A5B),
                ],
                stops: const [0, 0.4, 1],
              ).createShader(
                Rect.fromCircle(center: Offset.zero, radius: glow.width / 2),
              ),
      )
      ..restore();
  }

  SkyLook get look => view.look;

  /// The path: dots that can only just be seen.
  void _dots(Canvas canvas, Size size) {
    const gap = 10.0;
    final paint = Paint()..color = const Color(0x52FFFFFF);
    var last = view.point(0, size);
    var run = gap;
    for (var i = 0; i <= 600; i++) {
      final point = view.point(i / 600, size);
      run += (point - last).distance;
      last = point;
      if (run < gap) continue;
      run = 0;
      if (view.timeline.elevation(i / 600) > -0.05) {
        canvas.drawCircle(point, 1.1, paint);
      }
    }
  }

  /// Two layers of cloud at different paces, thinner in front of the sun.
  void _drift(Canvas canvas, Size size) {
    final image = clouds;
    if (image == null) return;
    final height = size.height * 0.6;
    for (final (laps, scale, top, strength) in const [
      (1, 1.0, -0.06, 0.75),
      (2, 0.62, 0.2, 0.45),
    ]) {
      final tall = height * scale;
      final zoom = tall / image.height;
      final shift = ((idle.value * laps + 0.28) % 1) * image.width * zoom;
      final place = Matrix4.diagonal3Values(zoom, zoom, 1)
        ..setTranslationRaw(-shift, top * size.height, 0);
      canvas.drawRect(
        Rect.fromLTWH(0, top * size.height, size.width, tall),
        Paint()
          ..shader = ImageShader(
            image,
            TileMode.repeated,
            TileMode.clamp,
            place.storage,
            filterQuality: FilterQuality.medium,
          )
          ..colorFilter = ColorFilter.mode(
            look.cloud.withValues(alpha: look.cloud.a * strength),
            BlendMode.modulate,
          ),
      );
    }
  }

  @override
  bool shouldRepaint(_SkyPainter old) =>
      !old.view.sameAs(view) || old.clouds != clouds;
}

/// The village, relit for the hour, with lamps in its windows after dark.
class _LandPainter extends CustomPainter {
  const _LandPainter(this.view, this.village);
  final _SkyView view;
  final ui.Image? village;

  /// Windows in the photo: centre and size, as fractions of it.
  static const _windows = [
    (0.2235, 0.553, 0.0165, 0.036),
    (0.4985, 0.531, 0.0125, 0.03),
    (0.5815, 0.529, 0.0135, 0.028),
    (0.5115, 0.648, 0.0125, 0.028),
    (0.797, 0.654, 0.0125, 0.028),
    (0.9305, 0.575, 0.0105, 0.022),
  ];

  @override
  void paint(Canvas canvas, Size size) {
    final image = village;
    if (image != null) {
      final photo = view.photo(size, image);
      canvas.drawImageRect(
        image,
        Offset.zero & Size(image.width + 0.0, image.height + 0.0),
        photo,
        Paint()
          ..filterQuality = FilterQuality.medium
          ..colorFilter = view.look.landFilter,
      );
      _lamps(canvas, photo);
    }
    // Quiet ground for the names.
    final foot = Rect.fromLTRB(0, size.height * 0.62, size.width, size.height);
    canvas.drawRect(
      foot,
      Paint()
        ..shader = const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0x000B161C), Color(0xB80B161C), Color(0xE60B161C)],
          stops: [0, 0.55, 1],
        ).createShader(foot),
    );
  }

  void _lamps(Canvas canvas, Rect photo) {
    final strength = view.look.darkness;
    if (strength <= 0) return;
    for (final (x, y, wide, tall) in _windows) {
      final centre = photo.topLeft + Offset(x * photo.width, y * photo.height);
      final pane = Rect.fromCenter(
        center: centre,
        width: wide * photo.width,
        height: tall * photo.height,
      );
      canvas
        ..drawCircle(
          centre,
          pane.height * 2.4,
          Paint()
            ..shader =
                RadialGradient(
                  colors: [
                    const Color(0xFFFFB45A).withValues(alpha: 0.42 * strength),
                    const Color(0x00FFB45A),
                  ],
                ).createShader(
                  Rect.fromCircle(center: centre, radius: pane.height * 2.4),
                ),
        )
        ..drawRect(
          pane,
          Paint()
            ..color = const Color(0xFFFFCB7D).withValues(alpha: 0.92 * strength)
            ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 0.6),
        );
    }
  }

  @override
  bool shouldRepaint(_LandPainter old) =>
      !old.view.sameAs(view) || old.village != village;
}

/// The five prayers, always in the same places.
class _PrayerRow extends StatelessWidget {
  const _PrayerRow({
    required this.today,
    required this.now,
    required this.next,
  });
  final DayTimes today;
  final DateTime now;
  final ({Salah salah, DateTime at}) next;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(6, 0, 6, 10),
    child: Row(
      children: [
        for (final salah in Salah.values)
          Expanded(
            child: _Prayer(
              name: salah.labelOn(today[salah]),
              // After isha the next fajr is tomorrow's.
              time: formatTime(salah == next.salah ? next.at : today[salah]),
              isNext: salah == next.salah,
              passed: !today[salah].isAfter(now) && salah != next.salah,
            ),
          ),
      ],
    ),
  );
}

class _Prayer extends StatelessWidget {
  const _Prayer({
    required this.name,
    required this.time,
    required this.isNext,
    required this.passed,
  });
  final String name;
  final String time;
  final bool isNext;
  final bool passed;

  @override
  Widget build(BuildContext context) {
    final color = isNext
        ? const Color(0xFFFFD48A)
        : Color.fromRGBO(255, 255, 255, passed ? 0.62 : 0.94);
    return AnimatedContainer(
      duration: const Duration(milliseconds: 400),
      margin: const EdgeInsets.symmetric(horizontal: 2),
      padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 7),
      decoration: BoxDecoration(
        color: isNext ? const Color(0x33FFD48A) : const Color(0x00FFD48A),
        borderRadius: BorderRadius.circular(14),
      ),
      // Shrinks to the space of a small phone instead of wrapping.
      child: FittedBox(
        fit: BoxFit.scaleDown,
        child: Column(
          children: [
            Text(
              name,
              style: TextStyle(
                fontSize: 14,
                color: color,
                fontWeight: isNext ? FontWeight.w700 : FontWeight.w600,
              ),
            ),
            Text(time, style: TextStyle(fontSize: 12, color: color)),
          ],
        ),
      ),
    );
  }
}
