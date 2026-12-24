import 'package:aqim/core/format.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:material_ui/material_ui.dart';

/// What happened lately, newest first.
class NewsFeed extends StatelessWidget {
  const NewsFeed({required this.majlis, required this.mushaf, super.key});
  static const _shown = 25;
  final Majlis majlis;
  final Mushaf mushaf;

  IconData _icon(NewsKind kind) => switch (kind) {
    NewsKind.joined => Icons.person_add_alt,
    NewsKind.read => Icons.menu_book_outlined,
    NewsKind.goal => Icons.check_circle_outline,
    NewsKind.juz => Icons.star_outline,
    NewsKind.khatma => Icons.auto_awesome,
    NewsKind.claimed => Icons.bookmark_add_outlined,
    NewsKind.cheer => Icons.favorite_border,
  };

  String _read(News news) {
    final from = news.from!;
    final upTo = news.upTo!;
    final where = from == upTo ? 'صفحة $from' : 'من صفحة $from إلى $upTo';
    return 'قراءة ${countPages(news.count!)} من ${mushaf.surahsOn(from)}، '
        '$where';
  }

  /// Told without a verb, so it suits every reader.
  String _what(News news) => switch (news.kind) {
    NewsKind.joined => 'انضمام إلى الجلسة',
    NewsKind.read => _read(news),
    NewsKind.goal => 'إتمام ورد اليوم',
    NewsKind.juz => 'اكتمل الجزء ${news.juz}',
    NewsKind.khatma => 'اكتملت الختمة وبدأت ختمة جديدة. تقبّل الله منكم.',
    NewsKind.claimed => 'أخذ الجزء ${news.juz}',
    NewsKind.cheer =>
      'إلى ${news.toName}: '
          '${cheerPhrases.elementAtOrNull(news.phrase!) ?? cheerPhrases.first}',
  };

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text(
        'أخبار الجلسة',
        style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
      ),
      const SizedBox(height: 6),
      if (majlis.news.isEmpty) const Muted('تظهر هنا قراءتكم أولًا بأول.'),
      for (final news in majlis.news.take(_shown))
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(_icon(news.kind), size: 21, color: AqimColors.dawn),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      news.name ?? 'الجلسة كلها',
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                    Muted(_what(news)),
                  ],
                ),
              ),
              Muted(formatAgo(majlis.serverTime.difference(news.at))),
            ],
          ),
        ),
    ],
  );
}
