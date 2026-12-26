// Builds site/public/globe.js: the land as points on a sphere, and the cities
// whose adhans the globe follows.
// usage: node tool/prepare_globe.cjs   (needs world-atlas, topojson-client, d3-geo, tz-lookup)
// Land: Natural Earth (public domain). Cities: GeoNames (CC BY 4.0), from assets/data.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const from = (name) => require(require.resolve(name, { paths: [process.cwd(), process.env.MODULES || '.'] }));
const tz = from('tz-lookup');
const { geoContains } = from('d3-geo');
const root = path.join(__dirname, '..');

const POINTS = 36000;
const atlas = from('world-atlas/land-110m.json');
const land = from('topojson-client').feature(atlas, atlas.objects.land);
const bits = Buffer.alloc(POINTS / 8);
let count = 0;
for (let i = 0; i < POINTS; i++) {
  const y = 1 - (2 * i + 1) / POINTS;
  const lon = ((((i * 137.50776405003785) % 360) + 540) % 360) - 180, lat = (Math.asin(y) * 180) / Math.PI;
  if (geoContains(land, [lon, lat])) { bits[i >> 3] |= 1 << (i & 7); count++; }
}

const MUSLIM = new Set('SA EG AE KW QA BH OM YE JO PS SY LB IQ LY TN DZ MA MR SD SO DJ KM TR IR PK AF BD ID MY BN MV SN ML NE GM GN TD UZ TM TJ KG KZ AZ XK AL BA NG SL BF'.split(' '));
const MANY = { SA: 10, EG: 7, DZ: 7, MA: 7, TR: 8, IR: 7, PK: 7, ID: 13, NG: 6, SD: 6, LY: 5, IQ: 6, YE: 5, KZ: 6, IN: 14, CN: 9, RU: 12, US: 12, CA: 7, BR: 7, AU: 6, FR: 4, DE: 4, GB: 4, ZA: 4, ET: 3, TZ: 3, AR: 3, MX: 3 };
// English name in GeoNames, country, and the name as people say it.
const FIRST = [
  ['Makkah', 'SA', 'مكة المكرمة'], ['Madinah', 'SA', 'المدينة المنورة'], ['Jerusalem', 'IL', 'القدس'], ['Jeddah', 'SA', 'جدة'], ['Gaza', 'PS', 'غزة'],
  ['Amman', 'JO', 'عمّان'], ['Damascus', 'SY', 'دمشق'], ['Kuwait City', 'KW', 'مدينة الكويت'], ['Manama', 'BH', 'المنامة'], ['Rabat', 'MA', 'الرباط'],
  ['Mosul', 'IQ', 'الموصل'], ['Hargeysa', 'SO', 'هرجيسة'], ['Timbuktu', 'ML', 'تمبكتو'],
  ['Honolulu', 'US', 'هونولولو'], ['Reykjavik', 'IS', 'ريكيافيك'], ['Anchorage', 'US', 'أنكوريج'],
];
const SAID = { خرطوم: 'الخرطوم', منصورة: 'المنصورة', سويس: 'السويس', لاذقية: 'اللاذقية', بصرة: 'البصرة', 'ولاية الجلفة': 'الجلفة', 'الموصل الجديدة': 'الموصل' };
// The app's own choice of method for each country: lib/data/models.dart.
const METHOD = { SA: 'makkah', YE: 'makkah', EG: 'egypt', SD: 'egypt', SY: 'egypt', LB: 'egypt', PS: 'egypt', IL: 'egypt', LY: 'egypt', PK: 'karachi', IN: 'karachi', BD: 'karachi', AF: 'karachi', OM: 'karachi', AE: 'dubai', KW: 'kuwait', QA: 'qatar', BH: 'gulf', JO: 'jordan', MA: 'morocco', DZ: 'algeria', TN: 'tunisia', TR: 'turkiye', ID: 'indonesia', SG: 'singapore', MY: 'singapore', BN: 'singapore', US: 'america', CA: 'america', GB: 'moonsighting', IE: 'moonsighting', FR: 'france', PT: 'portugal', RU: 'russia', IR: 'tehran' };

const rad = Math.PI / 180;
const apart = (a, b) => 6371 * Math.acos(Math.min(1, Math.sin(a.lat * rad) * Math.sin(b.lat * rad) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((a.lon - b.lon) * rad)));
const clean = (s) => s.replace(/[\u064b-\u0650\u0652]/g, '').replace(/ٱ/g, 'ا').replace(/ی/g, 'ي').replace(/ک/g, 'ك');
const rows = zlib.gunzipSync(fs.readFileSync(path.join(root, 'assets/data/cities.tsv.gz'))).toString().split('\n\n')[1].split('\n').map((l) => l.split('\t'))
  .map(([name, english, country, lat, lon]) => ({ name: SAID[name] ?? clean(name), english, country, lat: +lat, lon: +lon }));
const cities = [], has = {};
const add = (c) => { cities.push(c); has[c.country] = (has[c.country] || 0) + 1; };
for (const [english, country, name] of FIRST) {
  const row = rows.find((r) => r.country === country && (r.english === english || r.english.startsWith(english)));
  if (!row) throw new Error(english);
  add({ ...row, name });
}
for (const row of rows) {
  if (row.country === 'IL' || !/^[\u0621-\u0651\- ]+$/.test(row.name) || cities.some((c) => c.name === row.name)) continue;
  if ((has[row.country] || 0) >= (MANY[row.country] || (MUSLIM.has(row.country) ? 4 : 2))) continue;
  if (cities.some((c) => apart(c, row) < (MUSLIM.has(row.country) ? 90 : 300))) continue;
  add(row);
}
const zones = [...new Set(cities.map((c) => tz(c.lat, c.lon)))], methods = [...new Set(cities.map((c) => METHOD[c.country] || 'league'))];
const out = {
  points: POINTS, land: bits.toString('base64'), zones, methods,
  cities: cities.map((c) => [c.name, +c.lat.toFixed(2), +c.lon.toFixed(2), zones.indexOf(tz(c.lat, c.lon)), methods.indexOf(METHOD[c.country] || 'league')]),
};
fs.writeFileSync(path.join(root, 'site/public/globe.js'), `const GLOBE=${JSON.stringify(out)};\n`);
console.log(count, 'land points,', cities.length, 'cities,', zones.length, 'zones', methods.join(' '));
