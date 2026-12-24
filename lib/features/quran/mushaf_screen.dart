import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/features/quran/ayah_sheet.dart';
import 'package:aqim/features/quran/mushaf_page.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The reader: turn pages like paper, tap for tools, hold an ayah for its menu.
class MushafScreen extends ConsumerStatefulWidget {
  const MushafScreen({required this.page, this.ayah, super.key});
  final int page;

  /// An ayah to point out on arrival.
  final int? ayah;

  @override
  ConsumerState<MushafScreen> createState() => _MushafScreenState();
}

class _MushafScreenState extends ConsumerState<MushafScreen> {
  /// A page left open this long counts as read; the tick can take it back.
  static const _dwell = Duration(seconds: 25);

  late int _page = widget.page;
  late int? _selected = widget.ayah;
  late final AqimSystem _system;
  late final AppLifecycleListener _lifecycle;
  PageController? _controller;
  int _perView = 1;
  bool _tools = false;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _system = ref.read(systemProvider);
    unawaited(_system.keepAwake(on: true));
    _lifecycle = AppLifecycleListener(
      onHide: () => _timer?.cancel(),
      onShow: _watchPage,
    );
    WidgetsBinding.instance.addPostFrameCallback((_) => _arrived(_page));
  }

  @override
  void dispose() {
    _timer?.cancel();
    _lifecycle.dispose();
    _controller?.dispose();
    unawaited(_system.keepAwake(on: false));
    super.dispose();
  }

  List<int> _pagesFrom(int page) => [
    for (var i = 0; i < _perView; i++)
      if (page + i <= mushafPages) page + i,
  ];

  void _arrived(int page) {
    ref.read(readingProvider.notifier).open(page);
    ref.read(majalisProvider.notifier).readingAt(page);
    _watchPage();
  }

  void _watchPage() {
    _timer?.cancel();
    _timer = Timer(_dwell * _perView, () {
      for (final page in _pagesFrom(_page)) {
        _count(page);
      }
    });
  }

  void _count(int page) {
    final outcome = ref.read(readingProvider.notifier).markRead(page);
    if (outcome == PageOutcome.nothingNew) return;
    ref.read(majalisProvider.notifier).pageRead(page);
    final message = switch (outcome) {
      PageOutcome.wirdDone => 'أتممت وردك اليوم. تقبّل الله منك.',
      PageOutcome.khatmaDone => 'ختمت القرآن. تقبّل الله منك وبارك لك فيه.',
      _ => null,
    };
    if (message != null && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(message), duration: const Duration(seconds: 6)),
      );
    }
  }

  void _toggleRead(int page) {
    final today = ref.read(clockProvider)();
    if (ref.read(readingProvider).isRead(page, today)) {
      ref.read(readingProvider.notifier).unmarkRead(page);
      ref.read(majalisProvider.notifier).takeBack(page);
    } else {
      _count(page);
    }
  }

  void _turned(int index) {
    final page = index * _perView + 1;
    setState(() {
      _page = page;
      _selected = null;
    });
    _arrived(page);
  }

  void _jump(int page) => _controller?.jumpToPage((page - 1) ~/ _perView);

  Future<void> _openAyah(int ayah) async {
    setState(() => _selected = ayah);
    await showAyahSheet(context, ayah);
    if (mounted) setState(() => _selected = null);
  }

  /// Two pages side by side on wide screens, as an open mushaf.
  void _arrange(int perView) {
    if (_controller != null && perView == _perView) return;
    _controller?.dispose();
    _perView = perView;
    _controller = PageController(initialPage: (_page - 1) ~/ perView);
  }

  @override
  Widget build(BuildContext context) {
    final mushaf = ref.watch(mushafProvider);
    final reading = ref.watch(readingProvider);
    final paper = reading.nightPaper ? Paper.night : Paper.day;
    return Scaffold(
      backgroundColor: paper.ground,
      body: switch (mushaf) {
        AsyncData(:final value) => _book(value, reading, paper),
        AsyncError() => const Center(child: Text('تعذّر فتح المصحف.')),
        _ => const SizedBox.expand(),
      },
    );
  }

  Widget _book(Mushaf mushaf, Reading reading, Paper paper) {
    final today = ref.watch(clockProvider)();
    final texts = ref.watch(ayahTextsProvider).value;
    Widget page(int number) => MushafPageView(
      key: ValueKey(number),
      mushaf: mushaf,
      number: number,
      paper: paper,
      marks: reading.marks,
      isRead: reading.isRead(number, today),
      onToggleRead: () => _toggleRead(number),
      onAyah: _openAyah,
      selected: _selected,
      texts: texts,
    );
    return SafeArea(
      child: LayoutBuilder(
        builder: (context, box) {
          final isSpread =
              box.maxWidth > box.maxHeight * 1.15 && box.maxHeight >= 560;
          _arrange(isSpread ? 2 : 1);
          return Stack(
            children: [
              GestureDetector(
                onTap: () => setState(() => _tools = !_tools),
                child: PageView.builder(
                  key: ValueKey(_perView),
                  controller: _controller,
                  itemCount: (mushafPages / _perView).ceil(),
                  onPageChanged: _turned,
                  itemBuilder: (context, index) {
                    final numbers = _pagesFrom(index * _perView + 1);
                    if (isSpread) {
                      return Row(
                        children: [
                          for (final number in numbers)
                            Expanded(child: page(number)),
                        ],
                      );
                    }
                    return _SinglePage(box: box, child: page(numbers.first));
                  },
                ),
              ),
              _Tools(
                shown: _tools,
                page: _page,
                mushaf: mushaf,
                reading: reading,
                onJump: _jump,
              ),
            ],
          );
        },
      ),
    );
  }
}

