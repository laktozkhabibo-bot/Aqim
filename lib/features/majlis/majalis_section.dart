import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majlis_form.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// The Quran tab's window onto my sessions.
class MajalisSection extends ConsumerStatefulWidget {
  const MajalisSection({super.key});

  @override
  ConsumerState<MajalisSection> createState() => _MajalisSectionState();
}

class _MajalisSectionState extends ConsumerState<MajalisSection> {
  late final AppLifecycleListener _lifecycle;

  @override
  void initState() {
    super.initState();
    _lifecycle = AppLifecycleListener(onResume: _refresh);
    WidgetsBinding.instance.addPostFrameCallback((_) => _refresh());
  }

  void _refresh() => unawaited(ref.read(majalisProvider.notifier).refreshAll());

  @override
  void dispose() {
    _lifecycle.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final majalis = ref.watch(majalisProvider);
    return Panel(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'جلسات الورد',
            style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
          ),
          if (majalis.seats.isEmpty)
            const Muted('لك وردك ولأهلك وأصحابك أورادهم، يشجّع بعضكم بعضًا.'),
          for (final seat in majalis.seats)
            _SeatRow(seat: seat, majlis: majalis.live[seat.code]),
          const SizedBox(height: 14),
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: [
              FilledButton(
                onPressed: () => push(context, const MajlisForm.create()),
                child: const Text('أنشئ جلسة'),
              ),
              OutlinedButton(
                style: OutlinedButton.styleFrom(
                  minimumSize: const Size(64, 52),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                  ),
                ),
                onPressed: () => push(context, const MajlisForm.join()),
                child: const Text('انضم برمز'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SeatRow extends ConsumerWidget {
  const _SeatRow({required this.seat, required this.majlis});
  final Seat seat;
  final Majlis? majlis;

  String _detail(DateTime today) {
    final now = majlis;
    if (now == null) return 'رمزها ${seat.code}';
    final reading = now.members
        .where((m) => m.readingPage != null && m.id != seat.id)
        .length;
    if (reading > 0) return 'في المصحف الآن: $reading';
    final done = now.members.where((m) => m.finishedOn(today)).length;
    return 'أتمّ ورد اليوم $done من ${now.members.length}';
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) => ListTile(
    contentPadding: EdgeInsets.zero,
    leading: const SignIcon(Sign.group, color: AqimColors.dawn),
    title: Text(
      majlis?.name ?? seat.name,
      style: const TextStyle(fontWeight: FontWeight.w600),
    ),
    subtitle: Muted(_detail(ref.watch(todayProvider))),
    trailing: const SignIcon(Sign.next),
    onTap: () => push(context, MajlisScreen(code: seat.code)),
  );
}
