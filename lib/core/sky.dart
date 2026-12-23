import 'dart:math';

const _kaabaLat = 21.422487;
const _kaabaLon = 39.826206;

double _rad(double degrees) => degrees * pi / 180;
double _deg(double radians) => radians * 180 / pi;
double _wrap(double degrees) => (degrees % 360 + 360) % 360;

/// Great-circle bearing to the Kaaba, in degrees clockwise from true north.
double qiblaBearing(double lat, double lon) {
  final dLon = _rad(_kaabaLon - lon);
  final y = sin(dLon);
  final x = cos(_rad(lat)) * tan(_rad(_kaabaLat)) - sin(_rad(lat)) * cos(dLon);
  return _wrap(_deg(atan2(y, x)));
}

/// Great-circle distance between two points in kilometres.
double distanceKm(double lat1, double lon1, double lat2, double lon2) {
  final a =
      pow(sin(_rad(lat2 - lat1) / 2), 2) +
      cos(_rad(lat1)) * cos(_rad(lat2)) * pow(sin(_rad(lon2 - lon1) / 2), 2);
  return 2 * 6371.0088 * asin(sqrt(min(1, a)));
}

/// Distance to the Kaaba in kilometres.
double kaabaDistanceKm(double lat, double lon) =>
    distanceKm(lat, lon, _kaabaLat, _kaabaLon);

/// Where the sun stands: azimuth from true north and altitude, in degrees.
///
/// Low-precision solar ephemeris, good to about 0.02° between 1950 and 2050.
({double azimuth, double altitude}) sunPosition(
  DateTime time,
  double lat,
  double lon,
) {
  final days = time.millisecondsSinceEpoch / 86400000 + 2440587.5 - 2451545.0;
  final anomaly = _rad(_wrap(357.528 + 0.9856003 * days));
  final longitude = _rad(
    _wrap(
      280.460 +
          0.9856474 * days +
          1.915 * sin(anomaly) +
          0.020 * sin(2 * anomaly),
    ),
  );
  final tilt = _rad(23.439 - 0.0000004 * days);
  final ascension = atan2(cos(tilt) * sin(longitude), cos(longitude));
  final declination = asin(sin(tilt) * sin(longitude));
  final sidereal = _rad(_wrap(280.46061837 + 360.98564736629 * days + lon));
  final hour = sidereal - ascension;
  final phi = _rad(lat);
  final altitude = asin(
    sin(phi) * sin(declination) + cos(phi) * cos(declination) * cos(hour),
  );
  final azimuth = atan2(
    -sin(hour),
    tan(declination) * cos(phi) - sin(phi) * cos(hour),
  );
  return (azimuth: _wrap(_deg(azimuth)), altitude: _deg(altitude));
}

/// Signed shortest turn from [from] to [to], in −180..180.
double turnBetween(double from, double to) => (to - from + 540) % 360 - 180;
