// Prayer times as the app works them out (lib/data/prayer_calculator.dart), for
// every city of the list. Times are minutes since the epoch.
import { PLACES } from './cities.js';

export const Times = (() => {
  const RAD = Math.PI / 180;
  // Fajr angle, isha angle or [minutes after maghrib], then what each authority
  // adds to dhuhr, asr and maghrib.
  const METHODS = {
    makkah: [18.5, [90]], egypt: [19.5, 17.5, 1], league: [18, 17, 1], karachi: [18, 18, 1], dubai: [18.2, 18.2, 3, 3, 3],
    kuwait: [18, 17.5], qatar: [18, [90]], gulf: [19.5, [90]], jordan: [18, 18, 0, 0, 5], morocco: [19, 17, 5, 0, 5],
    algeria: [18, 17], tunisia: [18, 18], turkiye: [18, 17, 5, 4, 7], indonesia: [20, 18, 1], singapore: [20, 18, 1],
    america: [15, 15, 1], moonsighting: [18, 18, 5, 0, 3], france: [12, 12], portugal: [18, [77], 0, 0, 3], russia: [16, 15],
    tehran: [17.7, 14],
  };

  /** Where the sun stands overhead at [minute]: [lat, lon] in degrees. */
  function sun(minute) {
    const d = minute / 1440 - 10957.5; // days since noon, 1 January 2000
    const g = (357.529 + 0.98560028 * d) * RAD, q = 280.459 + 0.98564736 * d;
    const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = (23.439 - 0.00000036 * d) * RAD;
    const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / RAD;
    const behind = ((((q - ra) % 360) + 540) % 360) - 180; // the equation of time, in degrees
    const lon = -(((minute % 1440) + 1440) % 1440) / 4 + 180 - behind;
    return [Math.asin(Math.sin(e) * Math.sin(l)) / RAD, ((((lon + 180) % 360) + 360) % 360) - 180];
  }

  // The Moonsighting Committee bounds twilight by season instead of by angle.
  function season(lat, day, [a, b, c, d]) {
    const k = Math.abs(lat) / 55, at = [75 + a * k, 75 + b * k, 75 + c * k, 75 + d * k];
    const [w, x, y, z] = at;
    if (day < 91) return w + ((x - w) / 91) * day;
    if (day < 137) return x + ((y - x) / 46) * (day - 91);
    if (day < 183) return y + ((z - y) / 46) * (day - 137);
    if (day < 229) return z + ((y - z) / 46) * (day - 183);
    if (day < 275) return y + ((x - y) / 46) * (day - 229);
    return x + ((w - x) / 91) * (day - 275);
  }

  /** Fajr, dhuhr, asr, maghrib and isha of the city's calendar day [day] (days since the epoch). */
  function dayAt([, latitude, lon, , way], day) {
    const lat = Math.max(-64, Math.min(64, latitude)), name = PLACES.methods[way];
    const [fajrAngle, isha, plusDhuhr = 0, plusAsr = 0, plusMaghrib = 0] = METHODS[name];
    let noon = day * 1440 + 720 - lon * 4;
    for (let i = 0; i < 2; i++) noon += ((((lon - sun(noon)[1]) * -4 + 720) % 1440) + 1440) % 1440 - 720;
    /** When the sun stands [height] degrees high, before or after noon. */
    const at = (height, side) => {
      let t = noon + side * 360;
      for (let i = 0; i < 4; i++) {
        const [dec, over] = sun(t);
        const c = (Math.sin(height * RAD) - Math.sin(lat * RAD) * Math.sin(dec * RAD)) / (Math.cos(lat * RAD) * Math.cos(dec * RAD));
        if (Math.abs(c) > 1) return NaN;
        const now = ((((lon - over) % 360) + 540) % 360) - 180;
        t += (side * Math.acos(c) / RAD - now) * 4;
      }
      return t;
    };
    const rise = at(-0.833, -1), set = at(-0.833, 1);
    const shade = Math.abs(lat - sun(noon + 180)[0]);
    const asr = at(Math.atan(1 / (1 + Math.tan(shade * RAD))) / RAD, 1);
    const night = rise + 1440 - set;
    let fajr = at(-fajrAngle, -1), late = Array.isArray(isha) ? set + isha[0] : at(-isha, 1);
    if (name === 'moonsighting') {
      const year = new Date(day * 864e5), n = Math.floor((year - Date.UTC(year.getUTCFullYear(), 0, 0)) / 864e5);
      const leap = new Date(Date.UTC(year.getUTCFullYear(), 1, 29)).getUTCMonth() === 1 ? 366 : 365;
      const since = lat >= 0 ? (n + 10) % leap : (n - (leap === 366 ? 173 : 172) + leap) % leap;
      // From 55 degrees on, a seventh of the night stands in for the angle.
      if (lat >= 55) [fajr, late] = [rise - night / 7, set + night / 7];
      const early = rise - season(lat, since, [28.65, 19.44, 32.74, 48.1]);
      const after = set + season(lat, since, [25.6, 2.05, -9.21, 6.14]);
      if (!(fajr > early)) fajr = early;
      if (!(late < after)) late = after;
    } else {
      // Far north the twilight can last all night: the angle rule bounds it there.
      const bound = (angle) => (Math.abs(latitude) > 48 ? angle / 60 : 0.5) * night;
      if (!(fajr > rise - bound(fajrAngle))) fajr = rise - bound(fajrAngle);
      if (!Array.isArray(isha) && !(late < set + bound(isha))) late = set + bound(isha);
    }
    if (name === 'tehran') {
      const dusk = at(-4.5, 1);
      if (dusk > set && late > dusk) return [fajr, noon + plusDhuhr, asr + plusAsr, dusk, late];
    }
    return [fajr, noon + plusDhuhr, asr + plusAsr, set + plusMaghrib, late];
  }

  /** The adhan last called in the city by [minute], and the next one. */
  function around(city, minute) {
    const today = Math.floor((minute + city[2] * 4) / 1440), all = [];
    for (const day of [today - 1, today, today + 1]) dayAt(city, day).forEach((at, prayer) => all.push({ at, prayer }));
    const next = all.findIndex((p) => p.at > minute);
    return { last: all[next - 1], next: all[next], today: dayAt(city, today) };
  }

  /** The bearing to Makkah, in degrees from north. */
  function qibla([, lat, lon]) {
    const [a, b, d] = [lat * RAD, 21.4225241 * RAD, (39.8261818 - lon) * RAD];
    return (Math.atan2(Math.sin(d), Math.cos(a) * Math.tan(b) - Math.sin(a) * Math.cos(d)) / RAD + 360) % 360;
  }

  return { sun, dayAt, around, qibla };
})();
