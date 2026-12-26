// One Name at a time, written in the night sky: points of light gather, and the
// letters stand where they met.
import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Group, LinearFilter, Mesh, PlaneGeometry, Points, Vector3 } from 'three';
import { clamp, smooth, lerp } from './stage.js';

export function NameInSky(K, names) {
  const { small, calm, u, G, blank, paint, river, camera } = K;
  const group = new Group(), SIDE = small ? 640 : 1024, MANY = small ? 1500 : 3400;
  group.userData.dry = true; // a Name of Allah is not shown turned over in the water
  river.add(group);
  const sheet = () => {
    const c = Object.assign(document.createElement('canvas'), { width: SIDE, height: SIDE }), t = new CanvasTexture(c);
    t.minFilter = LinearFilter; t.generateMipmaps = false;
    return { ctx: c.getContext('2d', { willReadFrequently: true }), t };
  };
  const inks = [sheet(), sheet()], show = u(0), step = u(1);
  const plate = new Mesh(new PlaneGeometry(2, 2), paint(`
    uniform sampler2D inkA, inkB; uniform float show, step1; varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2. - 1.; float r = length(p), w = fwidth(r);
      float speck = texture(wave, vUv * 1.7).z;
      float a = texture(inkA, vUv).a * (1. - smoothstep(speck * .03, .22 + speck * .03, step1)), b = texture(inkB, vUv).a * smoothstep(.50 + speck * .05, .90 + speck * .05, step1);
      float ring = smoothstep(w * 1.5, 0., abs(r - .955) - .0012), halo = exp(-pow((r - .955) * 9., 2.)) * .05 + exp(-r * r * 2.2) * .03 * step(r, .955);
      float ink = a + b;
      vec3 c = vec3(1.02, .90, .70) * ink + vec3(1., .84, .58) * ring * .62 + vec3(.55, .62, .95) * halo;
      float calmSky = smoothstep(.955, .93, r) * .66;
      gl_FragColor = vec4(c * show, max(clamp(ink, 0., 1.), calmSky) * show);
    }`, { inkA: u(blank), inkB: u(blank), show, step1: step }, { transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true }));
  plate.renderOrder = 7; plate.frustumCulled = false;
  group.add(plate);
  const from = new Float32Array(MANY * 3), to = new Float32Array(MANY * 3), seed = new Float32Array(MANY * 3), g = new BufferGeometry();
  for (let i = 0; i < MANY * 3; i++) seed[i] = Math.random();
  for (let i = 0; i < MANY; i++) { const a = i * 2.39996, r = 1.1 + 1.6 * seed[i * 3]; to.set([Math.cos(a) * r, Math.sin(a) * r, 0], i * 3); }
  from.set(to);
  g.setAttribute('position', new BufferAttribute(from, 3)); g.setAttribute('to', new BufferAttribute(to, 3)); g.setAttribute('seed', new BufferAttribute(seed, 3));
  const dust = new Points(g, paint(`varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.3, 1.06, .74) * pow(max(1. - d, 0.), 1.8) * vA, 1.); }`, { show, step1: step, px: u(1) }, { transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending }));
  dust.material.vertexShader = `precision highp float; uniform float time, step1, show, px; attribute vec3 to, seed; varying float vA;
    void main() {
      float t = clamp(step1 * 1.35 - seed.x * .35, 0., 1.), e = t * t * (3. - 2. * t), arc = sin(e * 3.14159);
      vec2 p = mix(position.xy, to.xy, e), v = vec2(-p.y, p.x);
      p += (v * .55 * (seed.y - .3) + (seed.yz - .5) * .9) * arc;
      p += vec2(sin(time * .7 + seed.x * 40.), cos(time * .6 + seed.y * 40.)) * .004;
      vA = show * (.10 + .8 * arc + .10 * pow(max(sin(time * 1.3 + seed.z * 50.), 0.), 8.));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.); gl_PointSize = px * (1.6 + 2.6 * seed.z * seed.z);
    }`;
  dust.renderOrder = 8; dust.frustumCulled = false;
  group.add(dust);

  let now = 0, ready = false;
  function draw(i) {
    const { ctx: x, t } = inks[1], glyph = names[i][0];
    x.clearRect(0, 0, SIDE, SIDE); x.fillStyle = '#fff';
    x.font = `${SIDE * 0.3}px Names`;
    const b = x.measureText(glyph), [l, r, a, d] = [b.actualBoundingBoxLeft, b.actualBoundingBoxRight, b.actualBoundingBoxAscent, b.actualBoundingBoxDescent];
    const k = (SIDE * 0.80) / Math.hypot(l + r, a + d);
    x.font = `${SIDE * 0.3 * k}px Names`;
    x.fillText(glyph, SIDE / 2 + ((l - r) / 2) * k, SIDE / 2 + ((a - d) / 2) * k);
    t.needsUpdate = true;
    const { data } = x.getImageData(0, 0, SIDE, SIDE), ink = [];
    for (let y = 1; y < SIDE; y += 4) for (let q = 1; q < SIDE; q += 4) if (data[(y * SIDE + q) * 4 + 3] > 120) ink.push(q, y);
    const n = ink.length / 2;
    for (let j = 0; j < MANY; j++) {
      const onRing = j % 9 === 0 || !n, c = Math.floor(seed[j * 3 + 1] * n) * 2, w = j * 2.39996;
      to[j * 3] = onRing ? Math.cos(w) * 0.955 : (ink[c] / SIDE) * 2 - 1;
      to[j * 3 + 1] = onRing ? Math.sin(w) * 0.955 : 1 - (ink[c + 1] / SIDE) * 2;
    }
  }
  function choose(i) {
    if (ready && i === now) return;
    now = i;
    if (!ready) return;
    inks.reverse();
    from.set(to);
    draw(i);
    g.attributes.position.needsUpdate = g.attributes.to.needsUpdate = true;
    plate.material.uniforms.inkA.value = inks[0].t; plate.material.uniforms.inkB.value = inks[1].t;
    step.value = calm ? 1 : 0;
  }
  const at = new Vector3(), spot = { x: 0, y: 0, r: 0 };
  return {
    group, choose,
    letters() { ready = true; const i = now; now = -1; choose(i); },
    /** Where on the page the circle belongs, in pixels. */
    fit(x, y, r) { Object.assign(spot, { x, y, r }); },
    update(want, dt) {
      const near = want > 0.3;
      show.value = lerp(show.value, near ? 1 : 0, calm ? 1 : 1 - Math.exp(-dt * (near ? 1.6 : 4)));
      group.visible = ready && show.value > 0.01 && spot.r > 4;
      if (!group.visible) { if (!calm) step.value = Math.min(step.value, 0.02); return; }
      step.value = Math.min(1, step.value + dt / 1.9);
      dust.material.uniforms.px.value = K.gl.getPixelRatio() * (spot.r / 190);
      // The plate faces the glass of the camera, sixty paces off.
      const FAR = 60, e = camera.projectionMatrix.elements, nx = (spot.x / K.W) * 2 - 1, ny = 1 - (spot.y / K.H) * 2;
      at.set((nx + e[8]) / e[0], (ny + e[9]) / e[5], -1).multiplyScalar(FAR);
      group.position.copy(at).applyMatrix4(camera.matrixWorld);
      group.quaternion.copy(camera.quaternion);
      group.scale.setScalar(((spot.r * 2) / K.H / e[5]) * FAR);
    },
  };
}
