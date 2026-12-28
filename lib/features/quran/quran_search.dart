import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/features/quran/quran_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Finds ayahs by their words, or a page by its number.
class QuranSearch extends ConsumerStatefulWidget {
  const QuranSearch({required this.mushaf, this.onFound, super.key});
  final Mushaf mushaf;

  /// Takes the chosen ayah; without it, the mushaf opens there.
  final ValueChanged<int>? onFound;

  @override
  ConsumerState<QuranSearch> createState() => _QuranSearchState();
}

class _QuranSearchState extends ConsumerState<QuranSearch> {
  String _query = '';

  /// The page typed as a number in either set of digits.
  int? get _page {
    final western = _query.trim().replaceAllMapped(
      RegExp('[٠-٩]'),
      (m) => '${m[0]!.codeUnitAt(0) - 0x660}',
    );
    final page = int.tryParse(western);
    return page != null && page >= 1 && page <= mushafPages ? page : null;
  }

  void _open(int ayah) {
    final onFound = widget.onFound;
    if (onFound == null) {
      unawaited(openAyah(context, widget.mushaf, ayah));
      return;
    }
    Navigator.of(context).pop();
    onFound(ayah);
  }

  @override
  Widget build(BuildContext context) {
    final mushaf = widget.mushaf;
    final found = ref.watch(ayahSearchProvider(_query)).value ?? const [];
    final texts = ref.watch(ayahTextsProvider).value;
    final page = _page;
    return Scaffold(
      appBar: AppBar(title: const Text('بحث في القرآن')),
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 680),
            child: Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 8, 20, 8),
                  child: TextField(
                    autofocus: true,
                    decoration: const InputDecoration(
                      hintText: 'كلمة من آية، أو رقم صفحة',
                      prefixIcon: SignIcon(Sign.search),
                    ),
                    onChanged: (value) => setState(() => _query = value),
                  ),
                ),
                if (page != null)
                  ListTile(
                    title: Text('صفحة $page'),
                    subtitle: Muted(mushaf.surahsOn(page)),
                    onTap: () => _open(mushaf.page(page).firstAyah),
                  )
                else if (_query.trim().length >= 2)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    child: Align(
                      alignment: AlignmentDirectional.centerStart,
                      child: Muted(
                        found.isEmpty
                            ? 'لا آية فيها هذه الكلمات. '
                                  'اكتبها بلا تشكيل كما تُنطق.'
                            : 'عدد الآيات: ${found.length}',
                      ),
                    ),
                  ),
                Expanded(
                  child: ListView.builder(
                    itemCount: page == null && texts != null ? found.length : 0,
                    itemBuilder: (context, i) => ListTile(
                      title: Text(
                        texts![found[i] - 1],
                        maxLines: 3,
                        overflow: TextOverflow.ellipsis,
                        style: scriptureStyle.copyWith(fontSize: 20),
                      ),
                      subtitle: Muted(mushaf.reference(found[i])),
                      onTap: () => _open(found[i]),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
