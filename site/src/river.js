// The river: five gates of marble, water that mirrors them, and dunes on both banks.
import { BufferAttribute, BufferGeometry, CanvasTexture, DoubleSide, AdditiveBlending, Group, HalfFloatType, InstancedBufferAttribute, InstancedMesh, LatheGeometry, LinearFilter, Matrix4, Mesh, Plane, PlaneGeometry, Raycaster, ShaderMaterial, Vector2, Vector3, Vector4, WebGLRenderTarget } from 'three';
import { COMMON, VERT } from './glsl.js';
import { gate } from './gate.js';
import { clamp, smooth, lerp } from './stage.js';

const GATES = [-52, -112, -172, -232, -292];
const STOPS = [0, -61, -121, -181, -241, -301, -372];

// The six hours of the river. Sun: where it stands; disc: the soft disc drawn in the sky.
export const HOURS = [
  { name: 'fajr', sun: [6, 5], light: [0.5, 0.24, 0.26], fog: 0.0074, deep: [0.012, 0.016, 0.05], clear: 0, disc: null, mist: 1, caustic: 0.10 },
  { name: 'dhuhr', sun: [138, 46], light: [1.25, 1.16, 1.0], fog: 0.0036, deep: [0.004, 0.075, 0.10], clear: 0.62, disc: null, mist: 0.12, caustic: 0.62 },
  { name: 'asr', sun: [104, 19], light: [1.5, 1.05, 0.55], fog: 0.0048, deep: [0.018, 0.05, 0.055], clear: 0.25, disc: null, mist: 0.3, caustic: 0.5 },
  { name: 'maghrib', sun: [0, 3.4], light: [1.0, 0.36, 0.16], fog: 0.0052, deep: [0.022, 0.009, 0.03], clear: 0, disc: [0, 4.6, 2.5, [1.0, 0.60, 0.27]], mist: 0.45, caustic: 0.25 },
  { name: 'isha', sun: [-140, 38], light: [0.10, 0.15, 0.26], fog: 0.0042, deep: [0.002, 0.005, 0.016], clear: 0, disc: null, mist: 0.5, caustic: 0.06 },
  { name: 'shuruq', sun: [0, 6.2], light: [1.2, 0.86, 0.6], fog: 0.0062, deep: [0.02, 0.045, 0.07], clear: 0.1, disc: [0, 6.2, 2.9, [1.0, 0.80, 0.52]], mist: 0.5, caustic: 0.3 },
];

