import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, DoubleSide,
  ExtrudeGeometry, Group, HalfFloatType, InstancedBufferAttribute, InstancedMesh, LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh,
  NoBlending, NoToneMapping, Object3D, Points, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Raycaster, RepeatWrapping, Scene,
  ShaderMaterial, Shape, ShapeGeometry, ShapePath, SphereGeometry, SRGBColorSpace, LinearSRGBColorSpace, TextureLoader, TubeGeometry, CatmullRomCurve3, Vector2, Vector3,
  Vector4, WebGLRenderer, WebGLRenderTarget, Plane,
} from 'three';
import { COMMON, VERT } from './glsl.js';
import { gate } from './gate.js';

const RAD = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const toward = (az, el) => new Vector3(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), -Math.cos(az * RAD) * Math.cos(el * RAD));

export const GATES = [-52, -112, -172, -232, -292];
const STOPS = [0, -61, -121, -181, -241, -301, -372];

// The six hours of the river. Sun: where it stands; disc: the soft disc drawn in the sky.
const HOURS = [
  { name: 'fajr', sun: [6, 5], light: [0.5, 0.24, 0.26], fog: 0.0074, deep: [0.012, 0.016, 0.05], clear: 0, disc: null, mist: 1, caustic: 0.10 },
  { name: 'dhuhr', sun: [138, 46], light: [1.25, 1.16, 1.0], fog: 0.0036, deep: [0.004, 0.075, 0.10], clear: 0.62, disc: null, mist: 0.12, caustic: 0.62 },
  { name: 'asr', sun: [104, 19], light: [1.5, 1.05, 0.55], fog: 0.0048, deep: [0.018, 0.05, 0.055], clear: 0.25, disc: null, mist: 0.3, caustic: 0.5 },
  { name: 'maghrib', sun: [0, 3.4], light: [1.0, 0.36, 0.16], fog: 0.0052, deep: [0.022, 0.009, 0.03], clear: 0, disc: [0, 4.6, 2.5, [1.0, 0.60, 0.27]], mist: 0.45, caustic: 0.25 },
  { name: 'isha', sun: [-140, 38], light: [0.10, 0.15, 0.26], fog: 0.0042, deep: [0.002, 0.005, 0.016], clear: 0, disc: null, mist: 0.5, caustic: 0.06 },
  { name: 'shuruq', sun: [0, 6.2], light: [1.2, 0.86, 0.6], fog: 0.0062, deep: [0.02, 0.045, 0.07], clear: 0.1, disc: [0, 6.2, 2.9, [1.0, 0.80, 0.52]], mist: 0.5, caustic: 0.3 },
];

