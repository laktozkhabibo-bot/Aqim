import { World } from './world.js';
import { Village, HOURS, STOPS, LAST } from './village.js';
import { NameOnWall } from './wall.js';
import { Walker } from './walker.js';
import { Skies } from './skies.js';
import { Times } from './times.js';
import { PLACES } from './cities.js';
import { Sound } from './sound.js';
import LIGHTS from './lights.json';

const $ = (id) => document.getElementById(id), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(screen.width, innerWidth) < 860;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const sound = Sound('village'), walker = Walker(STOPS, { calm, far: LAST });

// ---- The world -----------------------------------------------------------------------
let fresh = 0; // until when a picture is still owed, for those who asked for no motion
const owe = () => { fresh = performance.now() + 1500; };
const world = World($('river'), {
  make: Village, hours: HOURS, Name: NameOnWall, village: true, small, calm, logo: AQIM.logo, names: AQIM.names, scales: LIGHTS,
  pages: [1, 2, 293, 294, 603, 604].map((p) => `/img/page-${p}.webp`),
  onload: (k) => { $('fill').style.setProperty('--k', k); owe(); },
});
const plain = () => { root.classList.add('plain'); root.classList.remove('waiting'); };
if (world) world.onlost = plain; else plain();

const parts = [...document.querySelectorAll('.stop')], marks = [...document.querySelectorAll('#hours a')], roads = [...document.querySelectorAll('#road a')], heads = [...document.querySelectorAll('#heads p')];
let spans = [], end = 0;
function measure() {
  spans = parts.map((s) => { const r = s.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; });
  end = $('more').getBoundingClientRect().top + scrollY;
}
/** The stop the page has been scrolled to. */
const wanted = () => { const y = scrollY + innerHeight * 0.5; let i = 0; while (i < spans.length - 1 && y >= spans[i][1]) i++; return i; };
const walkTo = (i, now) => scrollTo({ top: i ? spans[i][0] + 2 : 0, behavior: calm || now ? 'auto' : 'smooth' });

let warp = 1, away = false, before = 0, born = 0, slow = 0, seen = 0, shown = -1;
function frame(stamp) {
  requestAnimationFrame(frame);
  if (document.hidden) { before = 0; return; }
  const dt = (before ? Math.min(0.05, (stamp - before) / 1000) : 1 / 60) * warp, gap = stamp - before;
  before = stamp; born ||= stamp;
  walker.go(wanted());
  if (!away) walker.tick(dt);
  const covered = scrollY > end + innerHeight * 0.1 || !world || away;
  if (!covered && (!calm || stamp < fresh)) {
    world.frame(walker, calm ? 12 : (stamp - born) / 1000 + 4, dt);
    if (stamp - born > 2500 && gap < 200) { // a phone that struggles gets fewer points, not fewer pictures
      slow = slow * 0.94 + gap * 0.06;
      if (++seen > 70 && slow > 27) { seen = 0; slow = 16; world.lighten(); }
    }
  }
  dress();
}
function dress() {
  const now = walker.stop;
  parts.forEach((p, i) => {
    const v = i === now ? walker.words : 0, box = p.firstElementChild;
    if (p.seen === v) return;
    p.seen = v; box.style.opacity = v; box.style.visibility = v > 0.02 ? 'visible' : 'hidden';
    box.style.translate = v < 1 && v > 0 ? `0 ${(1 - v) * 14}px` : 'none';
  });
  if (now !== shown) {
    if (shown === 4) hush();
    shown = now; root.dataset.at = now;
    marks.forEach((m, i) => { if (i === now) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
  }
  if (world) {
    if (now === 4 && walker.words > 0.6) { if (!met && world.settled()) meet(); talkNow(); }
    if (now === LAST) roads.forEach((a, i) => { const p = world.seen(i + 1); a.style.transform = `translate(${p.x}px,${p.y}px)`; a.classList.toggle('on', p.on && walker.words > 0); });
  }
  $('road').style.visibility = now === LAST ? 'visible' : 'hidden';
  $('heads').style.visibility = now === 4 && walker.words > 0.3 ? 'visible' : 'hidden';
  root.classList.toggle('past', scrollY > end - innerHeight * 0.4);
}
addEventListener('scroll', owe, { passive: true });
addEventListener('resize', () => { measure(); world?.resize(); owe(); });
new ResizeObserver(measure).observe(document.body);
measure();
walker.jump(wanted());
addEventListener('pointermove', (e) => { if (world && e.pointerType === 'mouse') world.aim(e.clientX, e.clientY); }, { passive: true });
[...marks.map((m, i) => [m, i]), ...roads.map((a, i) => [a, i + 1])].forEach(([m, i]) => m.addEventListener('click', (e) => { e.preventDefault(); walkTo(i); }));
world?.step((foot, wild) => sound.step(foot, wild));
$('water').addEventListener('click', () => { sound.water(!sound.flows); $('water').setAttribute('aria-pressed', String(sound.flows)); });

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
  return next;
}
function dues() { due = hoursOf(mine, $('five')); $('which').textContent = nameOf(due.at, due.prayer); }
const toward = (i) => (i === 0 ? 'أنت في مكة المكرمة، والكعبة أمامك' : `القبلة على ${Math.round(Times.qibla(CITIES[i]))} درجة من الشمال`);
function choose(i) {
  mine = i;
  $('chosen').textContent = CITIES[i][0];
  $('needle').style.transform = `rotate(${Times.qibla(CITIES[i])}deg)`;
  $('bearing').textContent = toward(i);
  dues(); tick();
}
function tick() {
  let left = Math.ceil(due.at * 60 - Date.now() / 1000);
  if (left <= 0) { dues(); left = Math.ceil(due.at * 60 - Date.now() / 1000); }
  const two = (n) => String(n).padStart(2, '0');
  $('clock').textContent = `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`;
}
choose(mine);
setInterval(tick, 1000);
$('hear').addEventListener('click', () => sound.adhan((on) => { $('hear').textContent = on ? 'أوقف الأذان' : 'اسمع الأذان'; }));
const skies = Skies($('skies'), { cities: CITIES, calm, hoursOf, nameOf, clockOf, toward, picked: (i) => { choose(i); $('skies').close(); } });
$('city').addEventListener('click', () => { away = true; skies.open(mine); });
$('skies').addEventListener('close', () => { away = false; owe(); });
for (const b of document.querySelectorAll('[data-how]')) b.addEventListener('click', () => { const d = $(`how-${b.dataset.how}`); d.showModal(); d.scrollTop = 0; });
for (const b of document.querySelectorAll('[data-close]')) b.addEventListener('click', () => b.closest('dialog').close());
for (const d of document.querySelectorAll('.how-it')) d.addEventListener('click', (e) => { if (e.target === d) d.close(); });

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
  world?.count(); counted(); owe();
});
showDhikr(2);

