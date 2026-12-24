{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 860px)');
  const steps = [...document.querySelectorAll('.step')];
  const shots = [...document.querySelectorAll('.shot')];
  const hours = [...$('hours').children];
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

  let drop = 0;
  const measure = () => {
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
  }

  function frame(now) {
    queued = false;
    born ||= now;
    const p = (step = progress());
    show(Math.round(p));
    const first = clamp(p);
    stage.style.setProperty('--veil', narrow.matches ? 1 : first);
    phone.style.setProperty('--drop', narrow.matches ? `${(1 - first) * drop}px` : '0px');
    const intro = calm.matches ? 1 : smooth(clamp((now - born) / 1900));
    sway = sway.map((v, i) => v + (pointer[i] - v) * 0.06);
    phone.style.setProperty('--turn', `${(1 - first) * (narrow.matches ? 0 : 16) + sway[0] * 3}deg`);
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

  // The mushaf turns its pages while it is on the phone.
  const pages = [...document.querySelectorAll('.book img')].reverse();
  let open = 0;
  setInterval(() => {
    if (shown !== 2 || calm.matches) return;
    open = (open + 1) % pages.length;
    pages.forEach((page, i) => page.classList.toggle('turned', i < open));
  }, 3200);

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
    listen.classList.toggle('on', on);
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

  // A khatma to light, juz by juz.
  const khatma = $('khatma');
  const lit = new Set([1, 2, 3, 4, 5, 6, 7, 30]);
  khatma.innerHTML = Array.from({ length: 30 }, (_, i) =>
    `<button type="button" data-juz="${i + 1}" aria-label="الجزء ${i + 1}" aria-pressed="${lit.has(i + 1)}"><span>${i + 1}</span></button>`).join('');
  const tell = () => {
    $('lit').textContent = lit.size === 30
      ? 'اكتملت الختمة. تقبّل الله منكم.'
      : `مثال: اكتمل ${lit.size} من 30 جزءًا. اضغط نجمة لتضيئها.`;
  };
  khatma.addEventListener('click', (e) => {
    const star = e.target.closest('button');
    if (!star) return;
    const juz = +star.dataset.juz;
    if (!lit.delete(juz)) lit.add(juz);
    star.setAttribute('aria-pressed', lit.has(juz));
    tell();
  });
  tell();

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
