import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/quran/reciters_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Stands under the page while someone recites.
class RecitalBar extends ConsumerWidget {
  const RecitalBar({required this.mushaf, super.key});
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final recital = ref.watch(recitalProvider);
    if (recital == null) return const SizedBox.shrink();
    final notifier = ref.read(recitalProvider.notifier);
    final ayah = recital.ayah;
    final isWaiting = recital.isWaiting && recital.problem == null;
    return Material(
      color: AqimColors.deep,
      child: Padding(
        padding: const EdgeInsetsDirectional.fromSTEB(16, 4, 4, 4),
        child: Row(
          children: [
            Expanded(
              child: InkWell(
                borderRadius: BorderRadius.circular(12),
                onTap: () => push(context, const RecitersScreen()),
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        recital.reciter.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                      if (recital.problem case final problem?)
                        Text(
                          problem,
                          style: TextStyle(
                            fontSize: 14,
                            color: AqimColors.alert,
                          ),
                        )
                      else
                        Muted(
                          'سورة ${mushaf.surahs[recital.surah - 1].name}'
                          '${ayah == null ? '' : '، ${mushaf.numberInSurah(ayah)}'}',
                        ),
                    ],
                  ),
                ),
              ),
            ),
            IconButton(
              tooltip: 'الآية السابقة',
              onPressed: () => unawaited(notifier.skip(-1)),
              icon: const SignIcon(Sign.previousAyah),
            ),
            if (isWaiting)
              const SizedBox.square(
                dimension: 48,
                child: Padding(
                  padding: EdgeInsets.all(13),
                  child: CircularProgressIndicator(strokeWidth: 2.5),
                ),
              )
            else
              IconButton(
                tooltip: recital.isPlaying ? 'إيقاف مؤقت' : 'تشغيل',
                onPressed: () => unawaited(notifier.toggle()),
                icon: SignIcon(
                  recital.isPlaying ? Sign.pause : Sign.play,
                  size: 30,
                  color: AqimColors.dawn,
                ),
              ),
            IconButton(
              tooltip: 'الآية التالية',
              onPressed: () => unawaited(notifier.skip(1)),
              icon: const SignIcon(Sign.nextAyah),
            ),
            IconButton(
              tooltip: 'إنهاء التلاوة',
              onPressed: () => unawaited(notifier.stop()),
              icon: SignIcon(Sign.close, color: AqimColors.muted),
            ),
          ],
        ),
      ),
    );
  }
}
