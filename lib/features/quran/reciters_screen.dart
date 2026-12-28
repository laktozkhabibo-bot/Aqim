import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/downloads.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/recitation.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The voices of the mushaf: choose one, and keep it on the device.
class RecitersScreen extends ConsumerStatefulWidget {
  const RecitersScreen({super.key});

  @override
  ConsumerState<RecitersScreen> createState() => _RecitersScreenState();
}

class _RecitersScreenState extends ConsumerState<RecitersScreen> {
  String _query = '';

  @override
  void initState() {
    super.initState();
    unawaited(ref.read(recitersProvider.notifier).refresh());
  }

  /// A voice chosen while another recites takes over from the same ayah.
  Future<void> _choose(Reciter reciter) async {
    await ref.read(reciterChoiceProvider.notifier).choose(reciter.id);
    final recital = ref.read(recitalProvider);
    if (recital == null || recital.reciter.id == reciter.id) return;
    final mushaf = await ref.read(mushafProvider.future);
    await ref
        .read(recitalProvider.notifier)
        .play(recital.ayah ?? mushaf.surahs[recital.surah - 1].firstAyah);
  }

  /// The chosen one first, then those on the device, then all by name.
  List<Reciter> _sorted(
    List<Reciter> reciters,
    int chosen,
    Map<int, Shelf> shelves,
  ) {
    final wanted = foldArabic(_query.trim());
    int rank(Reciter r) => switch (r) {
      _ when r.id == chosen => 0,
      _ when r.isDefault => 1,
      _ when shelves.containsKey(r.id) => 2,
      _ => 3,
    };
    return reciters.where((r) => foldArabic(r.name).contains(wanted)).toList()
      ..sort((a, b) {
        final byRank = rank(a).compareTo(rank(b));
        if (byRank != 0) return byRank;
        return foldArabic(a.name).compareTo(foldArabic(b.name));
      });
  }