// ---- Friends: they ask, you answer ---------------------------------------------------------------
const FRIENDS = ['أحمد', 'خالد', 'عمر'];
const LINES = { // who, the words as written above them, and how long they last without sound
  salam: [0, 'السلام عليكم ورحمة الله. حيّاك الله، اجلس معنا.', 5], wird: [1, 'هل أتممتَ وردك اليوم؟', 1.9], done: [2, 'ما شاء الله، تقبّل الله منك.', 2.2], left: [1, 'لا بأس، اقرأ على مهلك، ونحن معك.', 3.1],
  kahf: [2, 'نجتمع على سورة الكهف يوم الجمعة؟', 2.9], yes: [0, 'نعم، بعد الفجر إن شاء الله.', 2.4], remind: [2, 'أبشر، سأذكّرك إن شاء الله.', 2.1], bye: [0, 'بارك الله فيكم. هكذا مجلسنا، نقرأ وردنا، ويسأل بعضنا عن بعض.', 7],
};
const SIDE = [0, -0.35, 0.3];
let met = false, turnOf = 0, line = null;
function answers(list) {
  $('say').replaceChildren(...list.map(([text, then]) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: text });
    b.addEventListener('click', () => { sound.wake(); $('say').replaceChildren(); then(); });
    return b;
  }));
}
async function say(key, my) {
  const [who, text, long] = LINES[key], words = text.split(' ');
  heads.forEach((h, i) => { h.classList.toggle('on', i === who); });
  heads[who].replaceChildren(Object.assign(document.createElement('b'), { textContent: FRIENDS[who] }), ...words.flatMap((w) => [Object.assign(document.createElement('span'), { textContent: w }), ' ']));
  $('heard').textContent = `${FRIENDS[who]}: ${text}`;
  line = { who, words: [...heads[who].querySelectorAll('span')], since: performance.now(), long };
  const spoke = await sound.voice(key, SIDE[who]).catch(() => false);
  if (my !== turnOf) return false;
  if (!spoke) await wait(Math.max(0, long * 1000 - (performance.now() - line.since)));
  if (my !== turnOf) return false;
  line.words.forEach((s) => s.classList.add('on')); line = null; world?.speak(-1, 0);
  await wait(350);
  return my === turnOf;
}
/** The words appear as they are said, and the lips follow. */
function talkNow() {
  for (let i = 0; i < 3; i++) { const p = world.over(i); if (p) heads[i].style.transform = `translate(${clamp(p.x, heads[i].offsetWidth / 2 + 12, innerWidth - heads[i].offsetWidth / 2 - 12)}px,${Math.max(p.y, 120)}px) translate(-50%,-100%)`; }
  if (!line) return;
  const v = sound.saying(), t = (performance.now() - line.since) / 1000, k = v ? v.at : t / line.long;
  line.words.forEach((s, i) => { if (k * 1.06 >= i / line.words.length) s.classList.add('on'); });
  world.speak(line.who, v ? v.loud : 0.35 + 0.35 * Math.abs(Math.sin(t * 9)));
}
async function meet() {
  met = true; const my = ++turnOf;
  answers([]);
  if (!(await say('salam', my)) || !(await say('wird', my))) return;
  const next = async (key) => { if (!(await say(key, my)) || !(await say('kahf', my))) return; answers([['نعم، نجتمع عليها', () => last('yes')], ['ذكّرني يا عمر', () => last('remind')]]); };
  const last = async (key) => { if (!(await say(key, my)) || !(await say('bye', my))) return; answers([['اجلس معهم مرة أخرى', meet]]); };
  answers([['أتممته والحمد لله', () => next('done')], ['بقيت لي صفحتان', () => next('left')]]);
}
function hush() { turnOf++; met = false; line = null; sound.quiet(); world?.speak(-1, 0); heads.forEach((h) => h.classList.remove('on')); }
if (!world) { heads.forEach((h) => h.remove()); meet(); }

