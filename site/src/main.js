import { World } from './world.js';
import { Times } from './times.js';
import { PLACES } from './cities.js';
import { Sound } from './sound.js';
import SCALES from './scales.json';

const $ = (id) => document.getElementById(id), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(screen.width, innerWidth) < 860;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sound = Sound();

// ---- The world -----------------------------------------------------------------------
let fresh = 0; // until when a picture is still owed, for those who asked for no motion
const owe = () => { fresh = performance.now() + 1500; };
const world = World($('river'), {
  small, calm, logo: AQIM.logo, names: AQIM.names, scales: SCALES,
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
  const low = document.querySelector('.low'), scene = low.parentElement;
  world?.clear(low.getBoundingClientRect().top - scene.getBoundingClientRect().top);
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

let at = 0, before = 0, born = 0, slow = 0, seen = 0, shown = -1, ringT = 0;
function frame(stamp) {
  requestAnimationFrame(frame);
  if (document.hidden) { before = 0; return; }
  const dt = before ? Math.min(0.05, (stamp - before) / 1000) : 1 / 60, gap = stamp - before;
  before = stamp;
  born ||= stamp;
  const goal = stand(scrollY);
  at = calm ? Math.round(goal) : at + (goal - at) * (1 - Math.exp(-dt * 5.5));
  const covered = scrollY > end + innerHeight * 0.1 || !world;
  if (!covered && (!calm || stamp < fresh)) {
    if (sound.playing) { // the adhan goes out over the water in rings
      ringT -= dt;
      const l = sound.level();
      if (ringT < 0 && l > 0.08) { ringT = 0.42 - l * 0.2; const z = world.z - 15; world.drop(0, z, 0.9, 0.25 + l * 0.9); }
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
$('water').addEventListener('click', () => {
  sound.water(!sound.flows);
  $('water').setAttribute('aria-pressed', String(sound.flows));
});

// ---- The five prayers of your city -------------------------------------------------------
const PRAYERS = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'], CITIES = PLACES.cities;
const zone = PLACES.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone); // nothing is sent anywhere
let mine = Math.max(0, CITIES.findIndex((c) => c[3] === zone)), due = null;
const nameOf = (when, prayer) => (prayer === 1 && new Date((when + CITIES[mine][2] * 4) * 60000).getUTCDay() === 5 ? 'الجمعة' : PRAYERS[prayer]);
const clockOf = (when) => new Date(when * 60000).toLocaleTimeString('ar-EG-u-nu-latn', { timeZone: PLACES.zones[CITIES[mine][3]], hour: 'numeric', minute: '2-digit' });
const picker = $('city');
picker.append(...CITIES.map(([name], i) => new Option(name, i)).sort((a, b) => a.text.localeCompare(b.text, 'ar')));
function dues() {
  const { next, today } = Times.around(CITIES[mine], Date.now() / 60000);
  due = next;
  $('which').textContent = nameOf(next.at, next.prayer);
  $('five').replaceChildren(...today.map((when, p) => {
    const li = document.createElement('li');
    li.textContent = nameOf(when, p);
    li.append(Object.assign(document.createElement('b'), { textContent: clockOf(when) }));
    if (Math.abs(when - next.at) < 1) li.className = 'on';
    return li;
  }));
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
  picker.value = i;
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
picker.addEventListener('change', () => choose(+picker.value));
choose(mine);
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
function showName(i) {
  nameNow = (i + AQIM.names.length) % AQIM.names.length;
  const [, name, brief] = AQIM.names[nameNow];
  $('name').textContent = name;
  $('brief').textContent = brief;
  $('count').textContent = `${nameNow + 1} من ${AQIM.names.length}`;
  world?.choose(nameNow);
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
    if (Math.abs(by) > 40 && Math.abs(by) > Math.abs(up)) return showName(nameNow + (by > 0 ? 3 : -3));
    const hit = Math.abs(by) + Math.abs(up) < 12 && world ? world.pickName(e.clientX, e.clientY) : -1;
    if (hit >= 0) showName(hit);
  });
}

// ---- Begin ------------------------------------------------------------------------------------------
if (world) {
  requestAnimationFrame(frame);
  const letters = document.fonts ? Promise.all([document.fonts.load('40px Kufi', 'الظهر'), document.fonts.load('600 40px Alexandria', 'ص م 12:34'), document.fonts.load('40px Names', AQIM.names[0][0])]).catch(() => {}) : Promise.resolve();
  world.ready.then(async () => {
    await Promise.race([letters, wait(4000)]);
    lettered = true;
    signs();
    world.names();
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
