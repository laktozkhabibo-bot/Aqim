import 'dart:async';
import 'dart:math';

import 'package:aqim/core/format.dart';
import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/features/home_screen.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/majlis/manners.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

const _everyone = 'الجميع';

/// The chat inside the session: its last lines, and a way in.
class ChatCard extends ConsumerWidget {
  const ChatCard({required this.majlis, required this.me, super.key});
  static const _shown = 3;
  final Majlis majlis;
  final Member me;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final chat = majlis.chat;
    final unread = ref.read(majalisProvider.notifier).unreadIn(majlis.code);
    return Panel(
      onTap: () => push(context, ChatScreen(code: majlis.code)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              SignIcon(Sign.chat, color: AqimColors.dawn),
              const SizedBox(width: 12),
              const Expanded(
                child: Text(
                  'حديث الجلسة',
                  style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                ),
              ),
              if (unread > 0)
                Badge(
                  backgroundColor: AqimColors.dawn,
                  textColor: AqimColors.deep,
                  label: Text('$unread'),
                ),
            ],
          ),
          const SizedBox(height: 10),
          if (chat.isEmpty)
            const Muted('سلّم على أصحابك، ونادِ من شئت بـ @.')
          else
            for (final message in chat.skip(max(0, chat.length - _shown)))
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 3),
                child: Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: message.by == me.id
                            ? 'أنت: '
                            : '${message.name}: ',
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                      ..._called(message, majlis.members),
                    ],
                  ),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(height: 1.6),
                ),
              ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: AqimColors.ink,
              borderRadius: BorderRadius.circular(24),
            ),
            child: const Muted('اكتب لأصحابك'),
          ),
        ],
      ),
    );
  }
}

/// The names that can follow "@": longest first, so that "أم خالد" is not
/// taken for "أم".
List<String> _names(Iterable<Member> members) =>
    [_everyone, for (final m in members) m.name]
      ..sort((a, b) => b.length.compareTo(a.length));

/// [message] with the names it calls in gold.
List<TextSpan> _called(Message message, List<Member> members) {
  final text = message.text;
  final calls = RegExp(
    '@(?:${_names(members).map(RegExp.escape).join('|')})',
    unicode: true,
  );
  final spans = <TextSpan>[];
  var from = 0;
  for (final match in calls.allMatches(text)) {
    spans
      ..add(TextSpan(text: text.substring(from, match.start)))
      ..add(
        TextSpan(
          text: match[0],
          style: TextStyle(color: AqimColors.dawn, fontWeight: FontWeight.w600),
        ),
      );
    from = match.end;
  }
  return spans..add(TextSpan(text: text.substring(from)));
}

/// Ids of the members [text] calls.
@visibleForTesting
List<String> calledIn(String text, List<Member> members) {
  var rest = text;
  final ids = <String>[];
  for (final name in _names(members)) {
    if (!rest.contains('@$name')) continue;
    rest = rest.replaceAll('@$name', ' ');
    ids.addAll(
      name == _everyone
          ? const [Message.everyone]
          : [
              for (final m in members)
                if (m.name == name) m.id,
            ],
    );
  }
  return ids;
}

/// The whole chat of one session.
class ChatScreen extends ConsumerStatefulWidget {
  const ChatScreen({required this.code, super.key});
  final String code;

  @override
  ConsumerState<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends ConsumerState<ChatScreen> {
  static const _pulse = Duration(seconds: 4);
  final _text = TextEditingController();
  final _focus = FocusNode();
  late final AppLifecycleListener _lifecycle;
  Timer? _timer;
  bool _isSending = false;

  MajalisNotifier get _majalis => ref.read(majalisProvider.notifier);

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
    _timer = Timer.periodic(_pulse, (_) => unawaited(_refresh()));
    unawaited(_refresh());
  }

  Future<void> _refresh() async {
    final problem = await _majalis.refresh(widget.code);
    if (mounted && problem == null) _majalis.sawChat(widget.code);
  }

  @override
  void dispose() {
    _timer?.cancel();
    _lifecycle.dispose();
    _text.dispose();
    _focus.dispose();
    super.dispose();
  }

  Future<void> _send(List<Member> members) async {
    final text = _text.text.trim();
    if (text.isEmpty || _isSending) return;
    if (!await agreeToManners(context, ref) || !mounted) return;
    setState(() => _isSending = true);
    final problem = await _majalis.say(
      widget.code,
      text,
      calledIn(text, members),
    );
    if (!mounted) return;
    // A message that did not arrive stays in the field.
    if (problem == null) _text.clear();
    setState(() => _isSending = false);
    if (problem != null) await report(context, Future.value(problem));
  }

