# أَقِمْ — Aqim

منبه صلاة لأندرويد: عند كل أذان تغطي صفحة كاملة الهاتف 20 دقيقة. معه المواقيت والقبلة وحديث كل يوم والمسبحة وسيد الاستغفار.

## Layout

| Path | What |
|---|---|
| `lib/core`, `lib/data` | Calculation, storage, places, hadith (Dart) |
| `lib/features` | Screens |
| `android/.../adhan` | Alarm, sound, overlay and lock page (Kotlin; runs without Flutter) |
| `tool/` | Scripts that rebuild the bundled data |

Dart computes 400 days of prayers on each launch and hands them to Kotlin, which arms one
`setAlarmClock` at a time. The lock page is drawn twice: an overlay above apps, and an activity
above the keyguard and above system Settings (which hides overlays).

## Build

```bash
flutter pub get
flutter test
flutter build apk --release
```

Release signing reads `android/key.properties` (`storeFile`, `storePassword`, `keyAlias`,
`keyPassword`). It is never committed. Without it the build is debug-signed and cannot update an
installed release.

## Sources

- Adhans: Wikimedia Commons; credits and licences are in `lib/data/adhans.dart`. One ships in the
  app, the rest download when the user picks them
- Hadith and explanations: HadeethEnc.com, Arabic v1.8.0, unmodified, sahih only. Check for
  newer versions at https://hadeethenc.com/en/check/ar/v1.8.0
- Towns: GeoNames, CC BY 4.0. Address search: © OpenStreetMap contributors
- Village photo: generated with Canva; `tool/prepare_sky.py PHOTO` cuts out its sky and makes the
  clouds in `assets/sky`
- Prayer times: `adhan_dart` (MIT). Fonts: Alexandria, Amiri (OFL 1.1)
