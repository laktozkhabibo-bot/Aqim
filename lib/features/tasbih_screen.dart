import 'dart:async';

import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

const _phrases = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'اللَّهُ أَكْبَرُ',
  'لَا إِلَهَ إِلَّا اللَّهُ',
  'أَسْتَغْفِرُ اللَّهَ',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
];
const _targets = [33, 100, 0];

typedef TasbihState = ({int phrase, int target, int count, int total});

final tasbihProvider = NotifierProvider<TasbihNotifier, TasbihState>(
  TasbihNotifier.new,
);

/// Counts, and remembers the count between visits.
class TasbihNotifier extends Notifier<TasbihState> {
  static const _key = 'tasbih';

  @override
  TasbihState build() {
    final saved = ref.watch(preferencesProvider).getStringList(_key);
    final values = saved?.map(int.tryParse).nonNulls.toList();
    if (values == null || values.length != 4) {
      return (phrase: 0, target: 33, count: 0, total: 0);
    }
    return (
      phrase: values[0].clamp(0, _phrases.length - 1),
      target: values[1],
      count: values[2],
      total: values[3],
    );
  }

  /// Returns true when this tap completes a round.
  bool tap() {
    final count = state.count + 1;
    _set((
      phrase: state.phrase,
      target: state.target,
      count: count,
      total: state.total + 1,
    ));
    return state.target > 0 && count % state.target == 0;
  }

  void choosePhrase(int phrase) => _set((
    phrase: phrase,
    target: state.target,
    count: 0,
    total: state.total,
  ));

  void chooseTarget(int target) => _set((
    phrase: state.phrase,
    target: target,
    count: 0,
    total: state.total,
  ));

  void reset() => chooseTarget(state.target);

  void _set(TasbihState next) {
    state = next;
    unawaited(
      ref.read(preferencesProvider).setStringList(_key, [
        '${next.phrase}',
        '${next.target}',
        '${next.count}',
        '${next.total}',
      ]),
    );
  }
}

class TasbihScreen extends ConsumerWidget {
  const TasbihScreen({super.key});

  void _tap(WidgetRef ref) {
    final done = ref.read(tasbihProvider.notifier).tap();
    unawaited(
      done ? HapticFeedback.heavyImpact() : HapticFeedback.selectionClick(),
    );
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(tasbihProvider);
    final notifier = ref.read(tasbihProvider.notifier);
    return Scaffold(
      appBar: AppBar(
        title: const Text('المسبحة'),
        actions: [
          IconButton(
            tooltip: 'ابدأ من الصفر',
            onPressed: notifier.reset,
            icon: const Icon(Icons.restart_alt),
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            SizedBox(
              height: 64,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 20),
                itemCount: _phrases.length,
                separatorBuilder: (_, _) => const SizedBox(width: 8),
                itemBuilder: (_, index) => ChoiceChip(
                  label: Text(_phrases[index]),
                  labelStyle: const TextStyle(
                    fontFamily: 'Amiri',
                    fontSize: 17,
                    color: AqimColors.paper,
                  ),
                  showCheckmark: false,
                  selectedColor: AqimColors.raised,
                  selected: state.phrase == index,
                  onSelected: (_) => notifier.choosePhrase(index),
                ),
              ),
            ),
            Expanded(
              child: _Counter(state: state, onTap: () => _tap(ref)),
            ),
            SegmentedButton<int>(
              showSelectedIcon: false,
              segments: [
                for (final target in _targets)
                  ButtonSegment(
                    value: target,
                    label: Text(target == 0 ? 'مفتوح' : '$target'),
                  ),
              ],
              selected: {state.target},
              onSelectionChanged: (value) => notifier.chooseTarget(value.first),
            ),
            Padding(
              padding: const EdgeInsets.all(20),
              child: Muted('مجموع تسبيحك: ${state.total}'),
            ),
          ],
        ),
      ),
    );
  }
}

class _Counter extends StatelessWidget {
  const _Counter({required this.state, required this.onTap});
  final TasbihState state;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final target = state.target;
    final shown = target == 0 || state.count == 0
        ? state.count
        : (state.count - 1) % target + 1;
    final rounds = target == 0 ? 0 : state.count ~/ target;
    return Semantics(
      button: true,
      label: 'سبِّح، العدد $shown',
      excludeSemantics: true,
      onTap: onTap,
      child: InkWell(
        onTap: onTap,
        child: Center(
          child: FittedBox(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  Text(
                    _phrases[state.phrase],
                    style: scriptureStyle.copyWith(fontSize: 34),
                  ),
                  const SizedBox(height: 20),
                  SizedBox.square(
                    dimension: 260,
                    child: Stack(
                      fit: StackFit.expand,
                      children: [
                        CircularProgressIndicator(
                          value: target == 0 ? 0 : shown / target,
                          strokeWidth: 10,
                          strokeCap: StrokeCap.round,
                          backgroundColor: AqimColors.raised,
                        ),
                        Center(
                          child: Text(
                            '$shown',
                            style: const TextStyle(
                              fontSize: 84,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  Muted(rounds == 0 ? 'المس الشاشة للعد' : 'أتممت: $rounds'),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
