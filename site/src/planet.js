// The Earth, over the whole page: the visitor turns it and touches a city.
import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, CatmullRomCurve3, LinearSRGBColorSpace, Mesh, NoToneMapping, PerspectiveCamera, Points, Raycaster, Scene, ShaderMaterial, Sphere, SphereGeometry, SRGBColorSpace, TextureLoader, TubeGeometry, Vector2, Vector3, WebGLRenderer } from 'three';
import { clamp, lerp, smooth, RAD } from './stage.js';

const on = (lat, lon, r = 1) => new Vector3(-Math.cos((lon + 180) * RAD) * Math.cos(lat * RAD), Math.sin(lat * RAD), Math.sin((lon + 180) * RAD) * Math.cos(lat * RAD)).multiplyScalar(r);
/** Where the sun stands overhead now. */
export function sunOver(ms = Date.now()) {
  const n = ms / 86400000 - 10957.5, g = (357.529 + 0.98560028 * n) * RAD, L = 280.459 + 0.98564736 * n + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g), e = 23.439 * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L * RAD), Math.cos(L * RAD)) / RAD, st = 280.46061837 + 360.98564736629 * n;
  return [Math.asin(Math.sin(e) * Math.sin(L * RAD)) / RAD, ((ra - st + 540) % 360 + 360) % 360 - 180];
}

