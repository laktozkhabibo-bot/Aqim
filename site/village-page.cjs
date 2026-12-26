// Makes the village's page out of the river's: the same words and buttons, another land.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), P = path.join(__dirname, 'public');
let t = fs.readFileSync(path.join(P, 'index.html'), 'utf8');
const swap = (a, b) => { if (t.split(a).length !== 2) throw new Error(`not once: ${a}`); t = t.replace(a, () => b); };
// Both hadiths are copied from the app's own collection.
const all = JSON.stringify(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname, '../assets/data/hadith.json.gz')))));
const M = '[\u064b-\u0652\u0670]*', like = (s) => [...s].map((c) => (c === ' ' ? ' ' : c + M)).join('');
const marks = (s) => (s.match(/[\u064b-\u0652]/g) ?? []).length;
const quote = (from, to) => { // of all places it stands in, the one with its vowels written
  const found = [...all.matchAll(new RegExp(like(from) + '[^»"]*?' + like(to), 'g'))].map((m) => m[0].trim()).sort((a, b) => marks(b) - marks(a));
  if (!found.length || marks(found[0]) < 20) throw new Error(from);
  return found[0];
};
const walk = quote('من غدا إلى المسجد أو راح أعد', 'كلما غدا أو راح'), step = quote('وكل خطوة تمشيها إلى الصلاة', 'صدقة');
const quotes = [...t.matchAll(/<blockquote>.*?<\/blockquote>/gs)].map((m) => m[0]);
swap('class="waiting">', 'class="waiting" data-land="village">');
swap(quotes[0], `<blockquote><p>«${walk}»</p></blockquote>`);
swap(quotes[1], `<blockquote><p>«${step}»</p><footer>رواه البخاري ومسلم</footer></blockquote>`);
swap('خمس بوابات على النهر، وكل بوابة صلاة. انزل لتعبرها.', 'امشِ في القرية من الفجر حتى بزوغ الشمس. انزل لتبدأ.');
swap('aria-label="محطات النهر"', 'aria-label="محطات الطريق"');
swap('aria-label="صوت الماء"', 'aria-label="صوت الخطوات والريح"');
swap('<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 14c3-3 6 3 9 0s6 3 9 0"/>', '<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>');
swap('content="https://aqim.meysarasalem.workers.dev/img/share.jpg"', 'content="https://aqim.meysarasalem.workers.dev/img/share-qarya.jpg"');
fs.mkdirSync(path.join(P, 'qarya'), { recursive: true });
fs.writeFileSync(path.join(P, 'qarya/index.html'), t);
console.log(walk, '|', step);