export function World(canvas, { small, calm, logo, names, pages, screens, scales, onload }) {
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
  const hourReady = HOURS.map(() => null), hourAsked = HOURS.map(() => null);
  const askHour = (i) => (hourAsked[i] ??= Promise.all([
    picture(`/river/sky-${HOURS[i].name}${small ? '-m' : ''}.webp`, { mips: false }),
    picture(`/river/env-${HOURS[i].name}.webp`),
    picture(`/river/light-${HOURS[i].name}.webp`),
  ]).then(([sky, env, light]) => { env.wrapS = RepeatWrapping; hourReady[i] = { sky, env, light }; }));

  // ---- What all materials know --------------------------------------------------
  const u = (value) => ({ value });
  const G = {
    skyA: u(blank), skyB: u(blank), envA: u(blank), envB: u(blank), wave: u(blank), blend: u(0), time: u(0), flip: u(1), fogDense: u(0.01), hush: u(0),
    eye: u(new Vector3()), sunDir: u(new Vector3(0, 1, 0)), sunCol: u(new Vector3()), discCol: u(new Vector3()), disc: u(new Vector4()),
  };
  const paint = (fragmentShader, uniforms = {}, more = {}) => new ShaderMaterial({ vertexShader: VERT, fragmentShader: COMMON + fragmentShader, uniforms: { ...G, ...uniforms }, ...more });

  const scene = new Scene(), river = new Group();
  scene.add(river);
  const camera = new PerspectiveCamera(38, 1, 0.1, 1400);
  const add = (geometry, material, parent = river) => { const m = new Mesh(geometry, material); m.frustumCulled = false; parent.add(m); return m; };

  // ---- Sky --------------------------------------------------------------------
  const dome = add(new SphereGeometry(900, 32, 20), paint(`
    varying vec3 vP;
    void main() { gl_FragColor = vec4(heaven(normalize(vP - vec3(eye.x, eye.y * flip, eye.z))), 1.); }`, {}, { side: DoubleSide, depthWrite: false }));
  dome.renderOrder = -10;

  // ---- Gates --------------------------------------------------------------------
  const lightA = u(blank), lightB = u(blank), powerA = u(1), powerB = u(1), marble = u(blank), carve = u(blank), shimmer = u(0);
  const stone = new ShaderMaterial({
    uniforms: { ...G, lightA, lightB, powerA, powerB, marble, carve, shimmer },
    vertexShader: `
      precision highp float;
      uniform float flip; attribute vec4 place; attribute vec3 way, out1;
      varying vec3 vP, vN, vT, vB; varying vec2 vUv; varying vec4 vPlace; varying float vSeed;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = normal; vT = way; vB = out1; vUv = uv; vPlace = place; vSeed = p.z;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,
    fragmentShader: `${COMMON}
      uniform sampler2D lightA, lightB, marble, carve; uniform float powerA, powerB, shimmer;
      varying vec3 vP, vN, vT, vB; varying vec2 vUv; varying vec4 vPlace; varying float vSeed;
      void main() {
        if (vP.y < 0.) discard;
        vec3 N = normalize(vN);
        vec3 light = mix(texture(lightA, vUv).rgb * powerA, texture(lightB, vUv).rgb * powerB, blend);
        vec2 on = vec2(vPlace.x, vPlace.w) / 4.6 + vSeed * .137;
        vec3 rock = texture(marble, on).rgb;
        // The blocks it is built of, and a different vein in each.
        float n = (vPlace.x + .8) / 1.6, cell = floor(n), edge = abs(fract(n) - .5);
        rock = mix(rock, texture(marble, on.yx * 1.3 + fract(cell * .381)).rgb, .65) * (.965 + .05 * fract(cell * .618 + vSeed));
        float w = max(fwidth(n), .0001), seam = smoothstep(.5 - .007 - w, .5 - .002, edge) * clamp(.03 / w, 0., 1.);
        // Carving on the wide band.
        float r = (vPlace.y - .97) / 1.76, inside = vPlace.z * smoothstep(0., .012, r) * smoothstep(1., .988, r);
        vec3 cut = texture(carve, vec2(vPlace.x / 1.76, r)).rgb;
        vec2 lean = (cut.xy - .502) * 2. * inside;
        float rim = vPlace.z * (smoothstep(-.035, -.01, r) * smoothstep(.012, 0., r) + smoothstep(1.035, 1.01, r) * smoothstep(.988, 1., r));
        vec3 dN = normalize(vT) * lean.x + normalize(vB) * lean.y;
        vec3 from = normalize(sunDir + vec3(0., .55, .25));
        float relief = clamp(dot(dN, from) * 1.35, -.6, .7);
        light *= (1. + relief) * mix(1., cut.z, inside) * (1. - .45 * rim) * (1. - .42 * seam);
        vec3 c = rock * light;
        // The water plays on the stone above it.
        float low = exp(-max(vP.y, 0.) * .13) * (1. - .75 * max(N.y, 0.));
        vec2 q = abs(N.x) > .5 ? vP.zy : vP.xy + vP.zz;
        float net = caustic(q * .085 + .013 * vSeed, time * .55) * (.35 + .65 * clamp(.6 - N.y, 0., 1.));
        c += rock * net * low * shimmer * (sunCol + .15);
        vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), nn = normalize(N + dN * .5);
        float f = .04 + .5 * pow(1. - clamp(-dot(V, nn), 0., 1.), 5.);
        c += around(reflect(V, nn), 3.) * f * .75 * (.4 + .6 * cut.z);
        c *= mix(.52, 1., smoothstep(.02, .55, vP.y + .16 * texture(wave, vP.xz * .21 + vP.y * .1).z));
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`,
  });
  const arch = gate(small ? 96 : 160);
  for (const z of GATES) add(arch, stone).position.z = z;

  // ---- Dunes on both banks ------------------------------------------------------
  {
    const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const noise = (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b);
      return lerp(lerp(hash(i, j), hash(i + 1, j), p), lerp(hash(i, j + 1), hash(i + 1, j + 1), p), q) * 2 - 1;
    };
    const ridge = (x, y) => { const n = 1 - Math.abs(noise(x, y)); return n * n * (3 - 2 * n) * 0.35 + n * 0.65; };
    const height = (x, z) => {
      const d = Math.abs(x), bank = 27 + 7 * noise(z * 0.013 + (x > 0 ? 9 : 2), 0.5) + 4 * noise(z * 0.05, x > 0 ? 5 : 8);
      const rise = clamp((d - bank) / 95), warp = noise(x * 0.008, z * 0.008) * 0.9;
      const big = ridge(x * 0.0105 + warp + 3, z * 0.0062 + warp * 0.6), mid = ridge(x * 0.027 + z * 0.010 + 7, z * 0.017 + warp);
      return -1.2 + clamp((d - bank) / 9) * 1.5 + (big * 25 + mid * 6 - 9) * smooth(0, 1, rise) + Math.max(0, d - 200) * 0.05;
    };
    const nx = small ? 110 : 190, nz = small ? 170 : 300, position = [], normal = [], uv = [], index = [];
    const across = (i) => { const t = (i / nx) * 2 - 1; return Math.sign(t) * (16 + 404 * Math.pow(Math.abs(t), 1.75)); };
    for (let j = 0; j <= nz; j++) {
      const z = 90 - 830 * Math.pow(j / nz, 1.12);
      for (let i = 0; i <= nx; i++) {
        const x = across(i), y = height(x, z), e = 0.9, n = new Vector3(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize();
        position.push(x, y, z); normal.push(n.x, n.y, n.z); uv.push(x, z);
        if (i < nx && j < nz) { const a = j * (nx + 1) + i; index.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
    g.setIndex(index);
    add(g, paint(`
      varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        if (vP.y < -.02) discard;
        vec3 N = normalize(vN), v = vP - eye;
        float far = length(v);
        // Wind ripples, only as far as the eye can tell them.
        float bend = texture(wave, vUv * .006).z * 26., p = (vUv.x * .55 + vUv.y) * 5.2 + bend, k = smoothstep(150., 12., far) * smoothstep(1., .82, N.y + .12);
        N = normalize(N + vec3(.55, 0., 1.) * cos(p) * .13 * k + (texture(wave, vUv * .06).xyx - .5) * vec3(.14, 0., .14));
        float grain = texture(wave, vUv * .31).z;
        vec3 sand = vec3(.80, .70, .57) * (.90 + .22 * grain);
        float sun = max(dot(N, sunDir), 0.);
        vec3 c = sand * (around(normalize(N + vec3(0., .6, 0.)), 5.) * 1.05 + sunCol * sun * 1.15);
        c *= mix(.42, 1., smoothstep(.0, .5, vP.y));
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`));
  }

  // ---- The ripples a hand or a drop makes ------------------------------------------
  const SIDE = small ? 192 : 256, SPAN = 40;
  const pool = () => new WebGLRenderTarget(SIDE, SIDE, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  let poolA = pool(), poolB = pool();
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new PlaneGeometry(2, 2), screen = new Mesh(sheet), stageS = new Scene();
  screen.frustumCulled = false;
  stageS.add(screen);
  const whole = (fragmentShader, uniforms) => new ShaderMaterial({ depthTest: false, depthWrite: false, blending: NoBlending, uniforms, vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `precision highp float; varying vec2 vUv; ${fragmentShader}` });
  const run = (material, target) => { screen.material = material; gl.setRenderTarget(target); gl.render(stageS, flat); };
  const drops = Array.from({ length: 6 }, () => new Vector4(0, 0, 0, 0));
  const step = whole(`
    uniform sampler2D was; uniform vec2 moved; uniform float px; uniform vec4 drops[6];
    void main() {
      vec2 p = vUv + moved;
      vec4 c = texture(was, p);
      float s = (texture(was, p + vec2(px, 0.)).r + texture(was, p - vec2(px, 0.)).r + texture(was, p + vec2(0., px)).r + texture(was, p - vec2(0., px)).r) * .25;
      float v = (c.g + (s - c.r) * 1.7) * .986, h = (c.r + v) * .996;
      for (int i = 0; i < 6; i++) { float d = length(vUv - drops[i].xy) / max(drops[i].z, 1e-4); h += drops[i].w * exp(-d * d); }
      vec2 e = smoothstep(0., .06, vUv) * smoothstep(1., .94, vUv);
      gl_FragColor = vec4(vec2(h, v) * e.x * e.y, 0., 1.);
    }`, { was: u(null), moved: u(new Vector2()), px: u(1 / SIDE), drops: u(drops) });
  const middle = new Vector2(), queue = [];
  const splash = (x, z, size = 0.5, power = 0.2) => { if (queue.length < 24) queue.push([x, z, size, power]); };

  // ---- Water --------------------------------------------------------------------
  const mirror = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 0, minFilter: LinearFilter, magFilter: LinearFilter });
  const water = add(new PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), paint(`
    uniform sampler2D mirror, rings; uniform vec2 size; uniform vec2 middle; uniform vec3 deep; uniform float span, clear, px, restless;
    varying vec3 vP;
    void main() {
      vec3 v = vP - eye; float far = length(v); vec3 V = v / far;
      vec2 p = vP.xz;
      float t = time * .035;
      vec3 a = texture(wave, p * .045 + vec2(t * .5, t)).xyz - .5, b = texture(wave, p.yx * .13 + vec2(-t, t * .7)).xyz - .5, c2 = texture(wave, p * .012 - t * .2).xyz - .5;
      vec2 n = (a.xy * .55 + b.xy * .30 + c2.xy * .35) * restless;
      vec2 q = (p - middle) / span + .5; q.y = 1. - q.y;
      float ring = 0.; vec2 g = vec2(0.);
      if (all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.)))) {
        float h = texture(rings, q).r;
        g = vec2(texture(rings, q + vec2(px, 0.)).r - texture(rings, q - vec2(px, 0.)).r, texture(rings, q - vec2(0., px)).r - texture(rings, q + vec2(0., px)).r);
        ring = h;
      }
      g = clamp(g * 3.2, -.9, .9);
      vec3 N = normalize(vec3(n.x * .16 + g.x, 1., n.y * .16 + g.y));
      float cosv = clamp(-dot(V, N), 0., 1.);
      float fresnel = .035 + .965 * pow(1. - cosv, 4.2);
      // What stands over the water, broken up by the waves.
      vec2 s = gl_FragCoord.xy / size, wob = vec2(N.x * .22, N.z * .34) * mix(1., .16, smoothstep(6., 120., far));
      vec3 up = vec3(0.); float sum = 0.;
      float smear = .0035 + .010 * smoothstep(4., 60., far) * restless;
      for (int i = -3; i <= 3; i++) {
        float k = exp(-float(i * i) * .22);
        vec2 at = s + wob + vec2(0., float(i) * smear);
        up += texture(mirror, clamp(at, .002, .998)).rgb * k; sum += k;
      }
      up /= sum;
      vec3 below = deep;
      if (clear > .01) { // sunlit sand under the shallows
        vec3 T = refract(V, N, .75); float down = 1.5; vec2 f = p + T.xz / max(-T.y, .12) * down;
        float net = caustic(f * .16, time * .6);
        vec3 sand = vec3(.66, .60, .46) * (.8 + .35 * texture(wave, f * .16).z) * (.42 + net * 1.0) * (sunCol * .55 + .12);
        below = mix(deep, sand * exp(-vec3(.95, .30, .24) * (down / max(-T.y, .2)) * .75), clear * smoothstep(60., 6., far));
      }
      vec3 c = mix(below, up, clamp(fresnel * 1.06 + .05, 0., 1.));
      // The glitter road under a low sun.
      vec3 M = normalize(vec3(N.x * 1.4 + (b.x + a.y) * .10, 1., N.z * 1.4 + (b.y + a.x) * .10));
      float glint = pow(max(dot(reflect(V, M), sunDir), 0.), 420.);
      c += sunCol * glint * 2.4 * smoothstep(2., 24., far);
      c += (sunCol * .35 + around(vec3(0., 1., 0.), 5.) * .5) * max(ring, 0.) * .35;
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`, { mirror: u(mirror.texture), rings: u(null), size: u(new Vector2()), middle: u(middle), deep: u(new Vector3()), span: u(SPAN), clear: u(0), px: u(1 / SIDE), restless: u(0.8) }));
  water.renderOrder = 1;

  // ---- Mist, lying on the water ------------------------------------------------------
  const mist = u(1);
  {
    const g = new PlaneGeometry(170, 15);
    for (let i = 0; i < (small ? 9 : 15); i++) {
      const m = add(g, paint(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v);
          vec2 p = vP.xy * vec2(.0075, .021) + vec2(time * .006 + seed, seed * 1.7 - time * .0017);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.36, .74, n) * smoothstep(0., .1, vUv.y) * pow(1. - vUv.y, 2.) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x);
          a *= mist * smoothstep(9., 34., far) * .5;
          if (a < .003) discard;
          gl_FragColor = vec4(mistColor(v / far) * 1.06, a);
        }`, { mist, seed: u((i * 0.37) % 1) }, { transparent: true, depthWrite: false }));
      m.position.set(((i * 53) % 60) - 30, 6.6, -26 - i * (small ? 40 : 25));
      m.renderOrder = 4;
      m.userData.dry = true; // not worth a reflection
    }
  }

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

  // ---- The word ---------------------------------------------------------------------
  const word = new Group();
  river.add(word);
  const wordStone = solid([1, 0.97, 0.93], { shine: 0.06, blur: 2.2, glow: 1.15 }, { transparent: true });
  {
    const path = new ShapePath();
    for (const piece of logo.path.split('M').slice(1)) {
      const points = piece.replace('Z', '').split('L').map((p) => p.trim().split(' ').map(Number));
      points.forEach(([x, y], i) => (i ? path.lineTo(x / 1024, 1 - y / 1024) : path.moveTo(x / 1024, 1 - y / 1024)));
    }
    // Holes are the outlines that turn the other way.
    const shapes = path.toShapes(true);
    const g = new ExtrudeGeometry(shapes, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelOffset: -0.006, bevelSegments: small ? 2 : 4, curveSegments: 1 });
    g.translate(-0.498, -0.5, -0.045);
    add(g, wordStone, word);
    word.scale.setScalar(8.6);
  }

  // ---- The name and hour of each prayer, hung in its gate --------------------------------
  const label = (w, h) => {
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), t = new CanvasTexture(c);
    t.minFilter = LinearFilter; t.generateMipmaps = false;
    const show = u(0);
    const m = add(new PlaneGeometry(1, h / w), paint(`
      uniform sampler2D ink; uniform float show; varying vec2 vUv; varying vec3 vP;
      void main() { float a = texture(ink, vUv).a * show; if (a < .004) discard; gl_FragColor = vec4(vec3(1.02, 1., .96), a); }`, { ink: u(t), show }, { transparent: true, depthWrite: false, side: DoubleSide }));
    m.renderOrder = 5;
    return { mesh: m, ctx: c.getContext('2d'), texture: t, show, w, h };
  };
  const signs = GATES.map((z) => {
    const s = label(1024, 640);
    s.mesh.position.set(0, 7.9, z);
    s.mesh.scale.setScalar(9);
    s.mesh.userData.dry = true;
    return s;
  });
  function write(rows) {
    rows.forEach(([name, hour], i) => {
      const { ctx, texture, w, h } = signs[i];
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.direction = 'rtl';
      ctx.font = '250px Kufi'; ctx.fillText(name, w / 2, 300);
      ctx.font = '600 118px Alexandria'; ctx.fillText(hour, w / 2, 500);
      texture.needsUpdate = true;
    });
  }

  // ---- The mushaf ----------------------------------------------------------------------
  const book = new Group();
  river.add(book);
  const PW = 1.36, PH = 2.2, leafProgress = u(0);
  const curve = (t) => 0.2 * (1 - Math.exp(-t * 7)) * (1 - t * 0.62);
  const pagePaint = `
    uniform sampler2D ink; uniform float show, side; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 N = normalize(vN);
      vec3 c = texture(ink, vUv).rgb;
      vec3 l = mix(vec3(1.), around(vec3(0., .8, .6), 6.) * 1.2, .30) * 1.06;
      float sun = max(dot(N, normalize(sunDir + vec3(0., .5, .5))), 0.);
      l *= .86 + .17 * sun;
      l *= 1. - .30 * exp(-(side > 0. ? vUv.x : 1. - vUv.x) * 16.);
      gl_FragColor = vec4(c * min(l, vec3(1.02)), show);
    }`;
  const sheetOf = (sign, turnable) => {
    const g = new PlaneGeometry(1, 1, 36, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = sign > 0 ? p.getX(i) + 0.5 : 0.5 - p.getX(i);
      p.setXYZ(i, turnable ? t : sign * t * PW, turnable ? 0 : curve(t) + 0.004, -p.getY(i) * PH);
    }
    g.computeVertexNormals();
    return g;
  };
  const inks = pages.map(() => u(blank));
  const rightPage = add(sheetOf(1), paint(pagePaint, { ink: u(blank), show: u(1), side: u(1) }), book);
  const leftPage = add(sheetOf(-1), paint(pagePaint, { ink: u(blank), show: u(1), side: u(-1) }), book);
  const leaf = [1, -1].map((face) => {
    const g = new PlaneGeometry(1, 1, 40, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + 0.5, 0, -p.getY(i) * PH);
    const uv = g.attributes.uv;
    if (face < 0) for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    const m = paint(pagePaint, { ink: u(blank), show: u(1), side: u(face), leafProgress, face: u(face) }, { side: DoubleSide });
    // A leaf lifts at its outer edge first and bends as it goes over.
    m.vertexShader = `
      precision highp float; uniform float flip, leafProgress, face; varying vec3 vP, vN; varying vec2 vUv;
      vec2 bendAt(float t) {
        float a = 3.14159265 * (1. - leafProgress), lift = sin(leafProgress * 3.14159265);
        vec2 at = vec2(0.); const int K = 14;
        for (int i = 0; i < K; i++) { float s = (float(i) + .5) / float(K) * t; float th = a + (s - .42) * lift * 1.25; at += vec2(cos(th), sin(th)) * t / float(K); }
        float rest = .2 * (1. - exp(-t * 7.)) * (1. - t * .62);
        return vec2(at.x * ${PW.toFixed(2)}, at.y * ${PW.toFixed(2)} + mix(rest, .0, lift) + .012);
      }
      void main() {
        vec2 a = bendAt(position.x), b = bendAt(position.x + .01), d = normalize(b - a);
        vec3 n = vec3(-d.y, d.x, 0.) * face;
        vec4 p = modelMatrix * vec4(a.x, a.y, position.z, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = mat3(modelMatrix) * n; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`;
    m.fragmentShader = m.fragmentShader.replace('void main() {\n      vec3 N', `uniform float face; void main() {\n      if (gl_FrontFacing == (face * flip < 0.)) discard;\n      vec3 N`);
    const o = add(g, m, book);
    o.visible = false;
    return o;
  });
  {
    // The block of pages under each side, and the leather that holds them.
    const block = (sign) => {
      const s = new Shape();
      s.moveTo(0, -0.02);
      for (let i = 0; i <= 24; i++) s.lineTo((i / 24) * PW, curve(i / 24));
      s.lineTo(PW + 0.035, -0.10); s.lineTo(0, -0.13);
      const g = new ExtrudeGeometry(s, { depth: PH, bevelEnabled: false }).translate(0, 0, -PH / 2);
      if (sign < 0) { g.scale(-1, 1, 1); g.index || g.computeVertexNormals(); }
      return g;
    };
    const paper = paint(`varying vec3 vP, vN;
      void main() { vec3 N = normalize(vN); float line = .86 + .14 * sin(vP.y * 330. + vP.x * 40.);
        gl_FragColor = vec4(vec3(.93, .91, .86) * line * (around(normalize(N + vec3(0., .5, .3)), 5.) * .7 + .2), 1.); }`, {}, { side: DoubleSide });
    add(block(1), paper, book); add(block(-1), paper, book);
    const leather = solid([0.035, 0.11, 0.085], { shine: 0.06, blur: 4 }, { side: DoubleSide });
    for (const sign of [1, -1]) {
      const c = add(new BoxGeometry(PW + 0.09, 0.045, PH + 0.11), leather, book);
      c.position.set(sign * (PW + 0.09) * 0.5, -0.115, 0);
    }
  }
  let opened = 0, turning = null;
  const spreads = () => {
    rightPage.material.uniforms.ink.value = inks[opened * 2].value;
    leftPage.material.uniforms.ink.value = inks[opened * 2 + 1].value;
  };
  function turn(to) {
    if (turning || to === opened || to < 0 || to * 2 >= pages.length) return false;
    const on = to > opened, low = Math.min(to, opened); // the leaf carries the left page of the earlier opening and the right page of the later
    leaf[0].material.uniforms.ink.value = inks[low * 2 + 2].value;
    leaf[1].material.uniforms.ink.value = inks[low * 2 + 1].value;
    rightPage.material.uniforms.ink.value = inks[low * 2].value;
    leftPage.material.uniforms.ink.value = inks[low * 2 + 3].value;
    turning = { t: 0, on, to };
    leaf.forEach((l) => { l.visible = true; });
    leafProgress.value = on ? 0 : 1;
    return true;
  }

  // ---- The masbaha ------------------------------------------------------------------------
  const string = new Group(), BEADS = 33, bead = { turn: 0, to: 0, glow: 0 };
  river.add(string);
  const amber = paint(`
    varying vec3 vP, vN; uniform float lit;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      float c = clamp(-dot(N, V), 0., 1.), f = .045 + .955 * pow(1. - c, 5.);
      vec3 through = refract(V, N, .66);
      vec3 behind = around(normalize(through + vec3(0., .15, 0.)), 1.5) * .95 + sunCol * pow(max(dot(through, sunDir), 0.), 9.) * .45;
      float thick = c * 1.15;
      float swirl = texture(wave, vP.xy * .9 + N.xy * .22).z;
      vec3 body = behind * exp(-vec3(.42, 1.7, 5.2) * thick * (.45 + 1.2 * swirl));
      body += vec3(1., .42, .06) * (.05 + .20 * pow(1. - c, 2.5) * (1. - .5 * c) + lit * .5) * (.5 + around(vec3(0., 1., 0.), 6.).g);
      vec3 R = reflect(V, N);
      vec3 c3 = mix(body, around(R, .6) * 1.15, f) + sunCol * pow(max(dot(R, sunDir), 0.), 260.) * 3.;
      gl_FragColor = vec4(haze(c3, vP), 1.);
    }`, { lit: u(0) });
  amber.vertexShader = VERT.replace('modelMatrix * vec4(position, 1.)', 'modelMatrix * instanceMatrix * vec4(position, 1.)').replace('mat3(modelMatrix) * normal', 'mat3(modelMatrix) * mat3(instanceMatrix) * normal');
  const wood = solid([0.20, 0.085, 0.035], { shine: 0.07, blur: 2 });
  const RX = 1.62, RY = 1.36, beadAt = (a) => new Vector3(Math.sin(a) * RX, Math.cos(a) * RY, 0.10 * Math.sin(a * 2));
  const beads = new InstancedMesh(new SphereGeometry(0.142, small ? 20 : 32, small ? 14 : 24), amber, BEADS);
  beads.frustumCulled = false;
  string.add(beads);
  {
    const line = new CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => beadAt((i / 60) * Math.PI * 2)), true);
    add(new TubeGeometry(line, 120, 0.016, 5, true), solid([0.16, 0.05, 0.02]), string);
    const turned = [[0, 0.36], [0.05, 0.35], [0.085, 0.29], [0.055, 0.23], [0.10, 0.15], [0.115, 0.02], [0.09, -0.12], [0.05, -0.2], [0.075, -0.25], [0.05, -0.3], [0, -0.3]].map(([x, y]) => new Vector2(x, y));
    const imam = add(new LatheGeometry(turned, 24), wood, string);
    imam.position.set(0, -RY - 0.27, 0);
    const silk = solid([0.55, 0.26, 0.07], { shine: 0.05, blur: 4 }), threads = small ? 26 : 46;
    for (let i = 0; i < threads; i++) {
      const a = i * 2.399, r = 0.10 * Math.sqrt((i + 0.5) / threads), x = Math.cos(a) * r, z = Math.sin(a) * r;
      const c = new CatmullRomCurve3([new Vector3(x * 0.2, -RY - 0.56, z * 0.2), new Vector3(x * 0.8, -RY - 0.68, z * 0.8), new Vector3(x * 1.25, -RY - 1.0, z * 1.25), new Vector3(x * 1.5, -RY - 1.32 - (i % 5) * 0.012, z * 1.5)]);
      add(new TubeGeometry(c, 8, 0.0085, 4), silk, string);
    }
  }
  const dummy = new Object3D();
  function strung() {
    // The beads leave a small gap at the head, and slip round by one at each word.
    for (let i = 0; i < BEADS; i++) {
      const a = Math.PI + 0.13 + ((i + (((bead.turn % 1) + 1) % 1)) / BEADS) * (Math.PI * 2 - 0.18);
      dummy.position.copy(beadAt(a));
      dummy.rotation.set(0, 0, -a);
      dummy.updateMatrix();
      beads.setMatrixAt(i, dummy.matrix);
    }
    beads.instanceMatrix.needsUpdate = true;
  }
  strung();

  // ---- Lights on the water, one for each friend ---------------------------------------------
  const lamps = [], fleet = new Group();
  river.add(fleet);
  {
    const cup = new LatheGeometry([[0, -0.09], [0.11, -0.09], [0.215, -0.045], [0.285, 0.045], [0.315, 0.15], [0.325, 0.235], [0.312, 0.24], [0.30, 0.155], [0.268, 0.055], [0.20, -0.03], [0.10, -0.068], [0, -0.068]].map(([x, y]) => new Vector2(x, y)), small ? 24 : 40);
    const halo = new PlaneGeometry(1, 1), MANY = small ? 18 : 30;
    for (let i = 0; i < MANY; i++) {
      const lit = u(i < 3 ? 1 : 0.7), seed = u(i * 1.71), g = new Group();
      add(cup, paint(`
        uniform float lit, seed; varying vec3 vP, vN; varying vec2 vUv;
        void main() {
          vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
          float c = abs(dot(N, V)), live = .86 + .14 * sin(time * 7.3 + seed * 9.) * sin(time * 4.1 + seed * 5.);
          // Thin glass, brightest near the flame that floats low inside it.
          float near = exp(-pow((vP.y - .10) / .13, 2.)), rim = pow(1. - c, 2.2);
          vec3 warm = mix(vec3(.62, .13, .02), vec3(1.5, .74, .22), near * c);
          vec3 col = warm * (.62 + 1.7 * near * pow(c, 1.2) + .6 * rim) * lit * live + around(reflect(V, N), 1.) * (.12 + .75 * rim);
          gl_FragColor = vec4(haze(col, vP), 1.);
        }`, { lit, seed }, { side: DoubleSide }), g);
      const flame = add(halo, paint(`
        uniform float lit, seed; varying vec2 vUv; varying vec3 vP;
        void main() {
          vec2 p = (vUv - vec2(.5, .12)) * vec2(3.4, 1.35);
          p.x += sin(time * 6. + seed * 11. + vUv.y * 5.) * .10 * vUv.y;
          float w = .36 * (1. - smoothstep(.1, 1.05, p.y)) * smoothstep(-.14, .22, p.y), a = smoothstep(w, w * .35, abs(p.x)) * step(.01, w);
          vec3 c = mix(vec3(2.4, 1.5, .62), vec3(1.7, .62, .12), smoothstep(.1, 1., p.y));
          gl_FragColor = vec4(c * a * lit, 1.);
        }`, { lit, seed }, { transparent: true, depthWrite: false, blending: AdditiveBlending }), g);
      flame.scale.set(0.24, 0.36, 1);
      flame.position.y = 0.19;
      flame.renderOrder = 7;
      const glow = add(halo, paint(`
        uniform float lit; varying vec2 vUv; varying vec3 vP;
        void main() { float d = length(vUv - .5) * 2.; float a = pow(max(1. - d, 0.), 2.6) * lit; gl_FragColor = vec4(vec3(1., .46, .13) * a * .55, 1.); }`, { lit }, { transparent: true, depthWrite: false, blending: AdditiveBlending }), g);
      glow.scale.setScalar(2.6);
      glow.position.y = 0.12;
      glow.renderOrder = 6;
      fleet.add(g);
      const near = i < 3;
      lamps.push({
        g, glow, flame, lit, seed: i * 1.71, want: i < 2 ? 1 : i === 2 ? 0.12 : 0.55 + 0.45 * ((i * 0.618) % 1),
        x: near ? [-0.2, 1.75, -2.1][i] : (((i * 0.618) % 1) - 0.5) * (18 + i * 1.1), z: near ? [-0.3, 0.7, 1.0][i] : -3 - i * 1.55, size: near ? 1.25 : 1,
      });
    }
  }

  // ---- The Names, set in the night sky. They are never mirrored in the water. ----------------------
  let turned = 0, turnGoal = 0;
  const heavenly = new Group();
  river.add(heavenly);
  const ROUND = 360 / 33, CELL = small ? 160 : 224, COLS = 10, starsAt = [];
  const nameShow = u(0), nameLow = u(-1), chosen = u(0);
  let nameSheet;
  {
    const g = new PlaneGeometry(1, 1), spot = new Float32Array(names.length * 3), id = new Float32Array(names.length), size = new Float32Array(names.length);
    names.forEach((_, i) => {
      // Three rows, all the way round; the sky turns to bring one before the eye.
      const col = Math.floor(i / 3), row = i % 3, el = 21.2 - row * 6.1 + (col % 2 ? 1.2 : -0.6), az = -(col + (row % 2) * 0.5) * ROUND;
      const p = toward(az, el).multiplyScalar(60);
      spot.set([p.x, p.y, p.z], i * 3); id[i] = i; size[i] = 4.6;
      starsAt.push(p);
    });
    g.setAttribute('spot', new InstancedBufferAttribute(spot, 3));
    g.setAttribute('id', new InstancedBufferAttribute(id, 1));
    const m = paint(`
      uniform sampler2D ink; uniform float show; varying vec2 vUv; varying vec2 vCell; varying float vOn;
      void main() {
        vec2 q = (vUv + vCell) / ${COLS}.;
        float word = texture(ink, q).a, d = length(vUv - .5) * 2.;
        float w = fwidth(d), ring = smoothstep(w * 1.6, 0., abs(d - .955)), disc = smoothstep(.96, .5, d);
        float a = (word * (.80 + .2 * vOn) + ring * (.42 + .5 * vOn) + disc * (.05 + .10 * vOn)) * show;
        gl_FragColor = vec4(mix(vec3(.86, .93, 1.1), vec3(1.5, 1.25, .85), vOn) * a, 1.);
      }`, { ink: u(blank), show: nameShow, chosen, low: nameLow }, { transparent: true, depthWrite: false, depthTest: true, blending: AdditiveBlending });
    m.vertexShader = `
      precision highp float; attribute vec3 spot; attribute float id; uniform float chosen, show, flip, time, low;
      varying vec2 vUv, vCell; varying float vOn;
      void main() {
        vUv = uv; vCell = vec2(mod(id, ${COLS}.), floor(id / ${COLS}.)); vCell.y = vCell.y; vOn = 1. - min(abs(id - chosen), 1.);
        vUv.y = 1. - uv.y;
        float come = smoothstep(0., 1., show * 2.2 - fract(id * .618) * 1.2);
        vec3 spun = mat3(modelMatrix) * spot, c = (modelMatrix * vec4(0., 0., 0., 1.)).xyz + spun, z = normalize(-spun), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x);
        // None may pass behind the words of the page.
        vec4 at = projectionMatrix * viewMatrix * vec4(c - y * 2.6, 1.);
        come *= smoothstep(low, low + .10, at.y / at.w);
        float s = (4.7 + vOn * 1.5) * come * (1. + .012 * sin(time * .8 + id));
        gl_Position = projectionMatrix * viewMatrix * vec4(c + (x * position.x + y * position.y) * s, 1.);
      }`;
    const mesh = new InstancedMesh(g, m, names.length);
    const I = new Matrix4();
    for (let i = 0; i < names.length; i++) mesh.setMatrixAt(i, I);
    mesh.frustumCulled = false; mesh.renderOrder = 7; mesh.userData.dry = true;
    heavenly.add(mesh);
    nameSheet = () => {
      const c = Object.assign(document.createElement('canvas'), { width: CELL * COLS, height: CELL * COLS }), x = c.getContext('2d');
      x.fillStyle = '#fff';
      names.forEach(([glyph], i) => {
        x.font = `${CELL * 0.3}px Names`;
        const b = x.measureText(glyph), [l, r, a, d] = [b.actualBoundingBoxLeft, b.actualBoundingBoxRight, b.actualBoundingBoxAscent, b.actualBoundingBoxDescent];
        const k = (CELL * 0.80) / Math.hypot(l + r, a + d);
        x.font = `${CELL * 0.3 * k}px Names`;
        x.fillText(glyph, ((i % COLS) + 0.5) * CELL + ((l - r) / 2) * k, (Math.floor(i / COLS) + 0.5) * CELL + ((a - d) / 2) * k);
      });
      const t = new CanvasTexture(c);
      t.flipY = false; t.anisotropy = aniso;
      m.uniforms.ink.value = t;
    };
  }

  // ---- The phone -------------------------------------------------------------------------------
  const phone = new Group(), shots = screens.map(() => u(blank));
  river.add(phone);
  const glass = paint(`
    uniform sampler2D now1, then1; uniform float turnTo; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), N = normalize(vN);
      vec3 a = texture(now1, vUv).rgb, b = texture(then1, vUv).rgb;
      float s = smoothstep(turnTo * 1.3 - .3, turnTo * 1.3, 1. - vUv.y);
      vec3 c = mix(b, a, s);
      float f = .02 + .5 * pow(1. - abs(dot(V, N)), 5.);
      gl_FragColor = vec4(haze(c * 1.02 + around(reflect(V, N), 1.) * f * .5, vP), 1.);
    }`, { now1: u(blank), then1: u(blank), turnTo: u(0) });
  {
    const box = (w, h, r) => { const s = new Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
    add(new ExtrudeGeometry(box(1.5, 3.17, 0.2), { depth: 0.09, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4, curveSegments: 12 }).translate(0, 0, -0.1), solid([0.05, 0.055, 0.07], { shine: 0.35, blur: 1, sheen: 0 }), phone);
    const face = new ShapeGeometry(box(1.42, 3.075, 0.155), 12), p = face.attributes.position, uv = face.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 1.42 + 0.5, p.getY(i) / 3.075 + 0.5);
    add(face.translate(0, 0, 0.026), glass, phone);
  }
  let shot = 0, shotT = -1, shotWait = 0;

  // ---- Dust in the light -------------------------------------------------------------------------
  {
    const N = small ? 120 : 260, g = new BufferGeometry(), p = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) p[i] = Math.random();
    g.setAttribute('position', new BufferAttribute(p, 3));
    const m = paint('varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(1. - d, 0.), 2.) * vA; gl_FragColor = vec4((sunCol * .5 + around(vec3(0., .1, -1.), 5.)) * a, 1.); }', { dpr: u(1) }, { transparent: true, depthWrite: false, blending: AdditiveBlending });
    m.vertexShader = `precision highp float; uniform float time, flip, dpr; uniform vec3 eye; varying float vA;
      void main() {
        vec3 box = vec3(26., 9., 34.), c = vec3(eye.x, 4.5, eye.z - 15.);
        vec3 p = position * box + vec3(sin(time * .11 + position.y * 40.), time * .05 * (.4 + position.x), time * .08);
        p = c + mod(p - c, box) - box * .5; p.y = abs(p.y);
        vec4 v = viewMatrix * vec4(p, 1.);
        vA = .5 * smoothstep(1., 5., -v.z) * (.5 + .5 * sin(time * .9 + position.x * 60.));
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * (18. + 26. * position.z) / max(-v.z, 1.);
      }`;
    const o = new Points(g, m);
    o.frustumCulled = false; o.renderOrder = 8; o.userData.dry = true;
    river.add(o);
  }

  // ---- The picture as the eye keeps it ----------------------------------------------------------------
  let picture1, chain = [], W = 0, H = 0, ratio = 1, load = 1;
  const target = (w, h, extra) => new WebGLRenderTarget(Math.max(2, Math.round(w)), Math.max(2, Math.round(h)), { type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, ...extra });
  const down = whole(`uniform sampler2D was; uniform vec2 px; uniform float first;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 s = texture(was, vUv + vec2(i, j) * px).rgb; if (first > .5) { float l = max(s.r, max(s.g, s.b)); s = min(s, vec3(6.)) * smoothstep(.86, 1.7, l); } c += s * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); } gl_FragColor = vec4(c / 16., 1.); }`, { was: u(null), px: u(new Vector2()), first: u(0) });
  const upward = whole(`uniform sampler2D was, own; uniform vec2 px;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture(was, vUv + vec2(i, j) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .85 + texture(own, vUv).rgb, 1.); }`, { was: u(null), own: u(null), px: u(new Vector2()) });
  const last = whole(`uniform sampler2D was, glow; uniform float time, veil, rush, dark; uniform vec2 size; uniform vec3 veilCol;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 m = vUv - .5; float r = dot(m, m);
      vec2 s = m * r * rush;
      vec3 c = vec3(texture(was, vUv - s).r, texture(was, vUv).g, texture(was, vUv + s).b);
      c += texture(glow, vUv).rgb * .55;
      c *= 1. - r * .42;
      c *= mix(vec3(1.), vec3(.40, .46, .72), dark);
      vec3 over = max(c - .72, 0.); c = min(c, .72) + over / (1. + over * 2.4); // a soft shoulder, nothing burns out
      c = mix(c, veilCol, veil);
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (hash(gl_FragCoord.xy + fract(time) * 91.) - .5) * .018;
      gl_FragColor = vec4(c, 1.);
    }`, { was: u(null), glow: u(null), time: G.time, veil: u(0), dark: u(0), rush: u(0), size: u(new Vector2()), veilCol: u(new Vector3()) });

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
    const k = small ? 0.5 : 0.6;
    mirror.setSize(Math.round(w * k), Math.round(h * k));
    water.material.uniforms.size.value.set(w, h);
    last.uniforms.size.value.set(w, h);
    camera.aspect = W / H;
    const tall = W < H;
    camera.fov = tall ? 50 : 38;
    camera.setViewOffset(W, H, 0, -H * (tall ? 0.10 : 0.145), W, H); // the horizon low, every upright stays upright
    camera.updateProjectionMatrix();
  }

  // ---- One moment ---------------------------------------------------------------------------------------
  const look = new Vector2(), aim = new Vector2(), ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
  let lastT = 0, was = 0, ended = false;
  const v3 = (t, a, b, k) => t.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));

  function place(t, now, dt) {
    t = clamp(t, 0, STOPS.length - 1);
    const i = Math.min(STOPS.length - 2, Math.floor(t)), f = t - i;
    const z = lerp(STOPS[i], STOPS[i + 1], f);
    look.x = lerp(look.x, aim.x, 1 - Math.exp(-dt * 2.4)); look.y = lerp(look.y, aim.y, 1 - Math.exp(-dt * 2.4));
    const sway = calm ? 0 : 1, tall = W < H;
    camera.position.set(look.x * 0.55 + Math.sin(now * 0.21) * 0.10 * sway, 2.15 + look.y * 0.3 + Math.sin(now * 0.33) * 0.05 * sway + Math.sin(f * Math.PI) * 0.5, z);
    camera.rotation.set(-look.y * 0.012, -look.x * 0.035, 0);
    camera.updateMatrixWorld();

    // The hour: it changes while the eye goes through a gate.
    const hour = clamp(t - 1, 0, 5), a = Math.min(4, Math.floor(hour)), k = smooth(0.18, 0.72, hour - a), A = HOURS[a], B = HOURS[a + 1];
    askHour(a); if (hour - a > 0.02 || t > 0.3) askHour(a + 1);
    const ra = hourReady[a] ?? hourReady.find(Boolean), rb = hourReady[a + 1] ?? ra;
    if (ra) { G.skyA.value = ra.sky; G.envA.value = ra.env; lightA.value = ra.light; powerA.value = scales[HOURS[hourReady.indexOf(ra)].name]; }
    if (rb) { G.skyB.value = rb.sky; G.envB.value = rb.env; lightB.value = rb.light; powerB.value = scales[HOURS[hourReady.indexOf(rb)].name]; }
    G.blend.value = k;
    G.fogDense.value = lerp(A.fog, B.fog, k);
    const sa = toward(...A.sun), sb = toward(...B.sun);
    G.sunDir.value.copy(sa).lerp(sb, k).normalize();
    // Between two suns the light sinks, so the shadows never jump.
    const dip = 1 - 0.55 * Math.sin(k * Math.PI);
    v3(G.sunCol.value, A.light, B.light, k).multiplyScalar(dip);
    v3(water.material.uniforms.deep.value, A.deep, B.deep, k);
    water.material.uniforms.clear.value = lerp(A.clear, B.clear, k);
    shimmer.value = lerp(A.caustic, B.caustic, k);
    mist.value = lerp(A.mist, B.mist, k);
    const da = A.disc, db = B.disc, d = da && db ? (k < 0.5 ? da : db) : da ?? db, on = (da ? 1 - k : 0) + (db ? k : 0);
    if (d) { const p = toward(d[0], d[1] - (1 - on) * 4); G.disc.value.set(p.x, p.y, p.z, d[2] * RAD); G.discCol.value.set(...d[3]).multiplyScalar(on); } else G.disc.value.w = 0;
    last.uniforms.dark.value = (1 - smooth(0, 0.9, t)) * 0.75; // it is still night when you arrive
    return { i, f, z, tall };
  }

  function things(t, now, dt, tall) {
    const near = (n, wide = 0.75) => smooth(wide, wide * 0.35, Math.abs(t - n)), seen1 = (n) => Math.abs(t - n) < 0.95;
    const lift = (n) => (1 - near(n, 0.9)) * -5;
    // The word stands before the first gate and dissolves as the eye reaches it.
    word.visible = t < 0.95;
    if (word.visible) {
      const s = tall ? 4.6 : 4.9;
      word.position.set(0, (tall ? 11.2 : 10.9) + Math.sin(now * 0.5) * 0.08, GATES[0] + 5);
      word.scale.setScalar(s);
      word.rotation.y = Math.sin(now * 0.32) * 0.10 + look.x * 0.12;
      wordStone.uniforms.show.value = 1 - smooth(0.18, 0.46, t);
      word.visible = wordStone.uniforms.show.value > 0.01;
    }
    signs.forEach((s, k) => {
      const far = camera.position.z - GATES[k];
      s.show.value = far > 0 && far < 175 ? smooth(9, 24, far) * smooth(150, 66, far) * (k === 0 ? smooth(0.3, 0.55, t) : 1) * (tall || W < 1200 ? smooth(0.12, 0.3, Math.abs(t - Math.round(t))) : 1) : 0;
      s.mesh.visible = s.show.value > 0.004;
      s.mesh.scale.setScalar(tall ? 7.6 : 8.4);
      s.mesh.position.y = k === 4 ? 11.2 : tall ? 8.6 : 7.8; // the last one stands clear of the sun
    });

    book.visible = seen1(2);
    if (book.visible) {
      const e = near(2, 0.9);
      book.position.set(tall ? 0 : -2.62, (tall ? 1.72 : 2.3) + Math.sin(now * 0.7) * 0.05 + lift(2) * 0.55, STOPS[2] - (tall ? 9.2 : 7.4));
      book.rotation.set(lerp(1.25, tall ? 0.94 : 0.92, e) - look.y * 0.05, look.x * 0.12 + (tall ? 0 : 0.16), (1 - e) * 0.5);
      if (turning) {
        turning.t = calm ? 1 : Math.min(1, turning.t + dt / 1.25);
        const q = turning.t, s = q * q * (3 - 2 * q);
        leafProgress.value = turning.on ? s : 1 - s;
        if (q === 1) { opened = turning.to; turning = null; leaf.forEach((l) => { l.visible = false; }); spreads(); }
      }
    }

    string.visible = seen1(3);
    if (string.visible) {
      bead.turn = lerp(bead.turn, bead.to, 1 - Math.exp(-dt * 9));
      bead.glow *= Math.exp(-dt * 3.2);
      amber.uniforms.lit.value = bead.glow;
      strung();
      string.position.set(tall ? 0 : -3.12, (tall ? 2.25 : 2.75) + Math.sin(now * 0.6) * 0.04 + lift(3) * 0.6, STOPS[3] - (tall ? 10.4 : 8.6));
      string.rotation.set(-0.10 + Math.sin(now * 0.45) * 0.03, look.x * 0.22 + 0.10 + Math.sin(now * 0.31) * 0.06, Math.sin(now * 0.52) * 0.015);
    }

    fleet.visible = Math.abs(t - 4) < 1;
    if (fleet.visible) {
      fleet.position.set(tall ? 0 : -2.7, 0, STOPS[4] - (tall ? 9.5 : 10.5));
      for (const l of lamps) {
        const o = now + l.seed * 7;
        l.g.position.set(l.x * (tall ? 0.72 : 1) + Math.sin(o * 0.13) * 0.25, 0.07 + Math.sin(o * 0.9) * 0.018, l.z + Math.cos(o * 0.11) * 0.25);
        l.g.rotation.set(Math.sin(o * 0.8) * 0.04, 0, Math.cos(o * 0.7) * 0.04);
        l.g.scale.setScalar(l.size);
        l.lit.value = lerp(l.lit.value, l.want, 1 - Math.exp(-dt * 1.6));
        l.glow.quaternion.copy(camera.quaternion);
        l.flame.quaternion.copy(camera.quaternion);
      }
    }

    nameShow.value = lerp(nameShow.value, near(5, 0.62) > 0.3 ? 1 : 0, calm ? 1 : 1 - Math.exp(-dt * 1.5));
    heavenly.visible = nameShow.value > 0.01;
    heavenly.position.set(camera.position.x * 0.6, 0, camera.position.z);
    turned = lerp(turned, turnGoal, calm ? 1 : 1 - Math.exp(-dt * 1.8));
    heavenly.rotation.y = turned * RAD;

    phone.visible = t > 5.2;
    if (phone.visible) {
      const e = smooth(5.35, 6, t);
      phone.position.set(tall ? 0 : -2.5, lerp(-2.2, tall ? 1.5 : 2.2, e) + Math.sin(now * 0.6) * 0.05, STOPS[6] - (tall ? 9.4 : 7.4));
      phone.rotation.set(-0.03, 0.26 + look.x * 0.25 + Math.sin(now * 0.4) * 0.06 + (1 - e) * 1.4, 0);
      if (e > 0.02 && e < 0.9 && Math.random() < dt * 9) splash(phone.position.x + (Math.random() - 0.5) * 1.4, phone.position.z, 0.5, 0.22);
      shotWait += dt;
      if (shotT < 0 && shotWait > 3.2 && shots.length > 1) { shotT = 0; shotWait = 0; glass.uniforms.then1.value = shots[(shot + 1) % shots.length].value; }
      if (shotT >= 0) {
        shotT += dt / 0.9;
        if (shotT >= 1) { shot = (shot + 1) % shots.length; shotT = -1; }
      }
      glass.uniforms.now1.value = shots[shot].value;
      glass.uniforms.turnTo.value = shotT < 0 ? 0 : smooth(0, 1, shotT);
    }
  }

  let carry = 0;
  function ripple(dt) {
    const cx = camera.position.x, cz = camera.position.z - 13, cell = SPAN / SIDE;
    const nx = Math.round(cx / cell) * cell, nz = Math.round(cz / cell) * cell, s = step.uniforms;
    let shift = [(nx - middle.x) / SPAN, -(nz - middle.y) / SPAN];
    middle.set(nx, nz);
    carry = Math.min(carry + dt, 0.05);
    while (carry > 0 || shift[0] || shift[1]) {
      for (const d of drops) {
        const q = queue.shift();
        if (q) d.set((q[0] - nx) / SPAN + 0.5, 0.5 - (q[1] - nz) / SPAN, q[2] / SPAN, q[3]); else d.set(0, 0, 0.001, 0);
      }
      s.was.value = poolA.texture; s.moved.value.set(shift[0], shift[1]);
      run(step, poolB);
      [poolA, poolB] = [poolB, poolA];
      shift = [0, 0];
      carry -= 1 / 60;
    }
    water.material.uniforms.rings.value = poolA.texture;
  }

  function frame(t, now, dt) {
    if (!picture1 || ended) return;
    const { tall } = place(t, now, dt);
    G.time.value = now;
    things(t, now, dt, tall);
    ripple(dt);
    dome.position.set(camera.position.x, 0, camera.position.z);
    water.position.set(0, 0, camera.position.z - 500);

    // First the world as the water sees it, upside down.
    G.eye.value.copy(camera.position);
    const dry = [];
    river.traverse((o) => { if (o.userData.dry && o.visible) { o.visible = false; dry.push(o); } });
    const bookSeen = book.visible; book.visible = false; // the mushaf is not shown turned over
    water.visible = false;
    G.flip.value = -1; river.scale.y = -1; river.updateMatrixWorld();
    gl.setRenderTarget(mirror); gl.clear(); gl.render(scene, camera);
    G.flip.value = 1; river.scale.y = 1; water.visible = true; book.visible = bookSeen;
    dry.forEach((o) => { o.visible = true; });
    river.updateMatrixWorld();
    gl.setRenderTarget(picture1); gl.clear(); gl.render(scene, camera);

    let from = picture1;
    chain.forEach((c, i) => { down.uniforms.was.value = from.texture; down.uniforms.px.value.set(1 / from.width, 1 / from.height); down.uniforms.first.value = i ? 0 : 1; run(down, c); from = c; });
    let sum = chain[chain.length - 1];
    for (let i = chain.length - 2; i >= 0; i--) {
      upward.uniforms.was.value = sum.texture; upward.uniforms.own.value = chain[i].texture; upward.uniforms.px.value.set(1 / sum.width, 1 / sum.height);
      const out = bloom(i); run(upward, out); sum = out;
    }
    const speed = Math.abs(t - was) / Math.max(dt, 1 / 120); was = t;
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

  // ---- What a hand can do ------------------------------------------------------------------------------------
  const toScreen = (p) => { const q = p.clone().project(camera); return { x: (q.x * 0.5 + 0.5) * W, y: (0.5 - q.y * 0.5) * H, front: q.z < 1 }; };
  const onWater = (x, y) => {
    ray.setFromCamera(new Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), camera);
    return ray.ray.intersectPlane(ground, hit) && hit.distanceTo(camera.position) < 34 ? hit : null;
  };
  const api = {
    frame, resize, write, turn,
    get opened() { return opened; },
    aim: (x, y) => aim.set((x / W) * 2 - 1, 1 - (y / H) * 2),
    touch(x, y, hard) { const p = onWater(x, y); if (p) splash(p.x, p.z, hard ? 0.55 : 0.32, hard ? 0.5 : 0.085); return !!p; },
    drop: splash,
    get z() { return camera.position.z; },
    count() { bead.to += 1; bead.glow = 1; },
    lampAt: (i) => toScreen(lamps[i].g.getWorldPosition(new Vector3()).add(new Vector3(0, 0.62, 0))),
    light(i, on = 1) { lamps[i].want = on; const p = lamps[i].g.getWorldPosition(new Vector3()); splash(p.x, p.z, 0.5, 0.5); },
    everyLamp() { lamps.forEach((l) => { l.want = 1.15; }); },
    pickName(x, y) {
      let best = -1, d = 1e9;
      starsAt.forEach((p, i) => { const s = toScreen(p.clone().applyQuaternion(heavenly.quaternion).add(heavenly.position)), e = Math.hypot(s.x - x, s.y - y); if (s.front && e < d) { d = e; best = i; } });
      return d < Math.max(34, H * 0.05) ? best : -1;
    },
    choose(i) {
      chosen.value = i;
      const want = -(Math.floor(i / 3) + ((i % 3) % 2) * 0.5) * ROUND, by = ((want - turnGoal + 540) % 360 + 360) % 360 - 180;
      turnGoal += by; // the short way round
    },
    /** Frames came too slowly: draw fewer points. */
    /** No Name is drawn lower than this many pixels from the top. */
    clear(y) { nameLow.value = 1 - 2 * y / H; },
    lighten() { if (load < 0.5) return false; load *= 0.8; resize(); return true; },
    get load() { return load; },
    names: () => nameSheet(),
    ask: askHour,
    logo: wordStone,
    stop: () => { ended = true; },
  };
  const first = [askHour(0), picture('/river/marble.webp', { repeat: true }).then((t) => { marble.value = t; }), picture('/river/carve.webp', { srgb: false, repeat: true }).then((t) => { carve.value = t; }),
    picture('/river/wave.webp', { srgb: false, repeat: true }).then((t) => { G.wave.value = t; })];
  let done = 0;
  first.forEach((p) => p.then(() => onload?.(++done / first.length)));
  api.ready = Promise.all(first);
  api.rest = () => Promise.all([
    ...pages.map((p, i) => picture(p).then((t) => { inks[i].value = t; if (!turning) spreads(); })),
    ...screens.map((p, i) => picture(p).then((t) => { shots[i].value = t; })),
  ]);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); api.onlost?.(); });
  resize();
  return api;
}
