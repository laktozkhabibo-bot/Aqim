import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/features/quran/ayah_sheet.dart';
import 'package:aqim/features/quran/mushaf_page.dart';
import 'package:aqim/features/quran/on_pixels.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:aqim/features/quran/quran_search.dart';
import 'package:aqim/features/quran/recital_bar.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The reader: turn pages like paper, tap for tools, hold an ayah for its menu.
class MushafScreen extends ConsumerStatefulWidget {
  const MushafScreen({
    required this.page,
    this.ayah,
    this.isWird = false,
    super.key,
  });
  final int page;

  /// An ayah to point out on arrival.
  final int? ayah;

  /// Opened from a session to read the wird: pages are ticked off by hand.
  final bool isWird;

  @override
  ConsumerState<MushafScreen> createState() => _MushafScreenState();
}

class _MushafScreenState extends ConsumerState<MushafScreen> {
  /// A page left open this long counts as read.
  static const _dwell = Duration(seconds: 25);

  /// Turning quickly through pages records only the one it stops at.
  static const _settle = Duration(milliseconds: 450);

  /// Long enough to see the tick before the page turns.
  static const _afterTick = Duration(milliseconds: 420);

  late int _page = widget.page;
  late Spot? _selected = widget.ayah == null
      ? null
      : Spot(ayah: widget.ayah!, glyph: '', family: '');
  PagePress? _press;

