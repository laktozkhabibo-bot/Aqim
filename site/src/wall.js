// A Name of Allah as light on an old wall: a pierced lantern stands before it, and
// what is cut in its copper falls on the clay. Turning the lantern brings the next.
import { BufferGeometry, BufferAttribute, CanvasTexture, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, Vector2, Vector3 } from 'three';
import { lerp, smooth } from './stage.js';

export function NameOnWall(K, names) {
  const { small, calm, u, blank, paint, river } = K, group = new Group(), SIDE = small ? 768 : 1024;
  river.add(group);
  const sheet = () => {
    const c = Object.assign(document.createElement('canvas'), { width: SIDE, height: SIDE }), t = new CanvasTexture(c);
    t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true;
    return { ctx: c.getContext('2d'), t };
  };
  const inks = [sheet(), sheet()], inkA = u(blank), inkB = u(blank), slide = u(new Vector2(0, 9)), soft = u(0), centre = u(new Vector3()), lampAt = u(new Vector3()), on = u(0);
  const wide = 11, high = 3.5, nx = small ? 110 : 180, ny = small ? 40 : 60, P = [], I = [];
  const bumpy = (x, y) => Math.sin(x * 1.7 + y * 0.6) * 0.035 + Math.sin(x * 4.3 - y * 3.1) * 0.014 + Math.sin(x * 9.7 + y * 8.3) * 0.005;
  const top = (x) => high - 0.25 + Math.sin(x * 0.9 + 1) * 0.14 + Math.sin(x * 2.7) * 0.06 + Math.sin(x * 7.1) * 0.025 - 0.5 * smooth(3.4, 5.5, Math.abs(x)); // worn by the rain
  for (let j = 0; j <= ny + 6; j++) for (let i = 0; i <= nx; i++) {
    const x = (i / nx - 0.5) * wide, over = Math.max(0, j - ny), y = Math.min(1, j / ny) * top(x);
    P.push(x, over ? y + Math.sin((over / 6) * Math.PI) * 0.07 : y - (over ? 0 : 0.35 * (1 - j / ny)), over ? -(over / 6) * 0.55 : bumpy(x, y) - 0.05 * smooth(top(x) - 0.12, top(x), y));
    if (i && j) { const q = j * (nx + 1) + i, d = q - nx - 1; I.push(d - 1, d, q, d - 1, q, q - 1); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals();
  const clay = u(blank), clayN = u(blank);
  const wall = new Mesh(g, paint(`
    uniform sampler2D clay, clayN, inkA, inkB; uniform vec2 slide; uniform vec3 centre, lampAt; uniform float soft, on, size, blurry; varying vec3 vP, vN;
    float cut(sampler2D t, vec2 q, float lod) { vec2 v = q * .5 + .5; float in1 = step(0., v.x) * step(v.x, 1.) * step(0., v.y) * step(v.y, 1.); return in1 * textureLod(t, v, lod).a; }
    float light(sampler2D t, vec2 q, float lod) { float s = 0.; float r = .0022 * exp2(lod); for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + .4; s += cut(t, q + vec2(cos(a), sin(a)) * r, lod); } return s / 6.; }
    void main() {
      vec3 V = normalize(vP - eye), N = normalize(vN), w = pow(abs(N), vec3(5.)); w /= w.x + w.y + w.z;
      vec3 p = vP * .52; vec3 t = texture(clay, p.zy).rgb * w.x + texture(clay, p.xz).rgb * w.y + texture(clay, p.xy).rgb * w.z, t2 = texture(clay, vP.xy * .17 + .3).rgb;
      vec2 b = texture(clayN, p.xy).xy * 2. - 1.; vec3 M = normalize(N + vec3(b * .75, 0.));
      float broad = texture(wave, vP.xy * .09).z, fine = texture(wave, vP.xy * .47 + .2).z;
      vec3 c = mix(vec3(.74, .60, .44), vec3(.62, .47, .32), broad) * mix(vec3(1.), t * t2 * 4., .8);
      float lime = smoothstep(.44, .60, broad * .6 + fine * .4 + .08); c = mix(c, vec3(.80, .74, .64) * (.72 + .5 * t.g), lime * .55); // what is left of its whitewash
      c *= 1. - .35 * smoothstep(.7, 0., vP.y - centre.z + (fine - .5) * .5);
      vec3 to = lampAt - vP; float d = length(to); to /= d;
      float near = max(dot(M, to), 0.), pool = 1. / (1. + d * d * .16);
      vec2 q = (vP.xy - centre.xy) / size, sway = vec2(sin(time * .55), cos(time * .43)) * .006 * blurry;
      q += sway; float lod = soft + .35 + dot(q, q) * .55;
      float seen = smoothstep(2.3, .7, abs(q.x));
      float ink = light(inkA, q + vec2(slide.x, 0.), lod) + light(inkB, q + vec2(slide.y, 0.), lod);
      // Small round holes in the copper, in rows about it.
      float turn = slide.y < 5. ? slide.y : 0.; vec2 e = vec2(q.x + turn, q.y); float r = length(q);
      vec2 cell = vec2((e.x) * 3.2, e.y * 3.2); cell.x += .5 * mod(floor(cell.y), 2.); vec2 f = fract(cell) - .5; float hole = smoothstep(.13 + .05 * r, .05, length(f)) * smoothstep(1.18, 1.5, r) * smoothstep(3.4, 1.5, r);
      float flick = 1. + (.035 * sin(time * 7.3) + .025 * sin(time * 13.1)) * blurry;
      vec3 warm = vec3(1., .56, .22), gold = vec3(1., .74, .40);
      vec3 l = around(normalize(N + vec3(0., .35, .3)), 5.) * 1.15 + sunCol * max(dot(M, sunDir), 0.);
      vec3 lit = warm * near * pool * .30 * on * flick + (gold * ink * 2.5 * seen + warm * hole * .22) * on * flick * mix(.55, 1., near) * mix(1., .72 + .56 * (t.g * 2.), .5);
      gl_FragColor = vec4(haze(c * (l + lit), vP), 1.);
    }`, { clay, clayN, inkA, inkB, slide, soft, centre, lampAt, on, size: u(1), blurry: u(calm ? 0 : 1) }));
  wall.frustumCulled = false; group.add(wall);

  let now = 0, way = 1, ready = false, step = 1;
  function draw(i) {
    const { ctx: x, t } = inks[1], glyph = names[i][0];
    x.clearRect(0, 0, SIDE, SIDE); x.fillStyle = '#fff'; x.font = `${SIDE * 0.3}px Names`;
    const b = x.measureText(glyph), [l, r, a, d] = [b.actualBoundingBoxLeft, b.actualBoundingBoxRight, b.actualBoundingBoxAscent, b.actualBoundingBoxDescent];
    const k = Math.min((SIDE * 0.92) / Math.max(l + r, a + d), (SIDE * 1.12) / Math.hypot(l + r, a + d));
    x.font = `${SIDE * 0.3 * k}px Names`;
    x.fillText(glyph, SIDE / 2 + ((l - r) / 2) * k, SIDE / 2 + ((a - d) / 2) * k);
    t.needsUpdate = true;
  }
  function choose(i, by = 1) {
    if (ready && i === now) return;
    now = i; way = by;
    if (!ready) return;
    inks.reverse(); draw(i);
    inkA.value = inks[0].t; inkB.value = inks[1].t; step = calm ? 1 : 0;
  }
  return {
    group, choose, clay, clayN,
    letters() { ready = true; const i = now; now = -1; choose(i); step = 1; },
    /** The wall's foot, how large the Name stands, how high, and where the lantern is. */
    place(foot, size, up, lamp) {
      group.position.copy(foot); centre.value.set(foot.x, foot.y + up, foot.y); lampAt.value.copy(lamp); wall.material.uniforms.size.value = size;
    },
    update(show, dt) {
      group.visible = show;
      if (!show) { on.value = 0; return; }
      on.value = lerp(on.value, 1, calm ? 1 : 1 - Math.exp(-dt * 0.9));
      step = Math.min(1, step + dt / 1.7);
      const e = step * step * step * (step * (step * 6 - 15) + 10), fast = Math.sin(step * Math.PI);
      slide.value.set(way * e * 3, -way * (1 - e) * 3); soft.value = fast * 3.2 + (1 - on.value) * 4;
      if (step === 1) slide.value.x = 9;
    },
  };
}
