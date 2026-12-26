// The home page: one window, one phone on its sill, one day.
import { Scene, HOURS, LEFT, TOP, UW, UH, place } from './window.js';

{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:860px) and (orientation:portrait)');
  const steps = [...document.querySelectorAll('.step')], says = steps.map((s) => s.firstElementChild);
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
  // Places are measured from the middle of the arch, up from the sill.
  const LIGHT = [-0.4, -0.07, 1, 0.34, 0.0, -0.4];
  const SUN = [[0.4, 0.2], [0.41, 0.36], [0.1, 1.16], [-0.39, 0.86], [-0.40, 0.50], [-0.42, 0.2]];
  const MOON = [[0.315, 0.90], [0.3, 1.25], [0.2, 1.4], [0.5, 0.1], [0.45, 0.4], [0.315, 0.90]];
  const LAMP = [1, 0.8, 0, 0, 0.85, 1];
  const spot = (list, p) => [between(list.map((m) => m[0]), p), between(list.map((m) => m[1]), p)];

  const scene = Scene($('sky'), Math.min(innerWidth, innerHeight) * devicePixelRatio < 1300 && Math.min(innerWidth, innerHeight) < 860);
  let tops = [], shown = -1, step = 0, pointer = [0, 0], sway = [0, 0], view = [0, 0, 1, 1], stick = 0;
  let born = 0, visible = true, queued = false, lit = 0, wish = null, height = 1;

  // Words arrive one after another, once, when their hour does.
  for (const el of document.querySelectorAll('.say h1,.say h2,.say>p')) {
    const words = el.textContent.trim().split(/\s+/), step = el.matches('p') ? 14 : 70, late = el.matches('p') ? 260 : 0;
    el.replaceChildren(...words.flatMap((w, i) => { const s = Object.assign(document.createElement('span'), { className: 'w', textContent: w }); s.style.transitionDelay = `${late + i * step}ms`; return [s, ' ']; }));
  }
  const arrive = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); arrive.unobserve(e.target); } }), { threshold: 0.3 });
  says.forEach((s) => arrive.observe(s));

  let eased = -1, before = 0;
  const pill = () => { const a = hours[Math.max(0, shown - 1)]; $('pill').style.cssText = `width:${a.offsetWidth}px;left:${a.offsetLeft}px;opacity:${shown > 0 ? 1 : 0}`; };
  const put = (el, [a, b, c, d]) => { el.style.cssText = `left:${view[0] + a * view[2]}px;top:${view[1] + b * view[3]}px;width:${(c - a) * view[2]}px;height:${(d - b) * view[3]}px`; };

  /** Where the picture lies: the whole arch and its sill always in sight. */
  function measure() {
    const w = stage.clientWidth, h = height = stage.clientHeight; let s, x, y;
    if (narrow.matches) {
      const foot = 1.20 + 0.097;
      s = Math.max(Math.min(w / 1.12, h * 0.52 / foot), w / (2 * LEFT));
      x = w / 2 - LEFT * s; y = -(TOP - 1.20) * s;
      stick = foot * s;
    } else {
      s = Math.max(h / UH, w / UW);
      x = clamp(Math.max(w * 0.29, 0.67 * s) - LEFT * s, w - UW * s, 0); y = (h - UH * s) * 0.55;
    }
    view = [x, y, UW * s, UH * s];
    stage.style.setProperty('--unit', `${s}px`); stage.parentElement.style.setProperty('--middle', `${x + LEFT * s}px`); stage.style.setProperty('--foot', `${y + place.sill * UH * s}px`);
    put(phone, place.screen); put($('lantern'), place.lantern); put($('hang'), [place.lamp[0] - 0.036, 0, place.lamp[0] + 0.036, place.lamp[1] + 0.115]);
    put($('petals'), [0.03, 0.18, 0.2, place.sill]);
    // On a phone the words wait under the sill, or higher when they are long.
    says.forEach((el) => { const top = narrow.matches ? Math.min(stick - 14, h - $('hours').offsetHeight - el.offsetHeight) : 0; el.style.setProperty('--stick', `${top}px`); el.at = top; });
    pill(); tops = steps.map((s) => s.offsetTop);
  }

  /** How far through the day the page is: 0 at the top, 5 at isha. */
  function progress() {
    const y = scrollY + (narrow.matches ? height * 0.3 : 0);
    let i = 0;
    while (i < tops.length - 2 && y >= tops[i + 1]) i++;
    const f = clamp((y - tops[i]) / (tops[i + 1] - tops[i]));
    return i + smooth(clamp((f - 0.2) / 0.7)); // rests a little at each prayer
  }

  function show(i) {
    if (i === shown) return;
    shown = i; wish = null;
    shots.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('past', n < i); });
    hours.forEach((a, n) => {
      a.classList.toggle('on', n === i - 1);
      if (n === i - 1) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    if (!scene) stage.style.backgroundImage = `url(/hadi/still-${HOURS[i]}.jpg)`;
    pill(); act(); light();
    phone.classList.remove('sweep'); void phone.offsetWidth; phone.classList.add('sweep');
  }

  // Touch a lamp and it is lit, or put out.
  const burning = () => wish ?? LAMP[Math.max(0, shown)];
  function light() { for (const b of [$('lantern'), $('hang')]) b.setAttribute('aria-pressed', burning() > 0); }
  for (const b of [$('lantern'), $('hang')]) b.addEventListener('click', () => { wish = burning() > 0 ? 0 : 1; light(); ask(); });

  function frame(now) {
    queued = false;
    // The sky never jumps, however fast the page is moved.
    const to = progress(), dt = before ? Math.min(0.06, (now - before) / 1000) : 0; before = now;
    if (eased < 0 || calm.matches) eased = to;
    eased += (to - eased) * (1 - Math.exp(-dt * 3.4));
    const p = (step = eased);
    show(Math.round(p));
    if (narrow.matches) says.forEach((el) => { const top = el.getBoundingClientRect().top; if (top < height && top > -height * 2) el.style.opacity = clamp((top - el.at + 130) / 110); });
    if (scene?.ready) born ||= now;
    const since = born ? now - born : 0;
    const intro = calm.matches ? 1 : smooth(clamp(since / 1300));
    // The first thing to happen: the lamps are lit.
    const want = since < 900 && !calm.matches ? 0 : wish ?? between(LAMP, p);
    lit = calm.matches ? want : lit + (want - lit) * (1 - Math.exp(-dt * 2.6));
    sway = sway.map((v, i) => v + (pointer[i] - v) * 0.05);
    if (scene && visible) scene.draw({
      p, light: between(LIGHT, p), sun: spot(SUN, p), moon: spot(MOON, p), view, lit, intro, calm: calm.matches,
      time: calm.matches ? 40 : 40 + (now % 3.6e6) / 1000, shift: [sway[0] * 0.012, -sway[1] * 0.006],
    });
    if (!calm.matches && visible && !document.hidden) ask();
  }
  const ask = () => { if (!queued) queued = requestAnimationFrame(frame) > 0; };

  addEventListener('scroll', () => {
    document.querySelector('header').classList.toggle('solid', scrollY > stage.parentElement.offsetHeight - 90);
    ask();
  }, { passive: true });
  addEventListener('resize', () => { measure(); ask(); });
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') pointer = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1];
  }, { passive: true });
  document.addEventListener('visibilitychange', ask);
  const watcher = new IntersectionObserver(([e]) => { visible = e.isIntersecting; $('petals').classList.toggle('still', !visible); ask(); });
  watcher.observe(stage);
  const sizer = new ResizeObserver(() => { measure(); ask(); });
  sizer.observe(document.querySelector('.steps')); says.forEach((el) => sizer.observe(el));
  measure();
  if (scene) { scene.onload = ask; $('sky').addEventListener('webglcontextlost', () => location.reload()); scene.start(Math.round(progress())); }
  else stage.classList.add('flat');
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
