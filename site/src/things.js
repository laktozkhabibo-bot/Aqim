import { DataTexture, AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, DoubleSide, ExtrudeGeometry, Group, Points, PlaneGeometry, Shape, ShapeGeometry, ShapePath } from 'three';
// What both worlds hold: the word, the mushaf, the phone, the dust in the light.
import { smooth, lerp } from './stage.js';

export function Word(K, logo) {
  const { gl, small, calm, u, G, picture, blank, aniso, paint, solid, river, camera, add } = K;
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
  return { group: word, stone: wordStone };
}

export function Book(K, pages) {
  const { gl, small, calm, u, G, picture, blank, aniso, paint, solid, river, camera, add } = K;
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
  // Until a page arrives its paper is white, never dark.
  const white = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;
  const inks = pages.map(() => u(white));
  const rightPage = add(sheetOf(1), paint(pagePaint, { ink: u(white), show: u(1), side: u(1) }), book);
  const leftPage = add(sheetOf(-1), paint(pagePaint, { ink: u(white), show: u(1), side: u(-1) }), book);
  const leaf = [1, -1].map((face) => {
    const g = new PlaneGeometry(1, 1, 40, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + 0.5, 0, -p.getY(i) * PH);
    const uv = g.attributes.uv;
    if (face < 0) for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    const m = paint(pagePaint, { ink: u(white), show: u(1), side: u(face), leafProgress, face: u(face) }, { side: DoubleSide });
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

  function update(dt) {
    if (!turning) return;
    turning.t = calm ? 1 : Math.min(1, turning.t + dt / 1.25);
    const q = turning.t, s = q * q * (3 - 2 * q);
    leafProgress.value = turning.on ? s : 1 - s;
    if (q === 1) { opened = turning.to; turning = null; leaf.forEach((l) => { l.visible = false; }); spreads(); }
  }
  const load = () => Promise.all(pages.map((p, i) => picture(p).then((t) => { inks[i].value = t === blank ? white : t; if (!turning) spreads(); })));
  return { group: book, turn, update, load, get opened() { return opened; } };
}

export function Phone(K, screens) {
  const { gl, small, calm, u, G, picture, blank, aniso, paint, solid, river, camera, add } = K;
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

  function update(dt) {
    shotWait += dt;
    if (shotT < 0 && shotWait > 3.2 && shots.length > 1) { shotT = 0; shotWait = 0; glass.uniforms.then1.value = shots[(shot + 1) % shots.length].value; }
    if (shotT >= 0) {
      shotT += dt / 0.9;
      if (shotT >= 1) { shot = (shot + 1) % shots.length; shotT = -1; }
    }
    glass.uniforms.now1.value = shots[shot].value;
    glass.uniforms.turnTo.value = shotT < 0 ? 0 : smooth(0, 1, shotT);
  }
  const load = () => Promise.all(screens.map((p, i) => picture(p).then((t) => { shots[i].value = t; })));
  return { group: phone, update, load };
}

export function Dust(K) {
  const { gl, small, calm, u, G, picture, blank, aniso, paint, solid, river, camera, add } = K;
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
  return null;
}