  @override
  Widget build(BuildContext context) {
    final reciters = ref.watch(recitersProvider).value;
    final shelves = ref.watch(downloadsProvider);
    final chosen = ref.watch(reciterChoiceProvider);
    final shown = reciters == null
        ? const <Reciter>[]
        : _sorted(reciters, chosen, shelves);
    return Scaffold(
      appBar: AppBar(title: const Text('مكتبة التلاوات')),
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 680),
            child: CustomScrollView(
              slivers: [
                SliverPadding(
                  padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
                  sliver: SliverList.list(
                    children: [
                      const _ListenNow(),
                      const SizedBox(height: 16),
                      TextField(
                        onChanged: (text) => setState(() => _query = text),
                        textInputAction: TextInputAction.search,
                        decoration: InputDecoration(
                          hintText: reciters == null
                              ? 'ابحث عن قارئ'
                              : 'ابحث في ${reciters.length} تلاوة كاملة',
                          prefixIcon: SignIcon(
                            Sign.search,
                            color: AqimColors.muted,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                if (reciters != null && shown.isEmpty)
                  const SliverPadding(
                    padding: EdgeInsets.all(32),
                    sliver: SliverToBoxAdapter(
                      child: Center(child: Muted('لا قارئ بهذا الاسم.')),
                    ),
                  ),
                SliverPadding(
                  padding: const EdgeInsets.fromLTRB(12, 0, 12, 32),
                  sliver: SliverList.builder(
                    itemCount: shown.length,
                    itemBuilder: (_, i) => _ReciterRow(
                      shown[i],
                      key: ValueKey(shown[i].id),
                      shelf: shelves[shown[i].id],
                      isChosen: shown[i].id == chosen,
                      onChoose: () => unawaited(_choose(shown[i])),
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

/// Opens the mushaf where the reader stopped, and recites from there.
class _ListenNow extends ConsumerWidget {
  const _ListenNow();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final mushaf = ref.watch(mushafProvider).value;
    final page = ref.watch(readingProvider.select((r) => r.lastPage));
    if (mushaf == null) return const SizedBox.shrink();
    return FilledButton.icon(
      onPressed: () {
        unawaited(
          ref.read(recitalProvider.notifier).play(mushaf.page(page).firstAyah),
        );
        unawaited(push(context, MushafScreen(page: page)));
      },
      icon: const SignIcon(Sign.play),
      label: Text('استمع من صفحة $page'),
    );
  }
}

class _ReciterRow extends ConsumerWidget {
  const _ReciterRow(
    this.reciter, {
    required this.shelf,
    required this.isChosen,
    required this.onChoose,
    super.key,
  });
  final Reciter reciter;
  final Shelf? shelf;
  final bool isChosen;
  final VoidCallback onChoose;

  String _detail({required bool isInside}) => [
    if (reciter.style != 'مرتل') reciter.style,
    if (isInside)
      'داخل التطبيق'
    else
      ...switch (shelf) {
        null => const <String>[],
        final s when s.isWhole => ['على جهازك، ${formatBytes(s.bytes)}'],
        final s when s.isLoading => [
          'يُنزَّل: ${s.surahs} من $surahCount سورة',
        ],
        final s => ['على جهازك ${s.surahs} من $surahCount سورة'],
      },
  ].join('، ');

  Future<void> _download(BuildContext context, WidgetRef ref) async {
    final agreed = await showDialog<bool>(
      context: context,
      builder: (_) => _DownloadDialog(reciter),
    );
    if (agreed ?? false) {
      await ref.read(downloadsProvider.notifier).download(reciter);
    }
  }

  Future<void> _delete(BuildContext context, WidgetRef ref) async {
    final agreed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AqimColors.deep,
        title: Text('حذف تلاوة ${reciter.name}؟'),
        content: const Text('تُحذف من جهازك، ويمكنك تنزيلها متى شئت.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('إبقاء'),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('حذف'),
          ),
        ],
      ),
    );
    if (agreed ?? false) {
      await ref.read(downloadsProvider.notifier).delete(reciter.id);
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final shelf = this.shelf;
    final isInside = ref.watch(recitationStoreProvider).isInside(reciter);
    final detail = _detail(isInside: isInside);
    return Material(
      type: MaterialType.transparency,
      child: ListTile(
        selected: isChosen,
        selectedTileColor: AqimColors.raised,
        selectedColor: AqimColors.paper,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        contentPadding: const EdgeInsetsDirectional.only(start: 12, end: 4),
        leading: SignIcon(
          isChosen ? Sign.done : Sign.empty,
          color: isChosen ? AqimColors.dawn : AqimColors.line,
        ),
        title: Text(
          reciter.name,
          style: const TextStyle(fontWeight: FontWeight.w600),
        ),
        subtitle: detail.isEmpty ? null : Muted(detail),
        trailing: isInside
            ? null
            : Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (shelf != null && shelf.isLoading)
                    IconButton(
                      tooltip: 'أوقف تنزيل ${reciter.name}',
                      onPressed: () => unawaited(
                        ref.read(downloadsProvider.notifier).cancel(reciter.id),
                      ),
                      icon: SizedBox.square(
                        dimension: 26,
                        child: Stack(
                          alignment: Alignment.center,
                          children: [
                            CircularProgressIndicator(
                              value: shelf.surahs == 0
                                  ? null
                                  : shelf.surahs / surahCount,
                              strokeWidth: 2.5,
                            ),
                            const SignIcon(Sign.close, size: 12),
                          ],
                        ),
                      ),
                    )
                  else ...[
                    if (shelf != null && shelf.surahs > 0)
                      IconButton(
                        tooltip: 'احذف تلاوة ${reciter.name}',
                        onPressed: () => unawaited(_delete(context, ref)),
                        icon: SignIcon(Sign.trash, color: AqimColors.muted),
                      ),
                    if (shelf == null || !shelf.isWhole)
                      IconButton(
                        tooltip: 'نزّل تلاوة ${reciter.name}',
                        onPressed: () => unawaited(_download(context, ref)),
                        icon: SignIcon(Sign.download, color: AqimColors.dawn),
                      ),
                  ],
                ],
              ),
        onTap: onChoose,
      ),
    );
  }
}

/// Says how big the mushaf is before fetching it.
class _DownloadDialog extends ConsumerStatefulWidget {
  const _DownloadDialog(this.reciter);
  final Reciter reciter;

  @override
  ConsumerState<_DownloadDialog> createState() => _DownloadDialogState();
}

class _DownloadDialogState extends ConsumerState<_DownloadDialog> {
  late final Future<int?> _size = ref
      .read(recitationStoreProvider)
      .estimate(widget.reciter);

  @override
  Widget build(BuildContext context) => AlertDialog(
    backgroundColor: AqimColors.deep,
    title: Text('تنزيل مصحف ${widget.reciter.name}؟'),
    content: FutureBuilder(
      future: _size,
      builder: (_, size) => Text(
        [
          if (size.connectionState != ConnectionState.done)
            'يُحسب الحجم...'
          else if (size.data case final bytes?)
            'حجمه نحو ${formatBytes(bytes)}. الأفضل أن تتصل بالواي فاي.'
          else
            'لا يمكن معرفة حجمه الآن. تحقق من الإنترنت.',
          'بعد التنزيل تستمع إليه كاملًا بلا إنترنت.',
        ].join('\n'),
      ),
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.of(context).pop(false),
        child: const Text('ليس الآن'),
      ),
      FilledButton(
        onPressed: () => Navigator.of(context).pop(true),
        child: const Text('نزّل'),
      ),
    ],
  );
}
