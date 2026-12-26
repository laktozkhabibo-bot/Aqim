// Grass that grows wherever the walker is, palms, trees, flowers, and what flies among them.
import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, Points, Vector2, Vector4 } from 'three';

export function Plants(K, { bin, meta, land }) {
  const { small, calm, u, G, paint, add, river } = K, part = (k, size, T, norm = true) => {
    const [at, n] = meta.plants.parts[k];
    return new BufferAttribute(new T(bin, at, n), size, norm);
  };
  const wind = u(1), walked = u(new Vector2());
  const sway = `
    uniform float wind; vec2 gust(vec2 p) { float t = time * .16; return (texture(wave, p * .011 - vec2(t * .22, t * .09)).xy - .5) * 2.; }`;

  // ---- Grass -------------------------------------------------------------------------------
  const grown = [];
  function field({ many, wide, deep, ahead, joints, width, tall, thin }) {
    const g = new InstancedBufferGeometry(), P = [], I = [];
    for (let j = 0; j < joints; j++) { const t = j / joints; P.push(-1, t, 0, 1, t, 0); if (j) { const b = j * 2; I.push(b - 2, b - 1, b, b - 1, b + 1, b); } }
    P.push(0, 1, 0); I.push(joints * 2 - 2, joints * 2 - 1, joints * 2);
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I);
    const seed = new Float32Array(many * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    // The first ones are spread evenly, so a slower phone can draw fewer of them.
    g.setAttribute('seed', new InstancedBufferAttribute(seed, 4)); g.instanceCount = many;
    const m = paint(`
      varying vec3 vP, vN, vLight; varying vec3 vC; varying float vT, vShut;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float through = pow(max(dot(V, sunDir), 0.), 5.) * vT;
        float open = clamp(dot(vLight, vec3(.33)) / max(dot(sunCol, vec3(.33)) * .5, .02), 0., 1.);
        vec3 l = vLight * mix(.34, 1.16, vT) * (.86 + .28 * abs(dot(N, sunDir)));
        vec3 c = vC * l + vC * vec3(1.25, 1.15, .5) * sunCol * through * open * 1.5;
        c += (sunCol * open * .10 + around(reflect(V, N), 4.) * .06) * pow(max(1. - abs(dot(N, V)), 0.), 3.) * vT;
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`, { ...land.uniforms, wind, span: u(new Vector2(wide, deep)), ahead: u(ahead), size: u(new Vector4(width, tall, thin, 0)) }, { side: DoubleSide });
    m.vertexShader = `
      precision highp float; ${land.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; uniform vec2 span; uniform float ahead; uniform vec4 size; attribute vec4 seed; ${sway}
      varying vec3 vP, vN, vLight, vC; varying float vT, vShut;
      void main() {
        vec2 o = vec2(eye.x, eye.z - ahead), p = o + (fract(seed.xy + fract(-o / span)) - .5) * span;
        vec4 ground = mapAt(p); float dense = ground.g, wild = wildness(p.y);
        vec2 e = abs(p - o) / (span * .5); float edge = max(e.x, e.y), far = distance(p, eye.xz);
        float s = step(seed.z, dense * mix(.75, 1., wild)) * smoothstep(1., .8 - .2 * seed.w, edge) * smoothstep(size.z, size.z + .8, far + seed.w * .8);
        float patchy = texture(wave, p * .043).z, tuft = texture(wave, p * .31 + .3).z;
        float h = size.y * (.55 + .75 * seed.w) * mix(.50, 1.15, wild) * mix(.55, 1.25, tuft) * smoothstep(0., .55, dense) * s;
        float a = seed.w * 40. + seed.x * 17.; vec2 dir = vec2(cos(a), sin(a)), across = vec2(-dir.y, dir.x);
        vec3 V = vec3(p.x, 0., p.y) - vec3(eye.x, 0., eye.z); vec2 facing = normalize(vec2(-V.z, V.x)); across = normalize(mix(across, facing * sign(dot(across, facing) + .001), .62));
        float t = position.y, bow = (.25 + .5 * seed.z) * t * t;
        vec2 g = gust(p); float shiver = sin(time * 2.7 + seed.x * 30. + p.x * .7) * .06 * wind;
        vec2 lean = dir * bow * .8 + (g * 1.1 + vec2(.10, .05)) * wind * t * t + shiver * t * t * dir;
        float w = max(size.x * (.7 + .6 * seed.w), far * .00075) * (1. - t * t * .86);
        vec3 q = vec3(p.x, groundAt(p) - .015, p.y);
        q.xz += lean * h + across * position.x * w * step(.001, h); q.y += t * h * (1. - .28 * dot(lean, lean));
        vP = q; vT = t; vN = normalize(vec3(across.y, .35, -across.x) + vec3(dir.x, 0., dir.y) * .4);
        vLight = lightAt(p);
        float dry = smoothstep(.50, .78, patchy + .18 * seed.w - .10);
        vec3 root = vec3(.070, .125, .024), tip = mix(vec3(.33, .45, .085), vec3(.60, .50, .19), dry * .75);
        vC = mix(root, tip, t) * (.80 + .45 * seed.x);
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
      }`;
    const o = new Mesh(g, m); o.frustumCulled = false; river.add(o); grown.push([g, many]);
    return o;
  }
  const k = small ? 0.42 : 1;
  field({ many: Math.round(46000 * k), wide: 9.5, deep: 9.5, ahead: 3.9, joints: 3, width: 0.0052, tall: 0.42, thin: 0.35 });
  field({ many: Math.round(60000 * k), wide: 34, deep: 34, ahead: 15.5, joints: 2, width: 0.011, tall: 0.44, thin: 3.6 });
  field({ many: Math.round(46000 * k), wide: 96, deep: 84, ahead: 39, joints: 1, width: 0.034, tall: 0.46, thin: 13 });

  // ---- Flowers in the meadow ------------------------------------------------------------------
  {
    const g = new InstancedBufferGeometry(), P = [], A = [], petals = 7, many = small ? 500 : 1300;
    const push = (x, y, z, a) => { P.push(x, y, z); A.push(a); };
    push(-0.004, 0, 0, 0); push(0.004, 0, 0, 0); push(0, 1, 0, 0.2);
    for (let i = 0; i < petals; i++) { const a = (i / petals) * 6.2832, b = a + 0.42, c = a - 0.42; push(0, 1, 0, 1); push(Math.cos(c) * 0.75, 1.0, Math.sin(c) * 0.75, 2); push(Math.cos(a) * 1.05, 1.0, Math.sin(a) * 1.05, 2.4); push(0, 1, 0, 1); push(Math.cos(a) * 1.05, 1.0, Math.sin(a) * 1.05, 2.4); push(Math.cos(b) * 0.75, 1.0, Math.sin(b) * 0.75, 2); }
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('kind', new BufferAttribute(new Float32Array(A), 1));
    const seed = new Float32Array(many * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    g.setAttribute('seed', new InstancedBufferAttribute(seed, 4)); g.instanceCount = many;
    const m = paint(`varying vec3 vP, vC, vLight; varying float vK;
      void main() {
        vec3 V = normalize(vP - eye); float through = pow(max(dot(V, sunDir), 0.), 4.);
        gl_FragColor = vec4(haze(vC * (vLight * 1.1 + sunCol * through * .8), vP), 1.);
      }`, { ...land.uniforms, wind }, { side: DoubleSide });
    m.vertexShader = `
      precision highp float; ${land.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; attribute vec4 seed; attribute float kind; ${sway}
      varying vec3 vP, vC, vLight; varying float vK;
      void main() {
        vec2 span = vec2(30., 30.), o = vec2(eye.x, eye.z - 13.), p = o + (fract(seed.xy + fract(-o / span)) - .5) * span;
        float dense = mapAt(p).g, bed = smoothstep(.50, .66, texture(wave, p * .037 + .21).z), wild = wildness(p.y);
        float s = step(.92, dense) * step(seed.z, bed * mix(.35, 1., wild)) * smoothstep(1., .85, max(abs(p.x - o.x), abs(p.y - o.y)) / 15.);
        float h = mix(.20, .46, wild) * (.7 + .5 * seed.w) * s, t = position.y; vec2 g = gust(p);
        float r = (.013 + .008 * seed.x) * s; vec2 lean = (g + vec2(.1, .05)) * .8 * wind * t * h;
        vec3 q = vec3(p.x + lean.x, groundAt(p) + t * h, p.y + lean.y);
        q += kind < .5 ? vec3(position.x * s, 0., 0.) : vec3(position.x, 0., position.z) * r + vec3(0., 1., 0.) * r * .45 * (position.x * (seed.w - .5) + position.z * .8 + step(1.5, kind) * .5);
        float pick = fract(seed.x * 7. + floor(texture(wave, p * .02).z * 6.) * .37);
        vec3 petal = pick < .55 ? vec3(.93, .92, .86) : pick < .8 ? vec3(.80, .10, .05) : vec3(.93, .68, .10);
        vC = kind < .5 ? vec3(.12, .2, .05) : kind < 1.5 ? (pick < .55 ? vec3(.85, .58, .06) : petal * .4) : petal; vK = kind; vP = q; vLight = lightAt(p);
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
      }`;
    const o = new Mesh(g, m); o.frustumCulled = false; river.add(o);
  }

  // ---- Palms and trees -------------------------------------------------------------------------
  const crowd = (geometry, rows, material) => {
    const g = new InstancedBufferGeometry(); g.index = geometry.index; for (const [n, a] of Object.entries(geometry.attributes)) g.setAttribute(n, a);
    g.setAttribute('at', new InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r[0])), 4)); g.setAttribute('to', new InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r[1])), 4));
    g.instanceCount = rows.length;
    const o = new Mesh(g, material); o.frustumCulled = false; river.add(o); return o;
  };
  const stand = `
    precision highp float; uniform float time, wind, scale; uniform sampler2D wave; attribute vec4 at, to; varying vec3 vP, vN; varying vec2 vA;
    vec3 spin(vec3 v) { return vec3(v.x * to.x + v.z * to.y, v.y, -v.x * to.y + v.z * to.x); }`;
  const leafy = (tint, tintTip) => `
    varying vec3 vP, vN; varying vec2 vA;
    void main() {
      vec3 V = normalize(vP - eye), N = normalize(vN); if (!gl_FrontFacing) N = -N;
      float s = dot(N, sunDir), deep = vA.y;
      vec3 base = mix(${tint}, ${tintTip}, vA.x);
      vec3 l = around(normalize(N * .6 + vec3(0., .5, 0.)), 5.) * mix(.30, 1.05, deep) + sunCol * (max(s, 0.) * .95 + max(-s, 0.) * .30) * mix(.18, 1., deep * deep);
      vec3 c = base * l + base * vec3(1.6, 1.35, .45) * sunCol * pow(max(dot(V, sunDir), 0.), 4.) * deep * deep * .9;
      c += (sunCol * pow(max(dot(reflect(V, N), sunDir), 0.), 18.) * .20 + around(reflect(V, N), 4.) * .035) * deep;
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`;
  const geo = (p, n, a, big) => { const g = new BufferGeometry(); g.setAttribute('position', part(p, 4, Int16Array)); g.setAttribute('normal', part(n, 4, Int8Array)); g.setAttribute('aux', part(a, 4, Uint8Array)); return [g, big]; };
  const palmRows = meta.palms.map(([x, y, z, h, turn, size, bx, bz]) => {
    const c = Math.cos(turn), s = Math.sin(turn), X = bx * h, Z = bz * h;
    return { z, x, crown: [[x + X * c + Z * s, y + h, z - X * s + Z * c, size], [c, s, x * 0.7 + z, 0]], trunk: [[x, y, z, h], [c, s, bx, bz]] };
  });
  const frond = (g, scale) => {
    const m = paint(leafy('vec3(.075, .125, .030)', 'vec3(.17, .205, .055)'), { wind, scale: u(scale) }, { side: DoubleSide });
    m.vertexShader = `${stand} attribute vec4 aux;
      void main() {
        vec3 p = position.xyz * scale; vA = aux.xy; float r = length(p.xz), t = time * (1.1 + .2 * sin(to.z));
        p.y += (sin(t + p.x * .9 + to.z) * .05 + sin(t * 2.3 + p.z * 1.7) * .02) * r * wind; p.xz += vec2(sin(t * .7 + to.z), cos(t * .6 + to.z)) * .018 * r * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`;
    return m;
  };
  {
    const [full, a] = geo('pp', 'pn', 'pa', 4), [thin, b] = geo('qp', 'qn', 'qa', 4);
    const far = (r) => Math.abs(r.x) > 28;
    crowd(full, palmRows.filter((r) => !far(r)).map((r) => r.crown), frond(full, a));
    crowd(thin, palmRows.filter(far).map((r) => r.crown), frond(thin, b));
    // The trunks, ring over ring where old fronds were cut.
    const rings = small ? 30 : 46, sides = small ? 10 : 14, P = [], U = [], I = [];
    for (let i = 0; i <= rings; i++) for (let j = 0; j <= sides; j++) { const w = (j / sides) * Math.PI * 2; P.push(Math.cos(w), i / rings, Math.sin(w)); U.push(j / sides, i); if (i && j) { const q = i * (sides + 1) + j, d = q - sides - 1; I.push(d - 1, q - 1, d, d, q - 1, q); } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); g.setIndex(I);
    const m = paint(`
      varying vec3 vP, vN; varying vec2 vA;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float grain = texture(wave, vec2(vA.x * 2., vA.y * .11)).z, step1 = fract(vA.y), husk = smoothstep(0., .25, step1) * smoothstep(1., .75, step1);
        N = normalize(N + vec3(0., (step1 - .5) * .7, 0.));
        vec3 c = mix(vec3(.17, .115, .07), vec3(.40, .30, .20), grain * .9 * husk + .12);
        vec3 l = around(normalize(N + vec3(0., .35, 0.)), 5.) * (.55 + .45 * husk) + sunCol * max(dot(N, sunDir), 0.) * .9;
        gl_FragColor = vec4(haze(c * l, vP), 1.);
      }`, { wind, scale: u(1) }, { side: DoubleSide });
    m.vertexShader = `${stand}
      void main() {
        float t = position.y, r = (.17 - .055 * t + .13 * exp(-t * 16.)) * (1. + .16 * fract(uv.y * .5)) * (1. + .55 * exp(-pow((t - 1.) / .045, 2.)));
        r *= 1. + .10 * sin(uv.x * 44. + uv.y * 2.1); vec3 p = vec3(position.x * r + to.z * t * t * at.w, t * at.w, position.z * r + to.w * t * t * at.w);
        vN = spin(vec3(position.x, 0., position.z)); vA = uv; vP = spin(p) + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`;
    crowd(g, palmRows.map((r) => r.trunk), m);
  }
  {
    const rows = meta.trees.map(([x, y, z, s, turn]) => [[x, y, z, s], [Math.cos(turn), Math.sin(turn), x + z, 0]]), [leaves, b] = geo('lp', 'ln', 'la', 8);
    if (small) leaves.setDrawRange(0, Math.floor(leaves.attributes.position.count * 0.6 / 6) * 6);
    const m = paint(leafy('vec3(.085, .125, .032)', 'vec3(.165, .205, .055)'), { wind, scale: u(b) }, { side: DoubleSide });
    m.vertexShader = `${stand} attribute vec4 aux;
      void main() { vec3 p = position.xyz * scale; vA = aux.xy; float t = time * 1.4 + aux.x * 30.; p += vec3(sin(t), sin(t * 1.3) * .6, cos(t * .9)) * .022 * wind + vec3(sin(time * .8 + p.y + to.z), 0., cos(time * .7 + p.x)) * .03 * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
    crowd(leaves, rows, m);
    const g = new BufferGeometry(); g.setAttribute('position', part('tp', 4, Int16Array)); g.setAttribute('normal', part('tn', 4, Int8Array)); g.setIndex(part('ti', 1, Uint16Array, false));
    const bark = paint(`varying vec3 vP, vN; varying vec2 vA;
      void main() { vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float n = texture(wave, vec2((vP.x + vP.z) * 1.4, vP.y * .35)).z;
        vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) * .62 + sunCol * max(dot(N, sunDir), 0.) * .42; gl_FragColor = vec4(haze(mix(vec3(.10, .075, .055), vec3(.30, .235, .17), n) * l, vP), 1.); }`, { wind, scale: u(b) }, { side: DoubleSide });
    bark.vertexShader = `${stand} void main() { vA = vec2(0.); vN = spin(normal.xyz); vP = spin(position.xyz * scale) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
    crowd(g, rows, bark);
  }

  // ---- Birds over the valley, fireflies in the meadow ----------------------------------------------
  const flight = u(0), sparks = u(0);
  {
    const g = new InstancedBufferGeometry(), many = small ? 16 : 28;
    g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, -0.5, 0, 0, 0.4, 1, 0, 0.1, 0, 0, 0.4, 0, 0, -0.5, -1, 0, 0.1]), 3));
    const seed = new Float32Array(many * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    g.setAttribute('seed', new InstancedBufferAttribute(seed, 4)); g.instanceCount = many;
    const m = paint('varying vec3 vP; void main() { gl_FragColor = vec4(haze(vec3(.03, .03, .04) + around(vec3(0., -.3, -1.), 5.) * .12, vP), 1.); }', { flight }, { side: DoubleSide });
    m.vertexShader = `precision highp float; uniform float time, flight; uniform vec3 eye; attribute vec4 seed; varying vec3 vP;
      void main() {
        float a = time * .055 + seed.x * 1.6, r = 46. + 34. * seed.y; vec3 c = eye + vec3(sin(a) * r * 1.1 - 6., 15. + 11. * seed.z + sin(time * .4 + seed.w * 9.) * 1.6, -74. + cos(a) * r * .55);
        vec2 d = normalize(vec2(cos(a) * 1.1, -sin(a) * .55)); float beat = sin(time * (8. + 3. * seed.w) + seed.x * 40.) * smoothstep(-.6, .5, sin(time * .8 + seed.y * 20.));
        vec3 p = vec3(position.x, abs(position.x) * beat * .75, position.z) * (.50 + .2 * seed.w) * flight; vP = c + vec3(p.x * d.y + p.z * d.x, p.y, -p.x * d.x + p.z * d.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`;
    const o = new Mesh(g, m); o.frustumCulled = false; river.add(o);
    const f = new BufferGeometry(), n = small ? 60 : 130, q = new Float32Array(n * 3); for (let i = 0; i < q.length; i++) q[i] = Math.random();
    f.setAttribute('position', new BufferAttribute(q, 3));
    const w = paint('varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .82, .30) * (pow(max(1. - d, 0.), 3.) * .7 + pow(max(1. - d * 3.4, 0.), 2.) * 1.6) * vA, 1.); }', { sparks, dpr: u(1) }, { transparent: true, depthWrite: false, blending: AdditiveBlending });
    w.vertexShader = `precision highp float; ${land.glsl} uniform float time, sparks, dpr; uniform vec3 eye; varying float vA;
      void main() { vec2 span = vec2(26., 30.), o = vec2(eye.x, eye.z - 15.), p = o + (fract(position.xy + fract(-o / span)) - .5) * span; p += vec2(sin(time * .31 + position.z * 50.), cos(time * .27 + position.x * 50.)) * .9;
        vec3 q = vec3(p.x, groundAt(p) + .35 + 1.1 * position.z + sin(time * .5 + position.x * 30.) * .25, p.y); vec4 v = viewMatrix * vec4(q, 1.); vA = sparks * pow(max(sin(time * (.7 + position.z) + position.y * 60.), 0.), 3.);
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * 95. / max(-v.z, 1.5); }`;
    const o2 = new Points(f, w); o2.frustumCulled = false; o2.renderOrder = 8; river.add(o2);
    K.sized.push(() => { w.uniforms.dpr.value = K.gl.getPixelRatio(); });
  }
  return { flight, sparks, wind: (v) => { wind.value = calm ? 0 : v; }, thin(k2) { for (const [g, n] of grown) g.instanceCount = Math.round(n * k2); }, walked };
}
