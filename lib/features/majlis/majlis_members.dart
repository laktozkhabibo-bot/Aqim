import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/quran/wird_sheet.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// My own wird inside the session: read it, or change it.
class MyWird extends ConsumerWidget {
  const MyWird({required this.me, super.key});
  final Member me;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reading = ref.watch(readingProvider);
    final read = reading.readOn(ref.watch(clockProvider)());
    final left = reading.target - read;
    return Panel(
      color: AqimColors.raised,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            left > 0
                ? 'بقي من وردك ${countPages(left)}'
                : 'أتممت وردك اليوم، تقبّل الله منك',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 10),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(
              minHeight: 7,
              value: (read / reading.target).clamp(0, 1).toDouble(),
              backgroundColor: AqimColors.deep,
            ),
          ),
          const SizedBox(height: 14),
          Wrap(
            spacing: 10,
            runSpacing: 8,
            children: [
              FilledButton(
                onPressed: () =>
                    push(context, MushafScreen(page: reading.lastPage)),
                child: Text(left > 0 ? 'اقرأ وردي' : 'زِد في القراءة'),
              ),
              TextButton(
                onPressed: () => unawaited(showWirdSheet(context)),
                child: Text('وردي: ${countPages(reading.target)}'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Everyone's wird today.
class MembersBoard extends ConsumerWidget {
  const MembersBoard({
    required this.majlis,
    required this.me,
    required this.mushaf,
    super.key,
  });
  final Majlis majlis;
  final Member me;
  final Mushaf mushaf;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final today = ref.watch(clockProvider)();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'ورد اليوم',
          style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 6),
        if (majlis.members.length == 1)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: SelectableText(
              'أنت وحدك هنا بعد. أرسل الرمز لأصحابك: ${majlis.code}',
              style: const TextStyle(color: AqimColors.muted, height: 1.6),
            ),
          ),
        for (final member in majlis.members)
          _MemberRow(
            member: member,
            isMe: member.id == me.id,
            today: today,
            mushaf: mushaf,
            onTap: member.id == me.id
                ? null
                : () => unawaited(
                    showModalBottomSheet<void>(
                      context: context,
                      backgroundColor: AqimColors.deep,
                      showDragHandle: true,
                      isScrollControlled: true,
                      builder: (_) => _MemberSheet(
                        code: majlis.code,
                        member: member,
                        canRemove: majlis.owner == me.id,
                      ),
                    ),
                  ),
          ),
      ],
    );
  }
}

class _MemberRow extends StatelessWidget {
  const _MemberRow({
    required this.member,
    required this.isMe,
    required this.today,
    required this.mushaf,
    required this.onTap,
  });
  final Member member;
  final bool isMe;
  final DateTime today;
  final Mushaf mushaf;
  final VoidCallback? onTap;

  String get _detail {
    final target = member.target;
    if (target == null) return 'يقرأ في خفاء';
    final page = member.readingPage;
    if (page != null && !isMe) {
      return 'في المصحف الآن: ${mushaf.surahsOn(page)}، صفحة $page';
    }
    final streak = member.streak(today);
    final read = member.readOn(today);
    return [
      'قراءة اليوم: $read من $target',
      if (streak > 1) 'متتابعة ${countDays(streak)}',
    ].join('، ');
  }

  @override
  Widget build(BuildContext context) {
    final target = member.target;
    final share = target == null ? 0.0 : member.readOn(today) / target;
    final isReading = member.readingPage != null && !isMe;
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(14),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 10),
        child: Row(
          children: [
            SizedBox.square(
              dimension: 46,
              child: Stack(
                fit: StackFit.expand,
                children: [
                  CircularProgressIndicator(
                    value: share.clamp(0, 1).toDouble(),
                    strokeWidth: 3.5,
                    strokeCap: StrokeCap.round,
                    backgroundColor: AqimColors.raised,
                  ),
                  Center(
                    child: share >= 1
                        ? const Icon(Icons.check, color: AqimColors.dawn)
                        : MediaQuery.withNoTextScaling(
                            child: Text(
                              member.name.characters.first,
                              style: const TextStyle(
                                fontSize: 17,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    isMe ? '${member.name} (أنت)' : member.name,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  Text(
                    _detail,
                    style: TextStyle(
                      fontSize: 14,
                      height: 1.6,
                      color: isReading ? AqimColors.dawn : AqimColors.muted,
                    ),
                  ),
                ],
              ),
            ),
            if (onTap != null)
              const Icon(
                Icons.favorite_border,
                color: AqimColors.muted,
                size: 20,
                semanticLabel: 'أرسل دعاء',
              ),
          ],
        ),
      ),
    );
  }
}

/// A dua for a friend; the owner can also remove them.
class _MemberSheet extends ConsumerWidget {
  const _MemberSheet({
    required this.code,
    required this.member,
    required this.canRemove,
  });
  final String code;
  final Member member;
  final bool canRemove;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final notifier = ref.read(majalisProvider.notifier);
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              member.name,
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            if (member.target != null)
              Muted('مجموع القراءة في الجلسة: ${countPages(member.total)}.'),
            const SizedBox(height: 10),
            const Muted('اختر كلمة، ويراها الجميع:'),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final (index, phrase) in cheerPhrases.indexed)
                  ActionChip(
                    label: Text(phrase),
                    onPressed: () {
                      Navigator.of(context).pop();
                      unawaited(
                        report(
                          context,
                          notifier.cheer(code, member.id, index),
                          done: 'وصلت كلمتك إلى ${member.name}.',
                        ),
                      );
                    },
                  ),
              ],
            ),
            if (canRemove) ...[
              const SizedBox(height: 16),
              Align(
                alignment: AlignmentDirectional.centerStart,
                child: TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: AqimColors.alert,
                  ),
                  onPressed: () => unawaited(_confirmRemoval(context, ref)),
                  child: const Text('إخراج من الجلسة'),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Future<void> _confirmRemoval(BuildContext context, WidgetRef ref) async {
    final notifier = ref.read(majalisProvider.notifier);
    final sure = await confirm(
      context,
      title: 'إخراج ${member.name}؟',
      text: 'تُمحى هذه القراءة من سجل الجلسة، والعودة ممكنة بالرمز.',
      action: 'إخراج',
    );
    if (!sure || !context.mounted) return;
    Navigator.of(context).pop();
    await report(context, notifier.removeMember(code, member.id));
  }
}
