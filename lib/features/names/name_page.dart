import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/learned.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/names/medallion.dart';
import 'package:aqim/features/quran/quran_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// One Name at a time; a swipe moves to the next.
class NameScreen extends ConsumerStatefulWidget {
  const NameScreen({required this.names, required this.index, super.key});
  final DivineNames names;
  final int index;

  @override
  ConsumerState<NameScreen> createState() => _NameScreenState();
}

class _NameScreenState extends ConsumerState<NameScreen> {
  late final _controller = PageController(initialPage: widget.index);
  late int _index = widget.index;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  /// Learning a Name brings the next.
  void _toggle(DivineName name, {required bool isLearned}) {
    ref.read(learnedProvider.notifier).toggle(name.name);
    if (isLearned || _index == widget.names.names.length - 1) return;
    unawaited(
      _controller.nextPage(
        duration: Duration(milliseconds: reducedMotion(context) ? 1 : 450),
        curve: Curves.easeInOutCubic,
      ),
    );
  }

  void _share(DivineName name) {
    final lines = [
      'من أسماء الله الحسنى: ${name.name}',
      if (name.brief case final brief?) '${brief.text} (${brief.source})',
      for (final quote in name.detail) '${quote.text} (${quote.source})',
      if (name.said case final said?) '${said.text} (${said.source})',
    ];
    unawaited(ref.read(systemProvider).share(lines.join('\n\n')));
  }

  @override
  Widget build(BuildContext context) {
    final names = widget.names.names;
    final name = names[_index];
    final isLearned = ref.watch(learnedProvider).contains(name.name);
    return Scaffold(
      appBar: AppBar(
        title: Text('${_index + 1} من ${names.length}'),
        actions: [
          IconButton(
            tooltip: 'مشاركة',
            onPressed: () => _share(name),
            icon: const SignIcon(Sign.share),
          ),
        ],
      ),
      body: PageView.builder(
        controller: _controller,
        itemCount: names.length,
        onPageChanged: (index) => setState(() => _index = index),
        itemBuilder: (_, index) => _NameBody(index, names[index]),
      ),
      bottomNavigationBar: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
          child: FilledButton.icon(
            style: isLearned
                ? FilledButton.styleFrom(
                    backgroundColor: AqimColors.raised,
                    foregroundColor: AqimColors.paper,
                  )
                : null,
            onPressed: () => _toggle(name, isLearned: isLearned),
            icon: SignIcon(isLearned ? Sign.done : Sign.empty),
            label: Text(isLearned ? 'تعلّمت هذا الاسم' : 'تعلّمته'),
          ),
        ),
      ),
    );
  }
}

class _NameBody extends ConsumerWidget {
  const _NameBody(this.index, this.name);
  final int index;
  final DivineName name;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final mushaf = ref.watch(mushafProvider).value;
    final texts = ref.watch(ayahTextsProvider).value;
    final hadith = name.hadith == null
        ? null
        : ref
              .watch(hadithsProvider)
              .value
              ?.items
              .where((h) => h.id == name.hadith)
              .firstOrNull;
    return PageBody(
      children: [
        Center(
          child: Semantics(header: true, child: Medallion(index, name.name)),
        ),
        const SizedBox(height: 20),
        if (name.brief case final brief?)
          Column(
            children: [
              Text(
                brief.text,
                textAlign: TextAlign.center,
                style: scriptureStyle.copyWith(fontSize: 24),
              ),
              Muted(brief.source),
            ],
          ),
        if (name.detail.isNotEmpty)
          _Part('من التفسير', [
            for (final quote in name.detail) QuoteText(quote),
          ]),
        if (name.explained.isNotEmpty)
          _Part('الشرح المفصّل', [
            for (final quote in name.explained) LongText(quote),
          ]),
        if (name.ayahs.isNotEmpty && mushaf != null && texts != null)
          _Part('من القرآن', [
            for (final ayah in name.ayahs)
              InkWell(
                borderRadius: BorderRadius.circular(12),
                onTap: () => unawaited(openAyah(context, mushaf, ayah)),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Text(
                      '﴿${texts[ayah - 1]}﴾',
                      style: scriptureStyle.copyWith(fontSize: 22),
                    ),
                    Muted(
                      '${mushaf.surahOf(ayah).name}، '
                      'الآية ${mushaf.numberInSurah(ayah)}. افتحها في المصحف',
                    ),
                  ],
                ),
              ),
          ]),
        if (name.said case final said?) _Part('من السنة', [QuoteText(said)]),
        if (hadith != null)
          _Part('من السنة', [
            QuoteText(
              Quote(hadith.text, '${hadith.grade} · ${hadith.attribution}'),
            ),
            QuoteText(
              Quote(hadith.explanation, 'شرح موسوعة الأحاديث النبوية'),
              isPlain: true,
            ),
            for (final hint in hadith.hints)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Text('• $hint', style: const TextStyle(height: 1.8)),
              ),
          ]),
      ],
    );
  }
}

class _Part extends StatelessWidget {
  const _Part(this.title, this.children);
  final String title;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 28),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 17,
            fontWeight: FontWeight.w700,
            color: AqimColors.dawn,
          ),
        ),
        const SizedBox(height: 8),
        for (final (i, child) in children.indexed)
          Padding(
            padding: EdgeInsets.only(top: i == 0 ? 0 : 14),
            child: child,
          ),
      ],
    ),
  );
}

/// Paragraphs from a book; its ayahs stand out from the prose.
class LongText extends StatelessWidget {
  const LongText(this.quote, {super.key});
  final Quote quote;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      for (final paragraph in quote.text.split('\n'))
        Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: AyahText(
            paragraph,
            style: const TextStyle(height: 2),
            ayahStyle: const TextStyle(
              fontFamily: 'Amiri',
              fontSize: 19,
              color: AqimColors.dawn,
            ),
          ),
        ),
      Muted(quote.source),
    ],
  );
}

/// Words from a book with the book's name under them.
class QuoteText extends StatelessWidget {
  const QuoteText(this.quote, {this.isPlain = false, super.key});
  final Quote quote;

  /// For long modern prose, which reads better in the interface's face.
  final bool isPlain;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Text(
        quote.text,
        style: isPlain
            ? const TextStyle(height: 1.9)
            : scriptureStyle.copyWith(fontSize: 21),
      ),
      Muted(quote.source),
    ],
  );
}