export function River(K, { word, book, beads, phone, name }) {
  const { gl, small, calm, u, G, picture, blank, paint, scene, river, camera, add, dome, lit, whole, run } = K;
  const [{ A: lightA, B: lightB, powerA, powerB }] = lit;

  // ---- Gates --------------------------------------------------------------------
  const marble = u(blank), carve = u(blank), shimmer = u(0);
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
  const mirror = new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter });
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
          float a = smoothstep(.36, .74, n) * smoothstep(0., .1, vUv.y) * pow(max(1. - vUv.y, 0.), 2.) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x);
          a *= mist * smoothstep(9., 34., far) * .5;
          if (a < .003) discard;
          gl_FragColor = vec4(mistColor(v / far) * 1.06, a);
        }`, { mist, seed: u((i * 0.37) % 1) }, { transparent: true, depthWrite: false }));
      m.position.set(((i * 53) % 60) - 30, 6.6, -26 - i * (small ? 40 : 25));
      m.renderOrder = 4;
      m.userData.dry = true; // not worth a reflection
    }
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
      ctx.font = '260px Ruqaa'; ctx.fillText(name, w / 2, 300);
      ctx.font = '600 118px Alexandria'; ctx.fillText(hour, w / 2, 500);
      texture.needsUpdate = true;
    });
  }

  // ---- The round stone the masbaha lies on ----------------------------------------------
  const drum = add(new LatheGeometry([[0, 0], [1.30, 0], [1.345, -0.012], [1.36, -0.045], [1.345, -0.085], [1.30, -0.10], [1.27, -0.12], [1.255, -0.20], [1.255, -1.6]].reverse().map(([x, y]) => new Vector2(x, y)), small ? 72 : 120), paint(`
    uniform sampler2D marble; uniform float shimmer; varying vec3 vP, vN; varying vec3 vL;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (vP.y < 0.) discard;
      vec2 on = N.y > .7 ? vL.xz * .34 + .31 : vec2(atan(vL.x, vL.z) * .42, vL.y * .4);
      vec3 rock = texture(marble, on).rgb;
      vec3 l = around(normalize(N + vec3(0., .45, 0.)), 5.) * 1.02 + sunCol * max(dot(N, sunDir), 0.) * .95;
      vec3 c = rock * l;
      float side = 1. - smoothstep(.2, .6, N.y);
      c *= mix(1., .62, side); c += rock * min(caustic(vec2(atan(vL.x, vL.z) * 1.1, vP.y * .8), time * .55), 1.2) * side * smoothstep(.95, .1, vP.y) * shimmer * (sunCol + .15) * .22;
      float f = .035 + .6 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.);
      c = mix(c, around(reflect(V, N), 2.6), f * .8);
      c *= mix(.5, 1., smoothstep(.01, .30, vP.y));
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`, { marble, shimmer }));
  drum.material.vertexShader = VERT.replace('varying vec2 vUv;', 'varying vec2 vUv; varying vec3 vL;').replace('vUv = uv;', 'vUv = uv; vL = position;');

  // ---- Lamps on the water. They are always there, and always far away. ---------------------
  const MANY = small ? 30 : 46, FRIENDS = 3;
  const lamps = Array.from({ length: MANY }, (_, i) => {
    const r = (k) => { const s = Math.sin(i * 78.233 + k * 12.9898) * 43758.5453; return s - Math.floor(s); };
    return { x: (r(1) < 0.5 ? -1 : 1) * (3 + 13.5 * Math.sqrt(r(2))), z: -26 - ((i + r(3)) / MANY) * 392, want: 0.7 + 0.45 * r(4), seed: r(5) * 9, size: 1.25 + 0.5 * r(6), at: new Vector3(), lit: 0.9 };
  });
  const friends = () => { const t = K.tall, X = t ? [-0.2, 3.1, -3.6] : [-7.6, -3.4, -12.6], Z = t ? [23, 28, 26] : [24, 28, 25.5]; for (let i = 0; i < FRIENDS; i++) Object.assign(lamps[i], { x: X[i], z: STOPS[4] - Z[i], size: 2, want: lamps[i].told ?? (i < 2 ? 1.1 : 0.14) }); };
  K.sized.push(friends);
  const place1 = new InstancedBufferAttribute(new Float32Array(MANY * 4), 4), glow1 = new InstancedBufferAttribute(new Float32Array(MANY * 2), 2);
  const fleet = new Group();
  river.add(fleet);
  const each = (geometry, material, order = 0) => {
    geometry.setAttribute('place', place1); geometry.setAttribute('live', glow1);
    const m = new InstancedMesh(geometry, material, MANY), I = new Matrix4();
    for (let i = 0; i < MANY; i++) m.setMatrixAt(i, I);
    m.frustumCulled = false; m.renderOrder = order;
    fleet.add(m);
    return m;
  };
  const flicker = 'float live1(vec2 l, float t) { return l.x * (.88 + .08 * sin(t * 7.3 + l.y * 9.) + .06 * sin(t * 13.1 + l.y * 5.)); }';
  const body = paint(`
    ${flicker} varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
      float on = live1(vLive, time), c = clamp(-dot(N, V), 0., 1.), rim = pow(1. - c, 2.4);
      // Wax stands in the glass, warm where the flame shines through it.
      float wax = smoothstep(.20, .185, vL.y) * smoothstep(-.02, .0, vL.y);
      vec3 through = mix(vec3(.50, .15, .03), vec3(1.7, .86, .30), exp(-pow((vL.y - .16) / .11, 2.))) * (.35 + .65 * c) * on;
      vec3 col = through * (1. - .35 * wax * (1. - on)) + around(reflect(V, N), 1.) * (.06 + .8 * rim) + around(V, 2.) * .10;
      gl_FragColor = vec4(haze(col, vP), 1.);
    }`, {}, { side: DoubleSide });
  body.vertexShader = `precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() { vec4 p = modelMatrix * vec4(position * place.w + place.xyz, 1.); vP = vec3(p.x, p.y * flip, p.z); vN = normal; vN.y *= flip; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * p; }`;
  each(new LatheGeometry([[0, -0.07], [0.13, -0.07], [0.165, -0.05], [0.18, 0], [0.185, 0.16], [0.18, 0.30], [0.19, 0.335], [0.178, 0.335], [0.168, 0.30], [0.17, 0.03], [0, 0.02]].map(([x, y]) => new Vector2(x, y)), small ? 16 : 28), body);
  const board = (frag, w, h, up, least) => {
    const m = paint(`${flicker} varying vec2 vUv, vLive; varying vec3 vP; varying float vFar; ${frag}`, {}, { transparent: true, depthWrite: false, blending: AdditiveBlending });
    m.vertexShader = `precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec2 vUv, vLive; varying vec3 vP; varying float vFar;
      void main() {
        vec4 c = viewMatrix * modelMatrix * vec4(place.xyz + vec3(0., ${up.toFixed(3)} * place.w, 0.), 1.); vFar = -c.z; float s = max(place.w, vFar * ${least.toFixed(5)});
        c.xy += position.xy * vec2(${w.toFixed(3)}, ${h.toFixed(3)} * flip) * s; vUv = uv; vLive = live; vP = place.xyz; gl_Position = projectionMatrix * c;
      }`;
    return m;
  };
  each(new PlaneGeometry(1, 1), board(`void main() {
      vec2 p = (vUv - vec2(.5, .06)) * vec2(3.1, 1.15); p.x += sin(time * 6. + vLive.y * 11. + vUv.y * 5.) * .12 * vUv.y * vUv.y;
      float w = .44 * sqrt(max(p.y, 0.)) * pow(max(1. - p.y, 0.), .72) * 1.25, a = smoothstep(w, w * .25, abs(p.x)) * step(.001, w);
      vec3 c = mix(vec3(.35, .5, 1.3) * .5, mix(vec3(2.6, 1.85, .95), vec3(1.9, .72, .14), smoothstep(.45, 1., p.y)), smoothstep(.02, .22, p.y));
      gl_FragColor = vec4(c * a * live1(vLive, time) * exp(-vFar * fogDense * .5), 1.);
    }`, 0.12, 0.26, 0.28, 0.006), 7);
  each(new PlaneGeometry(1, 1), board(`void main() {
      float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.2) * .62 + pow(max(1. - d * 3.2, 0.), 2.) * .8;
      gl_FragColor = vec4(vec3(1., .47, .14) * a * live1(vLive, time) * exp(-vFar * fogDense * .35), 1.);
    }`, 2.3, 2.3, 0.24, 0.026), 6);
  function float1(now, dt, eye, night, t) {
    const bank = K.tall ? 6.5 : 14.2, free = smooth(4.55, 4.12, t);
    lamps.forEach((l, i) => {
      const o = now * (calm ? 0 : 1) + l.seed * 7;
      let x = l.x + Math.sin(o * 0.11) * 0.35, z = l.z + Math.cos(o * 0.09) * 0.35;
      // The current carries a lamp aside before anyone comes near it.
      const dz = Math.abs(z - eye.z), side = x < 0 ? -1 : 1, by = smooth(52, 24, dz) * (i < FRIENDS ? 1 - free : 1);
      x = side * lerp(Math.abs(x), Math.max(Math.abs(x), bank), by);
      l.lit = lerp(l.lit, l.want, 1 - Math.exp(-dt * 1.6));
      l.at.set(x, 0.07 + Math.sin(o * 0.9) * 0.02, z);
      place1.setXYZW(i, x, l.at.y, z, l.size); glow1.setXY(i, l.lit * night, l.seed);
    });
    place1.needsUpdate = glow1.needsUpdate = true;
  }

  // ---- One moment --------------------------------------------------------------------------
  const look = new Vector2();
  function place(t, now, dt, aim) {
    t = clamp(t, 0, STOPS.length - 1);
    const i = Math.min(STOPS.length - 2, Math.floor(t)), f = t - i, tall = K.tall;
    look.x = lerp(look.x, aim.x, 1 - Math.exp(-dt * 2.4)); look.y = lerp(look.y, aim.y, 1 - Math.exp(-dt * 2.4));
    const sway = calm ? 0 : 1, down = smooth(0.36, 0.02, Math.abs(t - 3));
    camera.position.set(look.x * 0.55 * (1 - 0.6 * down) + Math.sin(now * 0.21) * 0.10 * sway * (1 - down), 2.15 + 0.35 * down + look.y * 0.3 * (1 - 0.6 * down) + Math.sin(now * 0.33) * 0.05 * sway * (1 - 0.7 * down) + Math.sin(f * Math.PI) * 0.5, lerp(STOPS[i], STOPS[i + 1], f));
    camera.rotation.set(-look.y * 0.012 - down * (tall ? 0.10 : 0.155), -look.x * 0.035, 0);
    K.horizon(lerp(lerp(tall ? 0.10 : 0.145, tall ? -0.06 : 0, down), tall ? 0.25 : 0.27, smooth(0.45, 0.06, Math.abs(t - 5))));
    camera.updateMatrixWorld();
    const hour = K.setHour(t - 1, { ahead: t > 0.3, rise: smooth(5.25, 5.95, t) }), { A, B, k } = hour;
    water.material.uniforms.deep.value.set(lerp(A.deep[0], B.deep[0], k), lerp(A.deep[1], B.deep[1], k), lerp(A.deep[2], B.deep[2], k));
    water.material.uniforms.clear.value = hour.of('clear');
    shimmer.value = hour.of('caustic');
    mist.value = hour.of('mist');
    K.last.uniforms.dark.value = (1 - smooth(0, 0.9, t)) * 0.75; // it is still night when you arrive

    const near = (n, wide = 0.75) => smooth(wide, wide * 0.35, Math.abs(t - n)), seen = (n) => Math.abs(t - n) < 0.95, lift = (n) => (1 - near(n, 0.9)) * -5;
    // The word stands before the first gate and dissolves as the eye reaches it.
    const w = word.group;
    word.stone.uniforms.show.value = 1 - smooth(0.18, 0.46, t);
    w.visible = t < 0.95 && word.stone.uniforms.show.value > 0.01;
    if (w.visible) {
      w.position.set(0, (tall ? 11.2 : 10.9) + Math.sin(now * 0.5) * 0.08, GATES[0] + 5);
      w.scale.setScalar(tall ? 4.6 : 4.9);
      w.rotation.y = Math.sin(now * 0.32) * 0.10 + look.x * 0.12;
    }
    signs.forEach((s, n) => {
      const far = camera.position.z - GATES[n];
      s.show.value = far > 0 && far < 175 ? smooth(9, 24, far) * smooth(150, 66, far) * (n === 0 ? smooth(0.3, 0.55, t) : 1) * (tall || K.W < 1200 ? smooth(0.12, 0.3, Math.abs(t - Math.round(t))) : 1) * (1 - near(5, 0.3)) : 0;
      s.mesh.visible = s.show.value > 0.004;
      s.mesh.scale.setScalar(tall ? 7.6 : 8.4);
      s.mesh.position.y = n === 4 ? 11.2 : tall ? 8.6 : 7.8; // the last one stands clear of the sun
    });
    const b = book.group;
    b.visible = seen(2);
    if (b.visible) {
      const e = near(2, 0.9);
      b.position.set(tall ? 0 : -2.62, (tall ? 1.72 : 2.3) + Math.sin(now * 0.7) * 0.05 + lift(2) * 0.55, STOPS[2] - (tall ? 9.2 : 7.4));
      b.rotation.set(lerp(1.25, tall ? 0.94 : 0.92, e) - look.y * 0.05, look.x * 0.12 + (tall ? 0 : 0.16), (1 - e) * 0.5);
      book.update(dt);
    }
    drum.visible = beads.group.visible = Math.abs(t - 3) < 0.95;
    if (drum.visible) { // it stands in the river, and the eye comes to it
      drum.position.set(tall ? 0 : -1.72, 0.98, STOPS[3] - (tall ? 5.7 : 4.75));
      beads.group.position.copy(drum.position);
      beads.group.position.y += 0.002;
      beads.group.position.x += tall ? -0.05 : 0.02;
      beads.group.scale.setScalar(tall ? 4.6 : 4.9);
      beads.group.rotation.y = 0.12;
      beads.update(dt);
    }
    float1(now, dt, camera.position, lerp(1, 0.62, smooth(1.2, 1.8, t) * smooth(3.6, 3.1, t)), t);
    name.update(near(5, 0.62), dt);
    const p = phone.group;
    p.visible = t > 5.2;
    if (p.visible) {
      const e = smooth(5.35, 6, t);
      p.position.set(tall ? 0 : -2.5, lerp(-2.2, tall ? 1.5 : 2.2, e) + Math.sin(now * 0.6) * 0.05, STOPS[6] - (tall ? 9.4 : 7.4));
      p.rotation.set(-0.03, 0.26 + look.x * 0.25 + Math.sin(now * 0.4) * 0.06 + (1 - e) * 1.4, 0);
      if (e > 0.02 && e < 0.9 && Math.random() < dt * 9) splash(p.position.x + (Math.random() - 0.5) * 1.4, p.position.z, 0.5, 0.22);
      phone.update(dt);
    }
    ripple(dt);
    dome.position.set(camera.position.x, 0, camera.position.z);
    water.position.set(0, 0, camera.position.z - 500);
  }
  K.sized.push((w, h) => {
    const k = small ? 0.5 : 0.6;
    mirror.setSize(Math.round(w * k), Math.round(h * k));
    water.material.uniforms.size.value.set(w, h);
  });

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

  function draw() {
    // First the world as the water sees it, upside down.
    const dry = [];
    river.traverse((o) => { if (o.userData.dry && o.visible) { o.visible = false; dry.push(o); } });
    const bookSeen = book.group.visible; book.group.visible = false; // the mushaf is not shown turned over
    water.visible = false;
    G.flip.value = -1; river.scale.y = -1; river.updateMatrixWorld();
    gl.setRenderTarget(mirror); gl.clear(); gl.render(scene, camera);
    G.flip.value = 1; river.scale.y = 1; water.visible = true; book.group.visible = bookSeen;
    dry.forEach((o) => { o.visible = true; });
    river.updateMatrixWorld();
    gl.setRenderTarget(K.target); gl.clear(); gl.render(scene, camera);
  }

  const ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
  return {
    place, draw, write,
    first: [picture('/river/marble.webp', { repeat: true }).then((t) => { marble.value = t; }), picture('/river/carve.webp', { srgb: false, repeat: true }).then((t) => { carve.value = t; })],
    touch(x, y, hard) {
      ray.setFromCamera(new Vector2((x / K.W) * 2 - 1, 1 - (y / K.H) * 2), camera);
      const p = ray.ray.intersectPlane(ground, hit) && hit.distanceTo(camera.position) < 34 ? hit : null;
      if (p) splash(p.x, p.z, hard ? 0.55 : 0.32, hard ? 0.5 : 0.085);
      return !!p;
    },
    /** The adhan goes out over the water in rings. */
    call(level) { splash(0, camera.position.z - 15, 0.9, 0.25 + level * 0.9); },
    lampAt: (i) => K.toScreen(lamps[i].at.clone().add(new Vector3(0, 1.05, 0))),
    light(i, on = 1) { lamps[i].want = lamps[i].told = on; splash(lamps[i].at.x, lamps[i].at.z, 0.5, 0.5); },
    everyLamp() { lamps.forEach((l, i) => { l.want = 1.35; if (i < FRIENDS) l.told = 1.35; }); },
  };
}
