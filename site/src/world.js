// Puts one of the two worlds on the canvas, the river or the village, and gives the
// page one way to speak to it.
import { Vector2 } from 'three';
import { Stage } from './stage.js';
import { Word, Book, Phone, Dust } from './things.js';
import { Masbaha } from './masbaha.js';
import { NameInSky } from './name.js';
import { River, HOURS as RIVER } from './river.js';
import { Village, HOURS as VILLAGE } from './village.js';

export function World(canvas, { land, small, calm, logo, names, pages, screens, scales, onload }) {
  const village = land === 'village', m = small ? '-m' : '';
  const K = Stage(canvas, {
    small, calm, scales, linear: village, hours: village ? VILLAGE : RIVER,
    lights: village ? [(n) => `/village/wall-${n}${m}.webp`, (n) => `/village/ground-${n}${m}.webp`] : [(n) => `/river/light-${n}.webp`],
  });
  if (!K) return null;
  if (village) { K.lit[0].of = 'wall-'; K.lit[1].of = 'ground-'; }
  const things = { word: Word(K, logo), book: Book(K, pages), beads: Masbaha(K), phone: Phone(K, screens), name: NameInSky(K, names) };
  Dust(K);
  const at = (village ? Village : River)(K, things), aim = new Vector2();
  let ended = false, less = 0;
  const first = [K.askHour(0), K.picture('/river/wave.webp', { srgb: false, repeat: true }).then((t) => { K.G.wave.value = t; }), ...at.first];
  let done = 0;
  first.forEach((p) => p.then(() => onload?.(++done / first.length)));
  const api = {
    frame(t, now, dt) {
      if (!K.target || ended) return;
      K.G.time.value = now;
      const rush = at.place(t, now, dt, aim);
      K.G.eye.value.copy(K.camera.position);
      at.draw();
      K.finish(t, dt, rush);
    },
    resize: K.resize,
    write: (rows) => at.write?.(rows),
    turn: things.book.turn,
    get opened() { return things.book.opened; },
    aim: (x, y) => aim.set((x / K.W) * 2 - 1, 1 - (y / K.H) * 2),
    touch: (x, y, hard) => at.touch?.(x, y, hard) ?? false,
    call: (level) => at.call?.(level),
    step(heard) { at.heard = heard; },
    count: things.beads.count,
    lampAt: at.lampAt, light: at.light, everyLamp: at.everyLamp,
    choose: things.name.choose, nameAt: things.name.fit, letters: things.name.letters,
    /** Frames came too slowly: draw fewer points. */
    lighten() { const more = K.lighten(); if (more) at.thin?.(0.8 ** ++less); return more; },
    ask: K.askHour,
    stop() { ended = true; }, go() { ended = false; },
    ready: Promise.all(first),
    rest: () => Promise.all([things.book.load(), things.phone.load()]),
  };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); api.onlost?.(); });
  K.resize();
  return api;
}
