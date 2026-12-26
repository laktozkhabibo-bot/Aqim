// The village: a hill of grass before dawn, a path between clay houses, and the
// crest where the sun comes up. The visitor walks through it.
import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CustomBlending, DataTexture, DoubleSide, DstColorFactor, FloatType, Group, InstancedBufferAttribute, InstancedBufferGeometry, LatheGeometry, Mesh, NearestFilter, PlaneGeometry, RedFormat, Vector2, Vector3, Vector4, ZeroFactor } from 'three';
import { VERT } from './glsl.js';
import { Plants } from './plants.js';
import { clamp, smooth, lerp, RAD } from './stage.js';
import { Friends } from './friends.js';
import META from './village.json';

const [X0, X1, Z0, Z1] = META.ground.area, EYE = 1.66;
export const STOPS = META.stops, LAST = STOPS.length; // after the last stop comes the look back from above
const BENCH = -231.7, WALL = -294.6;
const line = META.path, bend = (z) => { const k = clamp((60 - z) / 2, 0, line.length - 1.001), i = Math.floor(k); return lerp(line[i], line[i + 1], k - i); };

export const HOURS = [
  { name: 'fajr', veil: [0.20, 0.19, 0.30], bright: 1.5, sun: [6, 5], light: [0.07, 0.044, 0.044], fog: 0.0060, disc: null, mist: 1, dusk: 0.62 },
  { name: 'dhuhr', veil: [0.80, 0.86, 0.92], bright: 1.8, sun: [132, 50], light: [0.99, 0.94, 0.85], fog: 0.0016, disc: null, mist: 0, dusk: 0 },
  { name: 'asr', veil: [0.86, 0.74, 0.56], bright: 1.42, sun: [98, 24], light: [1.40, 1.06, 0.64], fog: 0.0024, disc: null, mist: 0, dusk: 0 },
  { name: 'maghrib', veil: [0.62, 0.36, 0.27], sun: [3, 5.5], light: [0.89, 0.41, 0.20], fog: 0.0036, disc: [0, 5.4, 2.4, [1.0, 0.60, 0.27]], mist: 0.25, dusk: 0.8 },
  { name: 'isha', veil: [0.040, 0.050, 0.095], sun: [-140, 38], light: [0.052, 0.069, 0.095], fog: 0.0026, disc: null, mist: 0.35, dusk: 1 },
  { name: 'shuruq', veil: [0.90, 0.68, 0.50], sun: [-14, 9], light: [1.02, 0.73, 0.47], fog: 0.0042, disc: [-3, 5.2, 2.6, [1.0, 0.80, 0.52]], mist: 1, dusk: 0.16 },
];

