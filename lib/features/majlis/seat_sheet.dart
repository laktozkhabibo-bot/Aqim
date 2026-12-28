import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/features/majlis/majlis_form.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// My name and privacy in a session, its code, and the way out.
Future<void> showSeatSheet(
  BuildContext context, {
  required String code,
  required Member me,
}) => showModalBottomSheet<void>(
  context: context,
  backgroundColor: AqimColors.deep,
  showDragHandle: true,
  isScrollControlled: true,
  builder: (_) => _SeatSheet(code: code, me: me),
);

class _SeatSheet extends ConsumerStatefulWidget {
  const _SeatSheet({required this.code, required this.me});
  final String code;
  final Member me;

  @override
  ConsumerState<_SeatSheet> createState() => _SeatSheetState();
}

class _SeatSheetState extends ConsumerState<_SeatSheet> {
  late final _nick = TextEditingController(text: widget.me.name);
  late bool _isHidden = widget.me.isHidden;

  @override
  void dispose() {
    _nick.dispose();
    super.dispose();
  }

  void _save() {
    final nick = _nick.text.trim();
    if (nick.isEmpty) return;
    Navigator.of(context).pop();
    unawaited(
      report(
        context,
        ref
            .read(majalisProvider.notifier)
            .editMe(widget.code, nick: nick, isHidden: _isHidden),
        done: 'حُفظ.',
      ),
    );
  }

  Future<void> _leave() async {
    final sure = await confirm(
      context,
      title: 'الخروج من الجلسة؟',
      text: 'يُمحى اسمك وقراءتك من الجلسة. ويبقى وردك وختمتك في جهازك كما هما.',
      action: 'اخرج',
    );
    if (!sure || !mounted) return;
    final navigator = Navigator.of(context)..pop();
    final problem = await ref.read(majalisProvider.notifier).leave(widget.code);
    if (!navigator.mounted) return;
    if (problem == null) {
      navigator.pop();
    } else {
      ScaffoldMessenger.of(navigator.context)
          .showSnackBar(SnackBar(content: Text(problem.message)));
    }
  }

  @override
  Widget build(BuildContext context) => SafeArea(
    child: SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(
        20,
        0,
        20,
        16 + MediaQuery.viewInsetsOf(context).bottom,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          TextField(
            controller: _nick,
            maxLength: 24,
            decoration: const InputDecoration(
              labelText: 'اسمك في الجلسة',
              counterText: '',
            ),
          ),
          HiddenSwitch(
            value: _isHidden,
            onChanged: (value) => setState(() => _isHidden = value),
          ),
          ListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('رمز الجلسة'),
            subtitle: Muted(widget.code),
            trailing: const SignIcon(Sign.copy, size: 20),
            onTap: () async {
              await Clipboard.setData(ClipboardData(text: widget.code));
            },
          ),
          const SizedBox(height: 8),
          FilledButton(onPressed: _save, child: const Text('حفظ')),
          const SizedBox(height: 6),
          TextButton(
            style: TextButton.styleFrom(foregroundColor: AqimColors.alert),
            onPressed: _leave,
            child: const Text('الخروج من الجلسة'),
          ),
        ],
      ),
    ),
  );
}
