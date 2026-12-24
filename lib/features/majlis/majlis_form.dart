import 'dart:async';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/majlis.dart';
import 'package:aqim/data/majlis_api.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/reading.dart';
import 'package:aqim/features/majlis/majlis_screen.dart';
import 'package:aqim/features/quran/wird_sheet.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// Opens a new session, or takes a seat in one by its code.
class MajlisForm extends ConsumerStatefulWidget {
  const MajlisForm.create({super.key}) : isJoining = false;
  const MajlisForm.join({super.key}) : isJoining = true;
  final bool isJoining;

  @override
  ConsumerState<MajlisForm> createState() => _MajlisFormState();
}

class _MajlisFormState extends ConsumerState<MajlisForm> {
  static const _nickKey = 'nick';
  final _form = GlobalKey<FormState>();
  final _first = TextEditingController();
  late final _nick = TextEditingController(
    text: ref.read(preferencesProvider).getString(_nickKey),
  );
  bool _isHidden = false;
  bool _isBusy = false;
  String? _error;

  @override
  void dispose() {
    _first.dispose();
    _nick.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (_isBusy || !_form.currentState!.validate()) return;
    setState(() {
      _isBusy = true;
      _error = null;
    });
    final nick = _nick.text.trim();
    final notifier = ref.read(majalisProvider.notifier);
    try {
      final code = widget.isJoining
          ? await notifier.join(
              parseCode(_first.text)!,
              nick: nick,
              isHidden: _isHidden,
            )
          : await notifier.create(
              name: _first.text.trim(),
              nick: nick,
              isHidden: _isHidden,
            );
      unawaited(ref.read(preferencesProvider).setString(_nickKey, nick));
      if (!mounted) return;
      unawaited(
        Navigator.of(context).pushReplacement(
          MaterialPageRoute<void>(builder: (_) => MajlisScreen(code: code)),
        ),
      );
    } on MajlisException catch (error) {
      if (!mounted) return;
      setState(() {
        _isBusy = false;
        _error = error.problem.message;
      });
    }
  }

  String? _checkFirst(String? value) {
    if (widget.isJoining) {
      return parseCode(value ?? '') == null ? 'الرمز 8 أحرف وأرقام' : null;
    }
    return (value ?? '').trim().isEmpty ? 'اكتب اسمًا للجلسة' : null;
  }

  @override
  Widget build(BuildContext context) {
    final target = ref.watch(readingProvider.select((r) => r.target));
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.isJoining ? 'انضم إلى جلسة' : 'جلسة جديدة'),
      ),
      body: Form(
        key: _form,
        child: PageBody(
          maxWidth: 520,
          children: [
            TextFormField(
              controller: _first,
              validator: _checkFirst,
              maxLength: widget.isJoining ? null : 40,
              textInputAction: TextInputAction.next,
              textCapitalization: widget.isJoining
                  ? TextCapitalization.characters
                  : TextCapitalization.none,
              decoration: InputDecoration(
                labelText: widget.isJoining ? 'رمز الجلسة' : 'اسم الجلسة',
                hintText: widget.isJoining
                    ? 'الصقه كما وصلك'
                    : 'مثل: ورد العائلة',
                counterText: '',
              ),
            ),
            const SizedBox(height: 14),
            TextFormField(
              controller: _nick,
              maxLength: 24,
              validator: (value) => (value ?? '').trim().isEmpty
                  ? 'اكتب الاسم الذي يراه أصحابك'
                  : null,
              decoration: const InputDecoration(
                labelText: 'اسمك في الجلسة',
                counterText: '',
              ),
            ),
            const SizedBox(height: 24),
            const Text(
              'وردك كل يوم',
              style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 12),
            PagesPicker(
              pages: target,
              onChanged: ref.read(readingProvider.notifier).setTarget,
            ),
            const SizedBox(height: 12),
            HiddenSwitch(
              value: _isHidden,
              onChanged: (value) => setState(() => _isHidden = value),
            ),
            const SizedBox(height: 12),
            const Muted(
              'يرى الأعضاء اسمك ووردك والصفحات التي تقرؤها. '
              'تُحفظ على خادم الجلسات، وتُمحى عند خروجك.',
            ),
            if (_error != null) ...[
              const SizedBox(height: 12),
              Text(_error!, style: const TextStyle(color: AqimColors.alert)),
            ],
            const SizedBox(height: 24),
            FilledButton(
              onPressed: _isBusy ? null : _submit,
              child: Text(
                _isBusy
                    ? 'لحظة…'
                    : widget.isJoining
                    ? 'انضم'
                    : 'أنشئ الجلسة',
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Lets a member help the khatma without showing their numbers.
class HiddenSwitch extends StatelessWidget {
  const HiddenSwitch({required this.value, required this.onChanged, super.key});
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) => SwitchListTile(
    contentPadding: EdgeInsets.zero,
    title: const Text('أخفِ قراءتي'),
    subtitle: const Muted(
      'يظهر اسمك وحده، وتبقى صفحاتك محسوبة في الختمة المشتركة.',
    ),
    value: value,
    onChanged: onChanged,
  );
}