export function Planet(canvas, labels, { cities, small, calm, picked }) {
  let gl;
  try { gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
  gl.toneMapping = NoToneMapping; gl.outputColorSpace = LinearSRGBColorSpace;
  const scene = new Scene(), camera = new PerspectiveCamera(32, 1, 0.01, 60), u = (value) => ({ value }), loader = new TextureLoader(), sun = u(new Vector3()), time = u(0), eye = u(new Vector3());
  const load = (url, srgb) => { const t = loader.load(url, () => { arrived += 1; owed = 90; }); if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); return t; };
  let arrived = 0, owed = 90;
  const show = 'vec3 seen(vec3 c) { vec3 o = max(c - .75, 0.); c = min(c, .75) + o / (1. + o * 2.2); return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }';
  const globe = new Mesh(new SphereGeometry(1, small ? 96 : 160, small ? 64 : 110), new ShaderMaterial({
    uniforms: { day: u(load(`/earth/day${small ? '-m' : ''}.webp`, true)), night: u(load('/earth/night.webp', true)), relief: u(load('/earth/relief.webp')), sun, eye, time },
    vertexShader: 'varying vec3 vP; varying vec2 vUv; void main() { vP = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `precision highp float; uniform sampler2D day, night, relief; uniform vec3 sun, eye; uniform float time; varying vec3 vP; varying vec2 vUv; ${show}
      void main() {
        vec3 N = normalize(vP), V = normalize(vP - eye); vec2 px = vec2(1. / 2048., 1. / 1024.);
        vec3 east = normalize(cross(vec3(0., 1., 0.), N)), north = cross(N, east);
        float hx = texture(relief, vUv + vec2(px.x, 0.)).r - texture(relief, vUv - vec2(px.x, 0.)).r, hy = texture(relief, vUv + vec2(0., px.y)).r - texture(relief, vUv - vec2(0., px.y)).r;
        float sea = smoothstep(.35, .65, texture(relief, vUv).g); vec3 n = normalize(N - (east * hx + north * hy) * 2.6 * (1. - sea));
        float s = dot(N, sun), lit = smoothstep(-.09, .30, s), high = max(dot(n, sun), 0.);
        vec3 land = texture(day, vUv).rgb; land = mix(vec3(dot(land, vec3(.3, .6, .1))), land, 1.12) * 1.30;
        vec3 c = land * (.05 + 1.25 * mix(high, max(s, 0.), .45)) * mix(vec3(1.25, .72, .48), vec3(1.), smoothstep(.0, .34, s));
        vec3 R = reflect(V, N); c += vec3(1., .9, .74) * sea * (pow(max(dot(R, sun), 0.), 90.) * .55 + pow(max(dot(R, sun), 0.), 14.) * .09) * lit;
        vec3 lamps = texture(night, vUv).rgb; float l = max(lamps.r - .02, 0.); c += (vec3(1.35, .78, .34) * l * l * 9. + vec3(1.3, .82, .42) * l * 1.6) * (1. - smoothstep(-.12, .10, s)); c += land * vec3(.20, .25, .40) * (1. - lit) * (.55 + .45 * max(-dot(V, n), 0.));
        float rim = pow(1. - max(-dot(V, N), 0.), 3.4); vec3 air = mix(vec3(.05, .07, .19), vec3(.26, .52, 1.0), smoothstep(-.25, .35, s)); air = mix(air, vec3(1., .46, .24), .5 * exp(-pow((s - .02) * 7., 2.)));
        c = mix(c, air, rim * .72 * smoothstep(-.42, .2, s)) + air * .035 * lit;
        gl_FragColor = vec4(seen(c), 1.);
      }` }));
  scene.add(globe);
  scene.add(new Mesh(new SphereGeometry(1.085, 96, 64), new ShaderMaterial({ side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { sun, eye },
    vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `precision highp float; uniform vec3 sun, eye; varying vec3 vP; void main() { vec3 V = normalize(vP - eye); float b = length(cross(eye, V)); float h = max(b - 1., 0.) / .085; vec3 at = normalize(eye + V * -dot(eye, V)); float s = dot(at, sun);
      float a = pow(max(1. - h, 0.), 3.1) * smoothstep(-.45, .3, s); vec3 c = mix(vec3(.16, .40, 1.), vec3(1., .42, .20), .65 * exp(-pow((s + .02) * 5.5, 2.))); gl_FragColor = vec4(c * a * .80, 1.); }` })));
  { // points of light, near and far
    const n = small ? 1400 : 3200, p = new Float32Array(n * 3), k = new Float32Array(n);
    for (let i = 0; i < n; i++) { const y = Math.random() * 2 - 1, a = Math.random() * 6.2832, r = Math.sqrt(1 - y * y); p.set([Math.cos(a) * r * 30, y * 30, Math.sin(a) * r * 30], i * 3); k[i] = Math.random() ** 7; }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('k', new BufferAttribute(k, 1));
    scene.add(new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { dpr: u(Math.min(devicePixelRatio, 2)) },
      vertexShader: 'attribute float k; uniform float dpr; varying float vA; void main() { vA = .22 + .78 * k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = dpr * (1.1 + 1.9 * k); }',
      fragmentShader: 'precision highp float; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.86, .92, 1.) * vA * smoothstep(1., .2, d), 1.); }' })));
  }
  const spots = cities.map((c) => on(c[1], c[2], 1.0015)), size = u(1), marked = u(-1);
  {
    const g = new BufferGeometry(), p = new Float32Array(spots.length * 3), id = new Float32Array(spots.length);
    spots.forEach((s, i) => { p.set([s.x, s.y, s.z], i * 3); id[i] = i; });
    g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('id', new BufferAttribute(id, 1));
    const m = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { size, marked, time, dpr: u(1), eye },
      vertexShader: 'attribute float id; uniform float size, marked, dpr; uniform vec3 eye; varying float vOn, vA; void main() { vOn = 1. - min(abs(id - marked), 1.); vA = smoothstep(.02, .18, dot(normalize(position), normalize(eye - position))); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); p.z -= .0006 * p.w; gl_Position = p; gl_PointSize = dpr * (vOn > .5 ? 54. : size); }',
      fragmentShader: `precision highp float; uniform float time; varying float vOn, vA; void main() { float d = length(gl_PointCoord - .5) * 2.; if (vOn > .5) { float w = fract(time * .55), ring = exp(-pow((d - .22 - w * .70) * 16., 2.)) * (1. - w), core = smoothstep(.20, .15, d); gl_FragColor = vec4(mix(vec3(1., .80, .46), vec3(1., .97, .90), core), max(core, ring * .9)); } else { float core = smoothstep(.62, .40, d); gl_FragColor = vec4(mix(vec3(.10, .07, .05), vec3(1., .85, .58), core), smoothstep(1., .72, d) * vA * .95); } }` }));
    m.renderOrder = 3; m.name = 'cities'; scene.add(m);
  }
  // The way from the city to the Kaaba, over the curve of the Earth.
  const makkah = on(21.4225, 39.8262);
  const wayPaint = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time, drawn: u(0) }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'precision highp float; uniform float time, drawn; varying vec2 vUv; void main() { if (vUv.x > drawn) discard; float run = pow(fract(vUv.x * 2.2 - time * .32), 5.); gl_FragColor = vec4(mix(vec3(.97, .74, .36), vec3(1.), run), .55 + .45 * run); }' });
  let way = null;
  function road(i) {
    if (way) { scene.remove(way); way.geometry.dispose(); way = null; }
    wayPaint.uniforms.drawn.value = calm ? 1 : 0;
    const a = on(cities[i][1], cities[i][2]), angle = a.angleTo(makkah);
    if (angle < 0.004) return;
    const pts = Array.from({ length: 65 }, (_, k) => { const t = k / 64; return a.clone().multiplyScalar(Math.sin((1 - t) * angle)).addScaledVector(makkah, Math.sin(t * angle)).normalize().multiplyScalar(1.002 + Math.sin(Math.PI * t) * angle * 0.055); });
    way = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 120, 0.0011 + 0.0012 * Math.min(1, angle), 6), wayPaint); way.renderOrder = 2; scene.add(way);
  }

  // ---- Turning it ------------------------------------------------------------------------------
  const view = { lat: 20, lon: 40, far: 7.5 }, goal = { lat: 20, lon: 40, far: 3.9 }, spin = { lat: 0, lon: 0 }, shift = new Vector2(), ray = new Raycaster(), ball = new Sphere(new Vector3(), 1), hit = new Vector3();
  let W = 1, H = 1, open = false, before = 0, sel = -1, laid = 0, fits = 3.9;
  const pool = Array.from({ length: small ? 9 : 18 }, () => { const b = document.createElement('span'); labels.append(b); return b; });
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    const r = Math.min(devicePixelRatio || 1, 2); gl.setPixelRatio(r); gl.setSize(W, H, false); scene.getObjectByName('cities').material.uniforms.dpr.value = r;
    camera.aspect = W / H; const tall = W < H; shift.set(tall ? 0 : W * 0.15, tall ? H * 0.12 : 0);
    camera.setViewOffset(W, H, shift.x, shift.y, W, H); camera.updateProjectionMatrix();
    fits = tall ? 0.78 / Math.sin(Math.atan(Math.tan(16 * RAD) * camera.aspect)) : 2.95; owed = 90;
  }
  const project = (p) => { const q = p.clone().project(camera); return [(q.x * 0.5 + 0.5) * W, (0.5 - q.y * 0.5) * H]; };
  function names() {
    const e = camera.position, dir = e.clone().normalize(), reach = Math.acos(clamp(1 / e.length())) , list = [];
    spots.forEach((p, i) => { const a = p.angleTo(dir); if (a < reach * 0.80) list.push([i === sel ? -1 : a, i]); });
    list.sort((a, b) => a[0] - b[0]);
    const kept = [];
    for (const [, i] of list) {
      if (kept.length === pool.length) break;
      const [x, y] = project(spots[i]), w = cities[i][0].length * 8.5 + 26;
      if (i !== sel && kept.some((k) => Math.abs(k.x - x) < (k.w + w) / 2 && Math.abs(k.y - y) < (k.i === sel ? 46 : 30))) continue;
      kept.push({ x, y, w, i });
    }
    pool.forEach((b, n) => { const k = kept[n]; b.hidden = !k; if (!k) return; if (b.textContent !== cities[k.i][0]) b.textContent = cities[k.i][0]; b.className = k.i === sel ? 'on' : ''; b.style.transform = `translate(${k.x.toFixed(1)}px,${k.y.toFixed(1)}px) translate(-50%,${k.i === sel ? '-175%' : '-135%'})`; });
  }
  function frame(stamp) {
    if (!open) return;
    requestAnimationFrame(frame);
    const dt = before ? Math.min(0.05, (stamp - before) / 1000) : 0.016; before = stamp; owed -= 1;
    if (calm && owed < 0) return;
    time.value = stamp / 1000;
    if (!held.size) { goal.lon += spin.lon * dt; goal.lat = clamp(goal.lat + spin.lat * dt, -72, 78); const k = Math.exp(-dt * 3); spin.lon *= k; spin.lat *= k; }
    const e = calm ? 1 : 1 - Math.exp(-dt * 4.2); let by = goal.lon - view.lon; view.lon += by * e; view.lat = lerp(view.lat, goal.lat, e); view.far = lerp(view.far, goal.far, calm ? 1 : 1 - Math.exp(-dt * 2.8));
    camera.position.copy(on(view.lat, view.lon, view.far)); camera.up.set(0, 1, 0); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); eye.value.copy(camera.position);
    size.value = lerp(15, 8, smooth(1.4, 4, view.far)); wayPaint.uniforms.drawn.value = Math.min(1, wayPaint.uniforms.drawn.value + dt / 1.6);
    gl.render(scene, camera);
    if ((laid = (laid + 1) % 2) === 0 || calm) names();
  }
  const held = new Map(); let moved = 0, apart = 0;
  const speed = () => ((view.far - 1) / H) * 2 * Math.tan(16 * RAD) / RAD;
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture?.(e.pointerId); held.set(e.pointerId, [e.clientX, e.clientY]); if (held.size === 1) moved = 0; apart = 0; spin.lat = spin.lon = 0; owed = 90; });
  canvas.addEventListener('pointermove', (e) => {
    const p = held.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; held.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); owed = 90;
    if (held.size === 1) { const k = speed(), c = Math.max(0.3, Math.cos(goal.lat * RAD)); goal.lon -= (dx * k) / c; goal.lat = clamp(goal.lat + dy * k, -72, 78); view.lon = lerp(view.lon, goal.lon, 0.7); view.lat = lerp(view.lat, goal.lat, 0.7); spin.lon = -(dx * k) / c * 22; spin.lat = dy * k * 22; }
    else { const [a, b] = [...held.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (apart) zoom(apart / d); apart = d; }
  });
  const up = (e) => {
    if (!held.delete(e.pointerId)) return; apart = 0; owed = 90;
    if (e.type !== 'pointerup' || moved > 9 || held.size) return;
    let best = -1, d = 1e9; const reach = Math.acos(clamp(1 / view.far)), dir = camera.position.clone().normalize();
    spots.forEach((p, i) => { if (p.angleTo(dir) > reach) return; const [x, y] = project(p), q = Math.hypot(x - e.clientX, y - e.clientY); if (q < d) { d = q; best = i; } });
    if (d > 40) { ray.setFromCamera(new Vector2((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2), camera); if (!ray.ray.intersectSphere(ball, hit)) return; let a = 1e9; spots.forEach((p, i) => { const q = p.angleTo(hit); if (q < a) { a = q; best = i; } }); }
    if (best >= 0) picked(best);
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  function zoom(k) { goal.far = clamp(1 + (goal.far - 1) * k, 1.32, fits * 1.7); owed = 90; }
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0016)); }, { passive: false });
  addEventListener('resize', () => { if (open) resize(); });
  return {
    zoom,
    select(i, close) {
      sel = i; marked.value = i; road(i); owed = 90; spin.lat = spin.lon = 0;
      goal.lat = clamp(cities[i][1], -60, 66); goal.lon = view.lon + ((((cities[i][2] - view.lon) % 360) + 540) % 360) - 180;
      if (close) goal.far = Math.min(goal.far, W < H ? 3.0 : 2.3);
    },
    open(i) { open = true; before = 0; const s = on(...sunOver()); sun.value.copy(s).normalize(); resize(); goal.far = fits; view.far = calm ? fits : fits * 1.9; view.lon = cities[i][2] - (calm ? 0 : 75); view.lat = 12; this.select(i); requestAnimationFrame(frame); },
    close() { open = false; },
  };
}
