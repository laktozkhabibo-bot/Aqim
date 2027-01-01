import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/privacy_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

const _agreedKey = 'agreed_manners';

/// Asks once, before the first word in any session. True when agreed.
Future<bool> agreeToManners(BuildContext context, WidgetRef ref) async {
  final preferences = ref.read(preferencesProvider);
  if (preferences.getBool(_agreedKey) ?? false) return true;
  final manners = await rootBundle.loadString('assets/data/manners.txt');
  if (!context.mounted) return false;
  final agreed = await showModalBottomSheet<bool>(
    context: context,
    backgroundColor: AqimColors.deep,
    showDragHandle: true,
    isScrollControlled: true,
    builder: (sheet) => SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'آداب الجلسات',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 10),
            PlainText(manners),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: () => Navigator.of(sheet).pop(true),
              child: const Text('أوافق'),
            ),
            TextButton(
              onPressed: () => Navigator.of(sheet).push(
                MaterialPageRoute<void>(builder: (_) => const PrivacyScreen()),
              ),
              child: const Text('سياسة الخصوصية'),
            ),
          ],
        ),
      ),
    ),
  );
  if (agreed != true) return false;
  await preferences.setBool(_agreedKey, true);
  return true;
}

/// Reports [member], or only their [message], and can block them as well.
Future<void> showReportSheet(
  BuildContext context, {
  required String code,
  required String memberId,
  required String name,
  Message? message,
}) => showModalBottomSheet<void>(
  context: context,
  backgroundColor: AqimColors.deep,
  showDragHandle: true,
  isScrollControlled: true,
  builder: (_) => _ReportSheet(
    code: code,
    memberId: memberId,
    name: name,
    message: message,
  ),
);

class _ReportSheet extends ConsumerStatefulWidget {
  const _ReportSheet({
    required this.code,
    required this.memberId,
    required this.name,
    required this.message,
  });
  final String code;
  final String memberId;
  final String name;
  final Message? message;

  @override
  ConsumerState<_ReportSheet> createState() => _ReportSheetState();
}

class _ReportSheetState extends ConsumerState<_ReportSheet> {
  int? _reason;
  bool _alsoBlock = true;

  Future<MajlisProblem?> _deliver(int reason) async {
    final majalis = ref.read(majalisProvider.notifier);
    final problem = await majalis.reportMember(
      widget.code,
      widget.memberId,
      reason,
      message: widget.message?.number,
    );
    if (problem != null || !_alsoBlock) return problem;
    return majalis.block(widget.code, widget.memberId, on: true);
  }

  void _send() {
    final delivery = _deliver(_reason!);
    final done = _alsoBlock
        ? 'وصل بلاغك، وحُجب ${widget.name} عنك.'
        : 'وصل بلاغك.';
    Navigator.of(context).pop();
    report(context, delivery, done: done).ignore();
  }

  @override
  Widget build(BuildContext context) {
    final message = widget.message;
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              message == null
                  ? 'الإبلاغ عن ${widget.name}'
                  : 'الإبلاغ عن رسالة ${widget.name}',
              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 4),
            Muted(
              message == null
                  ? 'يصل الاسم إلى مطوّر التطبيق، ولا يظهر في الجلسة أنك أبلغت.'
                  : 'يصل نص الرسالة واسم كاتبها إلى مطوّر التطبيق، '
                        'ولا يظهر في الجلسة أنك أبلغت.',
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final (index, reason) in reportReasons.indexed)
                  ChoiceChip(
                    label: Text(reason),
                    selected: _reason == index,
                    onSelected: (_) => setState(() => _reason = index),
                  ),
              ],
            ),
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              title: Text('احجب ${widget.name} عني'),
              subtitle: const Muted(
                'لا تصلك بعدها رسائل ولا كلمات من هذا العضو.',
              ),
              value: _alsoBlock,
              onChanged: (value) => setState(() => _alsoBlock = value),
            ),
            const SizedBox(height: 8),
            FilledButton(
              onPressed: _reason == null ? null : _send,
              child: const Text('أرسل البلاغ'),
            ),
          ],
        ),
      ),
    );
  }
}
