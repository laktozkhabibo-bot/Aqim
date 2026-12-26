import 'package:aqim/data/models.dart';
import 'package:flutter/services.dart';

/// One system permission the adhan page relies on.
enum Permit {
  notifications('الإشعارات', 'لإشعار الأذان وشريط الصلاة'),
  overlay('الظهور فوق التطبيقات', 'لآية فتح الهاتف، والذكر، وصفحة الصلاة'),
  exact('المنبهات الدقيقة', 'ليؤذَّن في الثانية نفسها'),
  fullScreen('ملء الشاشة', 'لتظهر صفحة الصلاة والهاتف مقفل'),
  battery('العمل دون قيود البطارية', 'كي لا يوقف النظام المنبه أثناء نومك'),
  dnd('تجاوز الصمت التام', 'اختياري، ليُسمع الأذان في وضع عدم الإزعاج الكامل');

  const Permit(this.label, this.reason);
  final String label;
  final String reason;

  /// Whether the features switched on in [settings] fail without it.
  bool neededBy(Settings settings) => switch (this) {
    notifications || exact || battery => true,
    overlay =>
      settings.holdsPhone || settings.showsVerse || settings.showsDhikr,
    fullScreen => settings.holdsPhone,
    dnd => false,
  };
}

/// Which permits are granted, and who made the phone.
class PermitStatus {
  const PermitStatus(this.granted, this.maker);
  final Set<Permit> granted;
  final String maker;

  bool readyFor(Settings settings) =>
      Permit.values.where((p) => p.neededBy(settings)).every(granted.contains);
}

/// Names of the chosen adhans; null means the one inside the app.
class AdhanSounds {
  const AdhanSounds({this.regular, this.fajr});
  final String? regular;

  /// Null also means "the same as the other prayers".
  final String? fajr;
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
  /// Hands over the prayer times and the choices in [settings]. The first Name
  /// of Allah is for [firstNameDay], counted from 1970.
  Future<void> schedule(String times, Settings settings, int firstNameDay);

  /// The ayah (1 to 6236) the next unlock shows.
  Future<int> nextVerse();
  Future<void> setNextVerse(int ayah);

  /// Shows the unlock ayah now; false when the phone does not allow it.
  Future<bool> tryVerse();

  /// Shows a short dhikr now; false when the phone does not allow it.
  Future<bool> tryDhikr();

  /// Plays the prayer upon the Prophet once.
  Future<void> trySalawat();

  /// Shows the next ayah over the app, if the reader wants one on opening it.
  Future<void> greet();

  /// Where a tapped notification leads, once: "wird", "name", "session:CODE".
  Future<String?> takeOpen();

  /// The ayah the unlock window asked to open, once; 0 when none.
  Future<int> takeAyah();
  Future<void> share(String text);
  Future<void> keepAwake({required bool on});
  Future<void> test(int prayer);
  Future<PermitStatus> permits();
  Future<void> request(String name);
  Future<AdhanSounds> sounds();

  /// False when the user backed out. Throws [PlatformException] on a bad file.
  Future<bool> pickSound({required bool fajr});
  Future<void> clearSound({required bool fajr});

  /// Copies [path] into the alarm. Throws [PlatformException] on a bad file.
  Future<void> useSound({
    required bool fajr,
    required String path,
    required String name,
  });

  /// Plays a file, or the built-in adhan; completes when it ends or stops.
  Future<void> preview(String? path);
  Future<void> stopPreview();
  Future<bool> hasCompass();
  Stream<Heading> headings(double lat, double lon);
}

/// Talks to MainActivity.kt.
class AndroidSystem implements AqimSystem {
  static const _channel = MethodChannel('aqim/system');
  static const _compass = EventChannel('aqim/compass');

  @override
  Future<void> schedule(String times, Settings settings, int firstNameDay) =>
      _channel.invokeMethod('schedule', {
        'times': times,
        'city': settings.place?.name ?? '',
        'pageMinutes': settings.holdsPhone ? settings.holdMinutes : 0,
        'bar': settings.showsBar,
        'verse': settings.showsVerse,
        'verseInApp': settings.showsVerseInApp,
        'dhikrMinutes': settings.showsDhikr ? settings.dhikrMinutes : 0,
        'salawatMinutes': settings.saysSalawat ? settings.salawatMinutes : 0,
        'salawatRests': settings.salawatRestsAtNight,
        'remindsWird': settings.remindsWird,
        'nameMinute': settings.teachesName ? settings.nameMinute : -1,
        'firstNameDay': firstNameDay,
      });

  @override
  Future<int> nextVerse() async =>
      await _channel.invokeMethod<int>('nextVerse') ?? 1;

  @override
  Future<void> setNextVerse(int ayah) =>
      _channel.invokeMethod('setNextVerse', {'ayah': ayah});

  @override
  Future<bool> tryVerse() async =>
      await _channel.invokeMethod<bool>('tryVerse') ?? false;

  @override
  Future<bool> tryDhikr() async =>
      await _channel.invokeMethod<bool>('tryDhikr') ?? false;

  @override
  Future<void> trySalawat() => _channel.invokeMethod('trySalawat');

  @override
  Future<void> greet() => _channel.invokeMethod('greet');

  @override
  Future<String?> takeOpen() => _channel.invokeMethod<String>('takeOpen');

  @override
  Future<int> takeAyah() async =>
      await _channel.invokeMethod<int>('takeAyah') ?? 0;

  @override
  Future<void> share(String text) =>
      _channel.invokeMethod('share', {'text': text});

  @override
  Future<void> keepAwake({required bool on}) =>
      _channel.invokeMethod('keepAwake', {'on': on});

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
    );
  }

  @override
  Future<bool> pickSound({required bool fajr}) async =>
      await _channel.invokeMethod<bool>('pickSound', {'fajr': fajr}) ?? false;

  @override
  Future<void> clearSound({required bool fajr}) =>
      _channel.invokeMethod('clearSound', {'fajr': fajr});

  @override
  Future<void> useSound({
    required bool fajr,
    required String path,
    required String name,
  }) => _channel.invokeMethod('useSound', {
    'fajr': fajr,
    'path': path,
    'name': name,
  });

  @override
  Future<void> preview(String? path) =>
      _channel.invokeMethod('preview', {'path': path});

  @override
  Future<void> stopPreview() => _channel.invokeMethod('stopPreview');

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
