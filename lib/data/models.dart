import 'package:adhan_dart/adhan_dart.dart'
    show CalculationMethod, CalculationMethodParameters, CalculationParameters;
import 'package:flutter/foundation.dart';

/// The five prayers, in the order the native alarm expects.
enum Salah {
  fajr('الفجر'),
  dhuhr('الظهر'),
  asr('العصر'),
  maghrib('المغرب'),
  isha('العشاء');

  const Salah(this.label);
  final String label;

  /// Dhuhr is called Jumuah on Fridays.
  String labelOn(DateTime day) =>
      this == dhuhr && day.weekday == DateTime.friday ? 'الجمعة' : label;
}

/// How a [Place] was chosen; GPS places refresh themselves when you travel.
enum PlaceSource { gps, manual }

/// A saved address.
@immutable
class Place {
  const Place({
    required this.name,
    required this.lat,
    required this.lon,
    this.country = '',
    this.source = PlaceSource.manual,
    this.accuracyMeters,
  });

  factory Place.fromJson(Map<String, dynamic> json) => Place(
    name: json['name'] as String,
    lat: (json['lat'] as num).toDouble(),
    lon: (json['lon'] as num).toDouble(),
    country: json['country'] as String? ?? '',
    source: json['gps'] == true ? PlaceSource.gps : PlaceSource.manual,
    accuracyMeters: (json['accuracy'] as num?)?.toDouble(),
  );

  final String name;
  final double lat;
  final double lon;

  /// ISO country code, or empty when unknown.
  final String country;
  final PlaceSource source;
  final double? accuracyMeters;

  Map<String, dynamic> toJson() => {
    'name': name,
    'lat': lat,
    'lon': lon,
    'country': country,
    'gps': source == PlaceSource.gps,
    'accuracy': accuracyMeters,
  };
}

/// A calculation authority the user can pick.
enum Method {
  ummAlQura('أم القرى، مكة المكرمة', CalculationMethod.ummAlQura),
  egyptian('الهيئة المصرية العامة للمساحة', CalculationMethod.egyptian),
  worldLeague('رابطة العالم الإسلامي', CalculationMethod.muslimWorldLeague),
  karachi('جامعة العلوم الإسلامية، كراتشي', CalculationMethod.karachi),
  dubai('الإمارات', CalculationMethod.dubai),
  kuwait('الكويت', CalculationMethod.kuwait),
  qatar('قطر', CalculationMethod.qatar),
  gulf('منطقة الخليج', CalculationMethod.gulfRegion),
  jordan('الأردن', CalculationMethod.jordan),
  morocco('المغرب', CalculationMethod.morocco),
  algeria('الجزائر', CalculationMethod.algerian),
  tunisia('تونس', CalculationMethod.tunisia),
  turkiye('ديانت، تركيا', CalculationMethod.turkiye),
  indonesia('إندونيسيا', CalculationMethod.indonesian),
  singapore('سنغافورة وماليزيا', CalculationMethod.singapore),
  northAmerica('أمريكا الشمالية (ISNA)', CalculationMethod.northAmerica),
  moonsighting('لجنة رؤية الهلال', CalculationMethod.moonsightingCommittee),
  france('فرنسا (12 درجة)', CalculationMethod.france),
  portugal('البرتغال', CalculationMethod.portugal),
  russia('روسيا', CalculationMethod.russia),
  tehran('طهران', CalculationMethod.tehran);

  const Method(this.label, this.id);
  final String label;
  final CalculationMethod id;

  /// The authority normally followed in [country] (ISO code).
  static Method forCountry(String country) => switch (country) {
    'SA' || 'YE' => ummAlQura,
    'EG' || 'SD' || 'SY' || 'LB' || 'PS' || 'LY' => egyptian,
    'PK' || 'IN' || 'BD' || 'AF' || 'OM' => karachi,
    'AE' => dubai,
    'KW' => kuwait,
    'QA' => qatar,
    'BH' => gulf,
    'JO' => jordan,
    'MA' => morocco,
    'DZ' => algeria,
    'TN' => tunisia,
    'TR' => turkiye,
    'ID' => indonesia,
    'SG' || 'MY' || 'BN' => singapore,
    'US' || 'CA' => northAmerica,
    'GB' || 'IE' => moonsighting,
    'FR' => france,
    'PT' => portugal,
    'RU' => russia,
    'IR' => tehran,
    _ => worldLeague,
  };

