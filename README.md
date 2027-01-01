# أَقِمْ — Aqim

منبه صلاة ومصحف لأندرويد وويندوز: أذان عند كل صلاة، والمصحف كاملًا مكتوبًا ومتلوًّا مع ورد يومي وجلسات مع الأصحاب، والمواقيت والقبلة وحديث كل يوم والمسبحة والأذكار وأسماء الله الحسنى.

## Layout

| Path | What |
|---|---|
| `lib/core`, `lib/data` | Calculation, storage, places, hadith (Dart) |
| `lib/features` | Screens |
| `android/.../adhan` | Alarm, sound, overlay and lock page (Kotlin; runs without Flutter) |
| `android/.../day` | Prayer bar, the ayah after each unlock, the passing dhikr, the spoken salawat, and the daily reminders |
| `windows/runner/desktop.cpp`, `lib/data/windows_system.dart` | On a computer: the icon beside the clock, starting with Windows, and the adhan while the app runs |
| `server/` | Wird sessions: a Cloudflare Worker with one Durable Object per session |
| `tool/` | Scripts that rebuild the bundled data |

Dart computes 400 days of prayers on each launch and hands them to Kotlin, which arms one
`setAlarmClock` at a time. The lock page is drawn twice: an overlay above apps, and an activity
above the keyguard and above system Settings (which hides overlays).

## Mushaf fonts

`assets/quran/fonts/*.ttf` is not in the repository: the fonts are © King Fahd Glorious Quran
Printing Complex and may not be redistributed here. Rebuild them before building the app with
`tool/prepare_quran.py` (its header says where the inputs come from).

## Recitation

Phones fetch the recitations they want. The Windows version comes with one inside, `assets/recitation/*.ogg`,
which is not in the repository: 250 MB of sound. Rebuild it with
`python3 -I tool/prepare_recitation.py FOLDER` (needs ffmpeg). The folder must exist, even empty, for any build.

## Windows

`.github/workflows/windows.yml` builds the program and tries it on a real Windows. With its artifact unpacked,
`tool/pack_windows.sh RELEASE_FOLDER VERSION` adds the fonts and the recitation, and makes the installer.

## Sessions server

```bash
node --test server/test/room.test.mjs   # needs miniflare 4
cd server && npx wrangler deploy
```

Reports of members and messages go to the D1 database `aqim-reports` (`server/reports.sql`). Setting a row's
`action` to `delete`, `remove` or `close` has the server do it within ten minutes.

The app's address for it is in `lib/data/majlis_api.dart`.

## Build

```bash
flutter pub get
flutter test
flutter build apk --release
AQIM_STORE=1 flutter build appbundle --release   # for Google Play
```

Release signing reads `android/key.properties` (`storeFile`, `storePassword`, `keyAlias`,
`keyPassword`). It is never committed. Without it the build is debug-signed and cannot update an
installed release.

## Sources

- Website: `/` is the calm home page: one window from dawn to night, with the app on a phone on its sill. Its room is
  rendered in Blender for each hour by `tool/window/` (`scene.py`, then `develop.py`) and joined to a live sky by
  `site/src/window.js` and `hadi.js`. Kept beside it, unlinked: `/nahr/`, a river with five gates (`main.js`), and
  `/qarya/`, a village walked from dawn to sunrise (`qarya.js`), both with three.js (MIT).
  `npm install && npm run build` in `site/` bundles the sources into `site/public/`.
  The three friends in the village are figures from Microsoft Rocketbox (MIT), prepared by `tool/people/`, and their
  voices are synthetic (Supertonic 3, OpenRAIL-M). The village's heading letters are drawn by `tool/aqim_font.py`.
  Skies, ground and clay from Poly Haven (CC0). The gate and its light come from `tool/river/`; the village is built and
  its light baked in Blender by `tool/village/` (`build.py`, `light.py` for each hour, `develop.py`, `tiles.py`).
  Cities from GeoNames (CC BY 4.0) through `tool/prepare_cities.cjs`; the Earth from NASA Blue Marble and Black Marble.
  Fonts Aref Ruqaa, Alexandria and Amiri (OFL 1.1), cut by `tool/prepare_site.py`, which also gathers the Names,
  the adhkar and the mushaf words from the app's data. Credits are served at `/credits.txt`
- Adhan: Sheikh al-Albani, the only one in the app; the user may add their own
- Recitations: mp3quran.net. Maher al-Muaiqly's mushaf ships in the app; the others are downloaded by
  the user (`tool/prepare_reciters.py` makes the list)
- Hadith and explanations: HadeethEnc.com, Arabic v1.8.0, unmodified, sahih only. Check for
  newer versions at https://hadeethenc.com/en/check/ar/v1.8.0
- Towns: GeoNames, CC BY 4.0. Address search: © OpenStreetMap contributors
- Village photo: generated with Canva; `tool/prepare_sky.py PHOTO` cuts out its sky and makes the
  clouds in `assets/sky`
- Mushaf: Madinah mushaf, 1441H edition, Hafs. Page data from `quran-qcf4` and `quran_library`,
  checked against each other ayah by ayah
- Red words: `tool/red_words.txt`, made by `tool/red_words.py`
- Word meanings: السراج في بيان غريب القرآن and الميسر في غريب القرآن. Tafsir: التفسير الميسر.
  Occasions of revelation: صحيح أسباب النزول, Ibrahim al-Ali (`tool/prepare_meanings.py`)
- Names of Allah: Ibn Uthaymin's list in القواعد المثلى, explained from as-Sa'di, al-Muyassar and
  HadeethEnc (`tool/names.txt`, `tool/prepare_names.py`), and at length from al-Qahtani's شرح أسماء الله
  الحسنى, with Nawal al-Eid's موسوعة and as-Sa'di's تفسير أسماء الله الحسنى where it is brief
  (`tool/names_explained.py`)
- Names' calligraphy: traced from Thuluth panels supplied by the app's owner (calligrapher unknown),
  with 29 Names assembled from the same letters (`tool/prepare_names_font.py`)
- Salawat recording: supplied by the app's owner (`res/raw/salawat.ogg`)
- Short dhikr: cut from hadiths already in the app (`tool/prepare_adhkar.py`)
- Adhkar: حصن المسلم and الدعاء من الكتاب والسنة, Sa'id al-Qahtani, with their sources, and HadeethEnc;
  ayahs are printed from the app's mushaf (`tool/azkar.txt`, `tool/prepare_azkar.py`). The books are read
  from al-Maktaba al-Shamela, shamela.ws (`tool/shamela.py`)
- Icons: Phosphor 2.1.1 (MIT), with seventeen drawn for the app (`tool/prepare_icons.py`)
- Prayer times: `adhan_dart` (MIT). Fonts: Alexandria, Amiri (OFL 1.1)
