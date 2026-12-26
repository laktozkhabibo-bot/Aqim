// Three friends who sit by the lantern at maghrib: they breathe, look at whoever
// speaks, and their lips follow their voices.
import { AnimationMixer, Euler, Group, Mesh, PlaneGeometry, Quaternion, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { lerp, clamp } from './stage.js';

const WHO = ['ahmad', 'khalid', 'omar'];

export function Friends(K, { unzip }) {
  const { calm, u, G, picture, blank, paint, river } = K;
  const group = new Group(), lamp = u(new Vector3()), flame = u(1), all = [];
  river.add(group);
  let asked = null, visitor = new Vector3(), speaker = -1, level = 0;

  const skin = (color, normal, part) => {
    const m = paint(`
      uniform sampler2D color, bumps; uniform vec3 lamp; uniform float flame; varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN);
        vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 tx = dFdx(vUv), ty = dFdy(vUv); vec3 a = cross(dy, N), b = cross(N, dx), T = a * tx.x + b * ty.x, B = a * tx.y + b * ty.y;
        float k = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); vec3 n = texture(bumps, vUv).xyz * 2. - 1.; N = normalize(T * k * n.x + B * k * n.y + N * max(n.z, .2));
        vec3 c = texture(color, vUv).rgb; c = ${part === 'head' ? 'c * vec3(1.12, 1.04, 1.0)' : 'c * .92'};
        vec3 to = lamp - vP; float d = length(to); to /= d; float wrap = ${part === 'head' ? '.38' : '.18'}, near = clamp((dot(N, to) + wrap) / (1. + wrap), 0., 1.);
        vec3 l = around(normalize(N + vec3(0., .45, 0.)), 5.) * 1.25 + around(vec3(0., .25, 1.), 5.) * .35 + sunCol * clamp((dot(N, sunDir) + wrap * .6) / (1. + wrap * .6), 0., 1.) * .9;
        vec3 warm = vec3(1., .50, .19) * flame * near * 1.55 / (.45 + d * d);
        ${part === 'head' ? 'warm *= mix(vec3(1.), vec3(1.15, .92, .85), smoothstep(.35, .0, near));' : ''}
        float rim = pow(1. - clamp(-dot(N, V), 0., 1.), 3.6), gloss = ${part === 'head' ? '.35' : '.10'};
        vec3 s = around(reflect(V, N), 3.5) * rim * (.25 + gloss) + sunCol * rim * max(dot(V, sunDir), 0.) * .55 + vec3(1., .5, .2) * flame * pow(max(dot(reflect(V, N), to), 0.), 24.) * gloss / (.5 + d * d);
        gl_FragColor = vec4(haze(c * (l + warm) + s, vP), 1.);
      }`, { color: u(blank), bumps: u(blank), lamp, flame });
    m.vertexShader = `
      #include <common>
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        vUv = uv; vec3 objectNormal = normal, transformed = position;
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <morphtarget_vertex>
        #include <skinning_vertex>
        vec4 p = modelMatrix * vec4(transformed, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * objectNormal); gl_Position = projectionMatrix * viewMatrix * p;
      }`;
    color.then((t) => { m.uniforms.color.value = t; }); normal.then((t) => { m.uniforms.bumps.value = t; });
    return m;
  };
  const load = () => (asked ??= Promise.all(WHO.map(async (who, n) => {
    const data = await unzip(`/friends/${who}.bin`), got = await new GLTFLoader().parseAsync(data, ''), body = got.scene, waits = [];
    const meshes = []; body.traverse((o) => { if (o.isMesh) meshes.push(o); });
    for (const [k, o] of meshes.entries()) {
      const part = ['body', 'head', 'keffiyeh'][k], // as tool/people/build.py leaves them
        c = picture(`/friends/${who}-${part}-c.webp`), b = picture(`/friends/${who}-${part}-n.webp`, { srgb: false });
      waits.push(c, b);
      for (const t of [c, b]) t.then((x) => { x.flipY = false; x.needsUpdate = true; });
      o.material = skin(c, b, part); o.frustumCulled = false;
    }
    const mixer = new AnimationMixer(body); mixer.clipAction(got.animations[0]).play(); mixer.setTime(n * 2.7);
    const bone = (name) => body.getObjectByName(name.replace(/ /g, '_'));
    await Promise.all(waits);
    body.updateMatrixWorld(true); const hip = bone('Bip01 L Thigh').getWorldPosition(new Vector3()).add(bone('Bip01 R Thigh').getWorldPosition(new Vector3())).multiplyScalar(0.5);
    return { who, body, meshes, mixer, head: bone('Bip01 Head'), neck: bone('Bip01 Neck'), look: new Quaternion(), mouth: {}, next: 1 + n * 1.3, shut: 0, seed: n * 4.1, rest: null, hip };
  })).then((list) => {
    for (const p of list) { group.add(p.body); all.push(p); }
    seat();
  }));

  let seats = null;
  function seat() {
    if (!seats || !all.length) return;
    all.forEach((p, i) => { const [x, y, z, turn] = seats[i]; const c = Math.cos(turn), s = Math.sin(turn); p.body.position.set(x - p.hip.x * c - p.hip.z * s, y, z + p.hip.x * s - p.hip.z * c); p.body.rotation.y = turn; });
  }
  const at = new Vector3(), to = new Vector3(), q = new Quaternion(), q2 = new Quaternion(), e = new Euler(0, 0, 0, 'YXZ'), key = (m, name, v) => { const i = m.morphTargetDictionary?.[name]; if (i !== undefined) m.morphTargetInfluences[i] = v; };
  return {
    group, load, WHO,
    place(list, light) { seats = list; lamp.value.copy(light); seat(); },
    get ready() { return all.length > 0; },
    speak(i, loud) { speaker = i; level = loud; },
    /** Where above a head the words belong. */
    over(i) { const p = all[i]; if (!p) return null; p.head.getWorldPosition(at); at.y += 0.30; return K.toScreen(at); },
    update(now, dt, eye) {
      if (!all.length) return;
      visitor.copy(eye); flame.value = calm ? 1 : 1 + 0.07 * Math.sin(now * 7.3) + 0.05 * Math.sin(now * 13.1);
      all.forEach((p, i) => {
        p.rest ??= [p.neck.quaternion.clone(), p.head.quaternion.clone()];
        p.neck.quaternion.copy(p.rest[0]); p.head.quaternion.copy(p.rest[1]); // the motion writes only what changed
        p.mixer.update(calm ? 0 : dt);
        p.rest[0].copy(p.neck.quaternion); p.rest[1].copy(p.head.quaternion);
        p.body.updateMatrixWorld(true);
        // The head turns to whoever speaks; the speaker looks at the visitor, then round the circle.
        const other = speaker >= 0 && speaker !== i ? all[speaker] : null;
        if (other) other.head.getWorldPosition(to); else { to.copy(visitor); if (speaker === i && Math.sin(now * 0.7 + p.seed) > 0.75) all[(i + 1) % 3].head.getWorldPosition(to); else if (speaker < 0 && Math.sin(now * 0.23 + p.seed) > 0.55) all[(i + 1) % 3].head.getWorldPosition(to); }
        p.head.getWorldPosition(at); to.sub(at);
        const yaw = clamp(Math.atan2(to.x, to.z) - p.body.rotation.y, -0.85, 0.85), pitch = clamp(Math.atan2(to.y, Math.hypot(to.x, to.z)), -0.35, 0.35), nod = speaker === i ? Math.sin(now * 5.1) * 0.035 * level + Math.sin(now * 2.3) * 0.03 : other ? Math.max(0, Math.sin(now * 1.9 + p.seed)) ** 6 * 0.09 : 0;
        q.setFromEuler(e.set(-pitch + nod, yaw, speaker === i ? Math.sin(now * 1.3) * 0.04 : 0)); // in the body's own axes
        p.look.slerp(q, calm ? 1 : 1 - Math.exp(-dt * 3.2));
        for (const [bone, share] of [[p.neck, 0.4], [p.head, 0.6]]) {
          q2.identity().slerp(p.look, share); // turned about the body's axes, whatever the bone's own are
          p.body.getWorldQuaternion(q); const parent = bone.parent.getWorldQuaternion(new Quaternion()), inside = parent.clone().invert().multiply(q);
          bone.quaternion.premultiply(inside.clone().multiply(q2).multiply(inside.clone().invert()));
          bone.updateMatrixWorld(true);
        }
        p.next -= dt; if (p.next < 0) { p.next = 2.2 + Math.random() * 3.4; p.shut = 0.16; }
        p.shut = Math.max(0, p.shut - dt);
        const l = speaker === i ? level : 0, m = p.mouth, ease = 1 - Math.exp(-dt * 20), w = 0.5 + 0.5 * Math.sin(now * 11 + p.seed), v = 0.5 + 0.5 * Math.sin(now * 7.3 + 1);
        const want = { aa: l * 0.75 * w, ee: l * 0.5 * (1 - w), oo: l * 0.6 * v * (1 - w * 0.5), jaw: l * 0.30, smile: speaker === i ? 0.12 : 0.22, blink: Math.sin(clamp(p.shut / 0.16) * Math.PI), brow: speaker === i ? 0.25 * v : 0.05, pp: 0 };
        for (const [n, x] of Object.entries(want)) { m[n] = n === 'blink' ? x : lerp(m[n] ?? 0, x, ease); for (const o of p.meshes) key(o, n, m[n]); }
      });
    },
  };
}
