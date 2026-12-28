import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/notes.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// What the reader can ask about a chosen word and its ayah. The page stays in
/// sight above, with the choice tinted. [words] is how many the ayah has.
Future<void> showAyahSheet(
  BuildContext context,
  Spot spot, {
  required int words,
}) => showModalBottomSheet<void>(
  context: context,
  backgroundColor: AqimColors.deep,
  barrierColor: Colors.black26,
  showDragHandle: true,
  isScrollControlled: true,
  constraints: BoxConstraints(
    maxWidth: 640,
    maxHeight: MediaQuery.sizeOf(context).height * 0.62,
  ),
  builder: (_) => _AyahSheet(spot, words),
);

enum _Topic {
  meaning('المعنى', Sign.meaning),
  tafsir('التفسير', Sign.tafsir),
  occasion('سبب النزول', Sign.occasion);

  const _Topic(this.label, this.sign);
  final String label;
  final Sign sign;
}

class _AyahSheet extends ConsumerStatefulWidget {
  const _AyahSheet(this.spot, this.words);
  final Spot spot;
  final int words;

  @override
  ConsumerState<_AyahSheet> createState() => _AyahSheetState();
}

class _AyahSheetState extends ConsumerState<_AyahSheet> {
  _Topic? _topic;

  int get _ayah => widget.spot.ayah;

  /// The chosen word in plain text; null when its place is uncertain.
  String? _wordIn(List<String>? texts) {
    final place = widget.spot.word;
    if (texts == null || place == null) return null;
    final words = ayahWords(texts[_ayah - 1]);
    return words.length == widget.words ? words[place] : null;
  }

  Future<void> _copy(String text, String done) async {
    final messenger = ScaffoldMessenger.of(context);
    await Clipboard.setData(ClipboardData(text: text));
    if (!mounted) return;
    Navigator.of(context).pop();
    messenger
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(content: Text(done)));
  }

  @override
  Widget build(BuildContext context) {
    final mushaf = ref.watch(mushafProvider).value;
    final texts = ref.watch(ayahTextsProvider).value;
    if (mushaf == null) return const SizedBox(height: 200);
    final spot = widget.spot;
    final word = _wordIn(texts);
    final quote = texts == null
        ? null
        : '﴿${texts[_ayah - 1]}﴾ [${mushaf.surahOf(_ayah).name}: '
              '${mushaf.numberInSurah(_ayah)}]';
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    'سورة ${mushaf.surahOf(_ayah).name}، '
                    'الآية ${mushaf.numberInSurah(_ayah)}',
                    style: const TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                if (spot.word != null)
                  Text(
                    spot.glyph,
                    textDirection: TextDirection.ltr,
                    textScaler: TextScaler.noScaling,
                    style: TextStyle(
                      fontFamily: spot.family,
                      fontSize: 30,
                      height: 1.5,
                      color: AqimColors.dawn,
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                for (final topic in _Topic.values) ...[
                  if (topic != _Topic.values.first) const SizedBox(width: 10),
                  Expanded(
                    child: _TopicTile(
                      topic: topic,
                      isOpen: topic == _topic,
                      onTap: () => setState(
                        () => _topic = topic == _topic ? null : topic,
                      ),
                    ),
                  ),
                ],
              ],
            ),
            AnimatedSize(
              duration: const Duration(milliseconds: 220),
              curve: Curves.easeOutCubic,
              alignment: Alignment.topCenter,
              child: Padding(
                padding: EdgeInsets.only(top: _topic == null ? 0 : 16),
                child: switch (_topic) {
                  null => const SizedBox(width: double.infinity),
                  _Topic.meaning => _Meanings(_ayah, spot.word),
                  _Topic.tafsir => _Tafsir(_ayah, onCopy: _copy),
                  _Topic.occasion => _Occasions(_ayah),
                },
              ),
            ),
            const SizedBox(height: 14),
            FilledButton.icon(
              onPressed: () {
                unawaited(ref.read(recitalProvider.notifier).play(_ayah));
                Navigator.of(context).pop();
              },
              icon: const SignIcon(Sign.listen),
              label: const Text('استمع من هذه الآية'),
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                if (quote != null)
                  ActionChip(
                    avatar: const SignIcon(Sign.copy),
                    label: const Text('نسخ الآية'),
                    onPressed: () => _copy(quote, 'نُسخت الآية.'),
                  ),
                if (word != null)
                  ActionChip(
                    avatar: const SignIcon(Sign.copy),
                    label: const Text('نسخ الكلمة'),
                    onPressed: () => _copy(word, 'نُسخت الكلمة.'),
                  ),
                if (quote != null)
                  ActionChip(
                    avatar: const SignIcon(Sign.share),
                    label: const Text('مشاركة'),
                    onPressed: () {
                      unawaited(ref.read(systemProvider).share(quote));
                      Navigator.of(context).pop();
                    },
                  ),
              ],
            ),
            const SizedBox(height: 16),
            _MarkRow(_ayah),
          ],
        ),
      ),
    );
  }
}

