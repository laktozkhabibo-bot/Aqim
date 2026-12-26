import { CanvasTexture, DoubleSide, Group, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, NoBlending, NoToneMapping, OrthographicCamera, PerspectiveCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, LinearSRGBColorSpace, TextureLoader, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget } from 'three';
// The stage both worlds stand on: the sky of six hours, the light they share, and
// the last touch the picture gets before it is shown.
import { COMMON, VERT } from './glsl.js';

export const RAD = Math.PI / 180;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const toward = (az, el) => new Vector3(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), -Math.cos(az * RAD) * Math.cos(el * RAD));

/** hours: what each hour is like. lights: for each baked light, the address of an hour's picture. */
export function Stage(canvas, { small, calm, hours, lights, scales, linear = false }) {
  let gl;
  try { gl = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }); } catch { return null; }
  gl.toneMapping = NoToneMapping;
  gl.outputColorSpace = LinearSRGBColorSpace; // the last pass writes sRGB itself
  gl.autoClear = false;
  gl.info.autoReset = false;

  // ---- Pictures ---------------------------------------------------------------
  const loader = new TextureLoader(), aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
  const blank = new CanvasTexture(Object.assign(document.createElement('canvas'), { width: 2, height: 2 }));
  const picture = (url, { srgb = true, repeat = false, mips = true } = {}) => new Promise((done) => {
    loader.load(url, (t) => {
      if (srgb) t.colorSpace = SRGBColorSpace;
      if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
      t.generateMipmaps = mips;
      t.minFilter = mips ? LinearMipmapLinearFilter : LinearFilter;
      t.anisotropy = mips ? aniso : 1;
      gl.initTexture(t);
      done(t);
    }, undefined, () => done(blank));
  });
  const HOURS = hours, hourReady = HOURS.map(() => null), hourAsked = HOURS.map(() => null);
  const askHour = (i) => (hourAsked[i] ??= Promise.all([
    picture(`/river/sky-${HOURS[i].name}${small ? '-m' : ''}.webp`, { mips: false }),
    picture(`/river/env-${HOURS[i].name}.webp`),
    ...lights.map((l) => picture(l(HOURS[i].name), { srgb: !linear })),
  ]).then(([sky, env, ...light]) => { env.wrapS = RepeatWrapping; hourReady[i] = { sky, env, light }; }));

  // ---- What all materials know --------------------------------------------------
  const u = (value) => ({ value });
  const G = {
    skyA: u(blank), skyB: u(blank), envA: u(blank), envB: u(blank), wave: u(blank), blend: u(0), time: u(0), flip: u(1), fogDense: u(0.01),
    eye: u(new Vector3()), sunDir: u(new Vector3(0, 1, 0)), sunCol: u(new Vector3()), discCol: u(new Vector3()), disc: u(new Vector4()),
  };
  const paint = (fragmentShader, uniforms = {}, more = {}) => new ShaderMaterial({ vertexShader: VERT, fragmentShader: COMMON + fragmentShader, uniforms: { ...G, ...uniforms }, ...more });

  const scene = new Scene(), river = new Group();
  scene.add(river);
  const camera = new PerspectiveCamera(38, 1, 0.05, 2400);
  const add = (geometry, material, parent = river) => { const m = new Mesh(geometry, material); m.frustumCulled = false; parent.add(m); return m; };

  // ---- Sky --------------------------------------------------------------------
  const dome = add(new SphereGeometry(900, 32, 20), paint(`
    varying vec3 vP;
    void main() { gl_FragColor = vec4(heaven(normalize(vP - vec3(eye.x, eye.y * flip, eye.z))), 1.); }`, {}, { side: DoubleSide, depthWrite: false }));
  dome.renderOrder = -10;

  // ---- The hour ------------------------------------------------------------------
  const v3 = (t, a, b, k) => t.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)), low = new Vector2();
  const lit = lights.map(() => ({ A: u(blank), B: u(blank), powerA: u(1), powerB: u(1), of: '' }));
  /** Sets sky, light and haze for hour 0 (fajr) to 5 (sunrise) and what lies between. */
  // The meadow drinks light that would burn a white wall.
  const gain = ({ bright = 1 }, i) => (i ? bright : 1 + (bright - 1) * 0.12);
  function setHour(hour, { ahead = false, from = 0.18, to = 0.72, rise = 1 } = {}) {
    hour = clamp(hour, 0, HOURS.length - 1);
    const a = Math.min(HOURS.length - 2, Math.floor(hour)), k = smooth(from, to, hour - a), A = HOURS[a], B = HOURS[a + 1];
    askHour(a); if (hour - a > 0.02 || ahead) askHour(a + 1);
    const ra = hourReady[a] ?? hourReady.find(Boolean), rb = hourReady[a + 1] ?? ra;
    if (ra) { G.skyA.value = ra.sky; G.envA.value = ra.env; }
    if (rb) { G.skyB.value = rb.sky; G.envB.value = rb.env; }
    lit.forEach((l, i) => {
      if (ra) { l.A.value = ra.light[i]; l.powerA.value = scales[l.of + HOURS[hourReady.indexOf(ra)].name] ?? 1; l.powerA.value *= gain(HOURS[hourReady.indexOf(ra)], i); }
      if (rb) { l.B.value = rb.light[i]; l.powerB.value = scales[l.of + HOURS[hourReady.indexOf(rb)].name] ?? 1; l.powerB.value *= gain(HOURS[hourReady.indexOf(rb)], i); }
    });
    G.blend.value = k;
    G.fogDense.value = lerp(A.fog, B.fog, k);
    G.sunDir.value.copy(toward(...A.sun)).lerp(toward(...B.sun), k).normalize();
    // Between two suns the light sinks, so the shadows never jump.
    v3(G.sunCol.value, A.light, B.light, k).multiplyScalar(1 - 0.55 * Math.sin(k * Math.PI));
    const da = A.disc, db = B.disc, d = da && db ? (k < 0.5 ? da : db) : da ?? db, on = (da ? 1 - k : 0) + (db ? k : 0);
    if (d) { const p = toward(d[0], d[1] - (1 - on) * 4 - (1 - rise) * 7); G.disc.value.set(p.x, p.y, p.z, d[2] * RAD); G.discCol.value.set(...d[3]).multiplyScalar(on); } else G.disc.value.w = 0;
    return { A, B, k, of: (key) => lerp(A[key], B[key], k) };
  }

  // ---- Passes over the whole picture --------------------------------------------
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new PlaneGeometry(2, 2), screen = new Mesh(sheet), stageS = new Scene();
  screen.frustumCulled = false;
  stageS.add(screen);
  const whole = (fragmentShader, uniforms) => new ShaderMaterial({ depthTest: false, depthWrite: false, blending: NoBlending, uniforms, vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `precision highp float; varying vec2 vUv; ${fragmentShader}` });
  const run = (material, target) => { screen.material = material; gl.setRenderTarget(target); gl.render(stageS, flat); };

  // ---- Solid things: marble letters, wood, leather, a phone ----------------------------
  const solid = (color, { shine = 0.04, blur = 3, glow = 0, sheen = 0 } = {}, more) => paint(`
    uniform vec3 color; uniform float shine, blur, glow, sheen, show; varying vec3 vP, vN;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (dot(N, V) > 0.) N = -N;
      vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) + sunCol * max(dot(N, sunDir), 0.) * .8 + around(vec3(0., .2, 1.), 5.) * .25;
      float f = shine + (1. - shine) * pow(1. - clamp(-dot(N, V), 0., 1.), 5.);
      vec3 c = mix(color * l, around(reflect(V, N), blur) * mix(vec3(1.), color, sheen), f) + color * glow;
      gl_FragColor = vec4(haze(c, vP), show);
    }`, { color: u(new Vector3(...color)), shine: u(shine), blur: u(blur), glow: u(glow), sheen: u(sheen), show: u(1) }, more);

  // ---- The picture as the eye keeps it ----------------------------------------------------------------
  let picture1, chain = [], W = 0, H = 0, ratio = 1, load = 1;
  const target = (w, h, extra) => new WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), { type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, ...extra });
  const down = whole(`uniform sampler2D was; uniform vec2 px; uniform float first;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 s = texture(was, vUv + vec2(i, j) * px).rgb; if (!(dot(s, s) < 1e7)) s = vec3(0.); if (first > .5) { float l = max(s.r, max(s.g, s.b)); s = min(s, vec3(6.)) * smoothstep(.86, 1.7, l); } c += s * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); } gl_FragColor = vec4(c / 16., 1.); }`, { was: u(null), px: u(new Vector2()), first: u(0) });
  const upward = whole(`uniform sampler2D was, own; uniform vec2 px;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture(was, vUv + vec2(i, j) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .85 + texture(own, vUv).rgb, 1.); }`, { was: u(null), own: u(null), px: u(new Vector2()) });
  const last = whole(`uniform sampler2D was, glow, wave; uniform float time, veil, rush, dark, gold; uniform vec2 size; uniform vec3 veilCol;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 m = vUv - .5; float r = dot(m, m);
      vec2 s = m * r * rush;
      vec3 c = vec3(texture(was, vUv - s).r, texture(was, vUv).g, texture(was, vUv + s).b);
      c += texture(glow, vUv).rgb * .55;
      c *= 1. - r * .42;
      c *= mix(vec3(1.), vec3(.40, .46, .72), dark);
      c = mix(c, pow(max(c, 0.), vec3(.92)) * mix(vec3(2.1, 1.62, 1.10), vec3(2.1, 1.62, 1.28), smoothstep(.3, .8, vUv.y)), gold); // the first sun on everything below
      vec3 over = max(c - .72, 0.); c = min(c, .72) + over / (1. + over * 2.4); // a soft shoulder, nothing burns out
      if (veil > 0.) { // mist that comes over the road and leaves it elsewhere
        vec2 p = vUv * vec2(size.x / size.y, 1.); float n = texture(wave, p * .22 + vec2(time * .030, time * .008)).z * .6 + texture(wave, p * .55 - vec2(time * .024, 0.)).z * .4;
        c = mix(c, veilCol * (.90 + .22 * n), smoothstep(0., 1., clamp(veil * 1.75 - n * .75 - .30 * (1. - vUv.y) * (1. - veil), 0., 1.)));
      }
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (hash(gl_FragCoord.xy + fract(time) * 91.) - .5) * .018;
      gl_FragColor = vec4(c, 1.);
    }`, { was: u(null), glow: u(null), wave: G.wave, time: G.time, veil: u(0), dark: u(0), gold: u(0), rush: u(0), size: u(new Vector2()), veilCol: u(new Vector3()) });

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return;
    ratio = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75) * load;
    gl.setPixelRatio(ratio);
    gl.setSize(W, H, false);
    const w = Math.round(W * ratio), h = Math.round(H * ratio);
    picture1?.dispose(); chain.forEach((t) => t.dispose());
    picture1 = target(w, h, { depthBuffer: true, samples: load > 0.7 ? 4 : 2 });
    chain = Array.from({ length: 5 }, (_, i) => target(w / 2 ** (i + 1), h / 2 ** (i + 1)));
    sized.forEach((f) => f(w, h));
    last.uniforms.size.value.set(w, h);
    camera.aspect = W / H;
    const tall = W < H;
    camera.fov = tall ? 50 : 38;
    horizon(tall ? 0.10 : 0.145);
  }
  const sized = [];
  function horizon(v) { camera.setViewOffset(W, H, 0, -H * v, W, H); camera.updateProjectionMatrix(); } // every upright stays upright

  let was = 0;
  function finish(t, dt, rush) {
    let from = picture1;
    chain.forEach((c, i) => { down.uniforms.was.value = from.texture; down.uniforms.px.value.set(1 / from.width, 1 / from.height); down.uniforms.first.value = i ? 0 : 1; run(down, c); from = c; });
    let sum = chain[chain.length - 1];
    for (let i = chain.length - 2; i >= 0; i--) {
      upward.uniforms.was.value = sum.texture; upward.uniforms.own.value = chain[i].texture; upward.uniforms.px.value.set(1 / sum.width, 1 / sum.height);
      const out = bloom(i); run(upward, out); sum = out;
    }
    const speed = rush ?? Math.abs(t - was) / Math.max(dt, 1 / 120); was = t;
    last.uniforms.rush.value = lerp(last.uniforms.rush.value, 0.006 + clamp(speed * 0.05, 0, 0.05), 0.1);
    last.uniforms.was.value = picture1.texture; last.uniforms.glow.value = sum.texture;
    run(last, null);
  }
  const lifts = [];
  function bloom(i) {
    const c = chain[i];
    if (!lifts[i] || lifts[i].width !== c.width || lifts[i].height !== c.height) { lifts[i]?.dispose(); lifts[i] = target(c.width, c.height); }
    return lifts[i];
  }

  const toScreen = (p) => { const q = p.clone().project(camera); return { x: (q.x * 0.5 + 0.5) * W, y: (0.5 - q.y * 0.5) * H, front: q.z < 1 }; };
  return {
    gl, canvas, small, calm, u, G, picture, blank, aniso, paint, solid, whole, run, scene, river, camera, add, dome, lit, setHour, askHour, sized, resize, horizon, finish, toScreen, last,
    get W() { return W; }, get H() { return H; }, get tall() { return W < H; }, get target() { return picture1; },
    lighten() { if (load < 0.5) return false; load *= 0.8; resize(); return true; },
  };
}
