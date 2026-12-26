// The masbaha: thirty-three beads of honey amber on a silk thread, lying where
// someone put it down. Its units are metres; it rests on the plane y = 0.
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, CustomBlending, DstColorFactor, Group, InstancedMesh, LatheGeometry, Mesh, Object3D, PlaneGeometry, SphereGeometry, TubeGeometry, Vector2, Vector3, Vector4, ZeroFactor } from 'three';
import { VERT } from './glsl.js';
import { lerp } from './stage.js';

const BEADS = 33, R = 0.0128, PITCH = 0.0246, GAP = 0.024, STOP = 0.0085, HEAD = [0.036, 0.150], FIRST = 0.0170 - PITCH / 2, DRAWN = 8, ROUND = BEADS - 2;

export function Masbaha(K) {
  const { small, calm, u, paint, solid, add, river } = K;
  const group = new Group(), turn = { now: 0, to: 0, glow: 0 };
  river.add(group);

  // The thread as it fell: both its ends come out of the one hole in the head.
  const lay = [HEAD, [0.0076, 0.1403], [-0.030, 0.1355], [-0.080, 0.1250], [-0.139, 0.094], [-0.158, 0.022], [-0.131, -0.052], [-0.082, -0.108], [-0.012, -0.121], [0.052, -0.096], [0.112, -0.103], [0.166, -0.062], [0.171, 0.008], [0.145, 0.060], [0.112, 0.092], [0.078, 0.104], [0.0528, 0.1237], HEAD];
  const want = BEADS * PITCH + GAP + 2 * STOP + 2 * FIRST;
  let thread;
  for (let k = 1, i = 0; i < 4; i++) {
    thread = new CatmullRomCurve3(lay.map(([x, z]) => new Vector3(HEAD[0] + (x - HEAD[0]) * k, R, HEAD[1] + (z - HEAD[1]) * k)), false, 'centripetal');
    thread.arcLengthDivisions = 600;
    k *= want / thread.getLength();
  }
  const long = thread.getLength();

  const spots = Array.from({ length: BEADS + 1 }, () => new Vector4());
  const amber = paint(`
    varying vec3 vP, vN, vL; varying float vId; uniform float lit; uniform vec3 under;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      float c = clamp(-dot(N, V), 0., 1.), f = .055 + .945 * pow(1. - c, 5.);
      // Each bead was cut from another piece: clouds and veins inside, honey at the edge.
      vec3 q = vL * .5 + vId * 7.31;
      float cloud = texture(wave, q.xy * .55 + q.z * .21).z * .6 + texture(wave, q.zy * 1.5 + q.x * .4).z * .4;
      vec3 honey = mix(vec3(.215, .036, .006), vec3(.56, .165, .022), smoothstep(.34, .72, cloud + .12 * fract(vId * .618)));
      float touch = smoothstep(.62, .99, abs(vL.x)), low = smoothstep(.35, -.95, N.y);
      vec3 sky = around(normalize(N + vec3(0., .55, 0.)), 5.), floorLight = under * around(vec3(0., 1., 0.), 5.);
      float s = dot(N, sunDir), direct = smoothstep(-.25, 1., s) * (1. - .75 * touch);
      vec3 l = mix(sky, floorLight * .55, low) * (1. - .62 * touch) + sunCol * direct * .95;
      vec3 body = honey * l * .92;
      // Light that went in on the far side and comes out here.
      float out1 = pow(clamp(.5 - .5 * s, 0., 1.), 1.6) * (1. - .55 * low) + .35 * pow(1. - c, 2.);
      body += vec3(1., .27, .022) * (sunCol * .40 + sky * .16) * out1 * (.55 + .7 * cloud) * (1. - .5 * touch);
      body += vec3(1., .34, .05) * lit * .20 * (1. - touch);
      vec3 T = reflect(V, N);
      float seen = mix(1., .30, smoothstep(.1, -.35, T.y)) * (1. - .6 * touch);
      vec3 shineOf = mix(around(T, 1.2), floorLight * .6, smoothstep(.05, -.25, T.y));
      vec3 c3 = mix(body, shineOf * 1.1, f * seen) + sunCol * (pow(max(dot(T, sunDir), 0.), 340.) * 3.2 + pow(max(dot(T, sunDir), 0.), 26.) * .10) * (1. - touch);
      gl_FragColor = vec4(haze(c3, vP), 1.);
    }`, { lit: u(0), under: u(new Vector3(0.75, 0.68, 0.58)) });
  amber.vertexShader = VERT.replace('varying vec2 vUv;', 'varying vec2 vUv; varying vec3 vL; varying float vId;').replace('modelMatrix * vec4(position, 1.)', 'modelMatrix * instanceMatrix * vec4(position, 1.)')
    .replace('mat3(modelMatrix) * normal', 'mat3(modelMatrix) * mat3(instanceMatrix) * normal').replace('vUv = uv;', 'vUv = uv; vL = position; vId = float(gl_InstanceID);');
  // A bead is a little longer in one way than the other, and pierced through.
  const ball = new SphereGeometry(1, small ? 26 : 40, small ? 18 : 28).rotateZ(Math.PI / 2), p = ball.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), r = Math.hypot(p.getY(i), p.getZ(i)); if (r < 0.2) p.setX(i, Math.sign(x) * (0.98 - (0.2 - r) * 1.4)); }
  ball.computeVertexNormals();
  const beads = new InstancedMesh(ball, amber, BEADS);
  beads.frustumCulled = false;
  group.add(beads);
  const silver = solid([0.80, 0.77, 0.70], { shine: 0.55, blur: 2, sheen: 0.8 });
  const discs = new InstancedMesh(new LatheGeometry([[0, -0.5], [0.72, -0.5], [0.86, -0.22], [0.86, 0.22], [0.72, 0.5], [0, 0.5]].map(([x, y]) => new Vector2(x, y)), 24).rotateZ(Math.PI / 2), silver.clone(), 2);
  Object.assign(discs.material.uniforms, K.G);
  discs.material.vertexShader = amber.vertexShader;
  discs.frustumCulled = false;
  group.add(discs);

  const cord = solid([0.30, 0.13, 0.05], { shine: 0.03, blur: 5 });
  add(new TubeGeometry(thread, 320, 0.0016, 8, false), cord, group);

  // The head, its silver collar, and the tassel spread on the stone.
  const head = new Vector3(HEAD[0], R * 0.98, HEAD[1]), way = new Vector3(0.33, 0, 0.944).normalize(), at = (s) => head.clone().addScaledVector(way, s);
  {
    const turned = [[0, 0], [0.0052, 0.0006], [0.0072, 0.004], [0.0064, 0.0085], [0.0088, 0.0125], [0.0104, 0.019], [0.0098, 0.027], [0.0072, 0.034], [0.0046, 0.0385], [0, 0.0395]].map(([x, y]) => new Vector2(x, y));
    const imam = new Mesh(new LatheGeometry(turned, 30), amber.clone());
    Object.assign(imam.material.uniforms, K.G, { lit: amber.uniforms.lit, under: amber.uniforms.under });
    imam.material.vertexShader = VERT.replace('varying vec2 vUv;', 'varying vec2 vUv; varying vec3 vL; varying float vId;').replace('vUv = uv;', 'vUv = uv; vL = vec3(0., position.y * 40., position.x * 60.); vId = 5.;');
    imam.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), way);
    imam.position.copy(at(0));
    imam.frustumCulled = false;
    group.add(imam);
    const cap = add(new LatheGeometry([[0, 0], [0.0052, 0], [0.0062, 0.0025], [0.0050, 0.005], [0.0064, 0.0085], [0.0070, 0.013], [0, 0.0128]].map(([x, y]) => new Vector2(x, y)), 22), silver, group);
    cap.quaternion.copy(imam.quaternion); cap.position.copy(at(0.0388)); cap.position.y -= 0.002;
    const collar = add(new LatheGeometry([[0, -0.0030], [0.0044, -0.0030], [0.0062, -0.0012], [0.0062, 0.0012], [0.0046, 0.0032], [0, 0.0032]].map(([x, y]) => new Vector2(x, y)), 22), silver, group);
    collar.quaternion.copy(imam.quaternion); collar.position.copy(at(0.0002));
    const many = small ? 90 : 170, P = [], N = [], I = [], side = new Vector3(way.z, 0, -way.x), knot = at(0.051);
    for (let i = 0; i < many; i++) {
      const a = (i + 0.5) / many, spread = (a - 0.5) * 2, r1 = (i * 0.618) % 1, r2 = (i * 0.381 + 0.17) % 1, layer = Math.sqrt(1 - spread * spread * 0.86) * r1;
      const tip = 0.074 + 0.007 * r2 - 0.012 * spread * spread, fan = spread * (0.0135 + 0.004 * r2), curl = (r2 - 0.5) * 0.006 + 0.004;
      let last;
      for (let j = 0; j <= 9; j++) {
        const t = j / 9, c = knot.clone().addScaledVector(way, t * tip).addScaledVector(side, spread * 0.0046 + (fan - spread * 0.0046) * t ** 0.8 + curl * t * t + Math.sin(t * 7 + i) * 0.0005);
        c.y = lerp(R * 0.9 + (r1 - 0.5) * 0.008, 0.0009 + layer * 0.0062 * (1 - 0.35 * t), Math.min(1, t * 2.3));
        const w = 0.00062, n = new Vector3(0, 1, 0).addScaledVector(side, spread * 0.55 + (r2 - 0.5) * 0.9).normalize();
        P.push(c.x - side.x * w, c.y, c.z - side.z * w, c.x, c.y + w * 1.3, c.z, c.x + side.x * w, c.y, c.z + side.z * w);
        for (const e of [-0.8, 0, 0.8]) { const m = n.clone().addScaledVector(side, e).normalize(); N.push(m.x, m.y, m.z); }
        const b = P.length / 3 - 3;
        if (j) I.push(last, b, last + 1, last + 1, b, b + 1, last + 1, b + 1, last + 2, last + 2, b + 1, b + 2);
        last = b;
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(P.length / 3 * 2), 2));
    g.setIndex(I);
    const silk = paint(`
      varying vec3 vP, vN;
      void main() {
        vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
        float s = max(dot(N, sunDir), 0.), gleam = pow(max(dot(normalize(sunDir - V), N), 0.), 14.);
        vec3 l = around(normalize(N + vec3(0., .5, 0.)), 5.) + sunCol * s * .9;
        gl_FragColor = vec4(haze(vec3(.46, .16, .045) * l + (sunCol * .5 + around(reflect(V, N), 4.) * .3) * vec3(1., .62, .28) * gleam * .55, vP), 1.);
      }`);
    add(g, silk, group);
  }
  spots[BEADS].set(at(0.02).x, at(0.02).z, 0.0105, 0.0105);

  // What they keep from the stone: a dark touch where they rest, and a honeyed shadow.
  const shade = add(new PlaneGeometry(0.62, 0.62).rotateX(-Math.PI / 2), paint(`
    uniform vec4 spots[${BEADS + 1}]; uniform vec3 lamp; varying vec3 vL;
    void main() {
      vec2 p = vL.xz; float dark = 1., sun = 0., near = 0.;
      vec3 toSun = normalize(lamp);
      for (int i = 0; i < ${BEADS + 1}; i++) {
        vec2 d = spots[i].xy - p; float h = spots[i].w, r = spots[i].z, dd = dot(d, d);
        dark *= 1. - .92 * r * r * h / pow(dd + h * h, 1.5) * .98;
        vec3 o = vec3(d.x, h, d.y); float along = dot(o, toSun), off = sqrt(max(dot(o, o) - along * along, 0.)), soft = .0012 + along * .06;
        sun = max(sun, smoothstep(r + soft, r - soft * 1.6, off) * step(0., along));
        near = max(near, smoothstep(r * .75, 0., off) * step(0., along));
      }
      // The tassel lies flat on it.
      vec2 a = p - vec2(${at(0.055).x.toFixed(4)}, ${at(0.055).z.toFixed(4)}), w = vec2(${way.x.toFixed(4)}, ${way.z.toFixed(4)}); float t = dot(a, w), s = abs(dot(a, vec2(w.y, -w.x)));
      dark *= 1. - .55 * smoothstep(.019, .007, s) * smoothstep(-.008, .004, t) * smoothstep(.088, .070, t);
      float strong = clamp(max(sunCol.r, sunCol.g) * smoothstep(.02, .2, toSun.y), 0., 1.) * .72;
      vec3 c = vec3(dark) * mix(vec3(1.), mix(vec3(.30, .24, .22), vec3(1.25, .74, .30), near * .85), sun * strong);
      gl_FragColor = vec4(c, 1.);
    }`, { spots: u(spots), lamp: u(new Vector3(0, 1, 0)) }, { transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: DstColorFactor, blendDst: ZeroFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), group);
  shade.material.vertexShader = VERT.replace('varying vec2 vUv;', 'varying vec2 vUv; varying vec3 vL;').replace('vUv = uv;', 'vUv = uv; vL = position;');
  shade.position.y = 0.0004;
  shade.renderOrder = 1;

  const dummy = new Object3D(), X = new Vector3(1, 0, 0), dir = new Vector3(), here = new Vector3(), spin = new Vector3();
  function put(mesh, i, s, size, slim, roll) {
    const k = Math.min(1, Math.max(0, s / long));
    thread.getPointAt(k, here); thread.getTangentAt(k, dir);
    dummy.position.set(here.x, size, here.z);
    dummy.quaternion.setFromUnitVectors(X, dir);
    dummy.rotateX(roll);
    dummy.scale.set(size * slim, size, size);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  function strung() {
    // The thumb draws one bead at a time across the bare thread.
    // The bare thread is never at the head; at the end of a round all are drawn back together.
    const n = ((turn.now + DRAWN - 1) % ROUND) + 1, whole = Math.floor(n + 1e-4), part = Math.max(0, n - whole), back = turn.now + DRAWN - 1 > ROUND - 1e-3 && whole === 1;
    const over = (i) => (i < whole ? 1 : i === whole ? (back ? 1 : part) : back ? 1 - part : 0);
    for (let i = 0; i < BEADS; i++) {
      const k = over(i), s = FIRST + PITCH * (i + 0.5) + (i > 10 ? STOP : 0) + (i > 21 ? STOP : 0) + (1 - k) * GAP;
      const size = R * (0.972 + 0.05 * ((i * 0.618) % 1));
      put(beads, i, s, size, 0.955, i * 2.4 + k * 2.6);
      spots[i].set(dummy.position.x, dummy.position.z, size, size);
    }
    [10, 21].forEach((i, j) => put(discs, j, FIRST + PITCH * (i + 1) + STOP * (j + 0.5) + (1 - over(i)) * GAP, 0.0092, 0.52, 0));
    beads.instanceMatrix.needsUpdate = discs.instanceMatrix.needsUpdate = true;
  }
  strung();

  let drawn = -1;
  return {
    group, under: amber.uniforms.under,
    count() { turn.to += 1; turn.glow = 1; },
    update(dt) {
      turn.now = calm ? turn.to : lerp(turn.now, turn.to, 1 - Math.exp(-dt * 8));
      if (Math.abs(turn.to - turn.now) < 0.002) turn.now = turn.to;
      turn.glow *= Math.exp(-dt * 3.2);
      amber.uniforms.lit.value = turn.glow;
      if (drawn !== turn.now) { drawn = turn.now; strung(); }
      spin.copy(K.G.sunDir.value).applyQuaternion(group.getWorldQuaternion(dummy.quaternion).invert());
      shade.material.uniforms.lamp.value.copy(spin);
    },
  };
}
