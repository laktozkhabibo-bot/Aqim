import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/learned.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/names/medallion.dart';
import 'package:aqim/features/names/name_page.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Which Name this reader learns today.
final todaysNameProvider = Provider.autoDispose<int?>((ref) {
  final names = ref.watch(divineNamesProvider).value;
  if (names == null) return null;
  final today = ref.watch(todayProvider);
  return names.indexFor(
    today,
    firstNameDay(ref.watch(preferencesProvider), today),
  );
});

/// The 99 Names: today's first, then why and how to learn them, then all.
class NamesScreen extends ConsumerWidget {
  const NamesScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) => Scaffold(
    appBar: AppBar(title: const Text('أسماء الله الحسنى')),
    body: switch (ref.watch(divineNamesProvider)) {
      AsyncData(:final value) => _Content(value),
      AsyncError() => const Center(child: Muted('تعذّر فتح ملف الأسماء.')),
      _ => const SizedBox.expand(),
    },
  );
}

class _Content extends ConsumerWidget {
  const _Content(this.names);
  final DivineNames names;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final today = ref.watch(todaysNameProvider) ?? 0;
    final learned = ref.watch(learnedProvider);
    final promise = ref
        .watch(hadithsProvider)
        .value
        ?.items
        .where((h) => h.id == DivineNames.promise)
        .firstOrNull;
    void open(int index) =>
        push(context, NameScreen(names: names, index: index));
    return PageBody(
      children: [
        Entrance(
          child: Panel(
            onTap: () => open(today),
            child: Column(
              children: [
                const Text(
                  'اسم اليوم',
                  style: TextStyle(
                    color: AqimColors.dawn,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 8),
                Medallion(names.names[today].name, size: 220),
                if (names.names[today].brief case final brief?)
                  Text(
                    brief.text,
                    textAlign: TextAlign.center,
                    maxLines: 4,
                    overflow: TextOverflow.ellipsis,
                    style: scriptureStyle.copyWith(fontSize: 21),
                  ),
                const SizedBox(height: 8),
                const Text(
                  'تعلّمه بالشرح والدليل',
                  style: TextStyle(
                    color: AqimColors.dawn,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 24),
        if (promise != null)
          QuoteText(
            Quote(promise.text, '${promise.grade} · ${promise.attribution}'),
          ),
        const SizedBox(height: 8),
        _Reading('لماذا نتعلّمها؟', [
          names.about.last,
          if (promise != null)
            Quote(promise.explanation, 'شرح موسوعة الأحاديث النبوية'),
        ]),
        _Reading('كيف ندعو الله بها؟', [names.how]),
        _Reading('لماذا سُمّيت حسنى؟', [names.about.first]),
        const SizedBox(height: 20),
        Row(
          children: [
            const Expanded(
              child: Text(
                'الأسماء كلها',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
            ),
            Muted('تعلّمت ${learned.length} من ${names.names.length}'),
          ],
        ),
        const SizedBox(height: 10),
        GridView.builder(
          shrinkWrap: true,
          primary: false,
          gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
            maxCrossAxisExtent: 150,
            mainAxisExtent: 74,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
          ),
          itemCount: names.names.length,
          itemBuilder: (_, index) {
            final name = names.names[index].name;
            return _NameTile(
              name: name,
              isToday: index == today,
              isLearned: learned.contains(name),
              onTap: () => open(index),
            );
          },
        ),
        const SizedBox(height: 16),
        const Muted(
          'هذه الأسماء كما جمعها الشيخ ابن عثيمين رحمه الله من الكتاب والسنة '
          'في «القواعد المثلى»: 81 من القرآن و18 من السنة. ولم يصحّ حديث في '
          'سردها، فاجتهد العلماء في جمعها واختلفوا في بعضها.',
        ),
      ],
    );
  }
}

class _Reading extends StatelessWidget {
  const _Reading(this.title, this.quotes);
  final String title;
  final List<Quote> quotes;

  @override
  Widget build(BuildContext context) => Theme(
    data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
    child: ExpansionTile(
      tilePadding: EdgeInsets.zero,
      childrenPadding: const EdgeInsets.only(bottom: 12),
      title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
      trailing: const SignIcon(Sign.down, color: AqimColors.muted),
      children: [
        for (final quote in quotes)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: QuoteText(quote),
          ),
      ],
    ),
  );
}

class _NameTile extends StatelessWidget {
  const _NameTile({
    required this.name,
    required this.isToday,
    required this.isLearned,
    required this.onTap,
  });
  final String name;
  final bool isToday;
  final bool isLearned;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Semantics(
    selected: isToday,
    label: isLearned ? 'تعلّمته' : null,
    child: Material(
      color: isLearned ? AqimColors.raised : AqimColors.deep,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(
          color: isToday ? AqimColors.dawn : Colors.transparent,
          width: 1.4,
        ),
      ),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Center(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8),
            child: FittedBox(
              child: Text(
                name,
                style: scriptureStyle.copyWith(
                  fontSize: 25,
                  height: 1.6,
                  fontWeight: FontWeight.w700,
                  color: isLearned ? AqimColors.dawn : AqimColors.paper,
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
