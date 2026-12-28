import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:ui' show Locale;

import 'package:aqim/core/format.dart';
import 'package:aqim/core/sky.dart';
import 'package:aqim/data/models.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:geocoding/geocoding.dart';
import 'package:geolocator/geolocator.dart';
import 'package:http/http.dart' as http;

/// Why the phone could not be located.
enum LocateFailure { serviceOff, denied, deniedForever, timeout }

/// Thrown by [PlaceFinder.locate].
class LocateException implements Exception {
  const LocateException(this.failure);
  final LocateFailure failure;
}

/// One row of the bundled city list.
class City {
  const City(
    this.arabic,
    this.latin,
    this.country,
    this.lat,
    this.lon, {
    this._arabicKey,
    this._latinKey,
  });
  final String arabic;
  final String latin;
  final String country;
  final double lat;
  final double lon;
  final String? _arabicKey;
  final String? _latinKey;

  /// Search forms, prepared off the UI thread: folding 88,000 names on every
  /// keystroke freezes slow phones.
  String get arabicKey => _arabicKey ?? foldArabic(arabic);
  String get latinKey => _latinKey ?? latin.toLowerCase();

  String get name => arabic.isEmpty ? latin : arabic;
}

/// The offline gazetteer: about 88,000 towns from GeoNames.
class Gazetteer {
  const Gazetteer(this.cities, this.countries);

  final List<City> cities;
  final Map<String, String> countries;

  /// Rows are ordered by population, so the first hits are the likely ones.
  List<Place> search(String query, {int limit = 30}) {
    final needle = foldArabic(query);
    if (needle.length < 2) return const [];
    final withArticle = 'ال$needle';
    final starts = <City>[];
    final contains = <City>[];
    for (final city in cities) {
      final arabic = city.arabicKey;
      if (arabic.startsWith(needle) ||
          arabic.startsWith(withArticle) ||
          city.latinKey.startsWith(needle)) {
        starts.add(city);
        if (starts.length >= limit) break;
      } else if (contains.length < limit && arabic.contains(needle)) {
        contains.add(city);
      }
    }
    return [...starts, ...contains].take(limit).map(_place).toList();
  }

  /// The town closest to a point, used to name a GPS fix without internet.
  City nearest(double lat, double lon) {
    var best = cities.first;
    var bestKm = double.infinity;
    for (final city in cities) {
      final km = distanceKm(lat, lon, city.lat, city.lon);
      if (km < bestKm) {
        best = city;
        bestKm = km;
      }
    }
    return best;
  }

  Place _place(City city) => Place(
    name: '${city.name}، ${countries[city.country] ?? city.country}',
    lat: city.lat,
    lon: city.lon,
    country: city.country,
  );
}

Gazetteer _parse(Uint8List packed) {
  final text = utf8.decode(gzip.decode(packed));
  final split = text.indexOf('\n\n');
  final countries = {
    for (final line in text.substring(0, split).split('\n'))
      line.substring(0, 2): line.substring(3),
  };
  final cities = [
    for (final line in text.substring(split + 2).split('\n'))
      if (line.split('\t') case [
        final arabic,
        final latin,
        final country,
        final lat,
        final lon,
      ])
        City(
          arabic,
          latin,
          country,
          double.parse(lat),
          double.parse(lon),
          arabicKey: foldArabic(arabic),
          latinKey: latin.toLowerCase(),
        ),
  ];
  return Gazetteer(cities, countries);
}

/// Loads the city list off the UI thread.
Future<Gazetteer> loadGazetteer() async {
  final data = await rootBundle.load('assets/data/cities.tsv.gz');
  return compute(_parse, data.buffer.asUint8List());
}

/// Turns GPS fixes, addresses and town names into a [Place].
class PlaceFinder {
  PlaceFinder(this._gazetteer, {http.Client? client})
    : _client = client ?? http.Client();

  final Future<Gazetteer> _gazetteer;
  final http.Client _client;

