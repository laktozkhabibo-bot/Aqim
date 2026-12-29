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
  const SUN = [[0.4, 0.2], [0.41, 0.36], [0.1, 1.16], [-0.39, 0.86], [-0.33, 0.62], [-0.42, 0.2]];
  const MOON = [[0.29, 0.93], [0.3, 1.25], [0.2, 1.4], [0.5, 0.1], [0.45, 0.4], [0.29, 0.93]];
  const LAMP = [1, 0.8, 0, 0, 0.85, 1];
  const spot = (list, p) => [between(list.map((m) => m[0]), p), between(list.map((m) => m[1]), p)];

  const scene = Scene($('sky'), Math.min(innerWidth, innerHeight) * Math.min(devicePixelRatio, 2) < 1300 && Math.min(innerWidth, innerHeight) < 860);
  let tops = [], shown = -1, step = 0, pointer = [0, 0], sway = [0, 0], view = [0, 0, 1, 1], stick = 0;
  let born = 0, visible = true, queued = false, lit = 0, wish = null, height = 1;

  // Words arrive one after another, once, when their hour does.
  for (const el of document.querySelectorAll('.say h1,.say h2,.say>p')) {
    const words = el.textContent.trim().split(/\s+/), step = el.matches('p') ? 14 : 70, late = el.matches('p') ? 260 : 0;
    el.replaceChildren(...words.flatMap((w, i) => { const s = Object.assign(document.createElement('span'), { className: 'w', textContent: w }); s.style.transitionDelay = `${late + i * step}ms`; return [s, ' ']; }));
  }
  const arrive = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); arrive.unobserve(e.target); } }), { threshold: 0.3 });
  says.forEach((s) => arrive.observe(s));

  // On a phone the words stay in their place under the sill, and one hour's
  // give way to the next's where they are.
  const words = Object.assign(document.createElement('div'), { className: 'words' });
  function seat() {
    if (narrow.matches === words.isConnected) return;
    if (narrow.matches) { stage.append(words); words.append(...says); }
    else { says.forEach((el, i) => steps[i].append(el)); words.remove(); }
  }
  words.addEventListener('focusin', (e) => {
    const i = says.findIndex((el) => el.contains(e.target));
    if (i !== shown) steps[i].scrollIntoView();
  });

  let eased = -1, before = 0, drawn = 0, end = 0, spots = [];
  const pill = () => { const [w, x] = spots[Math.max(0, shown - 1)]; $('pill').style.cssText = `width:${w}px;left:${x}px;opacity:${shown > 0 ? 1 : 0}`; };
  const put = (el, [a, b, c, d]) => { el.style.cssText = `left:${view[0] + a * view[2]}px;top:${view[1] + b * view[3]}px;width:${(c - a) * view[2]}px;height:${(d - b) * view[3]}px`; };

  /** Where the picture lies: the whole arch and its sill always in sight. */
  function measure() {
    seat();
    const w = stage.clientWidth, h = height = stage.clientHeight; let s, x, y;
    if (narrow.matches) {
      const foot = 1.20 + 0.097;
      s = Math.max(Math.min(w / 1.12, h * 0.52 / foot), w / (2 * LEFT));
      x = w / 2 - LEFT * s; y = -(TOP - 1.20) * s;
      stick = foot * s;
    } else {
      s = Math.max(h / UH, w / UW);
      x = clamp(Math.max(w * 0.29, 0.58 * s) - LEFT * s, w - UW * s, 0); y = (h - UH * s) * 0.55;
    }
    view = [x, y, UW * s, UH * s];
    stage.style.setProperty('--unit', `${s}px`); stage.parentElement.style.setProperty('--middle', `${x + LEFT * s}px`); stage.style.setProperty('--foot', `${y + place.sill * UH * s}px`);
    put(phone, place.screen); put($('lantern'), place.lantern); put($('hang'), [place.lamp[0] - 0.036, 0, place.lamp[0] + 0.036, place.lamp[1] + 0.115]);
    put($('petals'), [0.03, 0.18, 0.2, place.sill]);
    // On a phone the words wait under the sill, or higher when they are long.
    const room = h - $('hours').offsetHeight, tall = says.map((el) => el.offsetHeight);
    tops = steps.map((s) => s.offsetTop); end = stage.parentElement.offsetHeight - 90;
    spots = hours.map((a) => [a.offsetWidth, a.offsetLeft]);
    says.forEach((el, i) => el.style.setProperty('--stick', `${narrow.matches ? Math.min(stick - 14, room - tall[i]) : 0}px`));
    pill();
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
    says.forEach((s, n) => s.classList.toggle('here', n === i));
    shots.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('past', n < i); });
    hours.forEach((a, n) => {
      a.classList.toggle('on', n === i - 1);
      if (n === i - 1) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    if (!scene) stage.style.backgroundImage = `url(/hadi/still-${HOURS[i]}.jpg)`;
    pill(); act(); light();
    phone.classList.remove('sweep'); requestAnimationFrame(() => requestAnimationFrame(() => phone.classList.add('sweep')));
  }

  // Touch a lamp and it is lit, or put out.
  const burning = () => wish ?? LAMP[Math.max(0, shown)];
  function light() { for (const b of [$('lantern'), $('hang')]) b.setAttribute('aria-pressed', burning() > 0); }
  for (const b of [$('lantern'), $('hang')]) b.addEventListener('click', () => { wish = burning() > 0 ? 0 : 1; light(); ask(); });

  // A device that cannot keep up is given fewer dots to draw, a step at a time,
  // for as long as that helps it.
  const pace = { sum: 0, count: 0, last: 0, done: !scene };
  function keepUp(gap) {
    if (pace.done || !scene.ready || gap <= 0 || gap > 250) return;
    pace.sum += gap;
    if (++pace.count < 40) return;
    const mean = pace.sum / pace.count; pace.sum = pace.count = 0;
    if (pace.last && mean > pace.last * 0.92) { scene.fine = pace.from; pace.done = true; return; }
    if (mean < 21 || scene.fine <= 1) { pace.last = 0; return; }
    pace.last = mean; pace.from = scene.fine; scene.fine = Math.max(1, scene.fine * 0.75);
  }

  function frame(now) {
    queued = false;
    // The sky never jumps, however fast the page is moved.
    keepUp(before && now - before);
    const to = progress(), dt = before ? Math.min(0.06, (now - before) / 1000) : 0; before = now;
    if (eased < 0 || calm.matches) eased = to;
    eased += (to - eased) * (1 - Math.exp(-dt * (narrow.matches ? 7 : 3.4)));
    const p = (step = eased);
    show(Math.round(p));
    if (scene?.ready) born ||= now;
    const since = born ? now - born : 0;
    const intro = calm.matches ? 1 : smooth(clamp(since / 1300));
    // The first thing to happen: the lamps are lit.
    const want = since < 900 && !calm.matches ? 0 : wish ?? between(LAMP, p);
    lit = calm.matches ? want : lit + (want - lit) * (1 - Math.exp(-dt * 2.6));
    sway = sway.map((v, i) => v + (pointer[i] - v) * 0.05);
    // At rest only the air moves: half the frames are enough for it on a phone.
    const rests = narrow.matches && since > 2500 && Math.abs(to - p) < 0.002 && Math.abs(want - lit) < 0.01;
    if (scene && visible && !(rests && now - drawn < 30)) drawn = now, scene.draw({
      p, light: between(LIGHT, p), sun: spot(SUN, p), moon: spot(MOON, p), view, lit, intro, calm: calm.matches,
      time: calm.matches ? 40 : 40 + (now % 3.6e6) / 1000, shift: [sway[0] * 0.012, -sway[1] * 0.006],
    });
    if (!calm.matches && visible && !document.hidden) ask();
  }
  const ask = () => { if (!queued) queued = requestAnimationFrame(frame) > 0; };

  addEventListener('scroll', () => {
    document.querySelector('header').classList.toggle('solid', scrollY > end);
    ask();
  }, { passive: true });
  // A phone's address bar coming and going changes nothing here.
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth === wide && stage.clientHeight === height) return; wide = innerWidth; measure(); ask(); });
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
  const rail = $('rail');
  // Under a finger they are ready to be swept at once.
  if (!calm.matches && matchMedia('(hover:hover) and (pointer:fine) and (min-width:861px)').matches) {
    const seat = $('rail').getBoundingClientRect(), mid = seat.left + seat.width / 2;
    cards.forEach((c, i) => { const r = c.getBoundingClientRect(); c.style.setProperty('--dx', `${mid - r.left - r.width / 2}px`); c.style.setProperty('--tilt', `${(i % 2 ? 1 : -1) * (3 + i)}deg`); c.style.setProperty('--i', i); });
    rail.classList.add('deck');
    const settle = () => rail.classList.remove('deck', 'dealt');
    for (const sign of ['wheel', 'pointerdown', 'keydown']) rail.parentElement.addEventListener(sign, settle, { once: true, passive: true });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { rail.classList.add('dealt'); setTimeout(settle, 2000); o.disconnect(); } }, { threshold: 0.35 }).observe($('rail'));
  }
  const near = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); near.unobserve(e.target); } }), { threshold: 0.45 });
  for (const el of [...document.querySelectorAll('.way li'), $('last')]) near.observe(el);

  // The row of screens. In a right-to-left page, "next" is to the left.
  // Presses add up: each goes on from where the last one is heading.
  let goal = null, resting;
  const slide = (way, many) => {
    const pitch = cards[0].offsetLeft - cards[1].offsetLeft, last = (rail.scrollWidth - rail.clientWidth) / pitch;
    const from = goal ?? Math.round(-rail.scrollLeft / pitch);
    goal = clamp(from + way * (many ? Math.max(1, Math.floor(rail.clientWidth / pitch) - 1) : 1), 0, Math.ceil(last));
    clearTimeout(resting);
    rail.scrollTo({ left: -goal * pitch, behavior: calm.matches ? 'auto' : 'smooth' });
  };
  rail.addEventListener('scroll', () => { clearTimeout(resting); resting = setTimeout(() => { goal = null; }, 160); }, { passive: true });
  rail.addEventListener('pointerdown', () => { goal = null; }, { passive: true });
  $('next').addEventListener('click', () => slide(1, true));
  $('prev').addEventListener('click', () => slide(-1, true));
  rail.addEventListener('keydown', (e) => {
    const way = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (way) { e.preventDefault(); slide(way); }
  });
  // Their pictures are fetched a little before they are reached.
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); for (const c of cards) { const i = c.firstElementChild; i.loading = 'eager'; i.decode?.().catch(() => {}); } }, { rootMargin: '900px' }).observe(rail);
}
