import 'dart:async';
import 'dart:math';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The khatma everyone reads together: thirty stars, one for each juz, that
/// fill with light as anyone reads their pages.
class SharedKhatma extends StatelessWidget {
  const SharedKhatma({
    required this.majlis,
    required this.me,
    required this.mushaf,
    super.key,
  });
  final Majlis majlis;
  final Member me;
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context) {
    final ranges = juzRanges(mushaf);
    return Panel(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            majlis.round == 1
                ? 'ختمتكم معًا'
                : 'ختمتكم معًا، الختمة ${majlis.round}',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
          ),
          Muted(
            'أضاءت ${majlis.coveredCount} من $mushafPages صفحة. '
            'كل نجمة جزء، اضغطها لتأخذه.',
          ),
          const SizedBox(height: 14),
          LayoutBuilder(
            builder: (context, box) {
              final columns = box.maxWidth >= 520 ? 10 : 6;
              final side = min(box.maxWidth / columns, 58).toDouble();
              return Column(
                children: [
                  for (var row = 0; row * columns < 30; row++)
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        for (
                          var i = row * columns;
                          i < (row + 1) * columns;
                          i++
                        )
                          _JuzStar(
                            side: side,
                            juz: i + 1,
                            light:
                                majlis.coveredIn(ranges[i].$1, ranges[i].$2) /
                                (ranges[i].$2 - ranges[i].$1 + 1),
                            holder: majlis.member(majlis.claims[i + 1]),
                            isMine: majlis.claims[i + 1] == me.id,
                            onTap: () => unawaited(
                              showModalBottomSheet<void>(
                                context: context,
                                backgroundColor: AqimColors.deep,
                                showDragHandle: true,
                                isScrollControlled: true,
                                builder: (_) => _JuzSheet(
                                  code: majlis.code,
                                  juz: i + 1,
                                  myId: me.id,
                                  mushaf: mushaf,
                                ),
                              ),
                            ),
                          ),
                      ],
                    ),
                ],
              );
            },
          ),
        ],
      ),
    );
  }
}

class _JuzStar extends StatelessWidget {
  const _JuzStar({
    required this.side,
    required this.juz,
    required this.light,
    required this.holder,
    required this.isMine,
    required this.onTap,
  });
  final double side;
  final int juz;

  /// How much of the juz has been read, 0 to 1.
  final double light;
  final Member? holder;
  final bool isMine;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Semantics(
    button: true,
    label:
        'الجزء $juz، ${(light * 100).round()}٪'
        '${holder == null ? '' : '، أخذه ${holder!.name}'}',
    excludeSemantics: true,
    child: InkResponse(
      onTap: onTap,
      radius: side / 2,
      child: SizedBox(
        width: side,
        height: side + 14,
        child: MediaQuery.withNoTextScaling(
          child: Column(
            children: [
              SizedBox.square(
                dimension: side,
                child: TweenAnimationBuilder<double>(
                  tween: Tween(end: light),
                  duration: const Duration(milliseconds: 900),
                  curve: Curves.easeOutCubic,
                  builder: (_, value, child) => CustomPaint(
                    painter: _StarPainter(value, isMine: isMine),
                    child: child,
                  ),
                  child: Center(
                    child: Text(
                      '$juz',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: light >= 0.55
                            ? AqimColors.deep
                            : AqimColors.paper,
                      ),
                    ),
                  ),
                ),
              ),
              SizedBox(
                height: 14,
                child: Text(
                  holder?.name.split(' ').first ?? '',
                  maxLines: 1,
                  softWrap: false,
                  overflow: TextOverflow.fade,
                  style: TextStyle(
                    fontSize: 9.5,
                    height: 1.2,
                    color: isMine ? AqimColors.dawn : AqimColors.muted,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

/// The eight-pointed star of the mushaf's margins, lit from the bottom up.
class _StarPainter extends CustomPainter {
  const _StarPainter(this.light, {required this.isMine});
  final double light;
  final bool isMine;

  @override
  void paint(Canvas canvas, Size size) {
    final centre = size.center(Offset.zero);
    final outer = size.shortestSide * 0.44;
    // Where the edges of two crossed squares meet.
    final inner = outer * cos(pi / 4) / cos(pi / 8);
    final star = Path();
    for (var i = 0; i < 16; i++) {
      final at =
          centre + Offset.fromDirection(i * pi / 8, i.isEven ? outer : inner);
      i == 0 ? star.moveTo(at.dx, at.dy) : star.lineTo(at.dx, at.dy);
    }
    star.close();
    if (light >= 1) {
      canvas.drawPath(
        star,
        Paint()
          ..color = AqimColors.dawn.withAlpha(90)
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 7),
      );
    }
    canvas
      ..drawPath(star, Paint()..color = AqimColors.raised)
      ..save()
      ..clipPath(star)
      ..drawRect(
        Rect.fromLTRB(
          0,
          centre.dy + outer - 2 * outer * light,
          size.width,
          size.height,
        ),
        Paint()..color = AqimColors.dawn,
      )
      ..restore()
      ..drawPath(
        star,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = isMine ? 2 : 1
          ..color = isMine ? AqimColors.dawn : AqimColors.line,
      );
  }

  @override
  bool shouldRepaint(_StarPainter old) =>
      old.light != light || old.isMine != isMine;
}

/// Take a juz, give it back, or read from it.
class _JuzSheet extends ConsumerWidget {
  const _JuzSheet({
    required this.code,
    required this.juz,
    required this.myId,
    required this.mushaf,
  });
  final String code;
  final int juz;
  final String myId;
  final Mushaf mushaf;

  /// The first page of the juz nobody has read yet.
  int _nextPage(Majlis majlis) {
    final (first, last) = mushaf.juzPages(juz);
    for (var page = first; page <= last; page++) {
      if (majlis.covered[page - 1] == '0') return page;
    }
    return first;
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final majlis = ref.watch(majalisProvider.select((m) => m.live[code]));
    if (majlis == null) return const SizedBox(height: 120);
    final (first, last) = mushaf.juzPages(juz);
    final holder = majlis.member(majlis.claims[juz]);
    final isMine = holder?.id == myId;
    final notifier = ref.read(majalisProvider.notifier);
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'الجزء $juz',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            Muted(
              'من صفحة $first إلى $last. '
              'قُرئ منه ${majlis.coveredIn(first, last)} '
              'من ${last - first + 1}.',
            ),
            if (holder != null)
              Muted(isMine ? 'أخذتَ هذا الجزء.' : 'أخذه ${holder.name}.'),
            const SizedBox(height: 16),
            if (holder == null || isMine)
              FilledButton(
                onPressed: () {
                  Navigator.of(context).pop();
                  unawaited(
                    report(context, notifier.claim(code, juz, on: !isMine)),
                  );
                },
                child: Text(isMine ? 'اتركه لغيري' : 'آخذ هذا الجزء'),
              ),
            const SizedBox(height: 6),
            TextButton(
              onPressed: () {
                final navigator = Navigator.of(context)..pop();
                unawaited(
                  push(
                    navigator.context,
                    MushafScreen(page: _nextPage(majlis)),
                  ),
                );
              },
              child: const Text('اقرأ منه الآن'),
            ),
          ],
        ),
      ),
    );
  }
}