/// Fits the page to the screen; on a phone held sideways it scrolls instead.
class _SinglePage extends StatelessWidget {
  const _SinglePage({required this.box, required this.child});
  static const _aspect = 0.62;
  final BoxConstraints box;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (box.maxWidth > box.maxHeight) {
      final width = box.maxWidth.clamp(0.0, 640.0);
      return SingleChildScrollView(
        child: Center(
          child: SizedBox(width: width, height: width / _aspect, child: child),
        ),
      );
    }
    final widest = box.maxHeight * 0.72;
    return Center(
      child: SizedBox(
        width: box.maxWidth > widest ? widest : box.maxWidth,
        height: box.maxHeight,
        child: child,
      ),
    );
  }
}

/// The bars that slide in on a tap.
class _Tools extends ConsumerStatefulWidget {
  const _Tools({
    required this.shown,
    required this.page,
    required this.mushaf,
    required this.reading,
    required this.onJump,
  });
  final bool shown;
  final int page;
  final Mushaf mushaf;
  final Reading reading;
  final ValueChanged<int> onJump;

  @override
  ConsumerState<_Tools> createState() => _ToolsState();
}

class _ToolsState extends ConsumerState<_Tools> {
  double? _dragged;

  /// The bookmark standing on this page, if any.
  Mark? get _mark {
    for (final mark in widget.reading.marks) {
      if (widget.mushaf.pageOf(mark.ayah) == widget.page) return mark;
    }
    return null;
  }

  void _toggleMark() {
    final notifier = ref.read(readingProvider.notifier);
    final mark = _mark;
    if (mark != null) return notifier.unmark(mark.ayah);
    notifier.mark(widget.mushaf.page(widget.page).firstAyah, MarkKind.reading);
  }

  Widget _slide({required bool fromTop, required Widget child}) =>
      AnimatedPositioned(
        duration: Duration(milliseconds: reducedMotion(context) ? 0 : 260),
        curve: Curves.easeOutCubic,
        top: fromTop ? (widget.shown ? 0 : -90) : null,
        bottom: fromTop ? null : (widget.shown ? 0 : -170),
        left: 0,
        right: 0,
        child: ExcludeFocus(
          excluding: !widget.shown,
          child: Material(color: AqimColors.deep, child: child),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final shown = _dragged?.round() ?? widget.page;
    final mark = _mark;
    final today = ref.watch(clockProvider)();
    final read = widget.reading.readOn(today);
    return Positioned.fill(
      child: ClipRect(
        child: Stack(
          children: [
            _slide(
              fromTop: true,
              child: Row(
                children: [
                  IconButton(
                    tooltip: 'رجوع',
                    onPressed: () => Navigator.of(context).pop(),
                    icon: const Icon(Icons.arrow_back),
                  ),
                  Expanded(
                    child: Text(
                      widget.mushaf.surahsOn(widget.page),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                  ),
                  IconButton(
                    tooltip: widget.reading.nightPaper
                        ? 'ورق أبيض'
                        : 'ورق ليلي',
                    onPressed: () => ref
                        .read(readingProvider.notifier)
                        .setNightPaper(on: !widget.reading.nightPaper),
                    icon: Icon(
                      widget.reading.nightPaper
                          ? Icons.light_mode_outlined
                          : Icons.dark_mode_outlined,
                    ),
                  ),
                  IconButton(
                    tooltip: mark == null ? 'ضع علامة هنا' : 'أزل العلامة',
                    onPressed: _toggleMark,
                    icon: Icon(
                      mark == null ? Icons.bookmark_border : Icons.bookmark,
                      color: mark == null ? null : markColor(mark.kind),
                    ),
                  ),
                ],
              ),
            ),
            _slide(
              fromTop: false,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      'صفحة $shown، '
                      '${widget.mushaf.surahsOn(shown)}، '
                      'الجزء '
                      '${widget.mushaf.juzOf(widget.mushaf.page(shown).firstAyah)}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Slider(
                      min: 1,
                      max: mushafPages.toDouble(),
                      value: shown.toDouble(),
                      label: '$shown',
                      onChanged: (value) => setState(() => _dragged = value),
                      onChangeEnd: (value) {
                        setState(() => _dragged = null);
                        widget.onJump(value.round());
                      },
                    ),
                    Text(
                      read >= widget.reading.target
                          ? 'أتممت ورد اليوم: ${countPages(read)}'
                          : 'ورد اليوم: $read من ${widget.reading.target}',
                      style: const TextStyle(
                        color: AqimColors.muted,
                        fontSize: 14,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
