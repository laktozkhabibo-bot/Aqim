import 'dart:async';

import 'package:aqim/core/theme.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// What can be done with one ayah: mark, copy, share.
Future<void> showAyahSheet(BuildContext context, int ayah) =>
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: AqimColors.deep,
      showDragHandle: true,
      isScrollControlled: true,
      builder: (_) => _AyahSheet(ayah),
    );

class _AyahSheet extends ConsumerWidget {
  const _AyahSheet(this.ayah);
  final int ayah;

  Future<String> _quote(WidgetRef ref) async {
    final mushaf = await ref.read(mushafProvider.future);
    final texts = await ref.read(ayahTextsProvider.future);
    return '﴿${texts[ayah - 1]}﴾ [${mushaf.surahOf(ayah).name}: '
        '${mushaf.numberInSurah(ayah)}]';
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final mushaf = ref.watch(mushafProvider).value;
    final marks = ref.watch(readingProvider.select((r) => r.marks));
    if (mushaf == null) return const SizedBox(height: 200);
    final mine = marks.where((m) => m.ayah == ayah).firstOrNull;
    final notifier = ref.read(readingProvider.notifier);
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'سورة ${mushaf.surahOf(ayah).name}، '
              'الآية ${mushaf.numberInSurah(ayah)}',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 14),
            const Text(
              'ضع علامة',
              style: TextStyle(color: AqimColors.muted, fontSize: 14),
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                for (final kind in MarkKind.values)
                  ChoiceChip(
                    selected: mine?.kind == kind,
                    showCheckmark: false,
                    avatar: Icon(Icons.bookmark, color: markColor(kind)),
                    label: Text(kind.label),
                    onSelected: (on) {
                      on ? notifier.mark(ayah, kind) : notifier.unmark(ayah);
                      Navigator.of(context).pop();
                    },
                  ),
              ],
            ),
            const SizedBox(height: 10),
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.copy),
              title: const Text('نسخ الآية'),
              onTap: () async {
                final quote = await _quote(ref);
                await Clipboard.setData(ClipboardData(text: quote));
                if (context.mounted) Navigator.of(context).pop();
              },
            ),
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.share_outlined),
              title: const Text('مشاركة الآية'),
              onTap: () async {
                final quote = await _quote(ref);
                unawaited(ref.read(systemProvider).share(quote));
                if (context.mounted) Navigator.of(context).pop();
              },
            ),
          ],
        ),
      ),
    );
  }
}
