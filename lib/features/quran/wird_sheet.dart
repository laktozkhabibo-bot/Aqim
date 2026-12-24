import 'package:aqim/core/format.dart';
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

class _WirdSheet extends ConsumerWidget {
  const _WirdSheet();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reading = ref.watch(readingProvider);
    void choose(int pages) {
      ref.read(readingProvider.notifier).setTarget(pages);
      ref.read(majalisProvider.notifier).targetChanged(pages);
    }

    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'كم تقرأ كل يوم؟',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 14),
            PagesPicker(pages: reading.target, onChanged: choose),
            const SizedBox(height: 20),
            Muted(
              'ختمتك الحالية: ${reading.khatma.length} من $mushafPages صفحة'
              '${reading.khatmas == 0 ? '' : '. ختمات أتممتها: ${reading.khatmas}'}.',
            ),
            const Muted(
              'تُحسب الصفحة إذا بقيت مفتوحة 25 ثانية، ويمكنك حسابها أو '
              'إلغاؤها بنفسك من أسفل الصفحة.',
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
            icon: const Icon(Icons.remove),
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
            icon: const Icon(Icons.add),
          ),
        ],
      ),
    ],
  );
}
