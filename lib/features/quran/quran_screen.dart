import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majalis_section.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:aqim/features/quran/quran_search.dart';
import 'package:aqim/features/quran/reciters_screen.dart';
import 'package:aqim/features/quran/wird_sheet.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Opens the mushaf on [ayah], pointing it out.
Future<void> openAyah(BuildContext context, Mushaf mushaf, int ayah) =>
    push(context, MushafScreen(page: mushaf.pageOf(ayah), ayah: ayah));

enum _Index {
  surahs('السور'),
  juzs('الأجزاء'),
  marks('علاماتي');

  const _Index(this.label);
  final String label;
}

/// The Quran tab: continue reading, wird, sessions, and the index.
class QuranScreen extends ConsumerStatefulWidget {
  const QuranScreen({super.key});

  @override
  ConsumerState<QuranScreen> createState() => _QuranScreenState();
}

class _QuranScreenState extends ConsumerState<QuranScreen> {
  _Index _index = _Index.surahs;

  @override
  Widget build(BuildContext context) => switch (ref.watch(mushafProvider)) {
    AsyncData(:final value) => _content(value),
    AsyncError() => const Center(child: Muted('تعذّر فتح المصحف.')),
    _ => const SizedBox.expand(),
  };

  Widget _content(Mushaf mushaf) => SafeArea(
    child: LayoutBuilder(
      builder: (context, box) {
        final spare = (box.maxWidth - 680) / 2;
        final side = EdgeInsets.symmetric(horizontal: spare > 20 ? spare : 20);
        return CustomScrollView(
          slivers: [
            SliverPadding(
              padding: side.copyWith(top: 12),
              sliver: SliverList.list(
                children: [
                  Row(
                    children: [
                      const Expanded(
                        child: Text(
                          'القرآن الكريم',
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                      IconButton(
                        tooltip: 'مكتبة التلاوات',
                        onPressed: () => push(context, const RecitersScreen()),
                        icon: const SignIcon(Sign.listen),
                      ),
                      IconButton(
                        tooltip: 'بحث في القرآن',
                        onPressed: () =>
                            push(context, QuranSearch(mushaf: mushaf)),
                        icon: const SignIcon(Sign.search),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Entrance(child: _Continue(mushaf)),
                  const SizedBox(height: 14),
                  const Entrance(order: 1, child: _WirdCard()),
                  const SizedBox(height: 14),
                  const Entrance(order: 2, child: MajalisSection()),
                  const SizedBox(height: 26),
                  SegmentedButton<_Index>(
                    showSelectedIcon: false,
                    segments: [
                      for (final index in _Index.values)
                        ButtonSegment(value: index, label: Text(index.label)),
                    ],
                    selected: {_index},
                    onSelectionChanged: (choice) =>
                        setState(() => _index = choice.first),
                  ),
                  const SizedBox(height: 8),
                ],
              ),
            ),
            SliverPadding(
              padding: side.copyWith(bottom: 32),
              sliver: switch (_index) {
                _Index.surahs => SliverList.builder(
                  itemCount: mushaf.surahs.length,
                  itemBuilder: (_, i) => _SurahRow(mushaf.surahs[i]),
                ),
                _Index.juzs => SliverList.builder(
                  itemCount: 30,
                  itemBuilder: (_, i) => _JuzRow(mushaf, i + 1),
                ),
                _Index.marks => _Marks(mushaf),
              },
            ),
          ],
        );
      },
    ),
  );
}

class _Continue extends ConsumerWidget {
  const _Continue(this.mushaf);
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final page = ref.watch(readingProvider.select((r) => r.lastPage));
    return Panel(
      color: AqimColors.raised,
      onTap: () => push(context, MushafScreen(page: page)),
      child: Row(
        children: [
          SignIcon(Sign.rehal, color: AqimColors.dawn, size: 30),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'أكمل القراءة',
                  style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                ),
                Muted('${mushaf.surahsOn(page)}، صفحة $page'),
              ],
            ),
          ),
          const SignIcon(Sign.next),
        ],
      ),
    );
  }
}