  /// The last ayah the reciter was heard at.
  int? _heard;
  late final AqimSystem _system;
  late final AppLifecycleListener _lifecycle;
  PageController? _controller;
  int _perView = 1;
  bool _tools = false;
  Timer? _timer;
  Timer? _settling;
  Timer? _printing;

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
    _settling?.cancel();
    _printing?.cancel();
    _lifecycle.dispose();
    _controller?.dispose();
    _press?.dispose();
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
    _printing?.cancel();
    _prepare(_around(page));
    _watchPage();
  }

  /// The two leaves on each side of [page], the nearest first.
  List<int> _around(int page) => [
    for (final leaf in [1, -1, 2, -2]) ..._pagesFrom(page + leaf * _perView),
  ];

  /// Prints pages before they are turned to, one at a time so that no frame
  /// waits for them.
  void _prepare(List<int> pages) {
    if (pages.isEmpty) return;
    _printing = Timer(const Duration(milliseconds: 20), () async {
      await _press?.prepare(pages.first);
      if (mounted && !_printing!.isActive) _prepare(pages.sublist(1));
    });
  }

  void _watchPage() {
    _timer?.cancel();
    if (widget.isWird) return;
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
        SnackBar(
          content: Text(message),
          duration: const Duration(seconds: 6),
          action: widget.isWird
              ? SnackBarAction(
                  label: 'إلى الجلسة',
                  onPressed: () {
                    if (mounted) Navigator.of(context).pop();
                  },
                )
              : null,
        ),
      );
    }
  }

  void _toggleRead(int page) {
    final today = ref.read(clockProvider)();
    if (ref.read(readingProvider).isRead(page, today)) {
      ref.read(readingProvider.notifier).unmarkRead(page);
      ref.read(majalisProvider.notifier).takeBack(page);
      return;
    }
    unawaited(HapticFeedback.lightImpact());
    _count(page);
    ref.read(readingProvider.notifier).wirdReached(page);
    // On to the next page of the wird, unless that was the last.
    if (ref.read(readingProvider).isDoneOn(today)) return;
    if (page < _page + _perView - 1 || page >= mushafPages) return;
    _settling = Timer(_afterTick, () {
      if (!mounted || _page + _perView - 1 != page) return;
      unawaited(
        _controller?.nextPage(
          duration: Duration(milliseconds: reducedMotion(context) ? 1 : 320),
          curve: Curves.easeOutCubic,
        ),
      );
    });
  }

  void _turned(int index) {
    final page = index * _perView + 1;
    setState(() {
      _page = page;
      _selected = null;
    });
    _timer?.cancel();
    _settling?.cancel();
    _settling = Timer(_settle, () => _arrived(page));
  }

  /// Turns the page with the reciter, unless the reader is elsewhere.
  void _follow(int? from, int? to) {
    final mushaf = ref.read(mushafProvider).value;
    if (mushaf == null || to == null || !mounted) return;
    final page = mushaf.pageOf(to);
    final shown = _pagesFrom(_page);
    if (shown.contains(page)) return;
    final wasHere = from == null || shown.contains(mushaf.pageOf(from));
    if (!wasHere) return;
    _glide((page - 1) ~/ _perView);
  }

  void _glide(int leaf) => unawaited(
    _controller?.animateToPage(
      leaf,
      duration: Duration(milliseconds: reducedMotion(context) ? 1 : 320),
      curve: Curves.easeOutCubic,
    ),
  );

  void _jump(int page) => _controller?.jumpToPage((page - 1) ~/ _perView);

  void _pointOut(Mushaf mushaf, int ayah) {
    _jump(mushaf.pageOf(ayah));
    setState(() => _selected = Spot(ayah: ayah, glyph: '', family: ''));
  }

  Future<void> _openSpot(Spot spot, int words) async {
    unawaited(HapticFeedback.selectionClick());
    setState(() => _selected = spot);
    await showAyahSheet(context, spot, words: words);
    if (mounted) setState(() => _selected = null);
  }

  /// Two pages side by side on wide screens, as an open mushaf.
  void _arrange(int perView) {
    if (_controller != null && perView == _perView) return;
    _controller?.dispose();
    _perView = perView;
    _controller = PageController(initialPage: (_page - 1) ~/ perView);
  }

  /// A keyboard turns pages as a hand would: the next one is on the left.
  late final Map<ShortcutActivator, VoidCallback> _keys = {
    const SingleActivator(LogicalKeyboardKey.arrowLeft): () => _leaf(1),
    const SingleActivator(LogicalKeyboardKey.arrowRight): () => _leaf(-1),
    const SingleActivator(LogicalKeyboardKey.pageDown): () => _leaf(1),
    const SingleActivator(LogicalKeyboardKey.pageUp): () => _leaf(-1),
    const SingleActivator(LogicalKeyboardKey.space): () {
      if (ref.read(recitalProvider) == null) return;
      unawaited(ref.read(recitalProvider.notifier).toggle());
    },
  };

  void _leaf(int by) {
    final leaf = (_page - 1) ~/ _perView + by;
    if (leaf >= 0 && leaf * _perView < mushafPages) _glide(leaf);
  }

  @override
  Widget build(BuildContext context) {
    final mushaf = ref.watch(mushafProvider);
    final reading = ref.watch(readingProvider);
    final paper = Paper.of(
      isNight: reading.nightPaper,
      isCream: reading.isCream,
    );
    return AnnotatedRegion(
      value: barsOver(paper.ground),
      child: Scaffold(
        backgroundColor: paper.ground,
        body: switch (mushaf) {
          AsyncData(:final value) => _book(value, reading, paper),
          AsyncError() => const Center(child: Text('تعذّر فتح المصحف.')),
          _ => const SizedBox.expand(),
        },
      ),
    );
  }

  Widget _book(Mushaf mushaf, Reading reading, Paper paper) {
    final today = ref.watch(todayProvider);
    final press = _press ??= PagePress(mushaf);
    final texts = ref.watch(ayahTextsProvider).value;
    final heard = ref.watch(recitalProvider.select((r) => r?.ayah));
    // Through a basmalah no ayah is heard; the last one is what to compare to.
    ref.listen(recitalProvider.select((r) => r?.ayah), (_, ayah) {
      if (ayah == null) return;
      _follow(_heard, ayah);
      _heard = ayah;
    });
    Widget page(int number) => MushafPageView(
      key: ValueKey(number),
      mushaf: mushaf,
      press: press,
      number: number,
      paper: paper,
      marks: reading.marks,
      isRead: widget.isWird ? reading.isRead(number, today) : null,
      onToggleRead: () => _toggleRead(number),
      onSpot: _openSpot,
      selected:
          _selected ??
          (heard == null ? null : Spot(ayah: heard, glyph: '', family: '')),
      texts: texts,
    );
    return CallbackShortcuts(
      bindings: _keys,
      child: Focus(
        autofocus: true,
        child: SafeArea(
          child: Column(
            children: [
              Expanded(
                child: LayoutBuilder(
                  builder: (context, box) {
                    final isSpread =
                        box.maxWidth > box.maxHeight * 1.15 &&
                        box.maxHeight >= 560;
                    _arrange(isSpread ? 2 : 1);
                    return Stack(
                      children: [
                        GestureDetector(
                          onTap: () => setState(() => _tools = !_tools),
                          child: PageView.custom(
                            key: ValueKey(_perView),
                            controller: _controller,
                            physics: const _LeafPhysics(),
                            // The page moves from where the finger went down.
                            dragStartBehavior: DragStartBehavior.down,
                            // Builds the neighbours before they are turned to.
                            allowImplicitScrolling: true,
                            onPageChanged: _turned,
                            childrenDelegate: SliverChildBuilderDelegate(
                              childCount: (mushafPages / _perView).ceil(),
                              // OnPixels sets the boundary, on whole pixels.
                              addRepaintBoundaries: false,
                              (context, index) {
                                final numbers = _pagesFrom(
                                  index * _perView + 1,
                                );
                                return OnPixels(
                                  child: isSpread
                                      ? Row(
                                          children: [
                                            for (final number in numbers)
                                              Expanded(
                                                child: OnPixels(
                                                  child: page(number),
                                                ),
                                              ),
                                          ],
                                        )
                                      : _SinglePage(
                                          box: box,
                                          child: OnPixels(
                                            child: page(numbers.first),
                                          ),
                                        ),
                                );
                              },
                            ),
                          ),
                        ),
                        _Tools(
                          shown: _tools,
                          page: _page,
                          mushaf: mushaf,
                          reading: reading,
                          onJump: _jump,
                          onFound: (ayah) => _pointOut(mushaf, ayah),
                        ),
                      ],
                    );
                  },
                ),
              ),
              RecitalBar(mushaf: mushaf),
            ],
          ),
        ),
      ),
    );
  }
}