  /// Fresh, mutable parameters for the calculation library.
  CalculationParameters parameters() => switch (this) {
    ummAlQura => CalculationMethodParameters.ummAlQura(),
    egyptian => CalculationMethodParameters.egyptian(),
    worldLeague => CalculationMethodParameters.muslimWorldLeague(),
    karachi => CalculationMethodParameters.karachi(),
    dubai => CalculationMethodParameters.dubai(),
    kuwait => CalculationMethodParameters.kuwait(),
    qatar => CalculationMethodParameters.qatar(),
    gulf => CalculationMethodParameters.gulfRegion(),
    jordan => CalculationMethodParameters.jordan(),
    morocco => CalculationMethodParameters.morocco(),
    algeria => CalculationMethodParameters.algerian(),
    tunisia => CalculationMethodParameters.tunisia(),
    turkiye => CalculationMethodParameters.turkiye(),
    indonesia => CalculationMethodParameters.indonesian(),
    singapore => CalculationMethodParameters.singapore(),
    northAmerica => CalculationMethodParameters.northAmerica(),
    moonsighting => CalculationMethodParameters.moonsightingCommittee(),
    france => CalculationMethodParameters.france(),
    portugal => CalculationMethodParameters.portugal(),
    russia => CalculationMethodParameters.russia(),
    tehran => CalculationMethodParameters.tehran(),
  };
}

/// The colours of the whole app.
enum AppTheme {
  light('فاتح'),
  dark('داكن'),
  device('حسب الجهاز');

  const AppTheme(this.label);
  final String label;

  /// Whether to draw in the dark colours on a device set to [device].
  bool isDark(Brightness device) => switch (this) {
    light => false,
    dark => true,
    AppTheme.device => device == Brightness.dark,
  };
}

/// Everything the user chose in the settings.
@immutable
class Settings {
  const Settings({
    this.place,
    this.method,
    this.hanafi = false,
    this.adjustments = const [0, 0, 0, 0, 0],
    this.onboarded = false,
    this.holdsPhone = false,
    this.holdMinutes = 20,
    this.showsBar = true,
    this.showsVerse = true,
    this.showsVerseInApp = true,
    this.showsDhikr = true,
    this.dhikrMinutes = 15,
    this.saysSalawat = true,
    this.salawatMinutes = 60,
    this.salawatRestsAtNight = true,
    this.remindsWird = true,
    this.teachesName = true,
    this.nameMinute = 10 * 60,
    this.theme = AppTheme.light,
  });

  factory Settings.fromJson(Map<String, dynamic> json) => Settings(
    place: json['place'] == null
        ? null
        : Place.fromJson(json['place'] as Map<String, dynamic>),
    method: Method.values.asNameMap()[json['method']],
    hanafi: json['hanafi'] as bool? ?? false,
    adjustments: (json['adjustments'] as List<dynamic>).cast<int>(),
    onboarded: json['onboarded'] as bool? ?? false,
    holdsPhone: json['holdsPhone'] as bool? ?? false,
    holdMinutes: json['holdMinutes'] as int? ?? 20,
    showsBar: json['showsBar'] as bool? ?? true,
    showsVerse: json['showsVerse'] as bool? ?? true,
    showsVerseInApp: json['showsVerseInApp'] as bool? ?? true,
    showsDhikr: json['showsDhikr'] as bool? ?? true,
    dhikrMinutes: json['dhikrMinutes'] as int? ?? 15,
    saysSalawat: json['saysSalawat'] as bool? ?? true,
    salawatMinutes: json['salawatMinutes'] as int? ?? 60,
    salawatRestsAtNight: json['salawatRestsAtNight'] as bool? ?? true,
    remindsWird: json['remindsWird'] as bool? ?? true,
    teachesName: json['teachesName'] as bool? ?? true,
    nameMinute: json['nameMinute'] as int? ?? 10 * 60,
    theme: AppTheme.values.asNameMap()[json['theme']] ?? AppTheme.light,
  );