class _TopicTile extends StatelessWidget {
  const _TopicTile({
    required this.topic,
    required this.isOpen,
    required this.onTap,
  });
  final _Topic topic;
  final bool isOpen;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Semantics(
    button: true,
    selected: isOpen,
    child: Material(
      color: isOpen ? AqimColors.line : AqimColors.raised,
      borderRadius: BorderRadius.circular(16),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 6),
          child: Column(
            children: [
              SignIcon(topic.sign, size: 28, color: AqimColors.dawn),
              const SizedBox(height: 6),
              Text(
                topic.label,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

/// Shows [builder]'s content once its book is open.
class _FromBook<T> extends StatelessWidget {
  const _FromBook(this.book, this.builder);
  final AsyncValue<T> book;
  final Widget Function(T book) builder;

  @override
  Widget build(BuildContext context) => switch (book) {
    AsyncData(:final value) => builder(value),
    AsyncError() => const Muted('تعذّر فتح الكتاب. أغلق التطبيق وافتحه.'),
    _ => const Center(
      child: Padding(
        padding: EdgeInsets.all(12),
        child: CircularProgressIndicator(),
      ),
    ),
  };
}

/// The chosen word's meaning first, then the rest of the ayah's.
class _Meanings extends ConsumerWidget {
  const _Meanings(this.ayah, this.word);
  final int ayah;
  final int? word;

  @override
  Widget build(BuildContext context, WidgetRef ref) =>
      _FromBook(ref.watch(wordNotesProvider), (book) {
        final notes = book.of(ayah);
        final word = this.word;
        final mine = word == null
            ? const <WordNote>[]
            : [...notes.where((n) => n.covers(word))];
        final rest = [...notes.where((n) => !mine.contains(n))];
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final note in mine) _Note(note, isMain: true),
            if (mine.isEmpty)
              Muted(
                notes.isEmpty
                    ? 'لم يفرد الكتابان في هذه الآية كلمةً بالشرح. '
                          'اقرأ معناها في التفسير.'
                    : word == null
                    ? 'كلمات من الآية:'
                    : 'لم يفرد الكتابان هذه الكلمة بالشرح. '
                          'وهذه كلمات أخرى من الآية:',
              )
            else if (rest.isNotEmpty)
              const Padding(
                padding: EdgeInsets.only(top: 4),
                child: Muted('كلمات أخرى من الآية:'),
              ),
            for (final note in rest) _Note(note),
          ],
        );
      });
}

class _Note extends StatelessWidget {
  const _Note(this.note, {this.isMain = false});
  final WordNote note;
  final bool isMain;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 6),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text.rich(
          TextSpan(
            children: [
              TextSpan(
                text: '${note.phrase}: ',
                style: TextStyle(
                  color: AqimColors.dawn,
                  fontWeight: FontWeight.w700,
                ),
              ),
              TextSpan(text: note.meaning),
            ],
          ),
          style: scriptureStyle.copyWith(
            fontSize: isMain ? 22 : 18,
            height: 1.7,
          ),
        ),
        Muted(note.source),
      ],
    ),
  );
}

class _Tafsir extends ConsumerWidget {
  const _Tafsir(this.ayah, {required this.onCopy});
  final int ayah;
  final Future<void> Function(String text, String done) onCopy;

  @override
  Widget build(BuildContext context, WidgetRef ref) =>
      _FromBook(ref.watch(tafsirProvider), (book) {
        final text = book[ayah - 1];
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(text, style: scriptureStyle.copyWith(fontSize: 19)),
            Row(
              children: [
                const Expanded(child: Muted(tafsirSource)),
                TextButton(
                  onPressed: () => unawaited(
                    onCopy('$text\n[$tafsirSource]', 'نُسخ التفسير.'),
                  ),
                  child: const Text('نسخ التفسير'),
                ),
              ],
            ),
          ],
        );
      });
}

class _Occasions extends ConsumerWidget {
  const _Occasions(this.ayah);
  final int ayah;

  @override
  Widget build(BuildContext context, WidgetRef ref) =>
      _FromBook(ref.watch(occasionsProvider), (book) {
        final texts = [
          for (final occasion in book)
            if (occasion.ayahs.contains(ayah)) ...occasion.texts,
        ];
        if (texts.isEmpty) {
          return const Muted(
            'لم يذكر الكتاب سبب نزول لهذه الآية.\n$occasionSource',
          );
        }
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final text in texts)
              Padding(
                padding: const EdgeInsets.only(bottom: 14),
                child: Text(text, style: scriptureStyle.copyWith(fontSize: 19)),
              ),
            const Muted(occasionSource),
          ],
        );
      });
}

/// Hangs the ribbon here, and says what it is for.
class _MarkRow extends ConsumerWidget {
  const _MarkRow(this.ayah);
  final int ayah;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final marks = ref.watch(readingProvider.select((r) => r.marks));
    final mine = marks.where((m) => m.ayah == ayah).firstOrNull;
    final notifier = ref.read(readingProvider.notifier);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Muted('ضع علامة هنا'),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final kind in MarkKind.values)
              ChoiceChip(
                selected: mine?.kind == kind,
                showCheckmark: false,
                avatar: const SignIcon(Sign.bookmark, color: ribbonRed),
                label: Text(kind.label),
                onSelected: (on) {
                  on ? notifier.mark(ayah, kind) : notifier.unmark(ayah);
                  Navigator.of(context).pop();
                },
              ),
          ],
        ),
      ],
    );
  }
}
