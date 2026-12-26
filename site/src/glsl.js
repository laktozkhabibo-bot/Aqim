// What every material of the river shares: the sky, the light of the hour, and
// the haze between things and the eye.
export const COMMON = /* glsl */ `
precision highp float;
uniform sampler2D skyA, skyB, envA, envB, wave;
uniform float blend, time, flip, fogDense, hush;
uniform vec3 eye, sunDir, sunCol, discCol;
uniform vec4 disc; // where the sun or moon stands, and its size
const float PI = 3.14159265;

vec2 sphere(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, 1. - acos(clamp(d.y, -1., 1.)) / PI); }
vec3 around(vec3 d, float lod) {
  vec2 p = sphere(d);
  return mix(textureLod(envA, p, lod).rgb, textureLod(envB, p, lod).rgb, blend);
}
float fromDisc(vec3 d) { return acos(clamp(dot(d, disc.xyz), -1., 1.)) / disc.w; }
vec3 discGlow(vec3 d) {
  if (disc.w <= 0.) return vec3(0.);
  float a = fromDisc(d);
  return discCol * (.17 * exp(-a * .8) + .07 * exp(-a * .25));
}
vec3 heaven(vec3 d) {
  float lon = atan(d.x, -d.z) * 180. / PI, up = asin(clamp(d.y, -1., 1.)) * 180. / PI;
  vec2 p = vec2((lon + 100.) / 200., (up + 2.) / 68.);
  vec3 c = mix(texture(skyA, p).rgb, texture(skyB, p).rgb, blend);
  float past = max(smoothstep(92., 99., abs(lon)), smoothstep(60., 66., up));
  if (past > 0.) c = mix(c, around(d, 0.), past);
  if (disc.w > 0.) { // a soft disc: whole, without rays
    float a = fromDisc(d), on = max(discCol.r, .001);
    c = mix(c + discGlow(d), discCol / on * (1.12 - .16 * a * a) + vec3(.10, .12, .10), smoothstep(1.05, .93, a) * min(on, 1.));
  }
  return c;
}
vec3 mistColor(vec3 d) {
  vec3 f = around(normalize(vec3(d.x, .05, d.z)), 3.5);
  return f + discGlow(normalize(vec3(d.x, max(d.y, .01), d.z))) * .55;
}
vec3 haze(vec3 c, vec3 p) {
  vec3 v = p - vec3(eye.x, eye.y * flip, eye.z);
  float far = length(v);
  float a = 1. - exp(-far * fogDense * (.22 + .78 * exp(-max(p.y, 0.) * .06)));
  return mix(c, mistColor(v / far), a);
}
// Light that the moving water throws on whatever stands over it.
float caustic(vec2 p, float t) {
  vec2 q = mod(p * 6.2831, 6.2831) - 250., i = q;
  float c = 1.;
  for (int n = 0; n < 4; n++) {
    float s = t * (1. - 3.5 / float(n + 1));
    i = q + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x));
    c += 1. / length(vec2(q.x / (sin(i.x + s) / .005), q.y / (cos(i.y + s) / .005)));
  }
  c = 1.17 - pow(c / 4., 1.4);
  return pow(abs(c), 8.);
}
`;

export const VERT = /* glsl */ `
precision highp float;
uniform float flip;
varying vec3 vP, vN; varying vec2 vUv;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.);
  vP = vec3(p.x, p.y * flip, p.z);
  vN = mat3(modelMatrix) * normal; vN.y *= flip;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;
