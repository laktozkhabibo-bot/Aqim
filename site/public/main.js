{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 860px)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const near = (from, to, k) => (Math.abs(to - from) < 1e-3 ? to : from + (to - from) * (calm ? 1 : k));
  /** Runs [act] whenever [node] comes into view, or leaves it. */
  const seen = (node, act, at = 0) => new IntersectionObserver(([e]) => act(e.isIntersecting), { threshold: at }).observe(node);
  const minutes = () => Date.now() / 60000;

  const light = Light.start($('light'), small);
  const boxes = [...document.querySelectorAll('[data-light]')];
  let now = 0, born = 0, visible = true, queued = false;
  /** How near each chapter is to rest: 1 when its box holds all the lights. */
  let rest = { name: 0 };

  // ---- The adhan, round the earth -------------------------------------------
  const PRAYERS = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
  const CITIES = GLOBE.cities, MAKKAH = CITIES[0];
  const calls = []; // every adhan of these days: [minute, city, prayer], in order
  const callsOf = CITIES.map(() => []);
  {
    const today = Math.floor(minutes() / 1440);
    CITIES.forEach((city, i) => {
      for (let day = today - 2; day <= today + 2; day++) {
        Times.dayAt(city, day).forEach((at, prayer) => {
          calls.push([at, i, prayer]);
          callsOf[i].push(at);
        });
      }
      callsOf[i].sort((a, b) => a - b);
    });
    calls.sort((a, b) => a[0] - b[0]);
  }
  const nameOf = (at, city, prayer) => {
    const friday = new Date((at + CITIES[city][2] * 4) * 60000).getUTCDay() === 5;
    return prayer === 1 && friday ? 'الجمعة' : PRAYERS[prayer];
  };
  const count = (n) => (n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتين' : n <= 10 ? `${n} دقائق` : `${n} دقيقة`);

  const heat = new Float32Array(CITIES.length);
  function warm(minute, fade) {
    for (let i = 0; i < CITIES.length; i++) {
      let last = -1e9;
      for (const at of callsOf[i]) { if (at > minute) break; last = at; }
      heat[i] = Math.exp(-(minute - last) / fade);
    }
    light?.setHeat(heat);
  }

  // The visitor's own city, by the time zone of their device. Nothing is sent.
  const zone = GLOBE.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone);
  let mine = Math.max(0, CITIES.findIndex((c) => c[3] === zone));

  const LAPSE = calm ? 0 : 6; // seconds: the last day goes by, then it is now
  const eye = { lat: 18, lon: CITIES[mine][2] };
  let grip = null, held = -1e9, told = 0, telling = null, warmed = -1;
  let globe = null;

  function tell() {
    const minute = minutes();
    const recent = calls.filter(([at]) => at <= minute && at > minute - 12).sort((a, b) => a[1] - b[1]); // the best known first
    if (!recent.length) {
      telling = null;
      const next = calls.find(([at]) => at > minute);
      $('live').textContent = `الأذان التالي للعالم في ${CITIES[next[1]][0]} بعد ${count(Math.ceil(next[0] - minute))}`;
      return;
    }
    telling = recent[told++ % Math.min(recent.length, 8)];
    const [at, city, prayer] = telling, ago = Math.floor(minute - at), called = `ل${nameOf(at, city, prayer).slice(1)}`;
    $('live').textContent = ago < 4 ? `يؤذَّن الآن ${called} في ${CITIES[city][0]}` : `أُذّن ${called} في ${CITIES[city][0]} قبل ${count(ago)}`;
    $('tagCity').textContent = CITIES[city][0];
  }

  const earth = $('earth');
  earth.addEventListener('pointerdown', (e) => {
    grip = { x: e.clientX, y: e.clientY, lat: eye.lat, lon: eye.lon };
    earth.setPointerCapture(e.pointerId);
  });
  earth.addEventListener('pointermove', (e) => {
    if (!grip) return;
    const k = 62 / (earth.clientWidth * 0.43);
    eye.lon = grip.lon - (e.clientX - grip.x) * k;
    if (e.pointerType === 'mouse') eye.lat = clamp(grip.lat + (e.clientY - grip.y) * k, -70, 70);
    held = now;
    ask();
  });
  for (const end of ['pointerup', 'pointercancel']) earth.addEventListener(end, () => { grip = null; });

  // ---- Your city --------------------------------------------------------------
  const picker = $('city');
  picker.append(...CITIES.map(([name], i) => new Option(name, i)).sort((a, b) => a.text.localeCompare(b.text, 'ar')));
  const clockOf = (at, city) => new Date(at * 60000).toLocaleTimeString('ar-EG-u-nu-latn', { timeZone: GLOBE.zones[city[3]], hour: 'numeric', minute: '2-digit' });
  let due = null, reach = 0;
  function choose(i) {
    mine = i;
    picker.value = i;
    const city = CITIES[i];
    $('chosen').textContent = city[0];
    light?.setCity(city);
    reach = 0;
    const angle = Times.qibla(city);
    $('needle').style.transform = `rotate(${angle}deg)`;
    $('bearing').textContent = i === 0 ? 'أنت في مكة المكرمة، والكعبة أمامك' : `القبلة على ${Math.round(angle)} درجة من الشمال`;
    dues();
    ask();
  }
  function dues() {
    const { next, today } = Times.around(CITIES[mine], minutes());
    due = next;
    $('which').textContent = nameOf(next.at, mine, next.prayer);
    $('five').replaceChildren(...today.map((at, p) => {
      const li = document.createElement('li');
      li.textContent = nameOf(at, mine, p);
      li.append(Object.assign(document.createElement('b'), { textContent: clockOf(at, CITIES[mine]) }));
      li.classList.toggle('on', Math.abs(at - next.at) < 1);
      return li;
    }));
  }
  function tick() {
    let left = Math.ceil(due.at * 60 - Date.now() / 1000);
    if (left <= 0) { dues(); left = Math.ceil(due.at * 60 - Date.now() / 1000); }
    const two = (n) => String(n).padStart(2, '0');
    $('clock').textContent = `${Math.floor(left / 3600)}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`;
  }
  picker.addEventListener('change', () => choose(+picker.value));
  choose(mine);
  tick();
  setInterval(tick, 1000);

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

  // ---- The Names ------------------------------------------------------------
  const crisp = $('crisp');
  let nameNow = 0, landing = 1, nameByHand = false, ready = false;
  /** Draws a Name inside the circle that fills [canvas], as large as it fits. */
  function drawName(canvas, size, glyph) {
    canvas.width = canvas.height = size;
    const c = canvas.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff';
    c.font = `${size * 0.3}px Names`;
    const m = c.measureText(glyph);
    const [l, r, u, d] = [m.actualBoundingBoxLeft, m.actualBoundingBoxRight, m.actualBoundingBoxAscent, m.actualBoundingBoxDescent];
    const k = (size * 0.84) / Math.hypot(l + r, u + d);
    c.font = `${size * 0.3 * k}px Names`;
    c.fillText(glyph, size / 2 + ((l - r) / 2) * k, size / 2 + ((u - d) / 2) * k);
  }
  function showName(i, still) {
    const n = (i + AQIM.names.length) % AQIM.names.length, [glyph, name, brief] = AQIM.names[n];
    nameNow = n;
    crisp.classList.remove('on');
    const sheet = document.createElement('canvas');
    drawName(sheet, 420, glyph);
    light?.setName(Light.trace(sheet, light.N), !still);
    landing = still || calm ? 1 : 0;
    $('count').textContent = `${n + 1} من ${AQIM.names.length}`;
    $('brief').textContent = brief;
    $('round').setAttribute('aria-label', name);
    clearTimeout(showName.wait);
    showName.wait = setTimeout(() => {
      drawName(crisp, Math.round($('round').clientWidth * Math.min(devicePixelRatio, 2)), glyph);
      ready = true;
    }, still ? 0 : 900);
    ready = false;
    ask();
  }
  $('round').setAttribute('role', 'img');
  $('earlier').addEventListener('click', () => { nameByHand = true; showName(nameNow - 1); });
  $('later').addEventListener('click', () => { nameByHand = true; showName(nameNow + 1); });
  setInterval(() => { if (rest.name > 0.98 && !nameByHand && !calm && !document.hidden) showName(nameNow + 1); }, 6000);
  (document.fonts?.load('46px Names', AQIM.names[0][0]) ?? Promise.resolve()).then(() => showName(0, true));

  // ---- The masbaha ----------------------------------------------------------
  const said = AQIM.adhkar.map(() => 0);
  let group = 2, lit = 0, spin = 0;
  const often = (n) => (n === 1 ? 'مرة' : n === 2 ? 'مرتان' : n <= 10 ? 'مرات' : 'مرة');
  function counted() {
    const times = AQIM.adhkar[group][4], left = times - said[group];
    lit = Math.round((said[group] / times) * 33);
    $('rest').textContent = left || '✓';
    $('tell').textContent = left ? (left === times ? `${often(left)}، المس لتعدّ` : 'بقي') : 'تقبّل الله';
    $('ring').setAttribute('aria-label', `${AQIM.adhkar[group][3]}، ${left ? `بقي ${left}` : 'تمّ'}`);
    ask();
  }
  function showDhikr() {
    const [, title, , text, , note] = AQIM.adhkar[group];
    $('title').textContent = title;
    $('text').textContent = text;
    $('text').classList.toggle('long', text.length > 90);
    $('note').textContent = note;
    doors.forEach((d, i) => {
      d.classList.toggle('on', i === group);
      d.setAttribute('aria-pressed', String(i === group));
    });
    counted();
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
    said[group] = (said[group] + 1) % (AQIM.adhkar[group][4] + 1);
    navigator.vibrate?.(said[group] === AQIM.adhkar[group][4] ? 60 : 12);
    counted();
  });
  showDhikr();

  // ---- The mushaf -----------------------------------------------------------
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

  // ---- Fajr -------------------------------------------------------------------
  // The village wakes, then the morning is gathered into the word.
  const LIGHT = [-0.4, -0.07, 1], SUN = [-0.1, 0.02, 0.5], MOON = [[0.13, 0.17], [0.1, 0.2], [0.1, 0.2]];
  const between = (list, p) => {
    const i = Math.min(list.length - 2, Math.floor(p));
    return list[i] + (list[i + 1] - list[i]) * (p - i);
  };
  const dawn = $('dawn'), stage = document.querySelector('.stage'), wall = $('wall'), lead = $('lead'), sky = $('sky');
  const scene = Scene(sky), brush = wall.getContext('2d'), word = new Path2D(AQIM.logo.path);
  let ratio = 1, drawn = '';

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

  function morning() {
    const box = dawn.getBoundingClientRect(), tall = stage.clientHeight;
    if (box.top > tall || box.bottom < 0) return;
    const p = clamp(-box.top / (box.height - tall)), come = smooth(clamp((1 - box.top / tall - 0.3) / 0.7));
    const z = 1 - clamp((p - 0.5) / 0.42);
    paintWall(z);
    sky.style.opacity = come;
    const words = clamp(p / 0.08) * clamp((0.44 - p) / 0.1);
    $('rise').style.opacity = words;
    const shown = clamp((0.12 - z) / 0.1);
    lead.style.opacity = shown;
    lead.style.visibility = shown ? 'visible' : 'hidden';
    if (!scene) return;
    const day = 0.12 + smooth(clamp(p / 0.62)) * 1.5, bright = between(LIGHT, day);
    const horizon = stage.clientHeight > stage.clientWidth ? 0.46 : 0.5, x = (v) => 0.92 - 0.84 * v;
    scene.draw({
      light: bright, horizon, intro: 1,
      sun: [x(between(SUN, day)), horizon + 0.02 - Math.pow(clamp(bright + 0.02), 0.6) * (horizon - 0.12)],
      moon: [x(between(MOON.map((m) => m[0]), day)), horizon * between(MOON.map((m) => m[1]), day)],
      time: 40 + now, shift: [0, 0],
    });
  }
  if (scene) scene.onload = () => ask();

  // ---- One frame --------------------------------------------------------------
  const REACH = { globe: 0.43, name: 0.5, beads: 0.45, people: 0.41, dust: 0.5 };
  let arrived = 0, glow = 0;
  const tagCity = $('tagCity'), tagMakkah = $('tagMakkah'), halo = $('halo');
  const folk = [...$('circle').children];
  const book = $('book'), view = book.parentElement;

  function pin(node, place, shown) {
    const q = Light.apply(globe.turn, Light.onSphere(place[1], place[2])), [x, y] = Light.cast(q, globe.box);
    node.style.opacity = shown && q[2] > 0.2 ? 1 : 0;
    node.style.transform = `translate(${x}px,${y}px) translate(-50%,-34px)`;
  }

  function frame(stamp) {
    queued = false;
    now = stamp / 1000;
    born ||= now;
    const high = innerHeight, mid = high / 2;
    const spots = boxes.map((node) => {
      const r = node.getBoundingClientRect(), kind = node.dataset.light;
      return { kind, box: [r.left + r.width / 2, r.top + r.height / 2, r.width * REACH[kind]] };
    });
    let i = 0;
    while (i < spots.length - 1 && spots[i + 1].box[1] <= mid) i++;
    const a = spots[i], b = spots[Math.min(i + 1, spots.length - 1)];
    const t = a === b ? 0 : clamp(((mid - a.box[1]) / (b.box[1] - a.box[1]) - 0.24) / 0.52);
    const share = (kind) => (a.kind === kind ? 1 - t : 0) + (b.kind === kind && a !== b ? t : 0);
    rest = { name: share('name') };

    // The earth: first its last day goes by, then it follows the adhan.
    const lapse = LAPSE ? clamp((now - born - 0.4) / LAPSE) : 1, ease = 1 - Math.pow(1 - lapse, 2.2);
    const minute = minutes() - (1 - ease) * 1440, onGlobe = share('globe');
    let turn = Light.flat(0);
    globe = null;
    if (onGlobe) {
      const second = i > 0 ? 1 : a.kind === 'globe' && b.kind === 'globe' ? t : 0;
      const city = CITIES[mine], both = second > 0.5;
      if (lapse < 1) {
        const home = telling ? CITIES[telling[1]] : city;
        eye.lat += (home[1] * 0.45 + 6 - eye.lat) * 0.02;
        eye.lon = home[2] - 330 * (1 - ease);
      } else if (both || now - held > 5) {
        const goal = both ? [clamp((city[1] + 21.4) / 2, -40, 48), city[2] + (((39.8 - city[2] + 540) % 360) - 180) * 0.42]
          : telling ? [CITIES[telling[1]][1] * 0.55 + 4, CITIES[telling[1]][2]] : [14, eye.lon + 1];
        const k = calm ? 1 : 0.035;
        eye.lat += (goal[0] - eye.lat) * k;
        eye.lon += ((((goal[1] - eye.lon) % 360) + 540) % 360 - 180) * k;
      }
      turn = Light.facing(eye.lat, eye.lon);
      const k = a.kind === b.kind ? smooth(t) : 0;
      const at = a.kind !== 'globe' ? b.box : a.box.map((v, n) => v + (b.box[n] - v) * k);
      globe = { box: at, turn };
      if (lapse < 1 || now - warmed > 1) { warm(minute, lapse < 1 ? 40 : 7); warmed = now; }
      reach = both ? Math.min(1.01, reach + (calm ? 1 : 0.012)) : 0;
      halo.style.transform = `translate(${at[0] - 100}px,${at[1] - 100}px) scale(${(at[2] * 1.29) / 100})`;
      halo.style.opacity = clamp(1 - (1 - onGlobe) * 2.2);
      const still = clamp(1 - (1 - onGlobe) * 4);
      if (both) tagCity.textContent = city[0];
      else if (telling) tagCity.textContent = CITIES[telling[1]][0];
      pin(tagCity, both ? city : telling ? CITIES[telling[1]] : city, still > 0.6 && (both ? mine !== 0 : lapse >= 1 && !!telling) && Math.abs(t - 0.5) > 0.3);
      pin(tagMakkah, MAKKAH, both && still > 0.6 && (t > 0.8 || i > 0));
      glow = clamp((second - 0.5) * 2) * still;
    } else if (halo.style.opacity !== '0') {
      halo.style.opacity = tagCity.style.opacity = tagMakkah.style.opacity = 0;
      glow = 0;
    }

    const goalSpin = (lit / 33) * Math.PI * 2;
    spin = near(spin, goalSpin, 0.12);
    folk.done = near(folk.done ?? 0, arrived, 0.05);
    const people = Light.tilted(-0.7 + (calm ? 0 : 0.22 * Math.sin(now * 0.3)));
    const turns = { globe: turn, name: Light.flat(), beads: Light.flat(spin), people, dust: Light.flat(now * 0.015) };
    if (share('people')) {
      const { box } = spots.find((s) => s.kind === 'people'), home = $('circle').getBoundingClientRect(), whole = share('people') > 0.9;
      folk.forEach((node, n) => {
        const w = (n / 9) * Math.PI * 2, [x, y] = Light.cast(Light.apply(people, [Math.sin(w), 0, Math.cos(w)]), box);
        node.style.transform = `translate(${x - home.left}px,${y - home.top}px) translate(-50%,${box[2] * 0.12 + 6}px)`;
        node.style.opacity = whole ? 1 : 0;
      });
    }

    // While its box is full, the Name changes in place.
    landing = Math.min(1, landing + 0.014);
    const changing = landing < 1 && rest.name === 1;
    crisp.classList.toggle('on', ready && rest.name > 0.97 && landing > 0.9);
    const spot = ({ kind, box }) => ({ shape: kind, box, turn: turns[kind] });
    const place = changing ? spots.find((s) => s.kind === 'name') : null;
    if (visible && dawn.getBoundingClientRect().top > 0) {
      const [lat, lon] = Times.sun(minute);
      light?.draw({
        from: changing ? { ...spot(place), shape: 'before', kind: 'name' } : spot(a),
        to: changing ? spot(place) : spot(b),
        t: changing ? landing : t, scatter: a.kind === b.kind && !changing ? 0 : 0.7,
        now: calm ? 4 : now, sun: Light.onSphere(lat, lon), scroll: scrollY / high, stars: 1 - 0.4 * onGlobe,
        globe, cities: clamp(1 - (1 - onGlobe) * 3), ways: { all: glow, one: mine ? glow : 0, grow: reach },
        done: lit, arrived: folk.done, hush: crisp.classList.contains('on') ? 0.75 : 0,
      });
    }

    // The mushaf rises to the reader as it comes.
    const r = view.getBoundingClientRect(), up = smooth(clamp((high * 1.05 - r.top) / (high * 0.8)));
    if (r.top < high && r.bottom > 0) {
      book.style.transform = up < 1 && !calm ? `rotateX(${(1 - up) * 62}deg) scale(${0.72 + 0.28 * up})` : '';
      view.style.setProperty('--open', up);
    }
    morning();
    if (!calm && !document.hidden && visible) ask();
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }

  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { drawn = ''; ask(); });
  document.addEventListener('visibilitychange', () => ask());
  // Below the morning nothing moves any more.
  seen($('dawn'), (on) => { visible = on || $('dawn').getBoundingClientRect().top > 0; ask(); });
  if (!light) document.documentElement.classList.add('plain');
  tell();
  if (LAPSE) $('live').textContent = 'هكذا طاف الأذان في آخر 24 ساعة';
  setTimeout(() => { tell(); setInterval(() => { if (scrollY < innerHeight && !document.hidden) { tell(); if (calm) ask(); } }, 6000); }, LAPSE * 1000 + 300);

  // The download comes back when the reader scrolls up, so it never lies over
  // what they are using, and stays away where the page already offers it.
  let lastY = 0, upwards = false, atTop = true, atDawn = false;
  const float = () => $('float').classList.toggle('on', upwards && !atTop && !atDawn);
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 24) return;
    upwards = scrollY < lastY;
    lastY = scrollY;
    float();
  }, { passive: true });
  seen($('top'), (on) => { atTop = on; float(); });
  seen($('dawn'), (on) => { atDawn = on; float(); });

  // ---- Friends ----------------------------------------------------------------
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
        arrived = 1;
      }
      says.forEach((s, i) => { s.disabled = !!SAY[i].used; });
    });
    return b;
  });
  $('say').append(...says);
}
