import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// On a computer, a bar over every page while the adhan is called. The
/// recitation waits for it.
class AdhanBar extends ConsumerStatefulWidget {
  const AdhanBar({required this.system, required this.child, super.key});
  final WindowsSystem system;
  final Widget child;

  @override
  ConsumerState<AdhanBar> createState() => _AdhanBarState();
}

class _AdhanBarState extends ConsumerState<AdhanBar> {
  bool _hasPaused = false;

  @override
  void initState() {
    super.initState();
    widget.system.calling.addListener(_changed);
  }

  @override
  void dispose() {
    widget.system.calling.removeListener(_changed);
    super.dispose();
  }

  void _changed() {
    final isCalling = widget.system.calling.value != null;
    final isReciting = ref.read(recitalProvider)?.isPlaying ?? false;
    if (isCalling ? isReciting : _hasPaused && !isReciting) {
      unawaited(ref.read(recitalProvider.notifier).toggle());
    }
    _hasPaused = isCalling && isReciting;
  }

  @override
  Widget build(BuildContext context) => Column(
    children: [
      ValueListenableBuilder<Salah?>(
        valueListenable: widget.system.calling,
        builder: (_, salah, _) => salah == null
            ? const SizedBox.shrink()
            : Material(
                color: AqimColors.paper,
                child: Padding(
                  padding: const EdgeInsetsDirectional.fromSTEB(20, 6, 8, 6),
                  child: Row(
                    children: [
                      SignIcon(Sign.times, color: AqimColors.ink),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Text(
                          'يؤذَّن الآن لصلاة ${salah.label}',
                          style: TextStyle(
                            fontWeight: FontWeight.w600,
                            color: AqimColors.ink,
                          ),
                        ),
                      ),
                      TextButton(
                        onPressed: () => unawaited(widget.system.stopAdhan()),
                        child: Text(
                          'أوقف الأذان',
                          style: TextStyle(color: AqimColors.ink),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
      ),
      Expanded(child: widget.child),
    ],
  );
}

/// What only a computer has to choose.
class DesktopSettings extends ConsumerStatefulWidget {
  const DesktopSettings({super.key});

  @override
  ConsumerState<DesktopSettings> createState() => _DesktopSettingsState();
}

class _DesktopSettingsState extends ConsumerState<DesktopSettings> {
  bool _starts = false;

  WindowsSystem get _system => ref.read(systemProvider) as WindowsSystem;

  @override
  void initState() {
    super.initState();
    unawaited(_read());
  }

  Future<void> _read() async {
    final starts = await _system.startsWithWindows();
    if (mounted) setState(() => _starts = starts);
  }

  Future<void> _set({required bool on}) async {
    await _system.setStartsWithWindows(on: on);
    await _read();
  }

  @override
  Widget build(BuildContext context) => SwitchListTile(
    contentPadding: EdgeInsets.zero,
    title: const Text('ابدأ مع ويندوز'),
    subtitle: const Text(
      'يؤذّن أقم ما دام يعمل، ولو أغلقت نافذته: '
      'تجد أيقونته بجانب الساعة.',
    ),
    value: _starts,
    onChanged: (on) => unawaited(_set(on: on)),
  );
}
