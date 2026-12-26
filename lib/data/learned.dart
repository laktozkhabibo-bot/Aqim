import 'dart:async';

import 'package:aqim/data/providers.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// The Names of Allah the reader has learned.
final learnedProvider = NotifierProvider<LearnedNotifier, Set<String>>(
  LearnedNotifier.new,
);

class LearnedNotifier extends Notifier<Set<String>> {
  static const _key = 'learned_names';

  @override
  Set<String> build() =>
      ref.watch(preferencesProvider).getStringList(_key)?.toSet() ?? const {};

  void toggle(String name) {
    state = state.contains(name)
        ? ({...state}..remove(name))
        : {...state, name};
    unawaited(
      ref.read(preferencesProvider).setStringList(_key, state.toList()),
    );
  }
}
