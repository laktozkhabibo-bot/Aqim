import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/hadith.dart';
import 'package:material_ui/material_ui.dart';

/// One hadith in full; swipe for the others.
class HadithScreen extends StatefulWidget {
  const HadithScreen({
    required this.collection,
    required this.initialIndex,
    super.key,
  });
  final HadithCollection collection;
  final int initialIndex;

  @override
  State<HadithScreen> createState() => _HadithScreenState();
}

class _HadithScreenState extends State<HadithScreen> {
  late final PageController _pages = PageController(
    initialPage: widget.initialIndex,
  );

  @override
  void dispose() {
    _pages.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('الحديث وشرحه')),
    body: PageView.builder(
      controller: _pages,
      itemCount: widget.collection.items.length,
      itemBuilder: (_, index) => _HadithPage(
        hadith: widget.collection.items[index],
        source: widget.collection.source,
      ),
    ),
  );
}

class _HadithPage extends StatelessWidget {
  const _HadithPage({required this.hadith, required this.source});
  final Hadith hadith;
  final String source;

  @override
  Widget build(BuildContext context) => SelectionArea(
    child: PageBody(
      children: [
        Text(hadith.text, style: scriptureStyle.copyWith(fontSize: 25)),
        const SizedBox(height: 12),
        Muted('${hadith.grade} · ${hadith.attribution}'),
        if (hadith.explanation.isNotEmpty) ...[
          const _Heading('الشرح'),
          Text(hadith.explanation, style: _bodyStyle),
        ],
        if (hadith.words.isNotEmpty) ...[
          const _Heading('معاني الكلمات'),
          Text(hadith.words, style: _bodyStyle),
        ],
        if (hadith.hints.isNotEmpty) ...[
          const _Heading('من فوائد الحديث'),
          for (final hint in hadith.hints)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Padding(
                    padding: EdgeInsetsDirectional.only(top: 13, end: 12),
                    child: CircleAvatar(
                      radius: 3,
                      backgroundColor: AqimColors.dawn,
                    ),
                  ),
                  Expanded(child: Text(hint, style: _bodyStyle)),
                ],
              ),
            ),
        ],
        const SizedBox(height: 20),
        Muted('المصدر: $source'),
      ],
    ),
  );
}

const _bodyStyle = TextStyle(fontSize: 16, height: 1.9);

class _Heading extends StatelessWidget {
  const _Heading(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 28, bottom: 10),
    child: Text(
      text,
      style: const TextStyle(
        fontSize: 18,
        fontWeight: FontWeight.w700,
        color: AqimColors.dawn,
      ),
    ),
  );
}
