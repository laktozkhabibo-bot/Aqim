// The window, drawn by the graphics card: a live sky, the garden, and the room round it.
// Room and garden are pictures made by tool/window/scene.py, one for every hour.
// Sky colours are the same as lib/features/sky_look.dart.
import place from './place.json';

const [UW, UH] = place.size;
export const HOURS = ['isha', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
/** From the scene's own metres to a fraction of the picture. */
export const LEFT = place.arch[0] * UW, TOP = 1.30;
export { place, UW, UH };

const KEYS = [
  { at: -0.4, top: 0x060d1c, middle: 0x0e1c33, low: 0x1d3049, cloud: [0x8fa3c0, 0.24] },
  { at: -0.2, top: 0x14233f, middle: 0x3a4465, low: 0x9a6a6b, cloud: [0xa58ba0, 0.5] },
  { at: 0, top: 0x2f4c77, middle: 0x9a8093, low: 0xf7a061, cloud: [0xffb58e, 0.8] },
  { at: 0.22, top: 0x3e72ac, middle: 0x93b0cb, low: 0xfbd9a6, cloud: [0xffe9cf, 0.9] },
  { at: 0.55, top: 0x2f74be, middle: 0x6ca8dc, low: 0xc9e1f0, cloud: [0xffffff, 0.95] },
  { at: 1, top: 0x2469b8, middle: 0x5b9fdc, low: 0xbcdcf2, cloud: [0xffffff, 1] },
];
const rgb = (hex) => [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function look(light) {
  const at = Math.min(1, Math.max(-0.4, light));
  let i = 1;
  while (at > KEYS[i].at) i++;
  const a = KEYS[i - 1], b = KEYS[i], t = (at - a.at) / (b.at - a.at);
  return {
    top: mix(rgb(a.top), rgb(b.top), t), middle: mix(rgb(a.middle), rgb(b.middle), t), low: mix(rgb(a.low), rgb(b.low), t),
    cloud: mix([...rgb(a.cloud[0]), a.cloud[1]], [...rgb(b.cloud[0]), b.cloud[1]], t),
    dark: Math.min(1, Math.max(0, (-light - 0.06) / 0.3)),
    ember: Math.min(1, Math.max(0, 1 - Math.abs(light - 0.02) / 0.34)),
  };
}

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const f = (v) => v.toFixed(5);
const FRAGMENT = `
precision highp float;
uniform vec2 size,shift; uniform vec4 view,sun; uniform float time,dark,ember,day,high,fade,lit,fire,intro,px,calm;
uniform vec3 top,middle,low; uniform vec4 cloud;
uniform sampler2D roomA,roomB,gardenA,gardenB,lamp,clouds;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
vec3 drift(vec3 c,vec2 q,float at,float tall,float speed,float strength){
  float v=(at-q.y)/tall; if(v<0.||v>1.)return c;
  vec4 k=texture2D(clouds,vec2(q.x/(tall*3.)+time*speed,v)); return mix(c,cloud.rgb*k.rgb,k.a*cloud.a*strength);
}
// q is measured on the wall: x from the middle of the arch, y up from the sill
vec3 heaven(vec2 q){
  float y=clamp((1.2-q.y)/.8,0.,1.);
  vec3 c=y<.55?mix(top,middle,y/.55):mix(middle,low,(y-.55)/.45);
  if(dark>0.){
    vec2 g=q*34.,cell=floor(g); float r=hash(cell);
    if(r>.42){vec2 o=vec2(hash(cell+3.1),hash(cell+7.7))*.8+.1; float b=pow(hash(cell+1.7),2.5),d=length(g-cell-o)/34.;
      c+=mix(vec3(.86,.91,1.),vec3(1.,.95,.86),step(.76,r))*smoothstep((1.+1.3*b)*px,0.,d)*(.75+.25*sin(time*(1.+3.*r)+r*90.))*(.35+.65*b)*dark*(1.-y*.6);}
  }
  c=mix(c,vec3(1.,.72,.45),ember*.75*pow(max(0.,1.-length((q-vec2(sun.x,.42))/vec2(.9,.55))),1.6));
  float d=length(q-sun.xy),r=mix(.044,.038,high);
  vec3 glow=mix(vec3(1.,.6,.27),vec3(1.,.94,.75),high);
  c=mix(c,glow,day*.66*pow(max(0.,1.-d/(r*6.)),2.2));
  c=mix(c,mix(vec3(1.,.89,.63),vec3(1.,.98,.91),high),day*smoothstep(r+px,r-px,d));
  float n=length(q-sun.zw);
  c=mix(c,vec3(.87,.9,.96),dark*.5*pow(max(0.,1.-n/.21),2.4));
  c=mix(c,vec3(.95,.945,.9)*(.93+.07*noise(q*70.)),smoothstep(.02,.45,dark)*smoothstep(.037+px,.037-px,n));
  c=drift(c,q,1.22,.62,.0016,.75); c=drift(c,q,1.0,.40,.0032,.45);
  if(dark>.5){float turn=floor(time/11.),t=fract(time/11.)*11.;vec2 a=vec2(.52-.3*hash(vec2(turn,3.)),1.02-.2*hash(vec2(turn,5.))),w=normalize(vec2(-1.,-.5)),v=q-a-w*t*.75;
    float along=dot(v,w),off=abs(dot(v,vec2(-w.y,w.x)));c+=vec3(.9,.95,1.)*smoothstep(1.,.3,t)*smoothstep(1.6*px,0.,off)*smoothstep(-.14,0.,along)*step(along,0.)*dark;}
  if(day>.2){for(int i=0;i<5;i++){float k=float(i),t=fract(time/46.+.12)*46.,s=.011+.003*hash(vec2(k,2.));
    vec2 b=q-vec2(.75-t*.05-k*.043-.02*sin(k*2.),.90+.03*sin(t*.35+k*.4)-.025*abs(k-2.)); if(abs(b.x)<s*1.6&&abs(b.y)<s*1.4){
      float flap=.55*sin(time*(6.+.5*k)+k*1.7)+.15,x=abs(b.x)/s,h=b.y/s-flap*x*(1.5-x)+.1*x*x;
      c=mix(c,vec3(.12,.15,.19),.8*day*smoothstep(1.05,.9,x)*smoothstep(.10+px/s,.10-px/s,abs(h)*(.6+x*.7)));}}}
  return c;
}
void main(){
  vec2 at=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  vec2 u=(at-view.xy)/view.zw, q=vec2(u.x*${f(UW)}-${f(LEFT)},${f(TOP)}-u.y*${f(UH)});
  // The pierced lamp swings a little, and its stars with it
  vec2 hang=q-vec2(.805,1.5); float swing=calm*.012*sin(time*.9)*smoothstep(.75,.12,length((q-vec2(.805,1.02))*vec2(1.,.8)))*smoothstep(.60,.70,q.x);
  vec2 w=q+vec2(-hang.y,hang.x)*swing;
  // Air: the climber and the leaves' shadows move, the stone does not
  float out_=q.y>.52?length(q-vec2(0.,.52)):abs(q.x), near=length((q-vec2(.805,1.11))*vec2(1.,.45));
  float airy=calm*smoothstep(.62,.72,out_)*smoothstep(.02,.16,q.y)*smoothstep(.10,.24,near);
  vec2 wind=vec2(sin(time*.8+q.y*5.+q.x*3.)+.6*sin(time*1.7+q.x*9.),.5*sin(time*1.1+q.x*6.));
  w+=wind*airy*mix(.0016,.0060,smoothstep(.62,.95,q.x));
  vec2 v=clamp(vec2((w.x+${f(LEFT)})/${f(UW)},(${f(TOP)}-w.y)/${f(UH)}),0.,1.);
  vec4 room=fade>0.?mix(texture2D(roomA,v),texture2D(roomB,v),fade):texture2D(roomA,v);
  vec3 c=room.rgb;
  if(room.a<.996){
    vec2 far=q+shift;
    vec3 s=heaven(q+shift*1.5);
    vec2 g=vec2((far.x+${f(LEFT)})/${f(UW)},(${f(TOP)}-far.y)/${f(UH)}); g.x+=calm*.0007*(sin(time*1.1+g.y*60.)+sin(time*.7+g.x*70.))*smoothstep(.25,.6,far.y);
    g=(g-vec2(${f(place.garden[0])},${f(place.garden[1])}))/vec2(${f(place.garden[2] - place.garden[0])},${f(place.garden[3] - place.garden[1])});
    vec4 e=fade>0.?mix(texture2D(gardenA,g),texture2D(gardenB,g),fade):texture2D(gardenA,g); s=s*(1.-e.a)+e.rgb;
    c=c+s*(1.-room.a);
  }
  // Steam above the tea
  vec2 t=(q-vec2(.325,.165))/vec2(.055,.24);
  if(t.y>0.&&t.y<1.&&abs(t.x)<1.4){float bend=(noise(vec2(t.y*2.6-time*.38,3.))-.5)*1.5*t.y,a=noise(vec2((t.x+bend)*2.4,t.y*3.2-time*.55))*noise(vec2((t.x+bend)*5.,t.y*5.-time*.8)+9.);
    c+=vec3(1.,.96,.9)*.42*a*smoothstep(.75,.0,abs(t.x+bend)/(.35+.65*t.y))*smoothstep(0.,.12,t.y)*pow(1.-t.y,1.4)*(.55+.45*max(day,lit));}
  // Lamplight; the candle breathes, the hanging lamp burns still
  float candle=.90+.10*noise(vec2(time*3.1,1.))+.05*sin(time*13.)*noise(vec2(time*2.,7.));
  float beat=mix(1.,mix(1.,candle,calm),smoothstep(.5,.1,length(q-vec2(.42,.2))));
  vec3 l=texture2D(lamp,v).rgb*lit*beat; c=1.-(1.-c)*(1.-l);
  // Dust in the sunlight
  if(day>.3){vec2 g=q*7.+vec2(time*.05,sin(time*.11)*.6-time*.035),cell=floor(g);float r=hash(cell);if(r>.62&&q.x>.6){vec2 o=.2+.6*vec2(hash(cell+4.),hash(cell+8.));
    c+=vec3(1.,.95,.82)*.34*day*fire*smoothstep(.022*r,0.,length(g-cell-o))*(.5+.5*sin(time*.8+r*50.));}}
  c*=intro; gl_FragColor=vec4(c+(hash(at+fract(time))-.5)/255.,1.);
}`;

export function Scene(canvas, small) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(shader)); return null; }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const places = {}, at = (name) => (places[name] ??= gl.getUniformLocation(program, name));
  ['roomA', 'roomB', 'gardenA', 'gardenB', 'lamp', 'clouds'].forEach((n, i) => gl.uniform1i(at(n), i));

  const pictures = {};
  // Unpacked away from the page, so that a picture arriving never stops a scroll.
  const unpack = async (url) => {
    const bitmap = await createImageBitmap(await (await fetch(url)).blob(), { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    bitmap.close();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  };
  const load = (name, repeat) => pictures[name] ??= repeat ? draw(name, repeat) : unpack(`/hadi/${name}${small ? '-m' : ''}.webp`)
    .then((tex) => { pictures[name].tex = tex; scene.onload?.(); }, () => (pictures[name] = draw(name, repeat)));
  const draw = (name, repeat) => new Promise((done) => {
    const image = new Image();
    image.decoding = 'async';
    image.onerror = () => { delete pictures[name]; done(); };
    image.onload = async () => {
      await image.decode?.().catch(() => {});
      let source = image;
      if (repeat) { source = Object.assign(document.createElement('canvas'), { width: 2048, height: 512 }); source.getContext('2d').drawImage(image, 0, 0, 2048, 512); }
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !repeat);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      pictures[name].tex = tex; scene.onload?.(); done();
    };
    image.src = `/hadi/${name}${repeat ? '' : small ? '-m' : ''}.webp`;
  });
  const hour = (h) => Promise.all([load(`room-${h}`), load(`garden-${h}`)]);
  const has = (h) => pictures[`room-${h}`]?.tex && pictures[`garden-${h}`]?.tex;

  const scene = {
    /** The hour being looked at first, then the lamp, then the rest of the day. */
    async start(first) {
      await Promise.all([hour(HOURS[first]), load('lamp'), load('clouds', true)]);
      scene.ready = true; scene.onload?.();
      for (const h of HOURS) await hour(h);
    },
    ready: false,
    /** Dots drawn for one of the page's; the pictures hold no more than this on a phone. */
    fine: Math.min(devicePixelRatio, small ? 1.5 : 1.75),
    draw({ p, light, sun, moon, view, time, shift, lit, intro, calm }) {
      const ratio = scene.fine, w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
      if (!w || !h || !scene.ready) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      const i = Math.min(HOURS.length - 2, Math.floor(p)); let a = HOURS[i], b = HOURS[i + 1], fade = p - i;
      if (!has(a) || !has(b)) { const one = [fade < 0.5 ? a : b, a, b, ...HOURS].find(has); a = b = one; fade = 0; }
      [`room-${a}`, `room-${b}`, `garden-${a}`, `garden-${b}`, 'lamp', 'clouds'].forEach((n, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, pictures[n]?.tex ?? null); });
      const now = look(light);
      for (const name of ['top', 'middle', 'low']) gl.uniform3fv(at(name), now[name]);
      gl.uniform4fv(at('cloud'), now.cloud);
      gl.uniform2f(at('size'), w, h); gl.uniform2f(at('shift'), ...shift);
      gl.uniform4f(at('view'), ...view.map((v) => v * ratio)); gl.uniform4f(at('sun'), ...sun, ...moon);
      const day = Math.min(1, Math.max(0, (light + 0.16) / 0.12));
      for (const [name, value] of Object.entries({
        time, intro, lit, calm: calm ? 0 : 1, fade, px: UW / (view[2] * ratio), dark: now.dark, ember: now.ember, day,
        fire: Math.min(1, Math.max(0, (light - 0.1) / 0.2)), high: Math.sqrt(Math.min(1, Math.max(0, light))),
      })) gl.uniform1f(at(name), value);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
  return scene;
}
