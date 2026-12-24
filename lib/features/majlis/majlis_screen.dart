import 'dart:async';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/majlis/khatma_stars.dart';
import 'package:aqim/features/majlis/majlis_members.dart';
import 'package:aqim/features/majlis/majlis_news.dart';
import 'package:aqim/features/majlis/seat_sheet.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Runs a member's action and tells why when it fails.
Future<void> report(
  BuildContext context,
  Future<MajlisProblem?> action, {
  String? done,
}) async {
  final messenger = ScaffoldMessenger.of(context);
  final problem = await action;
  final message = problem?.message ?? done;
  if (message == null || !messenger.mounted) return;
  messenger
    ..hideCurrentSnackBar()
    ..showSnackBar(SnackBar(content: Text(message)));
}

/// One session: the shared khatma, everyone's wird, and the feed.
class MajlisScreen extends ConsumerStatefulWidget {
  const MajlisScreen({required this.code, super.key});
  final String code;

  @override
  ConsumerState<MajlisScreen> createState() => _MajlisScreenState();
}

class _MajlisScreenState extends ConsumerState<MajlisScreen> {
  static const _pulse = Duration(seconds: 10);
  late final AppLifecycleListener _lifecycle;
  Timer? _timer;
  MajlisProblem? _problem;

  @override
  void initState() {
    super.initState();
    _lifecycle = AppLifecycleListener(
      onShow: _start,
      onHide: () => _timer?.cancel(),
    );
    WidgetsBinding.instance.addPostFrameCallback((_) => _start());
  }

  void _start() {
    _timer?.cancel();
    _timer = Timer.periodic(_pulse, (_) {
      // Silent while the mushaf or another page covers this one.
      if (mounted && (ModalRoute.of(context)?.isCurrent ?? false)) {
        unawaited(_refresh());
      }
    });
    unawaited(_refresh());
  }

  Future<void> _refresh() async {
    final problem = await ref
        .read(majalisProvider.notifier)
        .refresh(widget.code);
    if (mounted) setState(() => _problem = problem);
  }

  @override
  void dispose() {
    _timer?.cancel();
    _lifecycle.dispose();
    super.dispose();
  }

  void _invite(String name) => unawaited(
    ref
        .read(systemProvider)
        .share(
          'انضم إلى جلسة «$name» لنقرأ القرآن معًا في تطبيق أَقِمْ.\n'
          'افتح تبويب القرآن، ثم «انضم برمز»، واكتب:\n${widget.code}',
        ),
  );

  @override
  Widget build(BuildContext context) {
    final majalis = ref.watch(majalisProvider);
    final seat = majalis.seat(widget.code);
    final majlis = majalis.live[widget.code];
    final mushaf = ref.watch(mushafProvider).value;
    final me = majlis?.member(seat?.id);
    final Widget body;
    if (seat == null) {
      body = Center(
        child: Muted((_problem ?? MajlisProblem.notMember).message),
      );
    } else if (majlis == null || me == null || mushaf == null) {
      body = Center(
        child: _problem == null
            ? const CircularProgressIndicator()
            : Muted(_problem!.message, align: TextAlign.center),
      );
    } else {
      body = RefreshIndicator(
        onRefresh: _refresh,
        child: PageBody(
          children: [
            if (_problem != null)
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Muted(
                  'لا اتصال الآن. ما تقرؤه محفوظ ويصل إلى الجلسة لاحقًا.',
                ),
              ),
            Entrance(
              child: SharedKhatma(majlis: majlis, me: me, mushaf: mushaf),
            ),
            const SizedBox(height: 14),
            Entrance(order: 1, child: MyWird(me: me)),
            const SizedBox(height: 28),
            Entrance(
              order: 2,
              child: MembersBoard(majlis: majlis, me: me, mushaf: mushaf),
            ),
            const SizedBox(height: 28),
            Entrance(
              order: 3,
              child: NewsFeed(majlis: majlis, mushaf: mushaf),
            ),
          ],
        ),
      );
    }
    return Scaffold(
      appBar: AppBar(
        title: Text(majlis?.name ?? seat?.name ?? 'الجلسة'),
        actions: [
          if (seat != null) ...[
            IconButton(
              tooltip: 'ادعُ أصحابك',
              onPressed: () => _invite(majlis?.name ?? seat.name),
              icon: const Icon(Icons.person_add_alt),
            ),
            if (me != null)
              IconButton(
                tooltip: 'مكاني في الجلسة',
                onPressed: () => unawaited(
                  showSeatSheet(context, code: widget.code, me: me),
                ),
                icon: const Icon(Icons.manage_accounts_outlined),
              ),
          ],
        ],
      ),
      body: body,
    );
  }
}
