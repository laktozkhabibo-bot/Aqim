import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/reading.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Chooses the daily wird; sessions follow the same choice.
Future<void> showWirdSheet(BuildContext context) => showModalBottomSheet<void>(
  context: context,
  backgroundColor: AqimColors.deep,
  showDragHandle: true,
  isScrollControlled: true,
  builder: (_) => const _WirdSheet(),
);

/// "5 صفحات كل يوم", or "سورة الملك كل يوم".
String describeWird(int target, int? surah, Mushaf? mushaf) =>
    surah != null && mushaf != null
    ? 'سورة ${mushaf.surahs[surah - 1].name} كل يوم'
    : '${countPages(target)} كل يوم';

class _WirdSheet extends ConsumerWidget {
  const _WirdSheet();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reading = ref.watch(readingProvider);
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'ما وردك كل يوم؟',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 14),
            const WirdPicker(),
            const SizedBox(height: 20),
            Muted(
              'ختمتك أنت: ${reading.khatma.length} من $mushafPages صفحة'
              '${reading.khatmas == 0 ? '' : '. ختمات أتممتها: ${reading.khatmas}'}.',
            ),
            const Muted(
              'إذا قرأت من المصحف مباشرة حُسبت الصفحة بعد 25 ثانية. '
              'وإذا فتحته من جلسة ورد فاضغط «قرأتها» أسفل كل صفحة.',
            ),
            if (reading.khatma.isNotEmpty)
              Align(
                alignment: AlignmentDirectional.centerStart,
                child: TextButton(
                  onPressed: () => _confirmRestart(context, ref),
                  child: const Text('ابدأ ختمة جديدة'),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Future<void> _confirmRestart(BuildContext context, WidgetRef ref) async {
    final sure = await confirm(
      context,
      title: 'ابدأ ختمة جديدة؟',
      text: 'يُصفَّر تقدّم الختمة الحالية، ويبقى سجل أيامك.',
      action: 'ابدأ',
    );
    if (sure) ref.read(readingProvider.notifier).restartKhatma();
  }
}

/// Any number of pages, or one surah every day. The choice is kept at once.
class WirdPicker extends ConsumerWidget {
  const WirdPicker({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final target = ref.watch(readingProvider.select((r) => r.target));
    final surah = ref.watch(readingProvider.select((r) => r.surah));
    final mushaf = ref.watch(mushafProvider).value;
    final reading = ref.read(readingProvider.notifier);
    final sessions = ref.read(majalisProvider.notifier);

    Future<void> pickSurah() async {
      if (mushaf == null) return;
      final chosen = await showModalBottomSheet<Surah>(
        context: context,
        backgroundColor: AqimColors.deep,
        showDragHandle: true,
        isScrollControlled: true,
        builder: (_) => _SurahList(mushaf),
      );
      if (chosen == null) return;
      final (from, upTo) = mushaf.surahPages(chosen);
      reading.setSurah(SurahWird(chosen.number, from, upTo));
      sessions.wirdChanged();
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        SegmentedButton<bool>(
          showSelectedIcon: false,
          segments: const [
            ButtonSegment(value: false, label: Text('عدد صفحات')),
            ButtonSegment(value: true, label: Text('سورة بعينها')),
          ],
          selected: {surah != null},
          onSelectionChanged: (choice) {
            if (choice.first) {
              pickSurah();
            } else {
              reading.setTarget(5);
              sessions.wirdChanged();
            }
          },
        ),
        const SizedBox(height: 14),
        if (surah == null)
          PagesPicker(
            pages: target,
            onChanged: (pages) {
              reading.setTarget(pages);
              sessions.wirdChanged();
            },
          )
        else
          Material(
            color: AqimColors.raised,
            borderRadius: BorderRadius.circular(14),
            clipBehavior: Clip.antiAlias,
            child: ListTile(
              leading: const SignIcon(Sign.mushaf, color: AqimColors.dawn),
              title: Text(describeWird(target, surah.number, mushaf)),
              subtitle: Muted(countPages(target)),
              trailing: const Text(
                'غيّرها',
                style: TextStyle(color: AqimColors.dawn),
              ),
              onTap: pickSurah,
            ),
          ),
      ],
    );
  }
}

class _SurahList extends StatelessWidget {
  const _SurahList(this.mushaf);
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context) => SizedBox(
    height: MediaQuery.sizeOf(context).height * 0.7,
    child: ListView.builder(
      itemCount: mushaf.surahs.length,
      itemBuilder: (context, i) {
        final surah = mushaf.surahs[i];
        final (from, upTo) = mushaf.surahPages(surah);
        return ListTile(
          leading: Muted('${surah.number}'),
          title: Text(
            surah.name,
            style: const TextStyle(fontWeight: FontWeight.w600),
          ),
          trailing: Muted(countPages(upTo - from + 1)),
          onTap: () => Navigator.of(context).pop(surah),
        );
      },
    ),
  );
}

/// A daily number of pages: common choices, and steps for any other.
class PagesPicker extends StatelessWidget {
  const PagesPicker({required this.pages, required this.onChanged, super.key});
  static const _most = 200;
  final int pages;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          for (final (count, label) in const [
            (1, 'صفحة'),
            (2, 'صفحتان'),
            (5, 'ربع جزء'),
            (10, 'حزب'),
            (20, 'جزء'),
          ])
            ChoiceChip(
              selected: pages == count,
              showCheckmark: false,
              label: Text(label),
              onSelected: (_) => onChanged(count),
            ),
        ],
      ),
      const SizedBox(height: 10),
      Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          IconButton(
            tooltip: 'أقل',
            onPressed: pages > 1 ? () => onChanged(pages - 1) : null,
            icon: const SignIcon(Sign.minus),
          ),
          SizedBox(
            width: 150,
            child: Text(
              countPages(pages),
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
          ),
          IconButton(
            tooltip: 'أكثر',
            onPressed: pages < _most ? () => onChanged(pages + 1) : null,
            icon: const SignIcon(Sign.plus),
          ),
        ],
      ),
    ],
  );
}
