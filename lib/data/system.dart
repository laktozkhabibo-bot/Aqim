import 'package:flutter/services.dart';

/// One system permission the adhan page relies on.
enum Permit {
  notifications('الإشعارات', 'لتنبيهك لحظة الأذان', true),
  overlay('الظهور فوق التطبيقات', 'لتغطي صفحة الأذان أي تطبيق مفتوح', true),
  exact('المنبهات الدقيقة', 'ليؤذَّن في الثانية نفسها', true),
  fullScreen('ملء الشاشة', 'لتظهر الصفحة والهاتف مقفل', true),
  battery(
    'العمل دون قيود البطارية',
    'كي لا يوقف النظام المنبه أثناء نومك',
    true,
  ),
  dnd(
    'تجاوز الصمت التام',
    'اختياري، ليُسمع الأذان في وضع عدم الإزعاج الكامل',
    false,
  );

  const Permit(this.label, this.reason, this.required);
  final String label;
  final String reason;
  final bool required;
}

/// Which permits are granted, and who made the phone.
class PermitStatus {
  const PermitStatus(this.granted, this.maker);
  final Set<Permit> granted;
  final String maker;

  bool get ready =>
      Permit.values.where((p) => p.required).every(granted.contains);
}

/// Names of the chosen adhan files; null means the default sound.
class AdhanSounds {
  const AdhanSounds({
    this.regular,
    this.fajr,
    this.bundledRegular = false,
    this.bundledFajr = false,
  });
  final String? regular;
  final String? fajr;
  final bool bundledRegular;
  final bool bundledFajr;

  bool get complete => hasRegular && (fajr != null || bundledFajr);

  bool get hasRegular => regular != null || bundledRegular;
}

/// A compass reading.
typedef Heading = ({
  double degrees,
  int accuracy,
  double fieldError,
  double tilt,
});

/// The native side of the app: alarm, permissions, sounds and compass.
abstract interface class AqimSystem {
  Future<void> schedule(String times, String city);
  Future<void> test(int prayer);
  Future<PermitStatus> permits();
  Future<void> request(String name);
  Future<AdhanSounds> sounds();

  /// False when the user backed out. Throws [PlatformException] on a bad file.
  Future<bool> pickSound({required bool fajr});
  Future<void> clearSound({required bool fajr});
  Future<bool> hasCompass();
  Stream<Heading> headings(double lat, double lon);
}

/// Talks to MainActivity.kt.
class AndroidSystem implements AqimSystem {
  static const _channel = MethodChannel('aqim/system');
  static const _compass = EventChannel('aqim/compass');

  @override
  Future<void> schedule(String times, String city) => _channel.invokeMethod(
    'schedule',
    {'times': times, 'city': city, 'lockMinutes': 20},
  );

  @override
  Future<void> test(int prayer) =>
      _channel.invokeMethod('test', {'prayer': prayer});

  @override
  Future<PermitStatus> permits() async {
    final map = await _channel.invokeMapMethod<String, Object>('permissions');
    return PermitStatus({
      for (final permit in Permit.values)
        if (map?[permit.name] == true) permit,
    }, map?['maker'] as String? ?? '');
  }

  @override
  Future<void> request(String name) =>
      _channel.invokeMethod('request', {'name': name});

  @override
  Future<AdhanSounds> sounds() async {
    final map = await _channel.invokeMapMethod<String, Object?>('sounds');
    return AdhanSounds(
      regular: map?['regular'] as String?,
      fajr: map?['fajr'] as String?,
      bundledRegular: map?['bundledRegular'] == true,
      bundledFajr: map?['bundledFajr'] == true,
    );
  }

  @override
  Future<bool> pickSound({required bool fajr}) async =>
      await _channel.invokeMethod<bool>('pickSound', {'fajr': fajr}) ?? false;

  @override
  Future<void> clearSound({required bool fajr}) =>
      _channel.invokeMethod('clearSound', {'fajr': fajr});

  @override
  Future<bool> hasCompass() async =>
      await _channel.invokeMethod<bool>('hasCompass') ?? false;

  @override
  Stream<Heading> headings(double lat, double lon) =>
      _compass.receiveBroadcastStream({'lat': lat, 'lon': lon}).map((event) {
        final values = (event as List<dynamic>).cast<num>();
        return (
          degrees: values[0].toDouble(),
          accuracy: values[1].toInt(),
          fieldError: values[2].toDouble(),
          tilt: values[3].toDouble(),
        );
      });
}
