import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/adhkar.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Every occasion of remembrance, each under its picture.
class AdhkarScreen extends ConsumerWidget {
  const AdhkarScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final height = 104 + MediaQuery.textScalerOf(context).scale(68);
    return Scaffold(
      appBar: AppBar(title: const Text('الأذكار')),
      body: switch (ref.watch(adhkarProvider)) {
        AsyncData(value: final groups) => PageBody(
          maxWidth: 860,
          children: [
            GridView.builder(
              shrinkWrap: true,
              primary: false,
              gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
                maxCrossAxisExtent: 220,
                mainAxisExtent: height,
                mainAxisSpacing: 14,
                crossAxisSpacing: 14,
              ),
              itemCount: groups.length,
              itemBuilder: (_, index) => _GroupTile(groups[index]),
            ),
            const SizedBox(height: 24),
            const Muted(
              'من «حصن المسلم من أذكار الكتاب والسنة» و«الدعاء من الكتاب '
              'والسنة» للشيخ سعيد بن علي بن وهف القحطاني، بتخريجهما، ومن '
              'موسوعة الأحاديث النبوية. والآيات من مصحف التطبيق.',
            ),
          ],
        ),
        AsyncError() => const Center(child: Muted('تعذّر فتح ملف الأذكار.')),
        _ => const SizedBox.expand(),
      },
    );
  }
}

class _GroupTile extends ConsumerWidget {
  const _GroupTile(this.group);
  final DhikrGroup group;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final isDone =
        group.occasion.isCounted &&
        _finished(group, ref.watch(saidProvider(group.occasion))) ==
            group.items.length;
    return Panel(
      onTap: () => push(context, DhikrGroupScreen(group)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Expanded(
            child: Center(
              child: SignIcon(
                group.occasion.icon,
                color: AqimColors.dawn,
                size: 60,
              ),
            ),
          ),
          FittedBox(
            fit: BoxFit.scaleDown,
            child: Text(
              group.title,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
            ),
          ),
          Text(
            isDone ? 'أتممتها اليوم' : _howMany(group.items.length),
            maxLines: 1,
            textAlign: TextAlign.center,
            style: TextStyle(
              color: isDone ? AqimColors.dawn : AqimColors.muted,
              fontSize: 14,
              height: 1.6,
            ),
          ),
        ],
      ),
    );
  }
}

String _howMany(int count) => switch (count % 100) {
  >= 3 && <= 10 => '$count أذكار',
  _ => '$count ذكرًا',
};

int _finished(DhikrGroup group, Said said) => said.entries
    .where((e) => e.value >= (group.items.elementAtOrNull(e.key)?.times ?? 0))
    .length;

/// The adhkar of one occasion, one under the other.
class DhikrGroupScreen extends ConsumerStatefulWidget {
  const DhikrGroupScreen(this.group, {super.key});
  final DhikrGroup group;

  @override
  ConsumerState<DhikrGroupScreen> createState() => _DhikrGroupScreenState();
}

class _DhikrGroupScreenState extends ConsumerState<DhikrGroupScreen> {
  static const _slide = Duration(milliseconds: 450);
  late final List<GlobalKey> _keys = [
    for (final _ in widget.group.items) GlobalKey(),
  ];