  /// The part of a name typed after "@", or null when none is being typed.
  String? _typedName() {
    final at = _text.selection.baseOffset;
    if (at < 0) return null;
    final before = _text.text.substring(0, at);
    final sign = before.lastIndexOf('@');
    if (sign < 0 || (sign > 0 && before[sign - 1].trim().isNotEmpty)) {
      return null;
    }
    final typed = before.substring(sign + 1);
    return typed.contains('\n') ? null : typed;
  }

  void _call(String name) {
    final typed = _typedName();
    final text = _text.text;
    final at = _text.selection.baseOffset < 0
        ? text.length
        : _text.selection.baseOffset;
    final start = typed == null ? at : at - typed.length - 1;
    final gap = start > 0 && text[start - 1].trim().isNotEmpty ? ' ' : '';
    final call = '$gap@$name ';
    _text.value = TextEditingValue(
      text: text.replaceRange(start, at, call),
      selection: TextSelection.collapsed(offset: start + call.length),
    );
    _focus.requestFocus();
  }

  void _startCall() {
    final at = _text.selection.baseOffset < 0
        ? _text.text.length
        : _text.selection.baseOffset;
    final before = _text.text.substring(0, at);
    final sign = before.isEmpty || before.endsWith(' ') ? '@' : ' @';
    _text.value = TextEditingValue(
      text: _text.text.replaceRange(at, at, sign),
      selection: TextSelection.collapsed(offset: at + sign.length),
    );
    _focus.requestFocus();
  }