  /// The most precise fix the device can give within 25 seconds.
  Future<Place> locate() async {
    if (!await Geolocator.isLocationServiceEnabled()) {
      throw const LocateException(LocateFailure.serviceOff);
    }
    var permission = await Geolocator.checkPermission();
    if (permission == LocationPermission.denied) {
      permission = await Geolocator.requestPermission();
    }
    if (permission == LocationPermission.deniedForever) {
      throw const LocateException(LocateFailure.deniedForever);
    }
    if (permission == LocationPermission.denied) {
      throw const LocateException(LocateFailure.denied);
    }
    return describe(await _bestFix());
  }

  Future<Position> _bestFix() async {
    try {
      return await Geolocator.getCurrentPosition(
        locationSettings: const LocationSettings(
          accuracy: LocationAccuracy.best,
          timeLimit: Duration(seconds: 25),
        ),
      );
    } on TimeoutException {
      final last = await Geolocator.getLastKnownPosition();
      if (last == null) throw const LocateException(LocateFailure.timeout);
      return last;
    }
  }

  /// A cheap check after travelling; null without permission or a cached fix.
  Future<Position?> lastKnown() async {
    final permission = await Geolocator.checkPermission();
    final allowed =
        permission == LocationPermission.always ||
        permission == LocationPermission.whileInUse;
    return allowed ? Geolocator.getLastKnownPosition() : null;
  }

  /// Names a fix from the phone's geocoder, or the nearest known town.
  Future<Place> describe(Position fix) async {
    final gazetteer = await _gazetteer;
    final town = gazetteer.nearest(fix.latitude, fix.longitude);
    var name = '${town.name}، ${gazetteer.countries[town.country]}';
    var country = town.country;
    try {
      // Windows has no geocoder.
      final marks = Platform.isWindows
          ? const <Placemark>[]
          : await Geocoding(locale: const Locale('ar'))
                .placemarkFromCoordinates(fix.latitude, fix.longitude);
      if (marks.isNotEmpty) {
        final mark = marks.first;
        final parts = <String>{
          for (final part in [
            mark.thoroughfare,
            mark.subLocality,
            mark.locality ?? mark.subAdministrativeArea,
            mark.country,
          ])
            if (part != null && part.isNotEmpty) part,
        };
        if (parts.isNotEmpty) name = parts.join('، ');
        final code = mark.isoCountryCode;
        if (code != null && code.isNotEmpty) country = code;
      }
    } on Exception catch (error) {
      // Offline or no geocoder on this device: the nearest town is enough.
      debugPrint('Reverse geocoding unavailable: $error');
    }
    return Place(
      name: name,
      lat: fix.latitude,
      lon: fix.longitude,
      country: country,
      source: PlaceSource.gps,
      accuracyMeters: fix.accuracy,
    );
  }

  /// Towns from the bundled list; works offline.
  Future<List<Place>> searchTowns(String query) async =>
      (await _gazetteer).search(query);

  /// Streets and landmarks from OpenStreetMap. Throws when offline.
  Future<List<Place>> searchAddresses(String query) async {
    final uri = Uri.https('nominatim.openstreetmap.org', '/search', {
      'q': query,
      'format': 'jsonv2',
      'addressdetails': '1',
      'accept-language': 'ar',
      'limit': '15',
    });
    final response = await _client
        .get(uri, headers: {'User-Agent': 'AqimPrayerApp/1.0'})
        .timeout(const Duration(seconds: 15));
    if (response.statusCode != 200) {
      throw http.ClientException('HTTP ${response.statusCode}', uri);
    }
    final rows = jsonDecode(utf8.decode(response.bodyBytes)) as List<dynamic>;
    return [
      for (final row in rows.cast<Map<String, dynamic>>())
        Place(
          name: row['display_name'] as String,
          lat: double.parse(row['lat'] as String),
          lon: double.parse(row['lon'] as String),
          country:
              ((row['address'] as Map<String, dynamic>?)?['country_code']
                          as String? ??
                      '')
                  .toUpperCase(),
        ),
    ];
  }

  /// A typed coordinate, named after the nearest town.
  Future<Place> fromCoordinates(double lat, double lon) async {
    final gazetteer = await _gazetteer;
    final town = gazetteer.nearest(lat, lon);
    return Place(
      name: 'قرب ${town.name}، ${gazetteer.countries[town.country]}',
      lat: lat,
      lon: lon,
      country: town.country,
    );
  }
}
