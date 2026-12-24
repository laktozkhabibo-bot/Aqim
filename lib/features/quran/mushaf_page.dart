import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:material_ui/material_ui.dart';

/// One page as printed: surah and juz above, page number below.
class MushafPageView extends StatefulWidget {
  const MushafPageView({
    required this.mushaf,
    required this.number,
    required this.paper,
    required this.marks,
    required this.isRead,
    required this.onToggleRead,
    required this.onAyah,
    this.selected,
    this.texts,
    super.key,
  });
  final Mushaf mushaf;
  final int number;
  final Paper paper;
  final List<Mark> marks;
  final bool isRead;
  final VoidCallback onToggleRead;
  final ValueChanged<int> onAyah;
  final int? selected;

  /// Plain ayah texts for screen readers, once loaded.
  final List<String>? texts;

  @override
  State<MushafPageView> createState() => _MushafPageViewState();
}

class _MushafPageViewState extends State<MushafPageView> {
  late final MushafPage _page = widget.mushaf.page(widget.number);
  bool _ready = false;
  PageLayout? _layout;
  Paper? _layoutPaper;

  @override
  void initState() {
    super.initState();
    unawaited(_load());
  }

  Future<void> _load() async {
    await loadPageFonts(_page);
    if (mounted) setState(() => _ready = true);
  }

  PageLayout _layoutFor(Size size) {
    final old = _layout;
    if (old != null && old.size == size && _layoutPaper == widget.paper) {
      return old;
    }
    old?.dispose();
    _layoutPaper = widget.paper;
    return _layout = PageLayout(_page, size, widget.paper);
  }

  @override
  void dispose() {
    _layout?.dispose();
    super.dispose();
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
    final small = TextStyle(color: paper.faint, fontSize: 12.5, height: 1.3);
    final text = widget.texts;
    return MediaQuery.withNoTextScaling(
      child: ColoredBox(
        color: paper.ground,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 6, 14, 6),
          child: Column(
            children: [
              Row(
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
              const SizedBox(height: 4),
              Expanded(
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    border: Border.all(color: paper.gold, width: 1.2),
                  ),
                  child: Container(
                    margin: const EdgeInsets.all(3),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 7,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      border: Border.all(
                        color: paper.gold.withAlpha(150),
                        width: 0.6,
                      ),
                    ),
                    child: LayoutBuilder(
                      builder: (context, box) {
                        if (!_ready) return const SizedBox.expand();
                        final layout = _layoutFor(box.biggest);
                        return Semantics(
                          label: text == null
                              ? 'صفحة ${widget.number}'
                              : text
                                    .sublist(first - 1, _page.lastAyah)
                                    .join(' '),
                          child: GestureDetector(
                            onLongPressStart: (press) {
                              final ayah = layout.ayahAt(press.localPosition);
                              if (ayah != null) widget.onAyah(ayah);
                            },
                            child: RepaintBoundary(
                              child: CustomPaint(
                                size: box.biggest,
                                painter: PagePainter(
                                  layout: layout,
                                  paper: paper,
                                  marks: widget.marks,
                                  selected: widget.selected,
                                ),
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                ),
              ),
              SizedBox(
                height: 34,
                child: Row(
                  children: [
                    Expanded(child: Text(_quarterLabel(first), style: small)),
                    Text(
                      arabicDigits(widget.number),
                      style: small.copyWith(
                        fontSize: 15,
                        fontWeight: FontWeight.w600,
                        color: paper.gold,
                      ),
                    ),
                    Expanded(
                      child: Align(
                        alignment: AlignmentDirectional.centerEnd,
                        child: _ReadTick(
                          isRead: widget.isRead,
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
      ),
    );
  }
}

class _ReadTick extends StatelessWidget {
  const _ReadTick({
    required this.isRead,
    required this.paper,
    required this.onTap,
  });
  final bool isRead;
  final Paper paper;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Semantics(
    button: true,
    child: InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 7),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              isRead ? 'قُرئت' : 'قرأتها',
              style: TextStyle(
                fontSize: 12.5,
                height: 1.3,
                color: isRead ? paper.gold : paper.faint,
              ),
            ),
            const SizedBox(width: 5),
            AnimatedSwitcher(
              duration: const Duration(milliseconds: 260),
              transitionBuilder: (child, scale) =>
                  ScaleTransition(scale: scale, child: child),
              child: Icon(
                isRead ? Icons.check_circle : Icons.circle_outlined,
                key: ValueKey(isRead),
                size: 17,
                color: isRead ? paper.gold : paper.faint,
              ),
            ),
          ],
        ),
      ),
    ),
  );
}
