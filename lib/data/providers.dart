import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:aqim/core/sky.dart';
import 'package:aqim/data/hadith.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/names.dart';
import 'package:aqim/data/places.dart';
import 'package:aqim/data/prayer_calculator.dart';
import 'package:aqim/data/system.dart';
import 'package:aqim/data/windows_system.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Overridden in main() once storage is open.
final preferencesProvider = Provider<SharedPreferences>(
  (ref) => throw UnimplementedError(),
);

final systemProvider = Provider<AqimSystem>((ref) {
  if (!Platform.isWindows) return AndroidSystem();
  final system = WindowsSystem(ref.watch(preferencesProvider));
  ref.onDispose(system.dispose);
  return system;
});

/// The current time; tests replace it.
final clockProvider = Provider<DateTime Function()>((ref) => DateTime.now);

typedef ScheduleEncoder = Future<String> Function(
  DateTime now,
  Place place,
  Settings settings,
);

/// Computes the 400-day schedule off the UI thread; tests run it inline.
final scheduleEncoderProvider = Provider<ScheduleEncoder>(
  (ref) =>
      (now, place, settings) =>
          compute(_encode, (now: now, place: place, settings: settings)),
);

String _encode(({DateTime now, Place place, Settings settings}) input) =>
    encodeSchedule(input.now, input.place, input.settings);

final gazetteerProvider = Provider<Future<Gazetteer>>((ref) => loadGazetteer());

final placeFinderProvider = Provider<PlaceFinder>(
  (ref) => PlaceFinder(ref.watch(gazetteerProvider)),
);

final hadithsProvider = FutureProvider<HadithCollection>(
  (ref) => loadHadiths(),
);

/// Ticks each second while someone is looking.
final nowProvider = StreamProvider.autoDispose<DateTime>((ref) {
  final clock = ref.watch(clockProvider);
  return Stream.periodic(const Duration(seconds: 1), (_) => clock());
});

/// Today's date. Screens stay open past midnight, so they watch this rather
/// than reading the clock once.
final todayProvider = Provider.autoDispose<DateTime>((ref) {
  final now = ref.watch(nowProvider).value ?? ref.watch(clockProvider)();
  return DateTime(now.year, now.month, now.day);
});

final settingsProvider = NotifierProvider<SettingsNotifier, Settings>(
  SettingsNotifier.new,
);

/// Owns the settings; every change is saved, then handed to the native alarm.
class SettingsNotifier extends Notifier<Settings> {
  static const _key = 'settings';

  /// Beyond this, prayer times shift by about a minute.
  static const _travelKm = 15;

  @override
  Settings build() {
    final saved = ref.watch(preferencesProvider).getString(_key);
    if (saved == null) return const Settings();
    try {
      return Settings.fromJson(jsonDecode(saved) as Map<String, dynamic>);
    } on Object catch (error) {
      debugPrint('Stored settings unreadable, starting fresh: $error');
      return const Settings();
    }
  }

  Future<void> update(Settings next) async {
    await ref
        .read(preferencesProvider)
        .setString(_key, jsonEncode(next.toJson()));
    state = next;
    await syncAlarms();
  }

  /// Hands the next 400 days to the native alarm.
  Future<void> syncAlarms() async {
    final place = state.place;
    if (place == null) return;
    final settings = state;
    final times = await ref.read(scheduleEncoderProvider)(
      ref.read(clockProvider)(),
      place,
      settings,
    );
    // A newer change is already computing its own schedule.
    if (!identical(settings, state)) return;
    await ref
        .read(systemProvider)
        .schedule(
          times,
          settings,
          firstNameDay(
            ref.read(preferencesProvider),
            ref.read(clockProvider)(),
          ),
        );
  }

  /// Called on every return to the app: follows the user, then re-arms.
  Future<void> refresh() async {
    final place = state.place;
    if (place == null) return;
    if (place.source == PlaceSource.gps) {
      final finder = ref.read(placeFinderProvider);
      final fix = await finder.lastKnown();
      if (fix != null &&
          distanceKm(place.lat, place.lon, fix.latitude, fix.longitude) >
              _travelKm) {
        await update(state.copyWith(place: await finder.describe(fix)));
        return;
      }
    }
    await syncAlarms();
  }
}

/// Refreshed after each trip to a system settings page.
final permitsProvider = FutureProvider<PermitStatus>(
  (ref) => ref.watch(systemProvider).permits(),
);

final soundsProvider = FutureProvider<AdhanSounds>(
  (ref) => ref.watch(systemProvider).sounds(),
);
