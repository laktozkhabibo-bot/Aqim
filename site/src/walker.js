// The one who walks. Scrolling only says where to; the walking is always at a
// person's own pace, and where the road is long, mist passes and shortens it.
import { smooth } from './stage.js';

const PACE = 1.28, OUT = 2.3, IN = 4.4; // metres a second, seconds to leave, metres left when the mist lifts

export function Walker(stops, { calm, far }) {
  const w = { stop: 0, goal: 0, z: stops[0], lean: 1, veil: 0, words: 1, since: 0, lift: 0, phase: 'stand' };
  let v = 0, t = 0, thick = 0;
  const land = (n) => { w.stop = n; w.z = stops[Math.min(n, stops.length - 1)]; w.lean = 1; w.since = 0; w.lift = n === far ? 1 : 0; };
  /** Straight there, for whoever asked for no motion and when the page opens. */
  w.jump = (n) => { w.goal = n; land(n); w.phase = 'stand'; w.veil = 0; w.words = 1; w.since = 99; };
  w.go = (n) => { if (calm) { if (n !== w.stop) w.jump(n); } else w.goal = n; };
  w.tick = (dt) => {
    t += dt; w.since += dt;
    if (w.phase !== 'leave' && w.goal !== w.stop && (w.phase === 'stand' || w.veil < 0.25)) {
      if (w.stop === far - 1 && w.goal === far) { w.stop = far; w.phase = 'rise'; t = 0; w.since = 0; w.words = 0; }
      else { w.phase = 'leave'; t = 0; thick = w.veil; w.ahead = w.goal > w.stop && w.stop < far - 1; }
    }
    if (w.phase === 'leave') {
      const end = w.ahead ? OUT : 1.3;
      v += ((w.ahead ? PACE : 0) - v) * (1 - Math.exp(-dt * 2.6));
      w.z -= v * dt;
      w.lean = Math.min(w.lean, 1 - smooth(0, 1.5, t));
      if (!w.ahead) w.lean = 1;
      w.words = Math.min(w.words, 1 - smooth(0, 0.7, t));
      w.veil = Math.max(thick, smooth(w.ahead ? 0.9 : 0, end - 0.1, t));
      if (t >= end) {
        land(w.goal); t = 0; w.veil = 1; w.phase = 'arrive';
        if (w.stop === far) { w.phase = 'rise'; t = 5.2; w.lift = 0; } else if (w.stop) { w.z += IN; w.lean = 0; v = PACE; }
      }
    } else if (w.phase === 'arrive') {
      const left = w.z - stops[w.stop];
      v = Math.min(PACE, 0.06 + Math.sqrt(Math.max(0, left) * 0.95));
      w.z = Math.max(stops[w.stop], w.z - v * dt);
      w.lean = Math.max(w.lean, w.stop ? smooth(2.4, 0.05, left) : 1);
      w.veil = 1 - smooth(0.15, 1.9, t); w.words = smooth(0.9, 2.1, t);
      if (left < 0.002 && t > 2.1) { w.phase = 'stand'; w.lean = 1; v = 0; }
    } else if (w.phase === 'rise') { // up over the crest, to look back
      const k = Math.min(1, t / 11); w.lift = k * k * k * (k * (k * 6 - 15) + 10);
      w.veil = Math.max(0, Math.min(w.veil, 1 - smooth(5.3, 7, t))); w.words = smooth(8.2, 9.8, t); w.lean = 1;
      if (k === 1) w.phase = 'stand';
    }
  };
  return w;
}