// ---- The Names -----------------------------------------------------------------------------------
let nameNow = 0;
function showName(i, by = 1) {
  nameNow = (i + AQIM.names.length) % AQIM.names.length;
  const [, name, brief] = AQIM.names[nameNow];
  $('name').textContent = name;
  $('brief').textContent = brief;
  $('brief').classList.toggle('long', brief.length > 170);
  world?.choose(nameNow, by);
  if (!world) $('sky').textContent = AQIM.names[nameNow][0];
  owe();
}
showName(0);
$('earlier').addEventListener('click', () => showName(nameNow - 1, -1));
$('later').addEventListener('click', () => showName(nameNow + 1, 1));
{
  const sky = $('sky');
  let from = null;
  sky.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; });
  sky.addEventListener('pointerup', (e) => {
    if (!from) return;
    const by = e.clientX - from[0], up = e.clientY - from[1];
    from = null;
    if (Math.abs(by) > 40 && Math.abs(by) > Math.abs(up)) showName(nameNow + (by > 0 ? 1 : -1), by > 0 ? 1 : -1);
    else if (Math.abs(by) + Math.abs(up) < 12) showName(nameNow + 1);
  });
  // All of them, one beneath the other, to be read.
  $('all').addEventListener('click', () => {
    const grid = $('grid');
    if (!grid.children.length) grid.append(...AQIM.names.map(([glyph, name, brief]) => {
      const li = document.createElement('li'), put = (n, c, text) => Object.assign(document.createElement(n), { className: c, textContent: text }), i = put('i', '', glyph);
      i.setAttribute('aria-hidden', 'true'); li.append(i, put('h3', '', name), put('p', '', brief));
      return li;
    }));
    $('names').showModal(); away = true;
    grid.children[nameNow].scrollIntoView({ block: 'center' });
  });
  $('names').addEventListener('close', () => { away = false; owe(); });
}

// ---- Begin ------------------------------------------------------------------------------------------
if (world) {
  requestAnimationFrame(frame);
  const letters = document.fonts ? document.fonts.load('40px Names', AQIM.names[0][0]).catch(() => {}) : Promise.resolve();
  world.ready.then(async () => {
    await Promise.race([letters, wait(4000)]);
    world.letters(); measure(); owe();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    root.classList.remove('waiting');
    for (const i of [1, 2, 3, 4, 5]) await world.ask(i).then(owe);
    await world.rest();
    owe();
  });
  setTimeout(() => root.classList.remove('waiting'), 15000);
}
if (location.hash === '#debug') window.aqim = { set warp(v) { warp = v; }, world, walker, go: (t) => { scrollTo({ top: spans[t][0] + 2, behavior: 'instant' }); walker.jump(t); }, wanted, say, meet };