  void _say(int index) {
    final group = widget.group;
    final notifier = ref.read(saidProvider(group.occasion).notifier);
    if (!notifier.say(index, group.items[index])) {
      unawaited(HapticFeedback.selectionClick());
      return;
    }
    unawaited(HapticFeedback.mediumImpact());
    final next = _keys.elementAtOrNull(index + 1)?.currentContext;
    if (next == null) return;
    unawaited(
      Scrollable.ensureVisible(
        next,
        alignment: 0.1,
        duration: MediaQuery.disableAnimationsOf(context)
            ? Duration.zero
            : _slide,
        curve: Curves.easeInOutCubic,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final group = widget.group;
    final occasion = group.occasion;
    final said = occasion.isCounted
        ? ref.watch(saidProvider(occasion))
        : const <int, int>{};
    final finished = _finished(group, said);
    var index = 0;
    return Scaffold(
      appBar: AppBar(
        title: Text(group.title),
        actions: [
          if (said.isNotEmpty)
            IconButton(
              tooltip: 'ابدأ من جديد',
              onPressed: ref.read(saidProvider(occasion).notifier).restart,
              icon: const SignIcon(Sign.restart),
            ),
        ],
        bottom: occasion.isCounted
            ? PreferredSize(
                preferredSize: const Size.fromHeight(4),
                child: LinearProgressIndicator(
                  value: finished / group.items.length,
                  backgroundColor: AqimColors.raised,
                  semanticsLabel: 'أتممت $finished من ${group.items.length}',
                ),
              )
            : null,
      ),
      body: PageBody(
        children: [
          for (final section in group.sections) ...[
            if (section.title.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 12, bottom: 10),
                child: Text(
                  section.title,
                  style: const TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            for (final dhikr in section.items) _card(dhikr, index++, said),
          ],
          if (occasion.isCounted && finished == group.items.length)
            const Padding(
              padding: EdgeInsets.only(top: 12),
              child: Text(
                'أتممتها، تقبّل الله منك.',
                textAlign: TextAlign.center,
                style: TextStyle(
                  color: AqimColors.dawn,
                  fontSize: 17,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
        ],
      ),
    );
  }

  Widget _card(Dhikr dhikr, int index, Said said) => Padding(
    key: _keys[index],
    padding: const EdgeInsets.only(bottom: 14),
    child: _DhikrCard(
      dhikr,
      said: said[index] ?? 0,
      onSay: widget.group.occasion.isCounted ? () => _say(index) : null,
    ),
  );
}

class _DhikrCard extends StatelessWidget {
  const _DhikrCard(this.dhikr, {required this.said, required this.onSay});
  static const _dimmed = 0.55;
  final Dhikr dhikr;
  final int said;

  /// Null where adhkar are looked up rather than said through.
  final VoidCallback? onSay;

  Future<void> _copy(BuildContext context) async {
    final messenger = ScaffoldMessenger.of(context);
    await Clipboard.setData(ClipboardData(text: dhikr.text));
    messenger.showSnackBar(const SnackBar(content: Text('نُسخ الذكر.')));
  }

  @override
  Widget build(BuildContext context) {
    final isDone = onSay != null && said >= dhikr.times;
    return Panel(
      onTap: isDone ? null : onSay,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          AnimatedOpacity(
            opacity: isDone ? _dimmed : 1,
            duration: const Duration(milliseconds: 250),
            child: AyahText(
              dhikr.text,
              style: scriptureStyle.copyWith(fontSize: 23, height: 2),
              ayahStyle: const TextStyle(color: AqimColors.dawn),
            ),
          ),
          const SizedBox(height: 12),
          _Note(dhikr.note),
          const SizedBox(height: 8),
          Row(
            children: [
              if (onSay != null)
                _Count(said: said, times: dhikr.times)
              else if (dhikr.times > 1)
                Muted(_times(dhikr.times)),
              const Spacer(),
              IconButton(
                tooltip: 'انسخ الذكر',
                onPressed: () => unawaited(_copy(context)),
                icon: const SignIcon(Sign.copy, color: AqimColors.muted),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

String _times(int times) => switch (times) {
  1 => 'مرة واحدة',
  >= 3 && <= 10 => '$times مرات',
  _ => '$times مرة',
};

/// The virtue and the source; long ones open when touched.
class _Note extends StatefulWidget {
  const _Note(this.text);
  final String text;

  @override
  State<_Note> createState() => _NoteState();
}

class _NoteState extends State<_Note> {
  static const _short = 150;
  bool _isOpen = false;

  @override
  Widget build(BuildContext context) {
    final isLong = widget.text.length > _short;
    final text = Text(
      widget.text,
      maxLines: isLong && !_isOpen ? 2 : null,
      overflow: isLong && !_isOpen ? TextOverflow.ellipsis : null,
      style: const TextStyle(
        color: AqimColors.muted,
        fontSize: 14,
        height: 1.8,
      ),
    );
    if (!isLong) return text;
    return InkWell(
      borderRadius: BorderRadius.circular(8),
      onTap: () => setState(() => _isOpen = !_isOpen),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          AnimatedSize(
            duration: const Duration(milliseconds: 250),
            alignment: Alignment.topCenter,
            child: text,
          ),
          Text(
            _isOpen ? 'أقل' : 'اقرأ الفضل والمصدر كاملًا',
            style: const TextStyle(
              color: AqimColors.dawn,
              fontSize: 14,
              height: 2.2,
            ),
          ),
        ],
      ),
    );
  }
}

/// How much of it is said, in a ring that closes with the last.
class _Count extends StatelessWidget {
  const _Count({required this.said, required this.times});
  final int said;
  final int times;

  @override
  Widget build(BuildContext context) {
    final isDone = said >= times;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        SizedBox.square(
          dimension: 48,
          child: Stack(
            fit: StackFit.expand,
            children: [
              TweenAnimationBuilder(
                tween: Tween<double>(end: said / times),
                duration: const Duration(milliseconds: 200),
                builder: (_, value, _) => CircularProgressIndicator(
                  value: value,
                  strokeWidth: 4,
                  strokeCap: StrokeCap.round,
                  backgroundColor: AqimColors.raised,
                ),
              ),
              Center(
                child: isDone
                    ? const SignIcon(Sign.check, color: AqimColors.dawn)
                    : Text(
                        '${times - said}',
                        textScaler: TextScaler.noScaling,
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
              ),
            ],
          ),
        ),
        const SizedBox(width: 12),
        Muted(
          isDone
              ? 'تمّ'
              : said == 0
              ? _times(times)
              : 'بقي ${times - said}',
        ),
      ],
    );
  }
}
