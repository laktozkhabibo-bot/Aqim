// Choosing a city by its sky: every city is a strip of the sky that stands over it
// at this moment. They are in the order of the sun's road, from east to west, so
// passing over them is passing through a whole day.
import { Times } from './times.js';

const RAD = Math.PI / 180;
const SKY = [ // the sun's height, then the sky from its top to the horizon
  [-18, [6, 9, 27], [12, 18, 46], [22, 30, 66]], [-12, [11, 17, 46], [28, 36, 82], [58, 60, 108]], [-6, [22, 34, 78], [82, 70, 122], [206, 124, 92]], [-2, [38, 62, 116], [142, 98, 126], [236, 150, 86]],
  [3, [44, 88, 148], [150, 126, 134], [246, 184, 112]], [9, [38, 94, 162], [92, 142, 184], [232, 200, 150]], [25, [24, 84, 160], [52, 124, 194], [140, 188, 222]], [90, [18, 76, 156], [40, 112, 190], [120, 176, 220]],
];
function colours(h) {
  let i = 1; while (i < SKY.length - 1 && h > SKY[i][0]) i++;
  const a = SKY[i - 1], b = SKY[i], k = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0])));
  return [1, 2, 3].map((n) => `rgb(${a[n].map((v, j) => Math.round(v + (b[n][j] - v) * k)).join(' ')})`);
}
const bare = (s) => s.replace(/[\u064b-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const between = ([, a, b], [, c, d]) => Math.acos(Math.min(1, Math.sin(a * RAD) * Math.sin(c * RAD) + Math.cos(a * RAD) * Math.cos(c * RAD) * Math.cos((b - d) * RAD)));

export function Skies(box, { cities, calm, hoursOf, nameOf, clockOf, toward, picked }) {
  const list = box.querySelector('#lands'), find = box.querySelector('#find'), none = box.querySelector('#none'), locate = box.querySelector('#locate');
  const order = cities.map((c, i) => i).sort((a, b) => cities[b][2] - cities[a][2]), rows = [];
  let opened = -1;
  const make = (n, c, text) => Object.assign(document.createElement(n), { className: c, textContent: text ?? '' });
  const seen = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) fill(+e.target.dataset.i); }), { root: list, rootMargin: '300px' });
  function build() {
    for (const i of order) {
      const li = make('li', ''), b = make('button', 'land'), more = make('div', 'inside');
      li.dataset.i = i; b.type = 'button'; b.setAttribute('aria-expanded', 'false');
      b.append(make('b', '', cities[i][0]), make('time', ''), make('span', ''));
      b.addEventListener('click', () => unfold(opened === i ? -1 : i));
      li.append(b, more); rows[i] = li; list.append(li); seen.observe(li);
    }
  }
  const height = (i, now) => { const [lat, lon] = Times.sun(now), [, a, b] = cities[i]; return Math.asin(Math.sin(a * RAD) * Math.sin(lat * RAD) + Math.cos(a * RAD) * Math.cos(lat * RAD) * Math.cos((b - lon) * RAD)) / RAD; };
  // The whole day beside the list, to pass along it quickly.
  const ribbon = box.querySelector('#ribbon'), mark = ribbon.firstElementChild;
  function day() {
    const now = Math.floor(Date.now() / 60000), n = 60;
    ribbon.style.background = `linear-gradient(${Array.from({ length: n + 1 }, (_, k) => colours(height(order[Math.min(order.length - 1, Math.round(k / n * order.length))], now))[1]).join(',')})`;
  }
  const slide = () => { const whole = list.scrollHeight || 1; mark.style.top = `${list.scrollTop / whole * 100}%`; mark.style.height = `${Math.max(5, list.clientHeight / whole * 100)}%`; };
  list.addEventListener('scroll', slide, { passive: true });
  const pull = (e) => { const r = ribbon.getBoundingClientRect(); stopRide(); list.scrollTop = (e.clientY - r.top) / r.height * list.scrollHeight - list.clientHeight / 2; };
  ribbon.addEventListener('pointerdown', (e) => { ribbon.setPointerCapture(e.pointerId); pull(e); });
  ribbon.addEventListener('pointermove', (e) => { if (ribbon.hasPointerCapture(e.pointerId)) pull(e); });
  // It opens in the light and passes through the sunset or the dawn to your own sky.
  let riding = 0;
  const stopRide = () => { cancelAnimationFrame(riding); riding = 0; };
  for (const n of ['wheel', 'touchstart', 'keydown']) box.addEventListener(n, stopRide, { passive: true });
  function ride(i) {
    const to = list.scrollTop, now = Math.floor(Date.now() / 60000), here = order.indexOf(i), high = height(i, now);
    if (calm) return;
    let from = here, best = Infinity; // the nearest city whose sun is up, or a few cities away if yours is
    order.forEach((c, k) => { const h = height(c, now), far = Math.abs(k - here); if ((high < 8 ? h > 14 : far > 14) && far < best) { best = far; from = k; } });
    const start = rows[order[from]].offsetTop - list.clientHeight / 2, long = 1500 + Math.min(1300, best * 9); let t0 = 0;
    list.scrollTop = start;
    const step = (t) => { t0 ||= t; const k = Math.min(1, (t - t0) / long), e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; list.scrollTop = start + (to - start) * e; riding = k < 1 ? requestAnimationFrame(step) : 0; };
    riding = requestAnimationFrame(step);
  }
  function fill(i) { // only what is about to be seen is worked out
    const li = rows[i], now = Math.floor(Date.now() / 60000);
    if (li.now === now) return;
    li.now = now;
    const h = height(i, now), c = colours(h);
    li.style.setProperty('--a', c[0]); li.style.setProperty('--b', c[1]); li.style.setProperty('--c', c[2]); li.classList.toggle('stars', h < -9); li.classList.toggle('sun', h > -3); li.style.setProperty('--h', `${72 - Math.min(1, Math.max(0, (h + 3) / 55)) * 60}%`); li.style.setProperty('--x', `${14 + (i * 37 % 60)}%`);
    const { next } = Times.around(cities[i], Date.now() / 60000);
    li.querySelector('time').textContent = clockOf(Date.now() / 60000, i); li.querySelector('span').textContent = `${nameOf(next.at, next.prayer, i)} ${clockOf(next.at, i)}`;
  }
  function unfold(i, center) {
    if (opened >= 0) { rows[opened].classList.remove('open'); rows[opened].firstChild.setAttribute('aria-expanded', 'false'); }
    opened = i;
    if (i < 0) return;
    const li = rows[i], more = li.lastChild; fill(i);
    if (!more.children.length) {
      const five = make('ol', 'five'), go = make('button', 'act', `اختر ${cities[i][0]}`); go.type = 'button';
      go.addEventListener('click', () => picked(i));
      const wrap = make('div', ''); wrap.append(five, make('p', '', toward(i)), go); more.append(wrap);
    }
    hoursOf(i, more.querySelector('ol'));
    li.classList.add('open'); li.firstChild.setAttribute('aria-expanded', 'true');
    if (center) li.scrollIntoView({ block: 'center', behavior: 'instant' });
    else setTimeout(() => li.scrollIntoView({ block: 'nearest', behavior: calm ? 'instant' : 'smooth' }), calm ? 0 : 320);
  }
  find.addEventListener('input', () => {
    stopRide();
    const q = bare(find.value.trim()), rank = (n) => (n === q || n === `ال${q}` ? 0 : n.startsWith(q) || n.startsWith(`ال${q}`) ? 1 : 2);
    let hits = 0;
    for (const i of order) { const n = bare(cities[i][0]), on = !q || n.includes(q); rows[i].hidden = !on; rows[i].style.order = q ? rank(n) : ''; if (on) hits++; }
    none.textContent = hits ? '' : 'ليست في القائمة. ابحث عن أقرب مدينة كبيرة إليك.';
    if (q) list.scrollTop = 0; else if (opened >= 0) rows[opened].scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  find.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const first = order.filter((i) => !rows[i].hidden).sort((a, b) => (+rows[a].style.order || 0) - (+rows[b].style.order || 0))[0]; if (first !== undefined && find.value.trim()) { find.blur(); unfold(first); } });
  locate.addEventListener('click', () => {
    if (!navigator.geolocation) { none.textContent = 'هاتفك لا يعطي الموقع لهذه الصفحة. اختر مدينتك من القائمة.'; return; }
    none.textContent = 'أبحث عن أقرب مدينة إليك...';
    navigator.geolocation.getCurrentPosition(({ coords }) => { // it stays in this page
      const me = [0, coords.latitude, coords.longitude]; let best = 0; cities.forEach((c, i) => { if (between(c, me) < between(cities[best], me)) best = i; });
      find.value = ''; find.dispatchEvent(new Event('input')); none.textContent = `أقرب مدينة إليك: ${cities[best][0]}`; unfold(best, true);
    }, () => { none.textContent = 'لم يُسمح بالموقع. اختر مدينتك من القائمة.'; }, { timeout: 12000, maximumAge: 6e5 });
  });
  return {
    open(i) {
      if (!rows.length) build();
      find.value = ''; find.dispatchEvent(new Event('input')); none.textContent = '';
      for (const r of rows) r.now = 0;
      day(); box.showModal(); document.activeElement.blur();
      unfold(i, true); fill(i); slide(); ride(i);
    },
  };
}
