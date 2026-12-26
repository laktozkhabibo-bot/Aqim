// The calm version: one phone, one village, one day.
import { Scene } from './sky.js';

{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 860px)');
  const steps = [...document.querySelectorAll('.step')];
  const shots = [...document.querySelectorAll('.shot')];
  const hours = [...$('hours').querySelectorAll('a')];
  const phone = $('phone'), stage = document.querySelector('.stage');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const between = (list, p) => {
    const i = Math.min(list.length - 2, Math.floor(p));
    return list[i] + (list[i + 1] - list[i]) * (p - i);
  };

  // One value per step: before dawn, fajr, dhuhr, asr, maghrib, isha.
  const LIGHT = [-0.4, -0.07, 1, 0.3, 0.0, -0.4];
  const SUN = [-0.1, 0.02, 0.5, 0.8, 0.97, 1.1]; // across the sky, right to left
  const MOON = [[0.62, 0.2], [0.98, 0.75], [1.2, 1], [-0.2, 1], [-0.1, 0.8], [0.3, 0.3]];

  const scene = Scene($('sky'));
  let tops = [], shown = -1, step = 0, pointer = [0, 0], sway = [0, 0];
  let born = 0, visible = true, queued = false;

  // Words arrive one after another, once, when their hour does.
  for (const el of document.querySelectorAll('.say h1,.say h2,.say>p')) {
    const words = el.textContent.trim().split(/\s+/), step = el.matches('p') ? 14 : 70, late = el.matches('p') ? 260 : 0;
    el.replaceChildren(...words.flatMap((w, i) => { const s = Object.assign(document.createElement('span'), { className: 'w', textContent: w }); s.style.transitionDelay = `${late + i * step}ms`; return [s, ' ']; }));
  }
  const arrive = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); arrive.unobserve(e.target); } }), { threshold: 0.3 });
  document.querySelectorAll('.say').forEach((s) => arrive.observe(s));

  let drop = 0, eased = -1, before = 0;
  const pill = () => { const a = hours[Math.max(0, shown - 1)]; $('pill').style.cssText = `width:${a.offsetWidth}px;left:${a.offsetLeft}px;opacity:${shown > 0 ? 1 : 0}`; };
  const measure = () => {
    pill();
    tops = steps.map((s) => s.offsetTop);
    // On a phone the device waits under the opening words.
    drop = steps[0].firstElementChild.offsetHeight - 52;
  };

  /** How far through the day the page is: 0 at the top, 5 at isha. */
  function progress() {
    const y = scrollY;
    let i = 0;
    while (i < tops.length - 2 && y >= tops[i + 1]) i++;
    const f = clamp((y - tops[i]) / (tops[i + 1] - tops[i]));
    return i + smooth(clamp((f - 0.12) / 0.76)); // rests a little at each prayer
  }

  function show(i) {
    if (i === shown) return;
    shown = i;
    shots.forEach((s, n) => {
      s.classList.toggle('on', n === i);
      s.classList.toggle('past', n < i);
    });
    hours.forEach((a, n) => {
      a.classList.toggle('on', n === i - 1);
      if (n === i - 1) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    pill(); act();
    phone.classList.remove('sweep'); void phone.offsetWidth; phone.classList.add('sweep');
  }

  function frame(now) {
    queued = false;
    born ||= now;
    // The sky never jumps, however fast the page is moved.
    const to = progress(), dt = before ? Math.min(0.06, (now - before) / 1000) : 0; before = now;
    if (eased < 0 || calm.matches) eased = to;
    const by = (to - eased) * (1 - Math.exp(-dt * 3.4)); eased += by;
    const p = (step = eased);
    show(Math.round(p));
    const first = clamp(p);
    stage.style.setProperty('--veil', narrow.matches ? 1 : first);
    phone.style.setProperty('--drop', narrow.matches ? `${(1 - first) * drop}px` : '0px');
    const intro = calm.matches ? 1 : smooth(clamp((now - born) / 1900));
    sway = sway.map((v, i) => v + (pointer[i] - v) * 0.06);
    phone.style.setProperty('--turn', `${(1 - first) * (narrow.matches ? 0 : 16) + sway[0] * 3 + clamp(by * 420, -9, 9)}deg`);
    if (!calm.matches) phone.style.setProperty('--float', `${Math.sin(now / 1500) * 5}px`);
    if (scene && visible) {
      const across = narrow.matches ? [0.9, 0.06] : [0.58, 0.05];
      const horizon = narrow.matches ? 0.5 : 0.56;
      const light = between(LIGHT, p);
      const x = (t) => across[0] + (across[1] - across[0]) * t;
      // On a narrow screen the first moon hangs between the logo and the button.
      const moons = narrow.matches ? [[0.32, 36 / (stage.clientHeight * horizon)], ...MOON.slice(1)] : MOON;
      const moonX = between(moons.map((m) => m[0]), p), moonY = between(moons.map((m) => m[1]), p);
      scene.draw({
        light, horizon, intro,
        sun: [x(between(SUN, p)), horizon + 0.02 - Math.pow(clamp(light + 0.02), 0.6) * (horizon - 0.1)],
        moon: [x(moonX), horizon * moonY + (1 - intro) * 0.2],
        time: calm.matches ? 40 : 40 + (now - born) / 1000,
        shift: [sway[0] * 10, sway[1] * 5],
      });
    }
    if (!calm.matches && visible && !document.hidden) ask();
  }
  const ask = () => {
    if (!queued) queued = requestAnimationFrame(frame) > 0;
  };

  addEventListener('scroll', () => {
    document.querySelector('header').classList.toggle('solid', scrollY > (narrow.matches ? 40 : stage.parentElement.offsetHeight - 90));
    ask();
  }, { passive: true });
  addEventListener('resize', () => { measure(); ask(); });
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') pointer = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1];
  }, { passive: true });
  document.addEventListener('visibilitychange', ask);
  const watcher = new IntersectionObserver(([e]) => { visible = e.isIntersecting; ask(); });
  watcher.observe(stage);
  const sizer = new ResizeObserver(() => { measure(); ask(); });
  sizer.observe(document.querySelector('.steps'));
  if (scene) scene.onload = ask;
  measure();
  ask();

  // What happens on the phone at each hour, as it happens in the app.
  const book = document.querySelector('.book'), leaves = [...book.querySelectorAll('img:not(.sheet)')].reverse(), round = [...document.querySelectorAll('.round img')];
  let timers = [];
  function act() {
    timers.forEach(clearTimeout); timers = [];
    const after = (ms, f) => timers.push(setTimeout(f, ms));
    book.classList.remove('press', 'sense'); leaves.forEach((l) => l.classList.remove('turned')); round.forEach((r, i) => r.classList.toggle('now', i === 0));
    if (calm.matches) return;
    if (shown === 2) { // a page is turned, a word is held, its meaning rises
      after(1700, () => leaves[0].classList.add('turned')); after(4000, () => book.classList.add('press')); after(4900, () => book.classList.add('sense'));
      after(9800, () => book.classList.remove('press', 'sense')); after(10900, () => leaves[1].classList.add('turned')); after(14200, act);
    }
    if (shown === 5) { let n = 0; const go = () => { n = (n + 1) % round.length; round.forEach((r, i) => r.classList.toggle('now', i === n)); after(3800, go); }; after(3800, go); }
  }

  // The prayer bar counts both ways.
  const clock = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  let gone = 0;
  setInterval(() => {
    if (shown !== 4) return;
    gone = (gone + 1) % 400;
    $('left').textContent = clock(420 - gone);
    $('past').textContent = clock(7920 + gone);
  }, 1000);

  // Hear the adhan.
  let sound;
  const listen = $('listen');
  const playing = (on) => {
    listen.classList.toggle('on', on); phone.classList.toggle('calling', on);
    listen.lastElementChild.textContent = on ? 'أوقف الأذان' : 'اسمع الأذان';
  };
  listen.addEventListener('click', () => {
    if (!sound) {
      sound = new Audio('/adhan.mp3');
      sound.addEventListener('play', () => playing(true));
      for (const end of ['pause', 'ended', 'error']) sound.addEventListener(end, () => playing(false));
    }
    if (sound.paused) {
      sound.currentTime = 0;
      sound.play().catch(() => playing(false));
    } else sound.pause();
  });

  // Encourage the one who stopped, as the app does.
  $('cheer').addEventListener('click', (e) => {
    const row = e.target.closest('li');
    e.target.remove(); $('pair').classList.add('chat');
    $('lit').textContent = 'وصلت كلمتك إلى خالد: أعانك الله على وردك.';
    setTimeout(() => {
      row.className = 'done'; setTimeout(() => $('pair').classList.remove('chat'), 2600);
      $('khalid').textContent = 'صفحتان، اكتمل ورد اليوم';
    }, 1400);
  });

  // The screens lie one on another, and are dealt out when you reach them.
  const cards = [...$('rail').children];
  if (!calm.matches && 'IntersectionObserver' in window) {
    const seat = $('rail').getBoundingClientRect(), mid = seat.left + seat.width / 2;
    cards.forEach((c, i) => { const r = c.getBoundingClientRect(); c.style.setProperty('--dx', `${mid - r.left - r.width / 2}px`); c.style.setProperty('--tilt', `${(i % 2 ? 1 : -1) * (3 + i)}deg`); c.style.setProperty('--i', i); });
    $('rail').classList.add('deck');
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $('rail').classList.add('dealt'); setTimeout(() => $('rail').classList.remove('deck', 'dealt'), 2600); o.disconnect(); } }, { threshold: 0.35 }).observe($('rail'));
  }
  const near = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); near.unobserve(e.target); } }), { threshold: 0.45 });
  for (const el of [...document.querySelectorAll('.way li'), $('last')]) near.observe(el);

  // The row of screens. In a right-to-left page, "next" is to the left.
  const rail = $('rail');
  const slide = (way) => rail.scrollBy({
    left: -way * (rail.firstElementChild.offsetWidth + 30), behavior: calm.matches ? 'auto' : 'smooth',
  });
  $('next').addEventListener('click', () => slide(1));
  $('prev').addEventListener('click', () => slide(-1));
  rail.addEventListener('keydown', (e) => {
    const way = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (way) { e.preventDefault(); slide(way); }
  });
}
