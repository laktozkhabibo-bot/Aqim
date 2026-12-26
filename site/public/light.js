// Every light on the page is one cloud of points, drawn by the graphics card.
// It is the land of the earth, then a Name, then the beads of a masbaha: each
// chapter holds an empty box, and the points fly from box to box as it scrolls.
const Light = (() => {
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  const KIND = { dust: 0, globe: 1, name: 2, beads: 3, people: 4 };
  const BEADS = 33, LEAN = 0.52;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  const HEAD = `precision highp float;
uniform vec2 view; uniform float dpr,time;
vec4 place(vec2 px){return vec4(px.x/view.x*2.-1.,1.-px.y/view.y*2.,0.,1.);}
vec2 onto(vec3 q,vec3 box){return box.xy+vec2(q.x,-q.y)*box.z/(1.-q.z*.16);}
`;
  const POINT = `${HEAD}
attribute vec4 a,b; attribute vec2 r;
uniform vec3 boxA,boxB,sun; uniform mat3 turnA,turnB; uniform float kindA,kindB,t,scatter,done,arrived,hush;
varying vec4 tint;
const vec3 GOLD=vec3(.96,.74,.42), PALE=vec3(.93,.95,.97), BLUE=vec3(.42,.58,.80);
void look(float kind,vec4 p,vec3 q,vec3 box,out vec4 c,out float s){
  if(p.w<-1.5){c=vec4(0.);s=0.;return;}
  if(kind<.5){c=vec4(mix(BLUE,PALE,r.x),.10+.3*r.y);s=1.+1.6*r.x;}
  else if(kind<1.5){
    float l=dot(p.xyz,sun), day=smoothstep(-.12,.12,l), dusk=exp(-l*l/.012);
    c=vec4(mix(mix(BLUE,PALE,day),GOLD,.8*dusk),mix(.72,1.,day));
    c.a*=smoothstep(-.12,.32,q.z)*.94+.045;
    s=clamp(box.z/165.,1.25,3.6)*(.72+.42*max(q.z,0.));}
  else if(kind<2.5){c=vec4(PALE,.85*(1.-hush));s=1.35+.5*r.x;}
  else{
    float id=floor(p.w), lit=fract(p.w)/.9;
    float on=kind<3.5?step(id,done-.5):(id>2.5||id<1.5?1.:arrived);
    c=p.w<0.?vec4(BLUE,.35):vec4(mix(vec3(.55,.66,.80),GOLD*1.06,on)*(.16+1.02*lit),1.);
    s=p.w<0.?1.2:clamp(box.z/105.,1.7,3.2);}
}
void main(){
  float k=clamp(t*(1.+scatter)-r.x*scatter,0.,1.); k=k*k*(3.-2.*k);
  vec3 qa=turnA*a.xyz,qb=turnB*b.xyz; vec4 ca,cb; float sa,sb;
  look(kindA,a,qa,boxA,ca,sa); look(kindB,b,qb,boxB,cb,sb);
  vec2 px=mix(onto(qa,boxA),onto(qb,boxB),k);
  float away=sin(k*3.14159)*step(.001,scatter);
  float way=r.y*6.2832+k*2.4;
  px+=away*vec2(cos(way),sin(way))*(30.+190.*r.x)*view.x/(view.x+500.*dpr)*dpr;
  px+=vec2(sin(time*.5+r.x*40.),cos(time*.4+r.y*40.))*.5*dpr;
  tint=mix(ca,cb,k); tint.a*=1.-.5*away;
  gl_Position=place(px); gl_PointSize=(mix(sa,sb,k)+away*.7)*dpr+.6;
}`;
  const DOT = `precision mediump float; varying vec4 tint;
void main(){float d=length(gl_PointCoord-.5)*2.;float v=tint.a*smoothstep(1.,.45,d);gl_FragColor=vec4(tint.rgb*v,v*.7);}`;

  const STAR = `${HEAD}
attribute vec4 s; uniform float up,show; varying vec4 tint;
void main(){vec2 p=vec2(s.x,fract(s.y-up*(.08+.3*s.z)));
  float blink=.72+.28*sin(time*(.5+1.7*s.w)+s.w*60.);
  tint=vec4(.86,.91,1.,show*blink*(.18+.75*pow(s.w,3.)));
  gl_Position=place(p*view); gl_PointSize=(1.2+1.9*pow(s.w,4.))*dpr;}`;

  // A city: a small warm point; when its adhan is called, a ring opens from it.
  const CITY = `${HEAD}
attribute vec3 at; attribute float heat; uniform vec3 box; uniform mat3 turn; uniform float show; varying vec2 v;
void main(){vec3 q=turn*at; float front=smoothstep(.02,.2,q.z);
  v=vec2(heat,show*front); gl_Position=place(onto(q*1.004,box));
  gl_PointSize=front>0.?(heat>.02?mix(16.,54.,heat):3.6)*dpr:0.;}`;
  const RING = `precision highp float; uniform float time; varying vec2 v;
void main(){float d=length(gl_PointCoord-.5)*2.; vec3 g=vec3(1.,.79,.46);
  if(v.x<=.02){float a=v.y*.55*smoothstep(1.,.2,d);gl_FragColor=vec4(g*a,a);return;}
  float w=fract(time*.42), core=smoothstep(.2,.1,d)+.55*pow(max(0.,1.-d),3.);
  float ring=smoothstep(.09,0.,abs(d-w*.92))*(1.-w)*v.x;
  float a=v.y*min(1.,core*(.45+.55*v.x)+ring*.9); gl_FragColor=vec4(mix(g,vec3(1.,.95,.84),smoothstep(.16,.02,d))*a,a);}`;

  // The way from each city to Makkah.
  const WAY = `${HEAD}
attribute vec4 at; uniform vec3 box; uniform mat3 turn; uniform vec2 nudge; varying vec2 v;
void main(){vec3 q=turn*at.xyz; v=vec2(at.w,smoothstep(.02,.35,q.z)); gl_Position=place(onto(q,box)+nudge);}`;
  const TRAIL = `precision highp float; uniform float time,grow,show; varying vec2 v;
void main(){if(v.x>grow)discard; float run=fract(v.x-time*.22); float a=show*v.y*(.4+.6*pow(run,6.));gl_FragColor=vec4(vec3(.97,.76,.44)*a,a);}`;

  const onSphere = (lat, lon, r = 1) => [r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD)];
  /** Column-major: turns the sphere until [lat], [lon] faces the reader. */
  const facing = (lat, lon) => {
    const [cy, sy, cx, sx] = [Math.cos(-lon * RAD), Math.sin(-lon * RAD), Math.cos(lat * RAD), Math.sin(lat * RAD)];
    return [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];
  };
  const flat = (spin = 0) => [Math.cos(spin), Math.sin(spin), 0, -Math.sin(spin), Math.cos(spin), 0, 0, 0, 1];
  const tilted = (spin, lean = LEAN) => {
    // Lies down like a circle of people, and slowly goes round.
    const [c, s, l, m] = [Math.cos(spin), Math.sin(spin), Math.cos(lean), Math.sin(lean)];
    return [c, m * s, -l * s, 0, l, m, s, -m * c, l * c];
  };
  const apply = (m, [x, y, z]) => [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
  const cast = (q, box) => [box[0] + (q[0] * box[2]) / (1 - q[2] * 0.16), box[1] - (q[1] * box[2]) / (1 - q[2] * 0.16)];

  // The same page every time: a small seeded random.
  let seed = 7;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let v = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };

  function shapes(small) {
    const bits = Uint8Array.from(atob(GLOBE.land), (c) => c.charCodeAt(0)), land = [];
    for (let i = 0; i < GLOBE.points; i++) {
      if (!(bits[i >> 3] & (1 << (i & 7)))) continue;
      const lat = Math.asin(1 - (2 * i + 1) / GLOBE.points) / RAD;
      land.push([...onSphere(lat, (i * 137.50776405003785) % 360), 0]);
    }
    for (let i = land.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [land[i], land[j]] = [land[j], land[i]];
    }
    const N = small ? 8200 : 13000;
    const make = (fn) => {
      const out = new Float32Array(N * 4);
      for (let i = 0; i < N; i++) out.set(fn(i), i * 4);
      return out;
    };
    // Point [n] of [all], spread evenly over the near half of a ball lit from above.
    const ball = (r, n, all) => {
      const z = 1 - (n + 0.5) / all, w = n * 2.39996323, s = Math.sqrt(1 - z * z), x = s * Math.cos(w), y = s * Math.sin(w);
      return [r * x, r * y, r * z, clamp(0.12 + 0.62 * z + 0.42 * y - 0.26 * x)];
    };
    const string = (many, r, dim) => make((i) => {
      if (i % 24 === 0) { const w = random() * TAU; return [Math.sin(w), Math.cos(w), 0, -1]; }
      const id = i % many, w = (id / many) * TAU, [x, y, z, lit] = ball(r, Math.floor(i / many), N / many);
      if (!dim) return [Math.sin(w) + x, Math.cos(w) + y, z, id + 0.9 * lit];
      // The circle leans towards the reader, so its balls lean back by as much.
      const [c, m] = [Math.cos(LEAN), Math.sin(LEAN)];
      return [Math.sin(w) + x, c * y + m * z, Math.cos(w) + c * z - m * y, id + 0.9 * lit];
    });
    const people = string(9, 0.105, true);
    for (let i = 0; i < N; i += 24) { people[i * 4 + 2] = people[i * 4 + 1]; people[i * 4 + 1] = 0; }
    return {
      N,
      globe: make((i) => land[i] ?? [0, 0, 0, -2]),
      beads: string(BEADS, 0.083, false),
      people,
      dust: make(() => { const w = random() * TAU, r = 0.35 + 1.1 * Math.sqrt(random()); return [r * Math.cos(w), r * Math.sin(w), random() - 0.5, 0]; }),
    };
  }

  /** Points that fill the ink drawn on [canvas], from -1 to 1. */
  function trace(canvas, N) {
    const { width: w, height: h } = canvas, ink = canvas.getContext('2d').getImageData(0, 0, w, h).data, on = [];
    for (let i = 3; i < ink.length; i += 4) if (ink[i] > 120) on.push(i >> 2);
    const out = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const at = on[Math.floor(Math.random() * on.length)] ?? 0;
      out.set([(((at % w) + Math.random()) / w) * 2 - 1, 1 - ((Math.floor(at / w) + Math.random()) / h) * 2, 0, 0], i * 4);
    }
    return out;
  }

  function start(canvas, small) {
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return null;
    const program = (vertex, fragment) => {
      const p = gl.createProgram();
      for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, code);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      const at = {};
      return { p, u: (n) => (at[n] ??= gl.getUniformLocation(p, n)), a: (n) => (at[`@${n}`] ??= gl.getAttribLocation(p, n)) };
    };
    const buffer = (data, use = gl.STATIC_DRAW) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, use);
      return b;
    };
    const feed = (prog, name, b, size) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(prog.a(name));
      gl.vertexAttribPointer(prog.a(name), size, gl.FLOAT, false, 0, 0);
    };
    let progs;
    try { progs = { point: program(POINT, DOT), star: program(STAR, DOT), city: program(CITY, RING), way: program(WAY, TRAIL) }; }
    catch (e) { console.warn(e); return null; }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const made = shapes(small), N = made.N;
    const store = Object.fromEntries(['globe', 'beads', 'people', 'dust'].map((k) => [k, buffer(made[k])]));
    store.name = buffer(made.dust);
    store.before = buffer(made.dust);
    const luck = buffer(Float32Array.from({ length: N * 2 }, random));
    const STARS = small ? 420 : 900, stars = buffer(Float32Array.from({ length: STARS * 4 }, random));
    const cities = buffer(new Float32Array(GLOBE.cities.flatMap(([, lat, lon]) => onSphere(lat, lon))));
    const heat = buffer(new Float32Array(GLOBE.cities.length), gl.DYNAMIC_DRAW);

    const STEPS = 40, makkah = onSphere(21.4225, 39.8262);
    const wayOf = ([, lat, lon]) => {
      const from = onSphere(lat, lon), dot = Math.min(1, from.reduce((s, v, i) => s + v * makkah[i], 0)), wide = Math.acos(dot) || 1e-6;
      return Array.from({ length: STEPS + 1 }, (_, i) => {
        const k = i / STEPS, x = Math.sin((1 - k) * wide) / Math.sin(wide), y = Math.sin(k * wide) / Math.sin(wide);
        const lift = 1.003 + 0.16 * Math.min(1, wide) * Math.sin(k * Math.PI);
        return [...from.map((v, n) => (v * x + makkah[n] * y) * lift), k];
      });
    };
    const pairs = (w) => w.slice(1).flatMap((p, i) => [...w[i], ...p]);
    const every = GLOBE.cities.filter((_, i) => i && i % (small ? 4 : 2) === 0);
    const ways = buffer(new Float32Array(every.flatMap((c) => pairs(wayOf(c)))));
    const oneWay = buffer(new Float32Array(STEPS * 8), gl.DYNAMIC_DRAW);

    let dpr = 1;
    const use = (prog, now) => {
      gl.useProgram(prog.p);
      gl.uniform2f(prog.u('view'), canvas.width, canvas.height);
      gl.uniform1f(prog.u('dpr'), dpr);
      gl.uniform1f(prog.u('time'), now);
    };
    const px = (box) => box.map((v) => v * dpr);

    return {
      N, BEADS,
      setName(points, old) {
        if (old) { // The points of the last Name are where the next one starts from.
          [store.before, store.name] = [store.name, store.before];
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, store.name);
        gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW);
      },
      setHeat(values) {
        gl.bindBuffer(gl.ARRAY_BUFFER, heat);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, values);
      },
      setCity(city) {
        gl.bindBuffer(gl.ARRAY_BUFFER, oneWay);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(pairs(wayOf(city))));
      },
      /** [from] and [to] are {shape, box:[x,y,radius], turn}; [t] is how far the flight is. */
      draw({ from, to, t, scatter = 0.7, now, sun, scroll, stars: starry, cities: town, ways: road, globe, done, arrived, hush }) {
        const d = Math.min(devicePixelRatio, small ? 2 : 1.75);
        const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
        if (!w || !h) return;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        dpr = d;
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        if (starry > 0) {
          use(progs.star, now);
          gl.uniform1f(progs.star.u('up'), scroll);
          gl.uniform1f(progs.star.u('show'), starry);
          feed(progs.star, 's', stars, 4);
          gl.drawArrays(gl.POINTS, 0, STARS);
        }

        if (globe && road.all + road.one > 0) {
          const { way } = progs;
          use(way, now);
          gl.uniform3fv(way.u('box'), px(globe.box));
          gl.uniformMatrix3fv(way.u('turn'), false, globe.turn);
          gl.uniform1f(way.u('grow'), road.grow);
          gl.uniform1f(way.u('show'), road.all * 0.3);
          gl.uniform2f(way.u('nudge'), 0, 0);
          feed(way, 'at', ways, 4);
          gl.drawArrays(gl.LINES, 0, every.length * STEPS * 2);
          gl.uniform1f(way.u('show'), road.one);
          feed(way, 'at', oneWay, 4);
          for (const [x, y] of [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]]) {
            gl.uniform2f(way.u('nudge'), x * dpr, y * dpr);
            gl.drawArrays(gl.LINES, 0, STEPS * 2);
          }
        }

        const { point } = progs;
        use(point, now);
        gl.uniform3fv(point.u('boxA'), px(from.box));
        gl.uniform3fv(point.u('boxB'), px(to.box));
        gl.uniformMatrix3fv(point.u('turnA'), false, from.turn);
        gl.uniformMatrix3fv(point.u('turnB'), false, to.turn);
        gl.uniform3fv(point.u('sun'), sun);
        for (const [n, v] of Object.entries({ kindA: KIND[from.kind ?? from.shape], kindB: KIND[to.kind ?? to.shape], t, scatter, done, arrived, hush })) gl.uniform1f(point.u(n), v);
        feed(point, 'a', store[from.shape], 4);
        feed(point, 'b', store[to.shape], 4);
        feed(point, 'r', luck, 2);
        gl.drawArrays(gl.POINTS, 0, N);

        if (globe && town > 0) {
          const { city } = progs;
          use(city, now);
          gl.uniform3fv(city.u('box'), px(globe.box));
          gl.uniformMatrix3fv(city.u('turn'), false, globe.turn);
          gl.uniform1f(city.u('show'), town);
          feed(city, 'at', cities, 3);
          feed(city, 'heat', heat, 1);
          gl.drawArrays(gl.POINTS, 0, GLOBE.cities.length);
        }
      },
    };
  }

  return { start, trace, onSphere, facing, flat, tilted, apply, cast };
})();