  Future<void> _open(Message message, Member me, Majlis majlis) async {
    final isMine = message.by == me.id;
    await showModalBottomSheet<void>(
      context: context,
      backgroundColor: AqimColors.deep,
      showDragHandle: true,
      builder: (sheet) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (!isMine)
              ListTile(
                leading: const SignIcon(Sign.mention),
                title: Text('نادِ ${message.name}'),
                onTap: () {
                  Navigator.of(sheet).pop();
                  _call(message.name);
                },
              ),
            ListTile(
              leading: const SignIcon(Sign.copy),
              title: const Text('انسخ'),
              onTap: () {
                Navigator.of(sheet).pop();
                unawaited(Clipboard.setData(ClipboardData(text: message.text)));
              },
            ),
            if (!isMine) ...[
              ListTile(
                leading: const SignIcon(Sign.shield),
                title: const Text('أبلغ عن الرسالة'),
                onTap: () {
                  Navigator.of(sheet).pop();
                  unawaited(
                    showReportSheet(
                      context,
                      code: majlis.code,
                      memberId: message.by,
                      name: message.name,
                      message: message.number == null ? null : message,
                    ),
                  );
                },
              ),
              ListTile(
                leading: const SignIcon(Sign.close),
                title: Text('احجب ${message.name} عني'),
                onTap: () {
                  Navigator.of(sheet).pop();
                  unawaited(
                    report(
                      context,
                      _majalis.block(majlis.code, message.by, on: true),
                      done:
                          'حُجب ${message.name} عنك. '
                          'وتلغي الحجب من قائمة أهل الجلسة.',
                    ),
                  );
                },
              ),
            ],
            if (message.number case final number?
                when isMine || majlis.owner == me.id)
              ListTile(
                leading: SignIcon(Sign.trash, color: AqimColors.alert),
                title: const Text('احذف عند الجميع'),
                onTap: () {
                  Navigator.of(sheet).pop();
                  unawaited(
                    report(context, _majalis.unsay(majlis.code, number)),
                  );
                },
              ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final majalis = ref.watch(majalisProvider);
    final majlis = majalis.live[widget.code];
    final me = majlis?.member(majalis.seat(widget.code)?.id);
    if (majlis == null || me == null) {
      return Scaffold(
        appBar: AppBar(title: const Text('حديث الجلسة')),
        body: const Center(child: CircularProgressIndicator()),
      );
    }
    final others = majlis.members.where((m) => m.id != me.id).toList();
    final chat = majlis.chat;
    return Scaffold(
      appBar: AppBar(title: Text('حديث ${majlis.name}')),
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 680),
            child: Column(
              children: [
                Expanded(
                  child: chat.isEmpty
                      ? const Center(
                          child: Padding(
                            padding: EdgeInsets.all(32),
                            child: Muted(
                              'سلّم على أصحابك، ونادِ من شئت بـ @.\n'
                              'تُحذف الرسائل بعد 30 يومًا.',
                              align: TextAlign.center,
                            ),
                          ),
                        )
                      : ListView.builder(
                          reverse: true,
                          padding: const EdgeInsets.all(16),
                          itemCount: chat.length,
                          itemBuilder: (_, back) {
                            final i = chat.length - 1 - back;
                            final message = chat[i];
                            final before = i == 0 ? null : chat[i - 1];
                            final isNewDay =
                                before == null ||
                                !DateUtils.isSameDay(before.at, message.at);
                            return Column(
                              crossAxisAlignment: CrossAxisAlignment.stretch,
                              children: [
                                if (isNewDay)
                                  Padding(
                                    padding: const EdgeInsets.symmetric(
                                      vertical: 12,
                                    ),
                                    child: Muted(
                                      formatDay(message.at),
                                      align: TextAlign.center,
                                    ),
                                  ),
                                _Bubble(
                                  message: message,
                                  members: majlis.members,
                                  isMine: message.by == me.id,
                                  callsMe: message.calls(me.id),
                                  namesWriter:
                                      isNewDay || before.by != message.by,
                                  onOpen: () =>
                                      unawaited(_open(message, me, majlis)),
                                ),
                              ],
                            );
                          },
                        ),
                ),
                ListenableBuilder(
                  listenable: _text,
                  builder: (_, _) => _Suggestions(
                    typed: _typedName(),
                    names: [
                      for (final m in others) m.name,
                      if (others.length > 1) _everyone,
                    ],
                    onChosen: _call,
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(8, 4, 8, 10),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      IconButton(
                        tooltip: 'نادِ رفيقًا',
                        onPressed: others.isEmpty ? null : _startCall,
                        icon: const SignIcon(Sign.mention),
                      ),
                      Expanded(
                        child: TextField(
                          controller: _text,
                          focusNode: _focus,
                          minLines: 1,
                          maxLines: 5,
                          maxLength: 400,
                          textCapitalization: TextCapitalization.sentences,
                          decoration: InputDecoration(
                            hintText: 'اكتب لأصحابك',
                            counterText: '',
                            filled: true,
                            fillColor: AqimColors.deep,
                            contentPadding: const EdgeInsets.symmetric(
                              horizontal: 18,
                              vertical: 12,
                            ),
                            border: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(24),
                              borderSide: BorderSide.none,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 6),
                      IconButton.filled(
                        tooltip: 'أرسل',
                        style: IconButton.styleFrom(
                          backgroundColor: AqimColors.dawn,
                          foregroundColor: AqimColors.deep,
                          minimumSize: const Size.square(48),
                        ),
                        onPressed: _isSending
                            ? null
                            : () => unawaited(_send(majlis.members)),
                        icon: const SignIcon(Sign.send),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Members whose names begin with what is typed after "@".
class _Suggestions extends StatelessWidget {
  const _Suggestions({
    required this.typed,
    required this.names,
    required this.onChosen,
  });
  final String? typed;
  final List<String> names;
  final ValueChanged<String> onChosen;

  @override
  Widget build(BuildContext context) {
    final start = typed;
    final fitting = start == null
        ? const <String>[]
        : names.where((n) => n.startsWith(start)).toList();
    if (fitting.isEmpty) return const SizedBox.shrink();
    return SizedBox(
      height: 56,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        itemCount: fitting.length,
        separatorBuilder: (_, _) => const SizedBox(width: 8),
        itemBuilder: (_, i) => ActionChip(
          label: Text('@${fitting[i]}'),
          onPressed: () => onChosen(fitting[i]),
        ),
      ),
    );
  }
}

class _Bubble extends StatelessWidget {
  const _Bubble({
    required this.message,
    required this.members,
    required this.isMine,
    required this.callsMe,
    required this.namesWriter,
    required this.onOpen,
  });
  static const _round = Radius.circular(18);
  static const _tail = Radius.circular(5);
  final Message message;
  final List<Member> members;
  final bool isMine;
  final bool callsMe;
  final bool namesWriter;
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) => Align(
    alignment: isMine
        ? AlignmentDirectional.centerStart
        : AlignmentDirectional.centerEnd,
    child: ConstrainedBox(
      constraints: BoxConstraints(
        maxWidth: min(MediaQuery.sizeOf(context).width * 0.8, 520),
      ),
      child: Padding(
        padding: EdgeInsets.only(top: namesWriter ? 10 : 3),
        child: Material(
          color: isMine ? AqimColors.raised : AqimColors.deep,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadiusDirectional.only(
              topStart: _round,
              topEnd: _round,
              bottomStart: isMine ? _tail : _round,
              bottomEnd: isMine ? _round : _tail,
            ),
            side: BorderSide(
              color: callsMe ? AqimColors.dawn : Colors.transparent,
            ),
          ),
          clipBehavior: Clip.antiAlias,
          child: InkWell(
            onTap: onOpen,
            onLongPress: onOpen,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(14, 8, 14, 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (namesWriter && !isMine)
                    Text(
                      message.name,
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                        color: AqimColors.muted,
                      ),
                    ),
                  Text.rich(
                    TextSpan(children: _called(message, members)),
                    style: const TextStyle(height: 1.6),
                  ),
                  Text(
                    formatTime(message.at),
                    style: TextStyle(fontSize: 11, color: AqimColors.muted),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
