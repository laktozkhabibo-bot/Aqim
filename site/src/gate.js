import { BufferAttribute, BufferGeometry } from 'three';

// The gate is one outline drawn along a pointed arch. tool/river/gate.py draws
// the same one, so that the light baked there falls in place here.
const W = 5, C = 1.7, H0 = 10.5, DEEP = 1, R = W + C;
const BEND = Math.acos(C / R), LENGTH = H0 + DEEP + R * BEND;

function outline() {
  const half = [[3.3, 0], [3.3, 1.9], [2.85, 1.9], [2.85, 2.5], [0.85, 2.5], [0.85, 2], [0.42, 2], [0.42, 1.5], [0, 1.5], [0, 0]];
  const full = [...half, ...half.map(([r, z]) => [r, -z]).reverse().slice(1)], out = [];
  full.forEach(([r, z], i) => {
    if (i === 0 || i === full.length - 1 || (r === 0 && z === 0)) return out.push([r, z]);
    for (const [a, b] of [full[i - 1], full[i + 1]]) {
      const d = 0.05 / Math.hypot(a - r, b - z);
      out.push([r + (a - r) * d, z + (b - z) * d]);
    }
  });
  return out;
}

function at(s, r) {
  const side = s < 0.5 ? -1 : 1, u = (1 - Math.abs(2 * s - 1)) * LENGTH, straight = H0 + DEEP;
  if (u < straight) return [side * (W + r), u - DEEP];
  const a = ((u - straight) / (R * BEND)) * Math.acos(C / (R + r));
  return [side * ((R + r) * Math.cos(a) - C), H0 + (R + r) * Math.sin(a)];
}

export function gate(steps) {
  const P = outline(), along = [0];
  for (let i = 1; i < P.length; i++) along.push(along[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const whole = along[along.length - 1];
  const position = [], uv = [], place = [], way = [], out = [], index = [];
  for (let j = 0; j < P.length - 1; j++) {
    const base = position.length / 3, carved = Math.abs(P[j][1] - P[j + 1][1]) < 1e-6 && Math.abs(Math.abs(P[j][1]) - 2.5) < 1e-6 ? 1 : 0;
    for (let i = 0; i <= steps; i++) {
      const s = i / steps, side = s < 0.5 ? -1 : 1;
      for (const k of [j, j + 1]) {
        const [r, z] = P[k], [x, y] = at(s, r), [x1, y1] = at(Math.min(0.9999, Math.max(0.0001, s + side * 0.0008)), r), [x2, y2] = at(s, r + 0.01);
        const l = Math.hypot(x1 - x, y1 - y) || 1, m = Math.hypot(x2 - x, y2 - y);
        position.push(x, y, z);
        uv.push(s, along[k] / whole);
        place.push(Math.abs(2 * s - 1) * LENGTH * side, r, carved, along[k]);
        way.push((x1 - x) / l * side, (y1 - y) / l * side, 0);
        out.push((x2 - x) / m, (y2 - y) / m, 0);
      }
      if (i < steps) { const a = base + i * 2; index.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    }
  }
  const g = new BufferGeometry();
  const put = (name, list, n) => g.setAttribute(name, new BufferAttribute(new Float32Array(list), n));
  put('position', position, 3); put('uv', uv, 2); put('place', place, 4); put('way', way, 3); put('out1', out, 3);
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
