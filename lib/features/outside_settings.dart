import 'dart:async';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Whether the prayer page holds the phone, and for how long.
class HoldSettings extends ConsumerStatefulWidget {
  const HoldSettings({super.key});

  @override
  ConsumerState<HoldSettings> createState() => _HoldSettingsState();
}

class _HoldSettingsState extends ConsumerState<HoldSettings> {
  static const _longest = 60;
  double? _dragged;

  void _save(Settings next) =>
      unawaited(ref.read(settingsProvider.notifier).update(next));

  @override
  Widget build(BuildContext context) {
    final settings = ref.watch(settingsProvider);
    final minutes = _dragged?.round() ?? settings.holdMinutes;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('أوقف الهاتف للصلاة'),
          subtitle: Text(
            settings.holdsPhone
                ? 'تغطي صفحة الصلاة هاتفك مع الأذان مدة $minutes دقيقة'
                : 'يأتيك الأذان إشعارًا، ويبقى هاتفك بين يديك',
          ),
          value: settings.holdsPhone,
          onChanged: (on) => _save(settings.copyWith(holdsPhone: on)),
        ),
        if (settings.holdsPhone)
          Row(
            children: [
              Expanded(
                child: Slider(
                  min: 1,
                  max: _longest.toDouble(),
                  divisions: _longest - 1,
                  value: minutes.toDouble(),
                  label: '$minutes',
                  onChanged: (value) => setState(() => _dragged = value),
                  onChangeEnd: (value) {
                    setState(() => _dragged = null);
                    _save(settings.copyWith(holdMinutes: value.round()));
                  },
                ),
              ),
              SizedBox(
                width: 44,
                child: Text(
                  '$minutes د',
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
              ),
            ],
          ),
      ],
    );
  }
}

/// The ayah the next unlock will show.
final _nextVerseProvider = FutureProvider.autoDispose<int>(
  (ref) => ref.watch(systemProvider).nextVerse(),
);

/// The prayer bar in the shade, and the ayah after each unlock.
class OutsideSettings extends ConsumerWidget {
  const OutsideSettings({super.key});

  Future<void> _try(BuildContext context, WidgetRef ref) async {
    final shown = await ref.read(systemProvider).tryVerse();
    ref.invalidate(_nextVerseProvider);
    // Only the missing permit stops it, so lead there.
    if (!shown && context.mounted) await push(context, const PermitsScreen());
  }

  Future<void> _restart(BuildContext context, WidgetRef ref) async {
    final sure = await confirm(
      context,
      title: 'العودة إلى أول آية؟',
      text: 'يبدأ العرض من الفاتحة من جديد.',
      action: 'ابدأ من الفاتحة',
    );
    if (!sure) return;
    await ref.read(systemProvider).setNextVerse(1);
    ref.invalidate(_nextVerseProvider);
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final next = ref.watch(_nextVerseProvider).value;
    final mushaf = ref.watch(mushafProvider).value;
    void save(Settings next) =>
        unawaited(ref.read(settingsProvider.notifier).update(next));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('شريط الصلاة في الإشعارات'),
          subtitle: const Text('كم بقي على القادمة، وكم مضى على السابقة'),
          value: settings.showsBar,
          onChanged: (on) => save(settings.copyWith(showsBar: on)),
        ),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('آية كلما فتحت هاتفك'),
          subtitle: const Text('من أول المصحف إلى آخره، آية بعد آية'),
          value: settings.showsVerse,
          onChanged: (on) => save(settings.copyWith(showsVerse: on)),
        ),
        if (settings.showsVerse) ...[
          if (next != null && mushaf != null)
            Muted('الآية القادمة: ${mushaf.reference(next)}'),
          Wrap(
            children: [
              TextButton(
                onPressed: () => unawaited(_try(context, ref)),
                child: const Text('أرني الآية الآن'),
              ),
              if (next != null && next > 1)
                TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: AqimColors.muted,
                  ),
                  onPressed: () => unawaited(_restart(context, ref)),
                  child: const Text('ابدأ من الفاتحة'),
                ),
            ],
          ),
        ],
      ],
    );
  }
}