export function Village(K, { word, book, beads, name }) {
  const { gl, small, calm, u, G, picture, blank, paint, solid, scene, river: world, camera, add, dome, lit } = K;
  const [wall, floor] = lit, dusk = u(0);
  let heights = null, plants = null, grounds;

  // ---- What the ground tells everything that stands on it ------------------------------------
  const high = u(blank), map = u(blank), size = [X1 - X0, Z1 - Z0];
  const land = {
    uniforms: { high, map, floorA: floor.A, floorB: floor.B, floorPA: floor.powerA, floorPB: floor.powerB },
    glsl: `
      uniform sampler2D high, map, floorA, floorB; uniform float floorPA, floorPB, blend;
      vec2 onMap(vec2 p) { return (p - vec2(${X0.toFixed(1)}, ${Z0.toFixed(1)})) / vec2(${size[0].toFixed(1)}, ${size[1].toFixed(1)}); }
      vec4 mapAt(vec2 p) { vec2 q = onMap(p); return textureLod(map, vec2(q.x, 1. - q.y), 0.); }
      float groundAt(vec2 p) {
        vec2 q = clamp(p - vec2(${X0.toFixed(1)}, ${Z0.toFixed(1)}), vec2(0.), vec2(${(size[0] - 0.01).toFixed(2)}, ${(size[1] - 0.01).toFixed(2)})), f = fract(q); ivec2 i = ivec2(q);
        return mix(mix(texelFetch(high, i, 0).r, texelFetch(high, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(high, i + ivec2(0, 1), 0).r, texelFetch(high, i + ivec2(1, 1), 0).r, f.x), f.y);
      }
      vec3 lightAt(vec2 p) { vec2 q = clamp(onMap(p), .004, .996); vec3 a = textureLod(floorA, q, 0.).rgb, b = textureLod(floorB, q, 0.).rgb; return mix(a * a * floorPA, b * b * floorPB, blend); }
      float wildness(float z) { return max(smoothstep(-62., -34., z), smoothstep(-240., -268., z)); }`,
  };
  const heightAt = (x, z) => {
    if (!heights) return 0;
    const w = size[0] + 1, a = clamp(x - X0, 0, size[0] - 0.01), b = clamp(z - Z0, 0, size[1] - 0.01), i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, h = (p, q) => heights[q * w + p] / 200;
    return lerp(lerp(h(i, j), h(i + 1, j), f), lerp(h(i, j + 1), h(i + 1, j + 1), f), g);
  };

  // ---- Surfaces ---------------------------------------------------------------------------------
  const tex = Object.fromEntries(['clay', 'clay-n', 'stone', 'stone-n', 'wood', 'dirt', 'dirt-n', 'lawn'].map((n) => [n, u(blank)]));
  const surfaces = Object.entries(tex).map(([n, slot]) => picture(`/village/${n}.webp`, { srgb: !n.endsWith('-n'), repeat: true }).then((t) => { slot.value = t; }));
  const TRI = `
    vec3 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy).rgb * w.x + texture(t, p.xz).rgb * w.y + texture(t, p.xy).rgb * w.z; }
    vec3 bump(sampler2D t, vec3 p, vec3 w) { vec2 a = texture(t, p.zy).xy * 2. - 1., b = texture(t, p.xz).xy * 2. - 1., c = texture(t, p.xy).xy * 2. - 1.; return vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., -b.y) * w.y + vec3(c.x, c.y, 0.) * w.z; }`;
  const walls = paint(`
    uniform sampler2D lightA, lightB, clay, clayN, stone, stoneN, wood; uniform float powerA, powerB, dusk; ${TRI}
    varying vec3 vP, vN, vO; varying vec2 vL; varying vec4 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - eye);
      vec3 a = texture(lightA, vL).rgb, b = texture(lightB, vL).rgb, light = mix(a * a * powerA, b * b * powerB, blend);
      float kind = floor(vK.x * 255. / 36. + .5), tint = vK.y, up = vK.z * 10.;
      vec3 w = pow(abs(N), vec3(5.)); w /= w.x + w.y + w.z;
      vec3 c = vec3(.5), dN = vec3(0.); float glossy = .02; vec3 own = vec3(0.);
      float broad = texture(wave, vP.xy * .043 + vP.zz * .031).z, fine = texture(wave, vP.zy * .19 + vP.xx * .13).z;
      if (kind < .5 || kind > 4.5 && kind < 5.5) { // clay, and lime wash on the mosque
        vec3 t = tri(clay, vP * .47 + tint * 3.7, w) * tri(clay, vP * .13 + tint, w) * 4.;
        c = kind > 4.5 ? vec3(.86, .81, .71) : tint > .995 ? vec3(.60, .32, .19) : mix(vec3(.70, .535, .375), vec3(.60, .425, .28), tint);
        c *= mix(vec3(1.), t, kind > 4.5 ? .45 : .85) * (.86 + .28 * broad);
        dN = bump(clayN, vP * .47 + tint * 3.7, w) * (kind > 4.5 ? .45 : .8);
        if (tint < .995) {
          c = mix(c, c * vec3(.70, .66, .62), smoothstep(.75, .0, up + (fine - .5) * .7) * .75); // damp from the ground
          float run = smoothstep(.52, .78, texture(wave, vec2((vP.x + vP.z) * .33, vP.y * .035)).z) * (1. - abs(N.y));
          c *= 1. - .20 * run; c = mix(c, c * vec3(1.06, .98, .86), broad);
        }
      } else if (kind < 1.5) {
        c = tri(stone, vP * .62, w) * vec3(2.15, 2.5, 3.1) * (.8 + .4 * broad); c = mix(vec3(dot(c, vec3(.33))), c, .75);
        dN = bump(stoneN, vP * .62, w) * 1.25; c = mix(c, c * vec3(.72, .78, .55), smoothstep(.5, .75, fine) * smoothstep(.2, .8, N.y + .4) * .5);
      } else if (kind < 2.5) { c = texture(wood, vO.xy * vec2(1.3, .5) + tint).rgb * 2.6; dN = N * 0.; }
      else if (kind < 3.5) { // a wooden lattice, and the room behind it
        vec2 q = vO.xy / .098, e = abs(fract(q) - .5), fw = fwidth(q); vec2 r = abs(fract(q + .5) - .5);
        float bar = max(smoothstep(.36 - fw.x, .36 + fw.x, e.x), smoothstep(.36 - fw.y, .36 + fw.y, e.y)), knot = smoothstep(.21 + fw.x, .21 - fw.x, length(r)); bar = mix(max(bar, knot), .55, clamp(max(fw.x, fw.y) * 1.6 - .5, 0., 1.));
        c = texture(wood, vO.xy * vec2(1.3, .5) + tint).rgb * 2.2 * bar;
        float deep = 1. - bar, warm = dusk * (.62 + .5 * fract(tint * 7.3)) * step(.22, fract(tint * 3.1) + .3);
        own = vec3(1.55, .72, .22) * deep * warm * (.75 + .5 * smoothstep(.5, .0, length(vO.xy - vec2(0., .45)))) + vec3(.9, .35, .09) * bar * warm * .10;
        c += vec3(.012, .012, .014) * deep;
      } else if (kind < 4.5) { c = vec3(.055, .05, .045); glossy = .3; }
      else { // a door of planks, its paint worn where hands have been
        float plank = vO.x / .165, seam = smoothstep(.06, .0, abs(fract(plank) - .5) - .44); vec3 t = texture(wood, vec2(vO.x * 1.3 + floor(plank) * .37, vO.y * .5)).rgb;
        vec3 paint1 = tint < .33 ? vec3(.09, .20, .19) : tint < .66 ? vec3(.10, .17, .26) : vec3(.22, .13, .075); float worn = smoothstep(.40, .66, fine * .6 + t.g * 4. * .4 + .1 * smoothstep(1.4, .9, abs(vO.y - 1.05) * 3.));
        c = mix(paint1 * (.5 + 5. * t.g), t * 2.8, worn * .75) * (.35 + .65 * seam); vec2 band = vec2(fract(plank) - .5, abs(vO.y - .45) < .3 ? vO.y - .35 : vO.y - 1.55);
        c = mix(c, vec3(.05), step(length(band * vec2(.165, 1.)), .012)); c *= .55 + .45 * smoothstep(.0, .1, vO.y);
      }
      vec3 from = normalize(sunDir + vec3(0., .5, 0.));
      float relief = clamp(1. + dot(dN, from) * 1.15 + dN.y * .15, .45, 1.6);
      c *= light * relief;
      if (glossy > .1) c += around(reflect(V, N), 3.) * .12;
      gl_FragColor = vec4(haze(c + own, vP), 1.);
    }`, { lightA: wall.A, lightB: wall.B, powerA: wall.powerA, powerB: wall.powerB, clay: tex.clay, clayN: tex['clay-n'], stone: tex.stone, stoneN: tex['stone-n'], wood: tex.wood, dusk, lo: u(new Vector3(...META.village.lo)), hi: u(new Vector3(...META.village.hi)) });
  walls.vertexShader = `precision highp float; uniform vec3 lo, hi; attribute vec4 k, o; attribute vec2 l; varying vec3 vP, vN, vO; varying vec2 vL; varying vec4 vK;
    void main() { vP = mix(lo, hi, position); vN = normal; vO = o.xyz * 16.3835; vL = l; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;

  const earth = paint(`
    uniform sampler2D dirt, dirtN, lawn, stone; ${land.glsl.replace('uniform float floorPA, floorPB, blend;', 'uniform float floorPA, floorPB;')} varying vec3 vP, vN;
    void main() {
      vec3 V = vP - eye; float far = length(V); V /= far; vec2 p = vP.xz, q = onMap(p);
      vec2 e = min(q, 1. - q) * vec2(${size[0].toFixed(1)}, ${size[1].toFixed(1)}); float in1 = smoothstep(1., 9., min(e.x, e.y));
      vec3 m = in1 > 0. ? texture(map, vec2(q.x, 1. - q.y)).rgb : vec3(0., 1., 1.); m = mix(vec3(0., 1., 1.), m, in1);
      vec3 N = normalize(vN);
      float broad = texture(wave, p * .011).z, mid = texture(wave, p * .043).z, fine = texture(wave, p * .31 + .3).z;
      float near = smoothstep(26., 4., far);
      // The path: beaten earth, small stones, two faint tracks.
      vec3 soil = mix(texture(dirt, p * .23).rgb, texture(dirt, p.yx * .061 + .3).rgb, .45) * vec3(1.42, 1.28, 1.12) * (.78 + .4 * mid);
      vec2 dn = (texture(dirtN, p * .23).xy * 2. - 1.) * near;
      soil *= mix(1., .82, smoothstep(.45, .1, m.b));
      // Meadow: dark at the root near by, and far away the green of all its tips.
      float dry = smoothstep(.50, .78, mid + .02), wild = wildness(p.y);
      vec3 turf = texture(lawn, p * .36).rgb; turf = mix(vec3(dot(turf, vec3(.4, .5, .1))), turf, .5) * vec3(.42, .56, .24);
      vec3 blades = mix(vec3(.118, .185, .036), vec3(.265, .245, .088), dry * .8) * (.72 + .5 * fine) * (.82 + .36 * broad);
      vec3 grass = mix(turf, blades, smoothstep(5., 34., far) * .85 + .1);
      float cover = smoothstep(.15, .75, m.g + (fine - .5) * .5);
      vec3 c = mix(soil, grass, cover);
      vec3 inside = lightAt(p), open = around(normalize(N + vec3(0., .5, 0.)), 5.) * .92 + sunCol * max(dot(N, sunDir), 0.);
      vec3 l = mix(open, inside, in1);
      l *= clamp(1. + dot(vec3(dn.x, 0., -dn.y), normalize(sunDir)) * 1.1 * (1. - cover), .5, 1.5);
      l *= mix(1., mix(.62, 1.08, smoothstep(3., 30., far)), cover);
      c *= l; c += vec3(.30, .34, .10) * sunCol * pow(max(dot(V, sunDir), 0.), 6.) * cover * smoothstep(8., 40., far) * .35 * clamp(dot(l, vec3(.4)) / max(dot(sunCol, vec3(.33)), .05), 0., 1.);
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`, { ...land.uniforms, dirt: tex.dirt, dirtN: tex['dirt-n'], lawn: tex.lawn, stone: tex.stone });

  const unzip = async (url) => new Response((await fetch(url)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const ahead = new Vector3();
  const built = [
    unzip('/village/village.bin').then((b) => {
      const g = new BufferGeometry(), get = (k, T) => { const [at, n] = META.village.parts[k]; return new T(b, at, n); };
      g.setAttribute('position', new BufferAttribute(get('p', Uint16Array), 4, true)); g.setAttribute('normal', new BufferAttribute(get('n', Int8Array), 4, true)); g.setAttribute('l', new BufferAttribute(get('l', Uint16Array), 2, true));
      g.setAttribute('k', new BufferAttribute(get('k', Uint8Array), 4, true)); g.setAttribute('o', new BufferAttribute(get('o', Int16Array), 4, true)); g.setIndex(new BufferAttribute(get('i', Uint32Array), 1));
      const m = new Mesh(g, walls); m.frustumCulled = false; world.add(m);
    }),
    unzip('/village/ground.bin').then((b) => {
      const { nx, nz, parts } = META.ground, y = new Int16Array(b, parts.y[0], parts.y[1]);
      heights = new Int16Array(b, parts.h[0], parts.h[1]);
      const t = new DataTexture(Float32Array.from(heights, (v) => v / 200), size[0] + 1, size[1] + 1, RedFormat, FloatType);
      t.minFilter = t.magFilter = NearestFilter; t.needsUpdate = true; high.value = t;
      const P = new Float32Array((nx + 1) * (nz + 1) * 3), I = new Uint32Array(nx * nz * 6);
      for (let j = 0, k = 0, q = 0; j <= nz; j++) {
        const v = j / nz, z = 60 - (500 * v + 1150 * v ** 7);
        for (let i = 0; i <= nx; i++, k++) {
          const s = (i / nx) * 2 - 1; let x = Math.sign(s) * (62 * Math.abs(s) + 760 * Math.abs(s) ** 4.2); x += bend(z) * Math.exp(-((x / 60) ** 2));
          P.set([x, x > X0 && x < X1 && z > Z0 && z < Z1 ? heightAt(x, z) : y[k] / 50, z], k * 3);
          if (i < nx && j < nz) { I.set([k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1], q); q += 6; }
        }
      }
      const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setIndex(new BufferAttribute(I, 1)); g.computeVertexNormals();
      grounds = add(g, earth);
      furnish(); thread();
    }),
    picture('/village/map.webp', { srgb: false, mips: false }).then((t) => { map.value = t; }),
    unzip('/village/plants.bin').then((b) => { plants = Plants(K, { bin: b, meta: META, land }); }),
  ];

  // ---- What stands by the path -------------------------------------------------------------------
  const wooden = paint(`uniform sampler2D wood; ${TRI} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 c = tri(wood, vL * vec3(1.9, 1.9, 1.9), w) * vec3(2.3, 1.95, 1.6);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) * .95 + sunCol * max(dot(N, sunDir), 0.) * .9; float f = .03 + .4 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.);
      gl_FragColor = vec4(haze(mix(c * l, around(reflect(V, N), 4.), f * .7), vP), 1.); }`, { wood: tex.wood });
  wooden.vertexShader = VERT.replace('varying vec2 vUv;', 'varying vec2 vUv; varying vec3 vL;').replace('vUv = uv;', 'vUv = uv; vL = position;');
  const slabStone = paint(`uniform sampler2D clay, clayN; ${TRI} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 t = tri(clay, vL * 1.9, w) * 2.; float g = texture(wave, vL.xz * 1.3 + vL.y).z, s = texture(wave, vL.xz * 5.1 + .4).z;
      vec3 c = vec3(.68, .61, .50) * mix(vec3(1.), t, .9) * (.80 + .34 * g) * (.94 + .12 * s); vec3 dN = bump(clayN, vL * 1.9, w);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) + sunCol * max(dot(normalize(N + dN * .45), sunDir), 0.);
      gl_FragColor = vec4(haze(c * l, vP), 1.); }`, { clay: tex.clay, clayN: tex['clay-n'] });
  slabStone.vertexShader = wooden.vertexShader;
  const rough = (g, by, seed = 0) => { // chipped a little everywhere
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(x * 41 + seed) * Math.cos(z * 37 + seed) + Math.sin(y * 53 + x * 23) * 0.6; p.setXYZ(i, x + n * by, y + (Math.abs(y) < 0.6 ? 0 : n * by * 0.5), z + n * by); } g.computeVertexNormals(); return g;
  };
  const stand = new Group(), slab = new Group(), prop = new Group(), blob = (w, d, dark) => {
    const m = paint('uniform float dark; varying vec3 vP; varying vec2 vUv; void main() { float d = length(vUv - .5) * 2.; gl_FragColor = vec4(vec3(1. - dark * pow(max(1. - d, 0.), 1.5)), 1.); }', { dark: u(dark) }, { transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: DstColorFactor, blendDst: ZeroFactor, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const o = new Mesh(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), m); o.renderOrder = 1; return o;
  };
  world.add(stand, slab, prop);
  {
    const turned = [[0, 0], [0.19, 0], [0.195, 0.022], [0.17, 0.04], [0.09, 0.058], [0.05, 0.085], [0.036, 0.13], [0.052, 0.17], [0.036, 0.21], [0.030, 0.40], [0.044, 0.47], [0.052, 0.50], [0.044, 0.53], [0.029, 0.60], [0.028, 0.82], [0.045, 0.87], [0.06, 0.90], [0, 0.90]].map(([x, y]) => new Vector2(x, y));
    add(new LatheGeometry(turned, 36), wooden, stand);
    const board = add(new BoxGeometry(0.47, 0.022, 0.36), wooden, stand), lip = add(new BoxGeometry(0.47, 0.034, 0.016), wooden, stand);
    board.rotation.x = lip.rotation.x = 0.56; board.position.set(0, 0.945, 0); lip.position.set(0, 0.945 + 0.018 - Math.sin(0.56) * 0.178, Math.cos(0.56) * 0.182);
    const s = blob(0.9, 0.9, 0.75); s.position.y = 0.006; stand.add(s);
    add(rough(new BoxGeometry(0.56, 0.055, 0.50, 26, 3, 24), 0.0011), slabStone, slab);
    for (let i = 0; i < 3; i++) { const s = add(rough(new BoxGeometry(0.56, 0.43, 0.44, 22, 16, 18), 0.0045, i * 3.1), slabStone, prop); s.name = `seat${i}`; const b = blob(1.5, 1.3, 0.8); prop.add(b); }
    world.add(book.group, beads.group);
  }
  Promise.all(surfaces).then(() => { name.clay.value = tex.clay.value; name.clayN.value = tex['clay-n'].value; });
  const spotOf = {};
  function furnish() {
    const bz = -119.35, bx = bend(bz) - 0.55;
    stand.position.set(bx, heightAt(bx, bz), bz);
    const mz = -173.0, mx = bend(mz) - 2.9;
    slab.position.set(mx, heightAt(mx, mz) + 0.985, mz); slab.rotation.y = 0.06;
    // Three stones about a lantern, a little off the path.
    const cx = bend(BENCH) - 1.0, on = (x, z) => heightAt(x, z), side = K.tall ? 0.90 : 1, seats = [[cx + 0.02, BENCH - 0.52, 0.02], [cx - 1.02 * side, BENCH + 0.06, 0.50], [cx + 0.98 * side, BENCH - 0.02, -0.46]];
    seats.forEach(([x, z, turn], i) => {
      const s = prop.children[i * 2], b = prop.children[i * 2 + 1], back = 0.02;
      s.position.set(x - Math.sin(turn) * back, on(x, z) + 0.20, z - Math.cos(turn) * back); s.rotation.y = turn + 0.06 * (i - 1); b.position.set(x + Math.sin(turn) * 0.16, on(x, z) + 0.03, z + Math.cos(turn) * 0.16);
    });
    const light = new Vector3(cx - 0.02, on(cx, BENCH + 0.75) + 0.27, BENCH + 0.75);
    friends.place(seats.map(([x, z, turn]) => [x, on(x, z) + 0.005, z, turn]), light.clone().add(ahead.set(0, 0.12, 0.05)));
    const wx = bend(WALL) - 0.1, foot = new Vector3(wx, on(wx, WALL) - 0.05, WALL), glow = new Vector3(wx - (K.tall ? 0.62 : 1.5), 0, WALL + 1.5); glow.y = on(glow.x, glow.z) + 0.25;
    name.place(foot, K.tall ? 0.84 : 0.98, K.tall ? 1.95 : 1.86, glow);
    Object.assign(spotOf, { book: stand.position, beads: slab.position, bench: new Vector3(cx, on(cx, BENCH), BENCH), light, wall: foot, glow });
    lanterns();
  }

  // ---- Lanterns -----------------------------------------------------------------------------------------
  const lamps = [], friends = Friends(K, { unzip });
  let place1, live1;
  function lanterns() {
    lamps.push({ at: spotOf.light, size: 1.35, want: 1.25, lit: 1.25, seed: 0 }, { at: spotOf.glow, size: 1.3, want: 1.1, lit: 1.1, seed: 2.7 });
    META.lamps.forEach(([x, y, z, power, kind], i) => lamps.push({ at: new Vector3(x, y, z), size: kind === 2 ? 1.7 : kind === 0 ? 0.01 : 1, want: 0.8 + power * 0.2, lit: 0.9, seed: i * 1.7, far: kind === 0 ? 2.6 : 1 }));
    const n = lamps.length; place1 = new InstancedBufferAttribute(new Float32Array(n * 4), 4); live1 = new InstancedBufferAttribute(new Float32Array(n * 3), 3);
    const each = (geometry, material, order = 0) => { const g = new InstancedBufferGeometry(); g.index = geometry.index; for (const [k, a] of Object.entries(geometry.attributes)) g.setAttribute(k, a); g.setAttribute('place', place1); g.setAttribute('live', live1); g.instanceCount = n; const m = new Mesh(g, material); m.frustumCulled = false; m.renderOrder = order; world.add(m); };
    const flicker = 'float live2(vec3 l, float t) { return l.x * (.90 + .07 * sin(t * 7.3 + l.y * 9.) + .05 * sin(t * 13.1 + l.y * 5.)); }';
    const at = `precision highp float; attribute vec4 place; attribute vec3 live; varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vP = position * place.w + place.xyz; vN = normal; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
    // Six panes in an iron frame, a pierced roof, a ring to carry it by.
    const iron = paint('varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; vec3 l = around(normalize(N + vec3(0., .3, 0.)), 4.) + sunCol * max(dot(N, sunDir), 0.); gl_FragColor = vec4(haze(vec3(.20, .135, .075) * l + around(reflect(V, N), 2.5) * vec3(.9, .66, .4) * .25 + vec3(1., .45, .12) * vLive.x * .035 * smoothstep(.2, -.1, vL.y), vP), 1.); }', {}, { side: DoubleSide });
    iron.vertexShader = at;
    each(new LatheGeometry([[0, -0.175], [0.085, -0.175], [0.09, -0.16], [0.078, -0.145], [0.078, -0.13], [0.074, -0.13], [0.074, 0.075], [0.095, 0.08], [0.098, 0.09], [0.07, 0.125], [0.045, 0.15], [0.022, 0.165], [0.018, 0.185], [0.026, 0.20], [0.014, 0.215], [0, 0.218]].map(([x, y]) => new Vector2(x, y)), 6), (() => { const m = iron.clone(); Object.assign(m.uniforms, G); m.fragmentShader = iron.fragmentShader.replace('void main() {', 'void main() { if (vL.y > -.128 && vL.y < .073) { float k = fract(vUv.x * 6.); if (k > .085 && k < .915 && abs(vL.y + .028) > .004) discard; }'); return m; })());
    const pane = paint(`${flicker} varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; float on = live2(vLive, time), c = clamp(-dot(N, V), 0., 1.);
      float a = exp(-dot(vL.xy - vec2(0., -.05), vL.xy - vec2(0., -.05)) * 160.); vec3 col = mix(vec3(.75, .24, .05), vec3(2.0, 1.12, .42), a * c) * on * (.30 + .9 * c) + around(reflect(V, N), .8) * (.06 + .5 * pow(1. - c, 3.)); gl_FragColor = vec4(haze(col + around(V, 2.) * .22 * (1. - min(on, 1.)), vP), 1.); }`, {}, { side: DoubleSide });
    pane.vertexShader = at;
    each(new LatheGeometry([[0.069, -0.13], [0.069, 0.075]].map(([x, y]) => new Vector2(x, y)), 6), pane);
    const glow = paint(`${flicker} varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.4) * .42 + pow(max(1. - d * 4., 0.), 2.) * .55; gl_FragColor = vec4(vec3(1., .49, .15) * a * live2(vLive, time) * exp(-vFar * fogDense * .5), 1.); }`, {}, { transparent: true, depthWrite: false, blending: AdditiveBlending });
    glow.vertexShader = 'precision highp float; attribute vec4 place; attribute vec3 live; varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { vec4 c = viewMatrix * vec4(place.xyz + vec3(0., -.03 * place.w, 0.), 1.); vFar = -c.z; c.xy += position.xy * max(1.7 * place.w, vFar * .022 * live.z); c.z += .1; vUv = uv; vLive = live; gl_Position = projectionMatrix * c; }';
    each(new PlaneGeometry(1, 1), glow, 6);
  }

  // ---- Mist in the low places ---------------------------------------------------------------------------
  const mist = u(1);
  {
    const lie = [];
    for (let i = 0; i < (small ? 5 : 8); i++) lie.push([((i * 53) % 60) - 30, 5.5, -72 - i * 24, 200, 13, 0]);
    for (let i = 0; i < (small ? 7 : 11); i++) lie.push([((i * 71) % 90) - 45, 6 + i * 0.7, -440 - i * i * 6 - i * 26, 420 + i * 60, 24 + i * 2, 1]);
    lie.forEach(([x, y, z, w, h, side], i) => {
      const m = add(new PlaneGeometry(w, h), paint(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v); vec2 p = vP.xy * vec2(.0062, .019) + vec2(time * .005 + seed, seed * 1.7 - time * .0012);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.34, .74, n) * smoothstep(0., .25, vUv.y) * pow(max(1. - vUv.y, 0.), 1.7) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x) * mist * smoothstep(14., 50., far) * .62;
          if (a < .003) discard; gl_FragColor = vec4(mistColor(v / far) * 1.05, a);
        }`, { mist: side ? mist : mist, seed: u((i * 0.37) % 1) }, { transparent: true, depthWrite: false }));
      m.position.set(x, y, z); m.renderOrder = 4;
    });
  }

  // ---- The walk ------------------------------------------------------------------------------------------------
  const look = new Vector2(), eye = new Vector3(), goal = new Vector3();
  const pace = { was: null, gone: 0, speed: 0, foot: 0 };
  const api = {};
  function place(s, now, dt, aim) {
    const { stop, z, lift } = s, tall = K.tall, x = bend(z), at = (n) => (stop === n ? s.lean : 0), above = stop === LAST;
    look.x = lerp(look.x, aim.x, 1 - Math.exp(-dt * 2.4)); look.y = lerp(look.y, aim.y, 1 - Math.exp(-dt * 2.4));

    // Every step is heard and felt: the head sinks as the foot comes down.
    const moved = pace.was === null || Math.abs(z - pace.was) > 1 ? 0 : Math.abs(z - pace.was); pace.was = z;
    pace.speed = lerp(pace.speed, moved / Math.max(dt, 1 / 120), 1 - Math.exp(-dt * 7));
    pace.gone += moved / 0.70;
    const walk = calm ? 0 : smooth(0.10, 0.9, pace.speed), foot = Math.floor(pace.gone);
    if (foot !== pace.foot) { pace.foot = foot; if (walk > 0.3) api.heard?.(foot % 2, wildAt(z)); }
    const bob = -(Math.abs(Math.sin(pace.gone * Math.PI)) ** 0.8) * 0.034 * walk + 0.016 * walk, roll = Math.sin(pace.gone * Math.PI) * 0.020 * walk;
    const breath = calm ? 0 : 1;
    eye.set(x + roll + look.x * 0.10, heightAt(x, z) + EYE + bob + look.y * 0.05 + Math.sin(now * 0.9) * 0.006 * breath, z);
    let pitch = 0, yaw = Math.atan2(bend(z + 4) - bend(z - 9), 13) * 0.75, horizon = tall ? 0.08 : 0.10;
    // At the mushaf and the masbaha the walker leans in; among friends the walker sits down.
    const lean = (w, p, tilt, turn, low) => { if (w <= 0 || !heights) return; eye.lerp(p, w); pitch = lerp(pitch, tilt, w); yaw = lerp(yaw, turn, w); horizon = lerp(horizon, low, w); };
    const near = 1 + look.y * 0.02;
    lean(at(0), goal.set(look.x * 0.12, heightAt(0, z) + EYE + 0.05 + look.y * 0.05 + bob + Math.sin(now * 0.9) * 0.006 * breath, z), 0, 0, tall ? 0.10 : 0.13);
    if (spotOf.book) {
      const b = spotOf.book, m = spotOf.beads, f = spotOf.bench, w = spotOf.wall;
      lean(at(2), goal.set(b.x + (tall ? 0.0 : 0.24) + look.x * 0.05, b.y + (tall ? 1.52 : 1.36) * near, b.z + (tall ? 1.22 : 0.92)), tall ? -0.28 : -0.25, look.x * -0.03, tall ? -0.05 : 0.0);
      lean(at(3), goal.set(m.x + (tall ? 0.0 : 0.31) + look.x * 0.04, m.y + (tall ? 0.56 : 0.44) * near, m.z + (tall ? 1.22 : 0.88)), tall ? -0.34 : -0.33, look.x * -0.03, tall ? -0.05 : 0.0);
      lean(at(4), goal.set(f.x + (tall ? 0.0 : 0.70) + look.x * 0.10, f.y + 1.30 + look.y * 0.04 + Math.sin(now * 0.9) * 0.006 * breath, f.z + (tall ? 6.3 : 4.2)), -0.03, look.x * -0.02, tall ? 0.04 : 0.03);
      lean(at(5), goal.set(w.x + look.x * 0.14, w.y + 1.62 + look.y * 0.05 + Math.sin(now * 0.9) * 0.006 * breath, w.z + (tall ? 5.4 : 5.7)), 0, look.x * -0.025, tall ? (innerHeight < innerWidth * 1.95 ? -0.07 : -0.005) : innerHeight < 470 ? -0.13 : -0.02);
    }
    if (above) { // over the crest with the birds, turning back to what was walked
      const k = lift, turn = smooth(0.08, 0.92, k), top = heightAt(x, z) + EYE + 0.02;
      eye.set(x + Math.sin(turn * Math.PI) * -26 + lerp(0, tall ? 0 : -9, k) + look.x * 1.2, top + (tall ? 74 : 60) * k * (0.6 + 0.4 * k) + look.y * 0.8 + Math.sin(now * 0.35) * 0.35 * k * breath, z - 26 * Math.sin(k * Math.PI * 0.5));
      yaw = -(Math.PI + (tall ? 0 : 0.17)) * turn + look.x * 0.012; pitch = lerp(0, tall ? -0.50 : -0.385, smooth(0.15, 0.9, k)); horizon = lerp(tall ? 0.08 : 0.10, tall ? -0.05 : 0.0, k);
    }
    camera.position.copy(eye);
    camera.rotation.set(pitch - look.y * 0.012, yaw - look.x * 0.03, roll * 0.10, 'YXZ');
    K.horizon(horizon);
    camera.updateMatrixWorld();

    const hour = K.setHour(Math.min(stop, 6) - 1, { ahead: stop > 0, from: 0.12, to: 0.80, rise: stop === 6 ? smooth(0, 9, s.since) : 1 });
    dusk.value = hour.of('dusk'); mist.value = hour.of('mist') * (stop === 0 ? 1 : 0.6) * (1 - 0.6 * lift);
    G.fogDense.value *= 1 - 0.8 * lift;
    K.last.uniforms.gold.value = above ? smooth(0.1, 0.9, lift) : 0;
    K.last.uniforms.dark.value = stop === 0 ? 0.55 : 0;
    const veil = HOURS[clamp(stop - 1, 0, 5)].veil; K.last.uniforms.veil.value = s.veil; K.last.uniforms.veilCol.value.set(...veil);
    if (plants) { plants.flight.value = stop === 1 || stop === 2 || stop === 6 || above ? 1 : stop === 4 ? 0.8 : 0; plants.sparks.value = stop === 5 ? 1 : 0; }

    const w = word.group;
    word.stone.uniforms.show.value = s.phase === 'leave' ? 1 - s.veil : 1; w.visible = stop === 0;
    if (w.visible) { w.position.set(0, heightAt(0, -20) + (tall ? 5.2 : 5.2), -20); w.scale.setScalar(tall ? 3.3 : 4.1); w.rotation.y = Math.sin(now * 0.32) * 0.08 + look.x * 0.10; }
    book.group.visible = stand.visible = stop === 2;
    if (stand.visible) { const s = stand.position; book.group.position.set(s.x, s.y + 0.988, s.z - 0.004); book.group.rotation.set(0.56, 0, 0); book.group.scale.setScalar(0.128); book.update(dt); }
    beads.group.visible = slab.visible = stop === 3;
    if (slab.visible) { beads.group.position.copy(slab.position); beads.group.position.y += 0.0285; beads.group.rotation.y = 0.14; beads.update(dt); }
    friends.group.visible = prop.visible = stop === 4;
    if (prop.visible) friends.update(now, dt, eye);
    name.update(stop === 5, dt);
    if (road) { road.visible = above; if (above) { drawn = calm ? 1 : clamp(drawn + (lift > 0.62 ? dt / 3.6 : 0)); road.material.uniforms.grow.value = drawn; } else drawn = 0; }
    lamps.forEach((l, n) => {
      l.lit = lerp(l.lit, l.want, 1 - Math.exp(-dt * 1.6));
      place1.setXYZW(n, l.at.x, l.at.y, l.at.z, l.size); live1.setXYZ(n, l.lit * (n === 1 ? (stop === 5 ? 1 : 0) : Math.max(dusk.value, 0.0)), l.seed, l.far ?? 1);
    });
    if (lamps.length) place1.needsUpdate = live1.needsUpdate = true;
    dome.position.set(camera.position.x, camera.position.y - 1.7, camera.position.z);
    return 0;
  }

  // ---- The road as it was walked, a thread of light from dawn to night ---------------------------------
  let road = null, drawn = 0;
  function thread() {
    const from = STOPS[1] + 6, to = STOPS[6] + 4, n = 220, P = [], S = [], I = [];
    for (let i = 0; i <= n; i++) {
      const z = lerp(from, to, i / n), x = bend(z), y = heightAt(x, z) + 0.6;
      P.push(x, y, z, x, y, z); S.push(i / n, -1, i / n, 1); if (i) { const q = i * 2; I.push(q - 2, q - 1, q, q - 1, q + 1, q); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('along', new BufferAttribute(new Float32Array(S), 2)); g.setIndex(I);
    const m = paint(`varying vec2 vS; uniform float grow; void main() { float d = abs(vS.y), a = smoothstep(grow, grow - .015, vS.x), head = exp(-abs(vS.x - grow) * 60.) * step(grow, .999); gl_FragColor = vec4(vec3(1., .80, .46) * (smoothstep(.30, .12, d) * 1.5 + pow(max(1. - d, 0.), 2.2) * .55) * a + vec3(1., .9, .7) * head * pow(max(1. - d, 0.), 2.) * 2., 1.); }`, { grow: u(0) }, { transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, side: DoubleSide });
    m.vertexShader = 'precision highp float; attribute vec2 along; varying vec2 vS; uniform vec3 eye; void main() { vS = along; vec4 p = viewMatrix * vec4(position, 1.); p.x += along.y * max(.5, -p.z * .0062); gl_Position = projectionMatrix * p; }';
    road = add(g, m); road.renderOrder = 7; road.visible = false;
  }
  const wildAt = (z) => Math.max(smooth(-62, -34, z), smooth(-240, -268, z));

  return Object.assign(api, {
    place, first: [...built, ...surfaces],
    draw() { world.updateMatrixWorld(); gl.setRenderTarget(K.target); gl.clear(); gl.render(scene, camera); },
    /** Where on the glass the words above a friend's head belong. */
    over: friends.over, speak: friends.speak, load: friends.load, settled: () => friends.ready,
    /** Where a stop lies when seen from above, and whether the light has come so far. */
    seen(n) { const z = STOPS[n], x = bend(z), p = K.toScreen(goal.set(x, heightAt(x, z) + 0.6, z)); return { ...p, on: drawn > (STOPS[1] + 6 - z) / (STOPS[1] + 2 - STOPS[6]) }; },
    thin: (k) => plants?.thin(k),
  });
}
