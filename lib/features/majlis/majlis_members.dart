import 'dart:async';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/majlis/manners.dart';
import 'package:aqim/features/quran/mushaf_screen.dart';
import 'package:aqim/features/quran/wird_sheet.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// My own wird inside the session: read it, or change it.
class MyWird extends ConsumerWidget {
  const MyWird({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reading = ref.watch(readingProvider);
    final today = ref.watch(todayProvider);
    final mushaf = ref.watch(mushafProvider).value;
    final read = reading.readOn(today);
    final isDone = reading.isDoneOn(today);
    return Panel(
      color: AqimColors.raised,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Muted(
            'وردي: '
            '${describeWird(reading.target, reading.surah?.number, mushaf)}',
          ),
          Text(
            isDone
                ? 'أتممت وردك اليوم، تقبّل الله منك'
                : 'بقي من وردك ${countPages(reading.target - read)}',
            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 12),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(
              minHeight: 7,
              value: (read / reading.target).clamp(0, 1).toDouble(),
              backgroundColor: AqimColors.deep,
            ),
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 10,
            runSpacing: 8,
            children: [
              FilledButton.icon(
                onPressed: () => push(
                  context,
                  MushafScreen(page: reading.wirdStart(today), isWird: true),
                ),
                icon: SignIcon(Sign.rehal, color: AqimColors.deep, size: 30),
                label: Text(isDone ? 'زِد في القراءة' : 'إلى المصحف'),
              ),
              TextButton(
                onPressed: () => unawaited(showWirdSheet(context)),
                child: const Text('غيّر وردي'),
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
    final today = ref.watch(todayProvider);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'أهل الجلسة',
          style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 6),
        if (majlis.members.length == 1)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: SelectableText(
              'أنت وحدك هنا بعد. أرسل الرمز لأصحابك: ${majlis.code}',
              style: TextStyle(color: AqimColors.muted, height: 1.6),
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

  String get _wird => member.isBlocked
      ? 'محجوب عنك'
      : member.target == null
      ? 'ورده مخفي'
      : describeWird(member.target!, member.surah, mushaf);

  String? get _today {
    final target = member.target;
    if (target == null || member.isBlocked) return null;
    final page = member.readingPage;
    if (page != null && !isMe) {
      return 'في المصحف الآن: ${mushaf.surahsOn(page)}، صفحة $page';
    }
    final streak = member.streak(today);
    final read = member.readOn(today);
    final away = isMe ? 0 : member.daysAway(today);
    return [
      if (read >= target)
        'اكتمل ورد اليوم'
      else if (away >= 2)
        'انقطع الورد منذ ${awayFor(away)}، شجّعوا رفيقكم'
      else if (read > 0)
        'قراءة اليوم: $read من $target'
      else
        'لم يبدأ ورد اليوم بعد',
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
                        ? SignIcon(Sign.check, color: AqimColors.dawn)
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
                  Muted(_wird),
                  if (_today case final now?)
                    Text(
                      now,
                      style: TextStyle(
                        fontSize: 14,
                        height: 1.6,
                        color: isReading || share >= 1
                            ? AqimColors.dawn
                            : AqimColors.paper,
                      ),
                    ),
                ],
              ),
            ),
            if (onTap != null)
              SignIcon(
                Sign.cheer,
                color: AqimColors.muted,
                size: 24,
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
            if (!member.isBlocked) ...[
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
            ],
            const SizedBox(height: 16),
            Wrap(
              spacing: 4,
              children: [
                TextButton(
                  onPressed: () {
                    Navigator.of(context).pop();
                    unawaited(
                      report(
                        context,
                        notifier.block(code, member.id, on: !member.isBlocked),
                        done: member.isBlocked
                            ? 'أُلغي حجب ${member.name}.'
                            : 'حُجب ${member.name} عنك.',
                      ),
                    );
                  },
                  child: Text(
                    member.isBlocked ? 'ألغِ الحجب' : 'احجب العضو عني',
                  ),
                ),
                TextButton(
                  onPressed: () {
                    final navigator = Navigator.of(context)..pop();
                    unawaited(
                      showReportSheet(
                        navigator.context,
                        code: code,
                        memberId: member.id,
                        name: member.name,
                      ),
                    );
                  },
                  child: const Text('أبلغ عن العضو'),
                ),
                if (canRemove)
                  TextButton(
                    style: TextButton.styleFrom(
                      foregroundColor: AqimColors.alert,
                    ),
                    onPressed: () => unawaited(_confirmRemoval(context, ref)),
                    child: const Text('إخراج من الجلسة'),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _confirmRemoval(BuildContext context, WidgetRef ref) async {
    final notifier = ref.read(majalisProvider.notifier);
    final bar = await showDialog<bool>(
      context: context,
      builder: (dialog) => AlertDialog(
        backgroundColor: AqimColors.deep,
        title: Text('إخراج ${member.name}؟'),
        content: const Text(
          'تُمحى القراءة والرسائل من الجلسة. والمنع يوقف العودة من الجهاز '
          'نفسه ولو بالرمز.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialog).pop(),
            child: const Text('إلغاء'),
          ),
          TextButton(
            onPressed: () => Navigator.of(dialog).pop(false),
            child: const Text('إخراج'),
          ),
          TextButton(
            style: TextButton.styleFrom(foregroundColor: AqimColors.alert),
            onPressed: () => Navigator.of(dialog).pop(true),
            child: const Text('إخراج ومنع العودة'),
          ),
        ],
      ),
    );
    if (bar == null || !context.mounted) return;
    Navigator.of(context).pop();
    await report(context, notifier.removeMember(code, member.id, bar: bar));
  }
}