/// Settles on a page sooner than the default, and turns on a light flick.
class _LeafPhysics extends PageScrollPhysics {
  const _LeafPhysics({super.parent});

  @override
  _LeafPhysics applyTo(ScrollPhysics? ancestor) =>
      _LeafPhysics(parent: buildParent(ancestor));

  @override
  SpringDescription get spring =>
      SpringDescription.withDampingRatio(mass: 0.5, stiffness: 260);

  @override
  double get minFlingVelocity => 60;

  @override
  double get minFlingDistance => 8;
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
    required this.onFound,
  });
  final bool shown;
  final int page;
  final Mushaf mushaf;
  final Reading reading;
  final ValueChanged<int> onJump;

  /// Takes an ayah found by searching.
  final ValueChanged<int> onFound;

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
    final today = ref.watch(todayProvider);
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
                    icon: const SignIcon(Sign.back),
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
                    tooltip: 'استمع من هذه الصفحة',
                    onPressed: () => unawaited(
                      ref
                          .read(recitalProvider.notifier)
                          .play(widget.mushaf.page(widget.page).firstAyah),
                    ),
                    icon: const SignIcon(Sign.listen),
                  ),
                  IconButton(
                    tooltip: 'بحث في القرآن',
                    onPressed: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => QuranSearch(
                          mushaf: widget.mushaf,
                          onFound: widget.onFound,
                        ),
                      ),
                    ),
                    icon: const SignIcon(Sign.search),
                  ),
                  IconButton(
                    tooltip: widget.reading.nightPaper
                        ? 'ورق أبيض'
                        : 'ورق ليلي',
                    onPressed: () => ref
                        .read(readingProvider.notifier)
                        .setNightPaper(on: !widget.reading.nightPaper),
                    icon: SignIcon(
                      widget.reading.nightPaper ? Sign.sun : Sign.moon,
                    ),
                  ),
                  IconButton(
                    tooltip: mark == null ? 'ضع علامة هنا' : 'أزل العلامة',
                    onPressed: _toggleMark,
                    icon: SignIcon(
                      Sign.bookmark,
                      color: mark == null ? null : ribbonRed,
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
                      widget.reading.isDoneOn(today)
                          ? 'أتممت ورد اليوم: ${countPages(read)}'
                          : 'ورد اليوم: $read من ${widget.reading.target}',
                      style: TextStyle(color: AqimColors.muted, fontSize: 14),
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
