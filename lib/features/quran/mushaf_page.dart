import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:material_ui/material_ui.dart';

/// One page as printed: surah and juz above, page number below.
class MushafPageView extends StatefulWidget {
  const MushafPageView({
    required this.mushaf,
    required this.press,
    required this.number,
    required this.paper,
    required this.marks,
    required this.onSpot,
    this.isRead,
    this.onToggleRead,
    this.selected,
    this.texts,
    super.key,
  });
  final Mushaf mushaf;
  final PagePress press;
  final int number;
  final Paper paper;
  final List<Mark> marks;

  /// A held word, with how many words its ayah has.
  final void Function(Spot spot, int words) onSpot;

  /// Null outside a session's wird, where pages are not ticked off.
  final bool? isRead;
  final VoidCallback? onToggleRead;
  final Spot? selected;

  /// Plain ayah texts for screen readers, once loaded.
  final List<String>? texts;

  @override
  State<MushafPageView> createState() => _MushafPageViewState();
}

class _MushafPageViewState extends State<MushafPageView> {
  late final MushafPage _page = widget.mushaf.page(widget.number);
  late bool _ready = hasPageFonts(_page);

  @override
  void initState() {
    super.initState();
    if (!_ready) unawaited(_load());
  }

  Future<void> _load() async {
    await loadPageFonts(_page);
    if (mounted) setState(() => _ready = true);
  }

  /// Opens the menu of the word at [at], if there is one.
  void _hold(PageLayout layout, Offset at) {
    final spot = layout.spotAt(at);
    if (spot != null) widget.onSpot(spot, layout.wordsIn(spot.ayah));
  }

  String _quarterLabel(int ayah) {
    final quarter = widget.mushaf.quarterOf(ayah);
    final hizb = arabicDigits((quarter - 1) ~/ 4 + 1);
    return switch ((quarter - 1) % 4) {
      0 => 'الحزب $hizb',
      1 => 'ربع الحزب $hizb',
      2 => 'نصف الحزب $hizb',
      _ => 'ثلاثة أرباع الحزب $hizb',
    };
  }

  @override
  Widget build(BuildContext context) {
    final paper = widget.paper;
    final mushaf = widget.mushaf;
    final first = _page.firstAyah;
    final last = _page.lastAyah;
    final scale = MediaQuery.devicePixelRatioOf(context);
    // Whole screen pixels, so that a printed page is as sharp as drawn text.
    double snap(double value) => (value * scale).roundToDouble() / scale;
    final small = TextStyle(color: paper.faint, fontSize: 12.5, height: 1.3);
    final text = widget.texts;
    final marked = {
      for (final mark in widget.marks)
        if (mark.ayah >= first && mark.ayah <= last) mark.ayah,
    };
    final isRead = widget.isRead;
    return MediaQuery.withNoTextScaling(
      child: ColoredBox(
        color: paper.ground,
        child: Stack(
          fit: StackFit.expand,
          children: [
            Padding(
              padding: EdgeInsets.symmetric(
                horizontal: snap(14),
                vertical: snap(6),
              ),
              child: Column(
                children: [
                  SizedBox(
                    height: snap(22),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Text(
                            'سورة ${mushaf.surahsOn(widget.number)}',
                            style: small,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        Text(
                          'الجزء ${arabicDigits(mushaf.juzOf(first))}',
                          style: small,
                        ),
                      ],
                    ),
                  ),
                  Expanded(
                    child: LayoutBuilder(
                      builder: (context, box) {
                        if (!_ready) return const SizedBox.expand();
                        final printed = widget.press.page(
                          widget.number,
                          box.biggest,
                          paper,
                          scale,
                        );
                        return Semantics(
                          label: text == null
                              ? 'صفحة ${widget.number}'
                              : text.sublist(first - 1, last).join(' '),
                          child: GestureDetector(
                            onLongPressStart: (press) =>
                                _hold(printed.layout, press.localPosition),
                            onSecondaryTapUp: (press) =>
                                _hold(printed.layout, press.localPosition),
                            child: RepaintBoundary(
                              child: CustomPaint(
                                size: box.biggest,
                                painter: PagePainter(
                                  page: printed,
                                  marked: marked,
                                  selected: widget.selected,
                                ),
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                  SizedBox(
                    height: snap(34),
                    child: Row(
                      children: [
                        Expanded(
                          child: Text(_quarterLabel(first), style: small),
                        ),
                        Text(
                          arabicDigits(widget.number),
                          style: small.copyWith(
                            fontSize: 15,
                            fontWeight: FontWeight.w600,
                            color: paper.gold,
                          ),
                        ),
                        Expanded(
                          child: isRead == null
                              ? const SizedBox.shrink()
                              : Align(
                                  alignment: AlignmentDirectional.centerEnd,
                                  child: _ReadTick(
                                    isRead: isRead,
                                    paper: paper,
                                    onTap: widget.onToggleRead,
                                  ),
                                ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            IgnorePointer(child: _Ribbon(isHung: marked.isNotEmpty)),
          ],
        ),
      ),
    );
  }
}

/// Drops the ribbon in when a mark is placed, and draws it up when removed.
class _Ribbon extends StatelessWidget {
  const _Ribbon({required this.isHung});
  final bool isHung;

  @override
  Widget build(BuildContext context) => Semantics(
    label: isHung ? 'على هذه الصفحة علامة' : null,
    child: TweenAnimationBuilder<double>(
      tween: Tween(begin: isHung ? 1 : 0, end: isHung ? 1 : 0),
      duration: Duration(milliseconds: reducedMotion(context) ? 0 : 380),
      curve: Curves.easeOutCubic,
      builder: (_, shown, _) =>
          CustomPaint(painter: RibbonPainter(shown), size: Size.infinite),
    ),
  );
}

/// Ticks the page off the wird.
class _ReadTick extends StatelessWidget {
  const _ReadTick({
    required this.isRead,
    required this.paper,
    required this.onTap,
  });
  final bool isRead;
  final Paper paper;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) => Semantics(
    button: true,
    child: Material(
      color: isRead ? Colors.transparent : AqimColors.raised,
      borderRadius: BorderRadius.circular(15),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                isRead ? 'قُرئت' : 'قرأتها',
                style: TextStyle(
                  fontSize: 13,
                  height: 1.3,
                  fontWeight: FontWeight.w600,
                  color: isRead ? paper.gold : AqimColors.paper,
                ),
              ),
              const SizedBox(width: 6),
              SignIcon(
                isRead ? Sign.done : Sign.empty,
                size: 18,
                color: isRead ? paper.gold : AqimColors.dawn,
              ),
            ],
          ),
        ),
      ),
    ),
  );
}
