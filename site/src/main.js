import { World } from './world.js';
import { River, HOURS } from './river.js';
import { NameInSky } from './name.js';
import { Times } from './times.js';
import { PLACES } from './cities.js';
import { Sound } from './sound.js';
import SCALES from './scales.json';
import { Planet } from './planet.js';

const $ = (id) => document.getElementById(id), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(screen.width, innerWidth) < 860;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sound = Sound('river');

// ---- The world -----------------------------------------------------------------------
let fresh = 0; // until when a picture is still owed, for those who asked for no motion
const owe = () => { fresh = performance.now() + 1500; };
const world = World($('river'), {
  make: River, hours: HOURS, Name: NameInSky, small, calm, logo: AQIM.logo, names: AQIM.names, scales: SCALES,
  pages: [1, 2, 293, 294, 603, 604].map((p) => `/img/page-${p}.webp`),
  screens: ['times', 'quran', 'ayah', 'tasbih', 'qibla'].map((s) => `/img/${s}.webp`),
  onload: (k) => { $('fill').style.setProperty('--k', k); owe(); },
});
const plain = () => { root.classList.add('plain'); root.classList.remove('waiting'); };
if (world) world.onlost = plain; else plain();

const parts = [...document.querySelectorAll('.stop')], marks = [...document.querySelectorAll('#hours a')];
let spans = [], end = 0;
function measure() {
  const high = innerHeight, base = scrollY;
  spans = parts.map((s) => { const r = s.getBoundingClientRect(); return [r.top + base, r.bottom + base - high]; });
  end = $('more').getBoundingClientRect().top + base;
  const ring = $('ring').getBoundingClientRect(), scene = $('isha').firstElementChild.getBoundingClientRect();
  world?.nameAt(ring.left + ring.width / 2, ring.top - scene.top + ring.height / 2, ring.width / 2);
}
/** Where on the river the page now stands: 0 before the first gate, 6 at sunrise. */
function stand(y) {
  let i = 0;
  while (i < spans.length - 1 && y >= spans[i + 1][0]) i++;
  const [from, to] = spans[i];
  if (y <= to || i === spans.length - 1) return i + (clamp((y - from) / Math.max(1, to - from)) - (i ? 0.5 : 0)) * (i ? 0.07 : 0.041);
  const k = (y - to) / (spans[i + 1][0] - to), a = i + (i ? 0.035 : 0.041), b = i + 1 - 0.035;
  return a + (b - a) * (k * k * (3 - 2 * k) * 0.55 + k * 0.45);
}

