import 'dart:async';

import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/features/permits_screen.dart';
import 'package:aqim/features/place_screen.dart';
import 'package:aqim/features/sound_settings.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

/// First run: address, then permits, then the adhan sound.
class OnboardingScreen extends ConsumerStatefulWidget {
  const OnboardingScreen({super.key});

  @override
  ConsumerState<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends ConsumerState<OnboardingScreen> {
  int _step = 0;

  void _next() {
    if (_step < 2) {
      // A computer asks for no permits.
      final skip = _step == 0 && ref.read(systemProvider).isDesktop;
      setState(() => _step += skip ? 2 : 1);
      return;
    }
    final settings = ref.read(settingsProvider);
    unawaited(
      ref
          .read(settingsProvider.notifier)
          .update(settings.copyWith(onboarded: true)),
    );
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    body: PageBody(
      maxWidth: 520,
      children: switch (_step) {
        0 => [
          const _Intro(
            title: 'أين تصلي؟',
            text: 'المواقيت والقبلة تُحسب من موقعك، ويبقى محفوظًا في جهازك.',
            showLogo: true,
          ),
          PlacePicker(onSaved: _next),
        ],
        1 => [
          const _Intro(
            title: 'ليصلك الأذان دائمًا',
            text: 'فعّل هذه الأذونات واحدًا واحدًا، ثم عُد إلى هنا.',
          ),
          const PermitList(),
          const SizedBox(height: 24),
          FilledButton(onPressed: _next, child: const Text('متابعة')),
        ],
        _ => [
          const _Intro(
            title: 'صوت الأذان',
            text: 'الأذان جاهز. غيّر الصوت إن شئت، أو جرّبه الآن.',
          ),
          const SoundSettings(),
          const SizedBox(height: 24),
          FilledButton(onPressed: _next, child: const Text('ادخل إلى أقم')),
        ],
      },
    ),
  );
}

class _Intro extends StatelessWidget {
  const _Intro({
    required this.title,
    required this.text,
    this.showLogo = false,
  });
  final String title;
  final String text;
  final bool showLogo;

  @override
  Widget build(BuildContext context) => Entrance(
    key: ValueKey(title),
    child: Padding(
      padding: const EdgeInsets.only(top: 28, bottom: 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (showLogo) ...[
            Image.asset(
              'assets/images/logo.png',
              height: 120,
              color: AqimColors.paper,
            ),
            const SizedBox(height: 32),
          ],
          Text(
            title,
            style: TextStyle(
              fontSize: 30,
              fontWeight: FontWeight.w700,
              color: AqimColors.paper,
            ),
          ),
          const SizedBox(height: 8),
          Muted(text),
        ],
      ),
    ),
  );
}