  final Place? place;

  /// Null means "follow the country".
  final Method? method;
  final bool hanafi;

  /// Minutes added to each prayer, indexed by [Salah].
  final List<int> adjustments;
  final bool onboarded;

  /// Whether the prayer page holds the phone; otherwise the adhan is a
  /// notification.
  final bool holdsPhone;
  final int holdMinutes;

  /// The lasting notification with the time to and since a prayer.
  final bool showsBar;

  /// An ayah after every unlock.
  final bool showsVerse;

  /// And another each time the app is opened.
  final bool showsVerseInApp;

  /// A short dhikr on the screen, every [dhikrMinutes].
  final bool showsDhikr;

  /// 5 to 60.
  final int dhikrMinutes;

  /// The prayer upon the Prophet, spoken every [salawatMinutes].
  final bool saysSalawat;
  final int salawatMinutes;

  /// From 11 at night to 5 in the morning.
  final bool salawatRestsAtNight;

  /// Half an hour after Maghrib when the wird is unread, and when a friend in
  /// a session stops reading.
  final bool remindsWird;

  /// A Name of Allah to learn every day, at [nameMinute].
  final bool teachesName;

  /// Minute of the day.
  final int nameMinute;
  final AppTheme theme;

  Method get effectiveMethod =>
      method ?? Method.forCountry(place?.country ?? '');

  Settings copyWith({
    Place? place,
    Method? Function()? method,
    bool? hanafi,
    List<int>? adjustments,
    bool? onboarded,
    bool? holdsPhone,
    int? holdMinutes,
    bool? showsBar,
    bool? showsVerse,
    bool? showsVerseInApp,
    bool? showsDhikr,
    int? dhikrMinutes,
    bool? saysSalawat,
    int? salawatMinutes,
    bool? salawatRestsAtNight,
    bool? remindsWird,
    bool? teachesName,
    int? nameMinute,
    AppTheme? theme,
  }) => Settings(
    place: place ?? this.place,
    method: method == null ? this.method : method(),
    hanafi: hanafi ?? this.hanafi,
    adjustments: adjustments ?? this.adjustments,
    onboarded: onboarded ?? this.onboarded,
    holdsPhone: holdsPhone ?? this.holdsPhone,
    holdMinutes: holdMinutes ?? this.holdMinutes,
    showsBar: showsBar ?? this.showsBar,
    showsVerse: showsVerse ?? this.showsVerse,
    showsVerseInApp: showsVerseInApp ?? this.showsVerseInApp,
    showsDhikr: showsDhikr ?? this.showsDhikr,
    dhikrMinutes: dhikrMinutes ?? this.dhikrMinutes,
    saysSalawat: saysSalawat ?? this.saysSalawat,
    salawatMinutes: salawatMinutes ?? this.salawatMinutes,
    salawatRestsAtNight: salawatRestsAtNight ?? this.salawatRestsAtNight,
    remindsWird: remindsWird ?? this.remindsWird,
    teachesName: teachesName ?? this.teachesName,
    nameMinute: nameMinute ?? this.nameMinute,
    theme: theme ?? this.theme,
  );

  Map<String, dynamic> toJson() => {
    'place': place?.toJson(),
    'method': method?.name,
    'hanafi': hanafi,
    'adjustments': adjustments,
    'onboarded': onboarded,
    'holdsPhone': holdsPhone,
    'holdMinutes': holdMinutes,
    'showsBar': showsBar,
    'showsVerse': showsVerse,
    'showsVerseInApp': showsVerseInApp,
    'showsDhikr': showsDhikr,
    'dhikrMinutes': dhikrMinutes,
    'saysSalawat': saysSalawat,
    'salawatMinutes': salawatMinutes,
    'salawatRestsAtNight': salawatRestsAtNight,
    'remindsWird': remindsWird,
    'teachesName': teachesName,
    'nameMinute': nameMinute,
    'theme': theme.name,
  };
}
