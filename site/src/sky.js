// The app's sky, drawn by the graphics card: gradient, stars, sun or moon,
// drifting clouds, and the village photo relit for the hour.
// Colours and light levels are the same as lib/features/sky_look.dart.
export const Scene = (() => {
  const KEYS = [
    { at: -0.4, top: 0x060d1c, middle: 0x0e1c33, low: 0x1d3049, cloud: [0x8fa3c0, 0.24], land: [0.13, 0.18, 0.29, 0.45] },
    { at: -0.2, top: 0x14233f, middle: 0x3a4465, low: 0x9a6a6b, cloud: [0xa58ba0, 0.5], land: [0.26, 0.27, 0.37, 0.6] },
    { at: 0, top: 0x2f4c77, middle: 0x9a8093, low: 0xf7a061, cloud: [0xffb58e, 0.8], land: [0.72, 0.52, 0.46, 0.85] },
    { at: 0.22, top: 0x3e72ac, middle: 0x93b0cb, low: 0xfbd9a6, cloud: [0xffe9cf, 0.9], land: [1.06, 0.9, 0.72, 1] },
    { at: 0.55, top: 0x2f74be, middle: 0x6ca8dc, low: 0xc9e1f0, cloud: [0xffffff, 0.95], land: [1.02, 1, 0.95, 1] },
    { at: 1, top: 0x2469b8, middle: 0x5b9fdc, low: 0xbcdcf2, cloud: [0xffffff, 1], land: [1.03, 1.03, 1, 1.04] },
  ];
  const rgb = (hex) => [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  function look(light) {
    const at = Math.min(1, Math.max(-0.4, light));
    let i = 1;
    while (at > KEYS[i].at) i++;
    const a = KEYS[i - 1], b = KEYS[i], t = (at - a.at) / (b.at - a.at);
    return {
      top: mix(rgb(a.top), rgb(b.top), t),
      middle: mix(rgb(a.middle), rgb(b.middle), t),
      low: mix(rgb(a.low), rgb(b.low), t),
      cloud: mix([...rgb(a.cloud[0]), a.cloud[1]], [...rgb(b.cloud[0]), b.cloud[1]], t),
      land: mix(a.land, b.land, t),
      dark: Math.min(1, Math.max(0, (-light - 0.06) / 0.3)),
      ember: Math.min(1, Math.max(0, 1 - Math.abs(light - 0.02) / 0.34)),
    };
  }

  const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FRAGMENT = `
precision highp float;
uniform vec2 size,sun,moon,shift; uniform float time,horizon,scale,dark,ember,day,high,ready,intro;
uniform vec3 top,middle,low; uniform vec4 cloud,land,photo;
uniform sampler2D village,clouds;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec4 drift(vec2 at,float y,float tall,float speed,float strength){
  float v=(at.y-y)/tall; if(v<0.||v>1.)return vec4(0.);
  vec4 c=texture2D(clouds,vec2((at.x)/(tall*3.)+time*speed,v));
  return vec4(cloud.rgb*c.rgb,c.a*cloud.a*strength);
}
void main(){
  vec2 at=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  float y=at.y/size.y, m=horizon*.55;
  vec3 c=y<m?mix(top,middle,y/m):mix(middle,low,clamp((y-m)/(horizon+.03-m),0.,1.));
  // Stars
  if(dark>0.&&y<horizon){
    vec2 g=at/(scale*26.),cell=floor(g); float r=hash(cell);
    if(r>.52){vec2 o=vec2(hash(cell+3.1),hash(cell+7.7))*.8+.1;
      float bright=pow(hash(cell+1.7),3.);
      float d=length(g-cell-o)*26.;
      float blink=.8+.2*sin(time*(1.+3.*r)+r*90.);
      c+=mix(vec3(.86,.91,1.),vec3(1.,.95,.86),step(.76,r))*smoothstep(.55+1.*bright,0.,d)*blink*(.3+.7*bright)*dark*(1.-y/horizon*.75)*intro;}
  }
  // Warm light where the sun meets the ground
  vec2 e=(at-vec2(sun.x,horizon*size.y))/vec2(size.x*.6,size.y*.5); float el=length(e);
  c=mix(c,vec3(1.,.72,.45),ember*.7*pow(max(0.,1.-el),1.7));
  // Sun and moon
  float r=scale*mix(30.,25.,high), d=length(at-sun), n=length(at-moon);
  vec3 glow=mix(vec3(1.,.6,.27),vec3(1.,.94,.75),high);
  c=mix(c,glow,day*.62*pow(max(0.,1.-d/(r*4.8)),2.2));
  c=mix(c,mix(vec3(1.,.89,.63),vec3(1.,.98,.91),high),day*smoothstep(r+1.2*scale,r-1.2*scale,d));
  float mr=scale*25.;
  c=mix(c,vec3(.87,.9,.96),dark*.45*pow(max(0.,1.-n/(mr*5.)),2.4)*intro);
  c=mix(c,vec3(.95,.945,.9),smoothstep(.02,.45,dark)*smoothstep(mr+1.2*scale,mr-1.2*scale,n)*intro);
  // Clouds
  vec4 k=drift(at+shift*.4,-.06*size.y,.62*size.y,.0022,.75); c=mix(c,k.rgb,k.a);
  k=drift(at+shift*.7,.16*size.y,.38*size.y,.0044,.45); c=mix(c,k.rgb,k.a);
  // Village
  vec2 u=(at+shift-photo.xy)/photo.zw;
  if(ready>0.&&u.y>0.&&u.y<1.){
    vec4 v=texture2D(village,vec2(u.x,u.y));
    vec3 w=v.rgb; float grey=dot(w,vec3(.2126,.7152,.0722));
    w=mix(vec3(grey),w,land.a)*land.rgb;
    c=mix(c,w,v.a);
    if(dark>0.){
      float a=photo.z/photo.w;
#define LAMP(X,Y,W,H) {vec2 q=u-vec2(X,Y);float l=length(q*vec2(a,1.))/(H*2.6);float f=.93+.07*sin(time*2.3+X*40.);\
c+=vec3(1.,.7,.35)*.42*dark*f*pow(max(0.,1.-l),2.);vec2 b=abs(q)/vec2(W*.5,H*.5);\
c=mix(c,vec3(1.,.8,.49),.92*dark*f*smoothstep(1.08,.92,max(b.x,b.y)));}
      LAMP(.2235,.553,.0165,.036) LAMP(.4985,.531,.0125,.03) LAMP(.5815,.529,.0135,.028)
      LAMP(.5115,.648,.0125,.028) LAMP(.797,.654,.0125,.028) LAMP(.9305,.575,.0105,.022)
    }
  }
  // Now and then, at night, one star falls
  if(dark>.5&&y<horizon){float turn=floor(time/9.),t=fract(time/9.)*9.;vec2 a0=vec2(.25+.5*hash(vec2(turn,3.)),.08+.18*hash(vec2(turn,5.)))*size,dir=normalize(vec2(-1.,.42));
    vec2 q=at-a0-dir*t*size.y*.75;float along=dot(q,dir),off=abs(dot(q,vec2(-dir.y,dir.x)));
    c+=vec3(.9,.95,1.)*step(t,.9)*smoothstep(.9,.3,t)*smoothstep(1.6*scale,0.,off)*smoothstep(-130.*scale,0.,along)*step(along,0.)*dark*intro;}
  c*=mix(.0,1.,intro)*(1.-.45*smoothstep(.78,1.,y));
  gl_FragColor=vec4(c+(hash(at)-.5)/255.,1.);
}`;

  return function start(canvas) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(shader));
        return null;
      }
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const places = {};
    const at = (name) => (places[name] ??= gl.getUniformLocation(program, name));

    let aspect = 596 / 334, loaded = 0;
    const texture = (unit, src, wrap) => {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      const image = new Image();
      image.onload = () => {
        // WebGL 1 repeats only power-of-two pictures; the clouds are drawn onto one.
        let source = image;
        if (wrap) {
          source = Object.assign(document.createElement('canvas'), { width: 2048, height: 512 });
          source.getContext('2d').drawImage(image, 0, 0, 2048, 512);
        } else {
          aspect = image.width / image.height;
        }
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        loaded++;
        scene.onload?.();
      };
      image.src = src;
    };
    texture(0, '/hadi/village.webp', false);
    texture(1, '/hadi/clouds.webp', true);

    const scene = {
      get ready() { return loaded === 2; },
      draw({ light, sun, moon, horizon, time, shift, intro }) {
        const ratio = Math.min(devicePixelRatio, 1.6);
        const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
        if (!w || !h) return;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        const now = look(light);
        // Wide enough for the screen, tall enough for its foot, with room to sway.
        const wide = Math.max(w * 1.03, (h * (1 - horizon) * 1.03) / (1 - 0.385) * aspect), tall = wide / aspect;
        for (const name of ['top', 'middle', 'low']) gl.uniform3fv(at(name), now[name]);
        gl.uniform4fv(at('cloud'), now.cloud);
        gl.uniform4fv(at('land'), now.land);
        gl.uniform4f(at('photo'), (w - wide) / 2, h * horizon - tall * 0.385, wide, tall);
        gl.uniform2f(at('size'), w, h);
        gl.uniform2f(at('sun'), sun[0] * w, sun[1] * h);
        gl.uniform2f(at('moon'), moon[0] * w, moon[1] * h);
        gl.uniform2f(at('shift'), shift[0] * ratio, shift[1] * ratio);
        for (const [name, value] of Object.entries({
          time, horizon, intro,
          scale: ratio, dark: now.dark, ember: now.ember,
          day: Math.min(1, Math.max(0, (light + 0.16) / 0.12)),
          high: Math.sqrt(Math.min(1, Math.max(0, light))),
          ready: scene.ready ? 1 : 0,
        })) gl.uniform1f(at(name), value);
        gl.uniform1i(at('village'), 0);
        gl.uniform1i(at('clouds'), 1);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
    return scene;
  };
})();
