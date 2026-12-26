{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  /** Runs [act] whenever [node] comes into view, or leaves it. */
  const seen = (node, act, at = 0) => new IntersectionObserver(([e]) => act(e.isIntersecting), { threshold: at }).observe(node);

  // ---- The door ------------------------------------------------------------
  // One value per hour: before dawn, fajr, dhuhr, asr, maghrib, isha.
  const LIGHT = [-0.4, -0.07, 1, 0.3, 0.0, -0.4];
  const SUN = [-0.1, 0.02, 0.5, 0.8, 0.97, 1.1];
  const MOON = [[0.62, 0.2], [0.98, 0.75], [1.2, 1], [-0.2, 1], [-0.1, 0.8], [0.3, 0.3]];
  const HOURS = [
    ['الفجر', 'تختار لأذان الفجر صوتًا له وحده، ويصلك ولو كان هاتفك صامتًا.'],
    ['الظهر', 'تعرف كم بقي على الصلاة وكم مضى عليها من شريط الإشعارات، دون أن تفتح التطبيق.'],
    ['العصر', 'إن شئت، يقف هاتفك عند الأذان مدة تختارها حتى تصلي.'],
    ['المغرب', 'بعد نصف ساعة منه يذكّرك التطبيق بوردك إن بقي منه شيء.'],
    ['العشاء', 'تفتح هاتفك قبل النوم فتلقاك الآية التالية لآخر آية قرأتها.'],
  ];
  const between = (list, p) => {
    const i = Math.min(list.length - 2, Math.floor(p));
    return list[i] + (list[i + 1] - list[i]) * (p - i);
  };
  const stage = document.querySelector('.stage'), wall = $('wall'), lead = $('lead'), hour = $('hour'), range = $('sun');
  const marks = [...$('marks').children];
  const scene = Scene($('sky'));
  const brush = wall.getContext('2d');
  const word = new Path2D(AQIM.logo.path);
  let day = calm.matches ? 2 : 0, goal = 2, touched = false;
  let born = 0, visible = true, queued = false, ratio = 1, drawn = -1, sway = [0, 0], pointer = [0, 0];

  /** 0 while the word stands on the wall, 1 once we are through it. */
  const entered = () => clamp(scrollY / (stage.clientHeight * 1.15));

  function paintWall(z) {
    const w = stage.clientWidth, h = stage.clientHeight;
    ratio = Math.min(devicePixelRatio, 2);
    const key = `${w} ${h} ${z.toFixed(4)}`;
    if (key === drawn) return;
    drawn = key;
    if (wall.width !== Math.round(w * ratio) || wall.height !== Math.round(h * ratio)) {
      wall.width = Math.round(w * ratio);
      wall.height = Math.round(h * ratio);
    }
    wall.style.visibility = z >= 1 ? 'hidden' : 'visible';
    if (z >= 1) return;
    const room = lead.offsetTop - 14; // above the opening words
    const size = Math.min(w * 0.84, room * 0.94);
    const start = size / 1024;
    const last = (Math.hypot(w, h) * 0.56) / AQIM.logo.r;
    const scale = start * Math.pow(last / start, Math.pow(z, 1.25));
    // Towards the deepest part of the letters, which ends in the middle.
    const at = smooth(clamp(z * 1.5));
    const from = [(w - size) / 2 + AQIM.logo.x * start, (room - size) / 2 + 8 + AQIM.logo.y * start];
    const x = from[0] + (w / 2 - from[0]) * at, y = from[1] + (h / 2 - from[1]) * at;
    brush.setTransform(ratio, 0, 0, ratio, 0, 0);
    brush.globalCompositeOperation = 'source-over';
    brush.fillStyle = '#fff';
    brush.fillRect(0, 0, w, h);
    brush.globalCompositeOperation = 'destination-out';
    brush.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * (x - AQIM.logo.x * scale), ratio * (y - AQIM.logo.y * scale));
    brush.fill(word, 'evenodd');
  }

  function frame(now) {
    queued = false;
    born ||= now;
    const z = entered();
    paintWall(z);
    lead.style.opacity = clamp(1 - z * 4);
    lead.style.visibility = z > 0.25 ? 'hidden' : 'visible';
    const shown = clamp((z - 0.86) / 0.14);
    hour.style.opacity = shown;
    hour.style.visibility = shown ? 'visible' : 'hidden';
    if (touched || calm.matches) day += (goal - day) * (calm.matches ? 1 : 0.14);
    else day = 2 * smooth(clamp((now - born - 250) / 3600)); // the sun rises in the letters
    if (scene && visible) {
      const tall = stage.clientHeight > stage.clientWidth;
      const horizon = tall ? 0.46 : 0.5;
      const light = between(LIGHT, day);
      const x = (t) => 0.92 - 0.84 * t;
      sway = sway.map((v, i) => v + (pointer[i] - v) * 0.06);
      scene.draw({
        light, horizon, intro: 1,
        sun: [x(between(SUN, day)), horizon + 0.02 - Math.pow(clamp(light + 0.02), 0.6) * (horizon - 0.12)],
        moon: [x(between(MOON.map((m) => m[0]), day)), horizon * between(MOON.map((m) => m[1]), day)],
        time: calm.matches ? 40 : 40 + (now - born) / 1000,
        shift: [sway[0] * 12, sway[1] * 6],
      });
    }
    if (!calm.matches && visible && !document.hidden) ask();
  }
  const ask = () => { if (!queued) queued = requestAnimationFrame(frame) > 0; };

  function tellHour(p) {
    const i = Math.round(p) - 1;
    range.setAttribute('aria-valuetext', HOURS[i][0]);
    if (marks[i].classList.contains('on')) return;
    marks.forEach((m, n) => m.classList.toggle('on', n === i));
    [$('prayer').textContent, $('deed').textContent] = HOURS[i];
  }
  const goTo = (p) => { touched = true; goal = p; tellHour(p); ask(); };
  range.addEventListener('input', () => goTo(+range.value));
  marks.forEach((m, i) => m.addEventListener('click', () => { range.value = i + 1; goTo(i + 1); }));
  tellHour(2);
  addEventListener('scroll', ask, { passive: true });
  new ResizeObserver(ask).observe(stage);
  document.fonts?.ready.then(() => { drawn = -1; ask(); });
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') pointer = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1];
  }, { passive: true });
  document.addEventListener('visibilitychange', ask);
  seen(stage.parentElement, (on) => { visible = on; ask(); });
  if (scene) scene.onload = ask;
  ask();

  // The download follows, except where the page already offers it.
  let atDoor = true, atInstall = false;
  // It comes back when the reader scrolls up, so it never lies over what they use.
  let lastY = 0, upwards = false;
  const float = () => $('float').classList.toggle('on', upwards && !atDoor && !atInstall);
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 24) return;
    upwards = scrollY < lastY;
    lastY = scrollY;
    float();
  }, { passive: true });
  seen(stage.parentElement, (on) => { atDoor = on; float(); });
  seen($('install'), (on) => { atInstall = on; float(); });

  let sound;
  const hear = $('hear');
  const playing = (on) => { hear.textContent = on ? 'أوقف الأذان' : 'اسمع الأذان'; };
  hear.addEventListener('click', () => {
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

  // ---- The mushaf ----------------------------------------------------------
  const leaves = [...document.querySelectorAll('.leaf')];
  const narrow = matchMedia('(max-width: 860px)');
  const SPREADS = ['الفاتحة وأول البقرة', 'آخر الإسراء وأول الكهف', 'من الكافرون إلى الناس'];
  const PAGES = ['سورة الفاتحة', 'أول البقرة', 'الإسراء والكهف', 'سورة الكهف', 'من الكافرون إلى المسد', 'من الإخلاص إلى الناس'];
  const key = $('word'), sense = $('sense');
  let page = 0, turnedByHand = false; // the page in view; both sides show on a wide screen
  function turn(to) {
    const step = narrow.matches ? 1 : 2;
    page = clamp(to, 0, 6 - step);
    if (step === 2) page -= page % 2;
    const open = page >> 1;
    leaves.forEach((leaf, i) => leaf.classList.toggle('turned', i < open));
    $('book').classList.toggle('other', page % 2 === 1);
    $('where').textContent = step === 2 ? SPREADS[open] : PAGES[page];
    $('before').disabled = page === 0;
    $('after').disabled = page >= 6 - step;
    key.tabIndex = page === 2 ? 0 : -1;
    tellWord(false);
  }
  function tellWord(on) {
    sense.hidden = !on;
    key.setAttribute('aria-expanded', String(on));
  }
  const byHand = (way) => { turnedByHand = true; turn(page + way * (narrow.matches ? 1 : 2)); };
  $('before').addEventListener('click', () => byHand(-1));
  $('after').addEventListener('click', () => byHand(1));
  let from = null, swiped = false;
  $('book').addEventListener('touchstart', (e) => { from = e.touches[0].clientX; swiped = false; }, { passive: true });
  $('book').addEventListener('touchend', (e) => {
    const by = e.changedTouches[0].clientX - from;
    if (Math.abs(by) > 45) { swiped = true; byHand(by > 0 ? 1 : -1); }
  });
  $('book').addEventListener('click', (e) => {
    if (swiped || sense.contains(e.target)) return;
    if (e.target === key) return tellWord(sense.hidden);
    byHand(e.clientX < innerWidth / 2 ? 1 : -1);
  });
  narrow.addEventListener('change', () => turn(page));
  turn(0);
  seen($('book'), (on) => { if (on) setTimeout(() => { if (!turnedByHand && page === 0) turn(2); }, 1300); }, 0.4);

  // ---- The Names -----------------------------------------------------------
  const wheel = $('wheel'), arc = $('arc'), STEP = 360 / AQIM.names.length;
  // They follow each other from right to left.
  wheel.append(...AQIM.names.map(([glyph], i) => {
    const s = document.createElement('span');
    s.textContent = glyph;
    s.style.transform = `rotate(${-i * STEP}deg) translateY(calc(var(--r) * -1))`;
    return s;
  }));
  const spans = [...wheel.children];
  let turnOf = 0, wanted = 0, shownName = -1, spinning = false, spread = 0;
  function nameAt(i) {
    const n = ((Math.round(i) % spans.length) + spans.length) % spans.length;
    if (n === shownName) return;
    spans[shownName]?.classList.remove('on');
    spans[n].classList.add('on');
    shownName = n;
    $('count').textContent = `${n + 1} من ${spans.length}`;
    $('name').classList.add('swap');
    clearTimeout(nameAt.wait);
    nameAt.wait = setTimeout(() => {
      const [glyph, name, brief] = AQIM.names[n];
      const drawing = $('drawn');
      drawing.textContent = glyph;
      drawing.style.scale = 1;
      // Its corners stay inside the circle.
      const fit = ($('name').clientWidth * 0.9) / Math.hypot(drawing.offsetWidth, drawing.offsetHeight);
      drawing.style.scale = Math.min(2.4, fit);
      $('said').textContent = name;
      $('brief').textContent = brief;
      $('name').classList.remove('swap');
    }, spread ? 200 : 0);
    spread = 1;
  }
  function spin() {
    turnOf += (wanted - turnOf) * (calm.matches ? 1 : 0.13);
    if (Math.abs(wanted - turnOf) < 0.002) turnOf = wanted;
    wheel.style.transform = `rotate(${turnOf * STEP}deg)`;
    spinning = turnOf !== wanted;
    if (spinning) requestAnimationFrame(spin);
  }
  const roll = (to) => {
    wanted = to;
    nameAt(to);
    if (!spinning) { spinning = true; requestAnimationFrame(spin); }
  };
  let grip = null, resting = false, inNames = false;
  arc.addEventListener('pointerdown', (e) => {
    grip = { x: e.clientX, from: wanted, moved: false };
    resting = true;
    arc.setPointerCapture(e.pointerId);
  });
  const width = () => (wheel.offsetTop - 46) * STEP * Math.PI / 180; // between two Names
  arc.addEventListener('pointermove', (e) => {
    if (!grip) return;
    const by = (e.clientX - grip.x) / width();
    grip.moved ||= Math.abs(by) > 0.15;
    roll(grip.from + by);
  });
  const drop = (e) => {
    if (!grip) return;
    // A touch without a drag picks the Name under it.
    const box = arc.getBoundingClientRect();
    roll(Math.round(grip.moved || e.type !== 'pointerup' ? wanted : grip.from - (e.clientX - box.left - box.width / 2) / width()));
    grip = null;
  };
  arc.addEventListener('pointerup', drop);
  arc.addEventListener('pointercancel', drop);
  $('earlier').addEventListener('click', () => { resting = true; roll(Math.round(wanted) - 1); });
  $('later').addEventListener('click', () => { resting = true; roll(Math.round(wanted) + 1); });
  seen($('name'), (on) => { inNames = on; }, 0.5);
  setInterval(() => { if (inNames && !resting && !calm.matches && !document.hidden) roll(Math.round(wanted) + 1); }, 4200);
  nameAt(0);
  document.fonts?.load('46px Names', AQIM.names[0][0]).then(() => { shownName = -1; spread = 0; nameAt(Math.round(wanted)); });

  // ---- The adhkar ----------------------------------------------------------
  const left = AQIM.adhkar.map((a) => a[4]);
  let group = 2;
  const often = (n) => (n === 1 ? 'مرة' : n === 2 ? 'مرتان' : n <= 10 ? 'مرات' : 'مرة');
  function showDhikr() {
    const [, title, , text, times, note] = AQIM.adhkar[group];
    $('title').textContent = title;
    $('text').textContent = text;
    $('note').textContent = note;
    count();
    doors.forEach((d, i) => {
      d.classList.toggle('on', i === group);
      d.setAttribute('aria-pressed', String(i === group));
    });
    function count() {
      const n = left[group];
      $('done').style.strokeDasharray = `${((times - n) / times) * 100} 100`;
      $('rest').textContent = n || '✓';
      $('tell').textContent = n ? (n === times ? `${often(n)}، المس لتعدّ` : 'بقي') : 'تقبّل الله';
      $('ring').setAttribute('aria-label', n ? `عُدّ، بقي ${n}` : 'تمّ، المس لتبدأ من جديد');
    }
    showDhikr.count = count;
  }
  const doors = AQIM.adhkar.map(([icon, title], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    const mark = document.createElement('span');
    mark.className = 'icon';
    mark.ariaHidden = 'true';
    for (const layer of [0, 1]) {
      const g = document.createElement('i');
      g.textContent = String.fromCharCode(icon.charCodeAt(0) + layer);
      mark.append(g);
    }
    b.append(mark, title);
    b.addEventListener('click', () => { group = i; showDhikr(); });
    return b;
  });
  $('doors').append(...doors);
  $('ring').addEventListener('click', () => {
    left[group] = left[group] ? left[group] - 1 : AQIM.adhkar[group][4];
    if (left[group] === 0) navigator.vibrate?.(40);
    showDhikr.count();
  });
  showDhikr();

  // ---- Friends -------------------------------------------------------------
  const SAY = [
    { to: 'خالد', text: 'كم بقي لك من وردك؟', by: 'خالد', back: 'صفحتان، سأتمّهما الآن إن شاء الله', then: 'أتممته والحمد لله', ends: true },
    { to: 'أحمد', text: 'بارك الله فيك', by: 'أحمد', back: 'وفيك بارك الله' },
    { to: 'الجميع', text: 'نبدأ سورة الكهف معًا يوم الجمعة؟', by: 'أحمد', back: 'نعم، بعد الفجر إن شاء الله' },
  ];
  const talk = $('talk'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const bubble = (kind, ...parts) => {
    const p = document.createElement('p');
    p.className = kind;
    p.append(...parts);
    talk.append(p);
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
        await wait(700);
        const typing = bubble('in dots', '...');
        await wait(1300);
        typing.remove();
        bubble('in', tag('b', line.by), text);
      }
      if (line.ends) {
        $('khalid').style.setProperty('--p', 100);
        $('khalid').querySelector('small').textContent = 'أتمّ ورده';
      }
      says.forEach((s, i) => { s.disabled = !!SAY[i].used; });
    });
    return b;
  });
  $('say').append(...says);
}