let away = false, at = 0, before = 0, born = 0, slow = 0, seen = 0, shown = -1, ringT = 0;
function frame(stamp) {
  requestAnimationFrame(frame);
  if (document.hidden) { before = 0; return; }
  const dt = before ? Math.min(0.05, (stamp - before) / 1000) : 1 / 60, gap = stamp - before;
  before = stamp;
  born ||= stamp;
  const goal = stand(scrollY);
  at = calm ? Math.round(goal) : at + (goal - at) * (1 - Math.exp(-dt * 5.5));
  const covered = scrollY > end + innerHeight * 0.1 || !world || away;
  if (!covered && (!calm || stamp < fresh)) {
    if (sound.playing) { // the adhan goes out over the water in rings
      ringT -= dt;
      const l = sound.level();
      if (ringT < 0 && l > 0.08) { ringT = 0.42 - l * 0.2; world.call(l); }
    }
    world.frame(at, calm ? 12 : (stamp - born) / 1000 + 4, dt);
    if (stamp - born > 2500 && gap < 200) { // a phone that struggles gets fewer points, not fewer pictures
      slow = slow * 0.94 + gap * 0.06;
      if (++seen > 70 && slow > 27) { seen = 0; slow = 16; world.lighten(); }
    }
  }
  dress(goal);
}
function dress(goal) {
  const now = Math.round(calm ? goal : at);
  parts.forEach((p, i) => {
    const far = Math.abs((calm ? goal : at) - i), v = 1 - smooth(0.06, 0.34, far), box = p.firstElementChild;
    if (p.seen === v) return;
    p.seen = v;
    box.style.opacity = v;
    box.style.visibility = v ? 'visible' : 'hidden';
  });
  if (Math.abs(at - 4) < 0.5 && world) {
    const v = 1 - smooth(0.05, 0.25, Math.abs(at - 4));
    [...$('lamps').children].forEach((n, i) => { const p = world.lampAt(i); n.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-100%)`; n.style.opacity = v; });
  }
  $('lamps').style.visibility = Math.abs(at - 4) < 0.3 ? 'visible' : 'hidden';
  if (now !== shown) {
    shown = now;
    marks.forEach((m, i) => { if (i === now) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
    root.dataset.at = now;
  }
  root.classList.toggle('past', scrollY > end - innerHeight * 0.4);
}
addEventListener('scroll', owe, { passive: true });
addEventListener('resize', () => { measure(); world?.resize(); owe(); });
new ResizeObserver(measure).observe(document.body);
measure();
at = stand(scrollY);

// Every touch of the page moves the water under it.
{
  let last = null;
  addEventListener('pointermove', (e) => {
    if (!world) return;
    if (e.pointerType === 'mouse') world.aim(e.clientX, e.clientY);
    if (!last || Math.hypot(e.clientX - last[0], e.clientY - last[1]) > 14) { last = [e.clientX, e.clientY]; if (!calm) world.touch(...last, false); }
  }, { passive: true });
  addEventListener('pointerdown', (e) => {
    if (!world || e.target.closest('button,a,select,summary,dialog,#more')) return;
    if (world.touch(e.clientX, e.clientY, true)) sound.drop(true);
    owe();
  }, { passive: true });
}
marks.forEach((m, i) => m.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: i ? (spans[i][0] + spans[i][1]) / 2 : 0, behavior: calm ? 'auto' : 'smooth' });
}));
world?.step((foot, wild) => sound.step(foot, wild));
$('water').addEventListener('click', () => {
  sound.water(!sound.flows);
  $('water').setAttribute('aria-pressed', String(sound.flows));
});

// ---- The five prayers of your city -------------------------------------------------------
const PRAYERS = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'], CITIES = PLACES.cities;
const zone = PLACES.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone); // nothing is sent anywhere
let mine = Math.max(0, CITIES.findIndex((c) => c[3] === zone)), due = null;
const nameOf = (when, prayer, of = mine) => (prayer === 1 && new Date((when + CITIES[of][2] * 4) * 60000).getUTCDay() === 5 ? 'الجمعة' : PRAYERS[prayer]);
const clockOf = (when, of = mine) => new Date(when * 60000).toLocaleTimeString('ar-EG-u-nu-latn', { timeZone: PLACES.zones[CITIES[of][3]], hour: 'numeric', minute: '2-digit' });
function hoursOf(i, list) {
  const { next, today } = Times.around(CITIES[i], Date.now() / 60000);
  list.replaceChildren(...today.map((when, p) => {
    const li = document.createElement('li');
    li.textContent = nameOf(when, p, i);
    li.append(Object.assign(document.createElement('b'), { textContent: clockOf(when, i) }));
    if (Math.abs(when - next.at) < 1) li.className = 'on';
    return li;
  }));
}
function dues() {
  const { next } = Times.around(CITIES[mine], Date.now() / 60000);
  due = next;
  $('which').textContent = nameOf(next.at, next.prayer);
  hoursOf(mine, $('five'));
  signs();
}
let lettered = false;
function signs() {
  if (!lettered || !world) return;
  const { today } = Times.around(CITIES[mine], Date.now() / 60000);
  world.write(today.map((when, p) => [nameOf(when, p), clockOf(when)]));
  owe();
}
function choose(i) {
  mine = i;
  $('chosen').textContent = CITIES[i][0];
  const angle = Times.qibla(CITIES[i]);
  $('needle').style.transform = `rotate(${angle}deg)`;
  $('bearing').textContent = i === 0 ? 'أنت في مكة المكرمة، والكعبة أمامك' : `القبلة على ${Math.round(angle)} درجة من الشمال`;
  dues();
  tick();
}
function tick() {
  let left = Math.ceil(due.at * 60 - Date.now() / 1000);
  if (left <= 0) { dues(); left = Math.ceil(due.at * 60 - Date.now() / 1000); }
  const two = (n) => String(n).padStart(2, '0');
  $('clock').textContent = `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`;
}
choose(mine);

// ---- The Earth: turn it and touch your city ------------------------------------------------
{
  const box = $('planet'), found = $('found'), find = $('find'), bare = (s) => s.replace(/[\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const far = ([, lat, lon]) => { const R = Math.PI / 180, a = Math.sin(lat * R) * Math.sin(21.4225 * R) + Math.cos(lat * R) * Math.cos(21.4225 * R) * Math.cos((lon - 39.8262) * R); return Math.round(6371 * Math.acos(Math.min(1, a))); };
  let globe = null, over = mine;
  const touch = (i, close) => {
    over = i;
    $('there').textContent = CITIES[i][0];
    $('toward').textContent = i === 0 ? 'هنا الكعبة، قبلة المسلمين' : `القبلة على ${Math.round(Times.qibla(CITIES[i]))} درجة من الشمال، والكعبة على بُعد ${far(CITIES[i])} كم`;
    hoursOf(i, $('theirs'));
    $('settle').textContent = i === mine ? 'هذه مدينتي' : 'اختر هذه المدينة';
    globe?.select(i, close);
  };
  $('city').addEventListener('click', () => {
    box.showModal(); away = true;
    globe ??= Planet($('globe'), $('labels'), { cities: CITIES, small, calm, picked: (i) => touch(i) });
    find.value = ''; found.hidden = true;
    globe?.open(mine);
    touch(mine);
    if (!matchMedia('(hover:none)').matches) find.focus();
  });
  const list = () => {
    const q = bare(find.value.trim());
    const rank = (n) => (n === q || n === `ال${q}` ? 0 : n.startsWith(`ال${q}`) || n.startsWith(q) ? 1 : 2);
    const hits = q ? CITIES.map((c, i) => [bare(c[0]), i]).filter(([n]) => n.includes(q)).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).slice(0, 8) : [];
    found.hidden = !q;
    found.replaceChildren(...(hits.length ? hits.map(([, i]) => {
      const li = document.createElement('li'), b = Object.assign(document.createElement('button'), { type: 'button', textContent: CITIES[i][0] });
      b.addEventListener('click', () => { find.value = ''; found.hidden = true; touch(i, true); find.blur(); });
      li.append(b);
      return li;
    }) : [Object.assign(document.createElement('li'), { textContent: 'ليست في القائمة. المس أقرب مدينة إليك.' })]));
  };
  find.addEventListener('input', list);
  find.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); found.querySelector('button')?.click(); } });
  $('settle').addEventListener('click', () => { choose(over); box.close(); });
  $('land').addEventListener('click', () => box.close());
  $('closer').addEventListener('click', () => globe?.zoom(0.62));
  $('farther').addEventListener('click', () => globe?.zoom(1.6));
  box.addEventListener('close', () => { away = false; globe?.close(); owe(); });
}
for (const b of document.querySelectorAll('[data-how]')) b.addEventListener('click', () => { const d = $(`how-${b.dataset.how}`); d.showModal(); d.scrollTop = 0; });
for (const b of document.querySelectorAll('[data-close]')) b.addEventListener('click', () => b.closest('dialog').close());
for (const d of document.querySelectorAll('.how-it')) d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
setInterval(tick, 1000);
$('hear').addEventListener('click', () => sound.adhan((on) => { $('hear').textContent = on ? 'أوقف الأذان' : 'اسمع الأذان'; }));

// ---- The mushaf ---------------------------------------------------------------------------
const SPREADS = ['الفاتحة وأول البقرة', 'آخر الإسراء وأول الكهف', 'من الكافرون إلى الناس'], PAGES = [1, 2, 293, 294, 603, 604];
let open = 0, single = 0;
function leafTo(to) {
  if (to < 0 || to > 2) return;
  if (world && !world.turn(to)) return;
  open = to;
  $('where').textContent = SPREADS[open];
  $('before').disabled = open === 0;
  $('after').disabled = open === 2;
  owe();
}
$('before').addEventListener('click', () => leafTo(open - 1));
$('after').addEventListener('click', () => leafTo(open + 1));
$('before').disabled = true;
const reader = $('reader');
function read(p) {
  single = clamp(p, 0, 5);
  $('sheet').src = `/img/page-${PAGES[single]}.webp`;
  $('sheet').alt = `الصفحة ${PAGES[single]} من مصحف التطبيق`;
  $('word').hidden = PAGES[single] !== 293;
  $('sense').hidden = true;
  $('word').setAttribute('aria-expanded', 'false');
  $('prev').disabled = single === 0;
  $('next').disabled = single === 5;
}
$('enlarge').addEventListener('click', () => { read(open * 2); reader.showModal(); });
$('prev').addEventListener('click', () => read(single - 1));
$('next').addEventListener('click', () => read(single + 1));
$('shut').addEventListener('click', () => reader.close());
reader.addEventListener('click', (e) => { if (e.target === reader) reader.close(); });
$('word').addEventListener('click', () => { $('sense').hidden = !$('sense').hidden; $('word').setAttribute('aria-expanded', String(!$('sense').hidden)); });

// ---- The masbaha ---------------------------------------------------------------------------
const said = AQIM.adhkar.map(() => 0);
let group = 2;
const often = (n) => (n === 1 ? 'مرة' : n === 2 ? 'مرتان' : n <= 10 ? 'مرات' : 'مرة');
function counted() {
  const times = AQIM.adhkar[group][4], left = times - said[group];
  $('rest').textContent = left || '✓';
  $('tell').textContent = left ? (left === times ? `${often(left)}، المس لتعدّ` : 'بقي') : 'تقبّل الله';
  $('bead').setAttribute('aria-label', left ? `سبّح، بقي ${left}` : 'تمّ، ابدأ من جديد');
}
function showDhikr(i) {
  group = i;
  const [, , , text, , note] = AQIM.adhkar[i];
  $('text').textContent = text;
  $('text').classList.toggle('long', text.length > 90);
  $('note').textContent = note;
  $('door').value = i;
  counted();
}
$('door').append(...AQIM.adhkar.map(([, title], i) => new Option(title, i)));
$('door').addEventListener('change', () => showDhikr(+$('door').value));
$('bead').addEventListener('click', () => {
  said[group] = (said[group] + 1) % (AQIM.adhkar[group][4] + 1);
  navigator.vibrate?.(said[group] === AQIM.adhkar[group][4] ? 60 : 12);
  world?.count();
  counted();
  owe();
});
showDhikr(2);

// ---- Friends ----------------------------------------------------------------------------------
const SAY = [
  { to: 'خالد', text: 'كم بقي لك من وردك؟', by: 'خالد', back: 'صفحتان، سأتمّهما الآن إن شاء الله', then: 'أتممته والحمد لله', ends: true },
  { to: 'أحمد', text: 'بارك الله فيك', by: 'أحمد', back: 'وفيك بارك الله' },
  { to: 'الجميع', text: 'نبدأ سورة الكهف معًا يوم الجمعة؟', by: 'أحمد', back: 'نعم، بعد الفجر إن شاء الله' },
];
const talk = $('talk');
const bubble = (kind, ...inside) => {
  const p = document.createElement('p');
  p.className = kind;
  p.append(...inside);
  talk.append(p);
  while (talk.children.length > 3) talk.firstElementChild.remove();
  return p;
};
const tag = (name, text) => Object.assign(document.createElement(name), { textContent: text });
const says = SAY.map((line) => {
  const b = tag('button', `@${line.to} ${line.text}`);
  b.type = 'button';
  b.addEventListener('click', async () => {
    says.forEach((s) => { s.disabled = true; });
    line.used = true;
    bubble('me', tag('em', `@${line.to}`), ` ${line.text}`);
    for (const text of [line.back, line.then].filter(Boolean)) {
      await wait(600);
      const typing = bubble('in dots', '...');
      await wait(1100);
      typing.remove();
      bubble('in', tag('b', line.by), text);
    }
    if (line.ends) { world?.light(2, 1.1); $('khalid').classList.add('on'); setTimeout(() => world?.everyLamp(), 700); owe(); }
    says.forEach((s, i) => { s.hidden = !!SAY[i].used; s.disabled = false; });
  });
  return b;
});
$('say').append(...says);

// ---- The Names -----------------------------------------------------------------------------------
let nameNow = 0;
const inked = document.fonts ? document.fonts.load('40px Names', AQIM.names[0][0]).catch(() => {}) : Promise.resolve(), pen = document.createElement('canvas').getContext('2d');
/** A Name drawn to fill its circle. */
function seal(glyph) {
  pen.font = '100px Names';
  const m = pen.measureText(glyph), [l, r, a, d] = [m.actualBoundingBoxLeft, m.actualBoundingBoxRight, m.actualBoundingBoxAscent, m.actualBoundingBoxDescent], k = 80 / Math.hypot(l + r, a + d);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><text font-family="Names" font-size="${(100 * k).toFixed(2)}" x="${(50 + ((l - r) / 2) * k).toFixed(2)}" y="${(50 + ((a - d) / 2) * k).toFixed(2)}" direction="ltr">${glyph}</text></svg>`;
}
function showName(i) {
  nameNow = (i + AQIM.names.length) % AQIM.names.length;
  const [, name, brief] = AQIM.names[nameNow];
  $('name').textContent = name;
  $('brief').textContent = brief;
  $('brief').classList.toggle('long', brief.length > 170);
  world?.choose(nameNow);
  if (!world) inked.then(() => { $('ring').innerHTML = seal(AQIM.names[nameNow][0]); });
  owe();
}
showName(0);
$('earlier').addEventListener('click', () => showName(nameNow - 1));
$('later').addEventListener('click', () => showName(nameNow + 1));
{
  const sky = $('sky');
  let from = null;
  sky.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; });
  sky.addEventListener('pointerup', (e) => {
    if (!from) return;
    const by = e.clientX - from[0], up = e.clientY - from[1];
    from = null;
    if (Math.abs(by) > 40 && Math.abs(by) > Math.abs(up)) showName(nameNow + (by > 0 ? 1 : -1));
    else if (Math.abs(by) + Math.abs(up) < 12) showName(nameNow + 1);
  });
  // All of them, each in its circle with its meaning beneath.
  $('all').addEventListener('click', async () => {
    const grid = $('grid');
    if (!grid.children.length) {
      await inked;
      const tag1 = (n, c) => Object.assign(document.createElement(n), { textContent: c });
      grid.append(...AQIM.names.map(([glyph, name, brief], i) => {
        const li = document.createElement('li'), b = document.createElement('button'), ring = document.createElement('i');
        ring.innerHTML = seal(glyph);
        b.type = 'button';
        b.append(ring, tag1('b', name), tag1('span', brief));
        b.addEventListener('click', () => { $('names').close(); showName(i); });
        li.append(b);
        return li;
      }));
    }
    $('names').showModal(); away = true;
    grid.children[nameNow].scrollIntoView({ block: 'center' });
  });
  $('names').addEventListener('close', () => { away = false; owe(); });
}

// ---- Begin ------------------------------------------------------------------------------------------
if (world) {
  requestAnimationFrame(frame);
  const letters = document.fonts ? Promise.all([document.fonts.load('40px Ruqaa', 'الظهر'), document.fonts.load('600 40px Alexandria', 'ص م 12:34'), document.fonts.load('40px Names', AQIM.names[0][0])]).catch(() => {}) : Promise.resolve();
  world.ready.then(async () => {
    await Promise.race([letters, wait(4000)]);
    lettered = true;
    signs();
    world.letters();
    measure();
    owe();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    root.classList.remove('waiting');
    for (const i of [1, 2, 3, 4, 5]) await world.ask(i).then(owe);
    await world.rest();
    owe();
  });
  setTimeout(() => root.classList.remove('waiting'), 15000);
} else {
  addEventListener('scroll', () => requestAnimationFrame(() => { at = stand(scrollY); dress(at); }), { passive: true });
  dress(at);
}
if (location.hash === '#debug') window.aqim = { world, go: (t) => { at = t; } };