class _WirdCard extends ConsumerWidget {
  const _WirdCard();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reading = ref.watch(readingProvider);
    final today = ref.watch(todayProvider);
    final read = reading.readOn(today);
    final streak = reading.streak(today);
    final done = reading.isDoneOn(today);
    final wird = describeWird(
      reading.target,
      reading.surah?.number,
      ref.watch(mushafProvider).value,
    );
    return Panel(
      onTap: () => unawaited(showWirdSheet(context)),
      child: Row(
        children: [
          SizedBox.square(
            dimension: 58,
            child: Stack(
              alignment: Alignment.center,
              fit: StackFit.expand,
              children: [
                TweenAnimationBuilder<double>(
                  tween: Tween(
                    end: (read / reading.target).clamp(0, 1).toDouble(),
                  ),
                  duration: const Duration(milliseconds: 700),
                  curve: Curves.easeOutCubic,
                  builder: (_, value, _) => CircularProgressIndicator(
                    value: value,
                    strokeWidth: 5,
                    strokeCap: StrokeCap.round,
                    backgroundColor: AqimColors.raised,
                  ),
                ),
                Center(
                  child: done
                      ? SignIcon(Sign.check, color: AqimColors.dawn)
                      : MediaQuery.withNoTextScaling(
                          child: Text(
                            '$read',
                            style: const TextStyle(
                              fontSize: 19,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'وردي: $wird',
                  style: const TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                Muted(
                  done
                      ? 'أتممت ورد اليوم: ${countPages(read)}'
                      : 'قرأت اليوم $read من ${reading.target}',
                ),
                if (streak > 1) Muted('متتابعة ${countDays(streak)}'),
                Muted('ختمتي: ${reading.khatma.length} من $mushafPages'),
              ],
            ),
          ),
          SignIcon(Sign.tune, color: AqimColors.muted),
        ],
      ),
    );
  }
}

/// A number in the eight-pointed star of mushaf margins.
class _Number extends StatelessWidget {
  const _Number(this.value);
  final int value;

  @override
  Widget build(BuildContext context) => SizedBox.square(
    dimension: 42,
    child: CustomPaint(
      painter: const _StarPainter(),
      child: Center(
        child: MediaQuery.withNoTextScaling(
          child: Text(
            '$value',
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
          ),
        ),
      ),
    ),
  );
}

class _StarPainter extends CustomPainter {
  const _StarPainter();

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.2
      ..color = AqimColors.dawn.withAlpha(150);
    final square = Rect.fromCenter(
      center: Offset.zero,
      width: size.width * 0.68,
      height: size.width * 0.68,
    );
    canvas
      ..translate(size.width / 2, size.height / 2)
      ..drawRect(square, paint)
      ..rotate(0.7853981633974483)
      ..drawRect(square, paint);
  }

  @override
  bool shouldRepaint(_StarPainter old) => false;
}

class _Row extends StatelessWidget {
  const _Row({
    required this.leading,
    required this.title,
    required this.detail,
    required this.page,
    required this.onTap,
    this.trailing,
  });
  final Widget leading;
  final String title;
  final String detail;
  final int page;
  final VoidCallback onTap;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) => ListTile(
    contentPadding: EdgeInsets.zero,
    leading: leading,
    title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
    subtitle: Muted(detail),
    trailing: trailing ?? Muted('$page'),
    onTap: onTap,
  );
}

class _SurahRow extends StatelessWidget {
  const _SurahRow(this.surah);
  final Surah surah;

  @override
  Widget build(BuildContext context) => _Row(
    leading: _Number(surah.number),
    title: surah.name,
    detail:
        '${surah.isMakki ? 'مكية' : 'مدنية'}، '
        'عدد آياتها ${surah.ayahCount}',
    page: surah.page,
    onTap: () =>
        push(context, MushafScreen(page: surah.page, ayah: surah.firstAyah)),
  );
}

class _JuzRow extends ConsumerWidget {
  const _JuzRow(this.mushaf, this.juz);
  final Mushaf mushaf;
  final int juz;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final start = mushaf.juzStart(juz);
    final (first, last) = mushaf.juzPages(juz);
    final khatma = ref.watch(readingProvider.select((r) => r.khatma));
    final read = [
      for (var p = first; p <= last; p++)
        if (khatma.contains(p)) p,
    ].length;
    final total = last - first + 1;
    return _Row(
      leading: _Number(juz),
      title: 'الجزء $juz',
      detail:
          'يبدأ من ${mushaf.reference(start)}'
          '${read == 0 ? '' : '، قرأت $read من $total'}',
      page: first,
      onTap: () => openAyah(context, mushaf, start),
    );
  }
}

class _Marks extends ConsumerWidget {
  const _Marks(this.mushaf);
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final marks = ref.watch(readingProvider.select((r) => r.marks));
    if (marks.isEmpty) {
      return const SliverToBoxAdapter(
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: 28),
          child: Muted(
            'لا علامات بعد. اضغط مطوّلًا على أي آية في المصحف لتضع عليها '
            'علامة تلاوة أو حفظ أو مراجعة.',
            align: TextAlign.center,
          ),
        ),
      );
    }
    return SliverList.builder(
      itemCount: marks.length,
      itemBuilder: (context, i) {
        final mark = marks[i];
        final page = mushaf.pageOf(mark.ayah);
        return _Row(
          leading: SignIcon(Sign.bookmark, size: 30, color: ribbonRed),
          title: mushaf.reference(mark.ayah),
          detail: '${mark.kind.label}، صفحة $page',
          page: page,
          trailing: IconButton(
            tooltip: 'أزل العلامة',
            onPressed: () =>
                ref.read(readingProvider.notifier).unmark(mark.ayah),
            icon: const SignIcon(Sign.close, size: 20),
          ),
          onTap: () => openAyah(context, mushaf, mark.ayah),
        );
      },
    );
  }
}
