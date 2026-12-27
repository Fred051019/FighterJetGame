// Everything that is drawn: sky, sea, terrain, clouds, aircraft, particles, tracers.
import * as THREE from 'three';
import * as A from './assets.js';
import { PLA_GUNS, PLA_PLACES } from './plaguns.js';
import { LOADS } from './sim.js';

export const SUN = new THREE.Vector3(.55, .62, .56).normalize();
export const HAZE = new THREE.Color(.56, .69, .82), HAZE_D = 2.1e-5;
export const QUALITY = {
  low: { ratio: 1, N: 40, clouds: 26, shadow: 0, puffs: 1000, plume: 10, aa: false },
  medium: { ratio: 1.5, N: 56, clouds: 44, shadow: 1024, puffs: 1800, plume: 14, aa: true },
  high: { ratio: 2, N: 64, clouds: 64, shadow: 2048, puffs: 2600, plume: 20, aa: true },
};
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const COMMON = /* glsl */`
uniform vec3 uSun, uHaze; uniform float uTime, uHazeD;
vec3 sky(vec3 d) {
  float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(uHaze, vec3(.115, .27, .56), 1. - exp(-h * 4.2));
  c = mix(c, vec3(.055, .15, .40), smoothstep(.35, 1., h));
  return c + vec3(1., .86, .62) * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
}
float haze(float dist) { float f = dist * uHazeD; return exp(-f * f); }
`;
const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';

export class World {
  constructor(canvas, quality) {
    this.q = QUALITY[quality]; this.canvas = canvas;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: this.q.aa, powerPreference: 'high-performance' }); r.localClippingEnabled = true;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
    r.shadowMap.enabled = !!this.q.shadow; r.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2(HAZE, HAZE_D);
    this.cam = new THREE.PerspectiveCamera(62, 2, 1, 110000);
    this.uni = { uSun: { value: SUN }, uHaze: { value: HAZE }, uHazeD: { value: HAZE_D }, uTime: { value: 0 } };
    this.sun = new THREE.DirectionalLight(0xfff1dc, 3.3); this.sun.position.copy(SUN); this.scene.add(this.sun, this.sun.target);
    this.scene.add(new THREE.HemisphereLight(0xbcd4ee, 0x5a5a48, .55));
    if (this.q.shadow) {
      const c = this.sun.shadow; this.sun.castShadow = true; c.mapSize.set(this.q.shadow, this.q.shadow); c.bias = -.0006; c.normalBias = .04;
      Object.assign(c.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 260 }); c.camera.updateProjectionMatrix();
    }
    this.scale = 1; this._sky(); this.resize();
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h;
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, this.q.ratio) * this.scale); this.r.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  // lower the resolution when the phone cannot keep up
  adapt(dt) {
    this.slow = (this.slow ?? 1 / 60) * .98 + dt * .02; this.hold = (this.hold ?? 4) - dt;
    if (this.hold < 0) {
      if (this.slow > 1 / 38 && this.scale > .55) { this.scale -= .12; this.hold = 3; this.resize(); }
      else if (this.slow < 1 / 57 && this.scale < 1) { this.scale = Math.min(1, this.scale + .06); this.hold = 10; this.resize(); }
    }
  }
  _sky() {
    const g = new THREE.IcosahedronGeometry(1, 4);
    const m = new THREE.ShaderMaterial({ uniforms: this.uni, side: THREE.BackSide, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position * 50., 1.); }',
      fragmentShader: COMMON + `varying vec3 d;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d), c = sky(v);
          if (v.y > .02) { vec2 p = v.xz / (v.y + .12) * vec2(1.6, .7); float n = n2(p*2.) * .5 + n2(p * 5.) * .3 + n2(p * 13.) * .2; c = mix(c, vec3(.92,.95,1.), smoothstep(.52, .85, n) * .38 * smoothstep(.02, .25, v.y)); }
          c += vec3(1., .93, .8) * smoothstep(.99985, .99993, dot(v, uSun)) * 14.;
          gl_FragColor = vec4(c, 1.); ${OUT} }` });
    this.dome = new THREE.Mesh(g, m); this.dome.frustumCulled = false; this.dome.renderOrder = -10; this.scene.add(this.dome);
    const s = new THREE.Scene(), e = this.dome.clone(); s.add(e);
    const low = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2).translate(0, -4, 0), new THREE.MeshBasicMaterial({ color: 0x46503f })); s.add(low);
    const pm = new THREE.PMREMGenerator(this.r), tm = this.r.toneMapping; this.r.toneMapping = THREE.NoToneMapping;
    this.scene.environment = pm.fromScene(s, 0, .1, 100).texture; this.scene.environmentIntensity = .75; this.r.toneMapping = tm; pm.dispose();
  }

  async loadTerrain() {
    if (this.land) return;
    const t = await A.terrain(), n = t.n; this.land = t;
    const half = new Uint16Array(n * n), nor = new Uint8Array(n * n * 4), H = t.H, m = n - 1;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = j * n + i; half[k] = THREE.DataUtils.toHalfFloat(H[k]);
      const dx = (H[j * n + (i + 1 & m)] - H[j * n + (i - 1 & m)]) / (2 * t.step), dz = (H[(j + 1 & m) * n + i] - H[(j - 1 & m) * n + i]) / (2 * t.step);
      const e = q => Math.round((Math.sign(q) * Math.sqrt(Math.min(1, Math.abs(q) / 4)) * .5 + .5) * 255);
      nor[k * 4] = e(-dx); nor[k * 4 + 1] = e(dz); nor[k * 4 + 3] = 255;
    }
    const tex = (d, f, ty, mip) => { const q = new THREE.DataTexture(d, n, n, f, ty); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.magFilter = THREE.LinearFilter; q.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; q.generateMipmaps = mip; q.needsUpdate = true; return q; };
    this.uni.uH = { value: tex(half, THREE.RedFormat, THREE.HalfFloatType, false) }; this.uni.uN = { value: tex(nor, THREE.RGBAFormat, THREE.UnsignedByteType, true) };
    this.uni.uMask = { value: await A.texture('mask.jpg', false) }; this.uni.uDet = { value: await A.texture('detail.png', false) };
    this.uni.uOcean = { value: 0 }; this.uni.uWake = { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) };
    this._ground();
  }
  height(x, z) {
    if (this.ocean) return 0;
    const t = this.land, m = t.n - 1, u = x / t.step + 512, v = -z / t.step + 512, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, H = t.H, n = t.n;
    const g = (p, q) => H[(q & m) * n + (p & m)];
    return Math.max(0, (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b);
  }
  _ground() {
    const N = this.q.N, mat = new THREE.ShaderMaterial({ uniforms: this.uni, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4,
      vertexShader: `uniform sampler2D uH; uniform float uOcean; varying vec3 w; varying float raw;
        void main(){
          float s = length(modelMatrix[0].xyz); vec2 g = position.xz;
          float a = smoothstep(.80, .97, max(abs(g.x), abs(g.y)) / ${N}.);
          g -= (g - 2. * floor(g * .5 + .001)) * a;                       // slide odd points onto the coarser ring
          vec2 p = g * s + modelMatrix[3].xz;
          raw = uOcean > .5 ? -60. : textureLod(uH, (vec2(p.x, -p.y) / 48. + 512.5) / 1024., 0.).r;
          w = vec3(p.x, max(raw, 0.), p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
      fragmentShader: COMMON + `uniform sampler2D uH, uN, uMask, uDet; uniform float uOcean; uniform vec4 uWake[4]; varying vec3 w; varying float raw;
        void main(){
          vec3 rel = w - cameraPosition; float dist = length(rel); vec3 e = -rel / dist;
          vec2 mp = vec2(w.x, -w.z), uv = (mp / 48. + 512.5) / 1024.;
          float h = uOcean > .5 ? -60. : texture2D(uH, uv).r;
          vec3 c = vec3(0.); float wet = 1. - smoothstep(-.3, .3, h);
          vec4 d2 = texture2D(uDet, mp.yx / 260.), d3 = texture2D(uDet, mp / 1536.);
          float nMid = d2.b + d3.b - 1.;
          if (wet < 1.) {
            vec2 q = texture2D(uN, uv).rg * 2. - 1.; q *= abs(q) * 4.; vec3 n = normalize(vec3(q.x, 1., q.y));
            vec3 mk = texture2D(uMask, uv).rgb; vec4 d1 = texture2D(uDet, mp / 26.);
            float nBig = texture2D(uDet, mp.yx / 9000.).b * 2. - 1. + (d3.r - .5) * .6, slope = 1. - n.y;
            float rock = smoothstep(.13, .27, slope + nMid * .07), alpine = smoothstep(560., 1050., h + nBig * 300.);
            float snow = smoothstep(980., 1450., h + nBig * 420. + nMid * 220.) * (1. - smoothstep(.3, .52, slope + nMid * .08));
            float base = 1. - smoothstep(.62, .95, length(w.xz / vec2(1050., 2300.)));
            float forest = smoothstep(0., .14, nBig * .8 + nMid * .42 + smoothstep(60., 260., h) * .3 + mk.r * .25 - .2) * (1. - alpine) * (1. - base);
            vec3 grass = mix(vec3(.062, .105, .03), vec3(.15, .152, .062), clamp(.5 + nBig * .9 + nMid * .5, 0., 1.));
            vec2 fp = mat2(.94, -.34, .34, .94) * (mp + d3.rg * 260.), cell = floor(fp / vec2(210., 330.)), ic = fract(fp / vec2(210., 330.));
            float hs = fract(sin(dot(mod(cell, 517.), vec2(12.9898, 78.233))) * 43758.5);
            vec3 crop = hs < .25 ? vec3(.2, .165, .075) : hs < .5 ? vec3(.085, .125, .035) : hs < .72 ? vec3(.125, .14, .052) : hs < .88 ? vec3(.155, .115, .07) : vec3(.05, .085, .028);
            crop = mix(crop, vec3(.032, .055, .018), smoothstep(.03, .01, min(min(ic.x, 1. - ic.x), min(ic.y, 1. - ic.y) * 1.6)) * .85);
            float farm = (1. - smoothstep(.012, .05, slope)) * (1. - alpine) * smoothstep(.02, .14, .1 - nBig * .5) * (1. - base) * smoothstep(5., 14., h);
            grass = mix(grass, crop, farm); grass = mix(grass, vec3(.098, .122, .044) * (.92 + .1 * mix(.5, step(.5, fract(mp.x / 22.)), 1. - smoothstep(500., 1800., dist))), base * .85);
            c = mix(grass, mix(vec3(.018, .036, .013), vec3(.042, .064, .02), d2.b), forest);
            c = mix(c, vec3(.165, .15, .108), alpine * .8);
            c = mix(c, mix(vec3(.12, .112, .104), vec3(.34, .32, .295), clamp(.45 + nMid * .8, 0., 1.)) * (.78 + .44 * texture2D(uDet, vec2((h + d3.b * 30.) / 130., .37)).b), rock);
            c = mix(c, vec3(.44, .37, .26), (1. - smoothstep(1.5, 6.5, h + nMid * 3.5)) * (1. - rock));
            c *= .7 + .6 * mix(.5, d1.b, .8 * (1. - smoothstep(600., 2500., dist) * .7));
            c = mix(c, vec3(.8, .84, .9), snow);
            vec2 g = (d1.rg - .498) * .45 + (d2.rg - .498) * mix(.3, 1.2, max(rock, forest * .8)) + (d3.rg - .498) * mix(.12, .9, max(rock, alpine * .7));
            n = normalize(n + vec3(g.x, 0., -g.y) * (1. - .55 * snow) * (1. - .8 * base));
            float ao = clamp(mk.b * 1.35, .35, 1.) * mix(1., .72, forest);
            c *= vec3(1., .93, .82) * 3.1 * max(dot(n, uSun), 0.) + mix(vec3(.16, .15, .11), vec3(.40, .54, .76), n.y * .5 + .5) * ao * 1.05;
          }
          if (wet > 0.) {
            float t = uTime, near = 1. - smoothstep(300., 2600., dist);
            vec2 r = (texture2D(uDet, mp / 96. + t * .012).rg + texture2D(uDet, mp.yx / 384. - t * .006).rg - .996) * mix(.05, .12, near) + (texture2D(uDet, mp / 17. - t * .05).rg - .498) * .10 * near + (d3.rg - .498) * .05;
            vec3 n = normalize(vec3(r.x, 1., r.y)); n = normalize(n + e * max(0., -dot(n, e) + .02));
            float F = .02 + .98 * pow(1. - max(dot(n, e), .02), 5.); F *= 1. - .35 * smoothstep(2000., 20000., dist);
            vec3 deep = uOcean > .5 ? vec3(.004, .026, .055) : mix(vec3(.03, .13, .125), vec3(.004, .028, .05), smoothstep(0., 26., -h));
            vec3 rf = reflect(-e, n); rf.y = abs(rf.y) + .01; vec3 hv = normalize(uSun + e);
            float sp = pow(max(dot(n, hv), 0.), mix(420., 60., smoothstep(200., 9000., dist))) * mix(7., 1.6, smoothstep(200., 9000., dist));
            float f2 = texture2D(uDet, mp / 48. + t * .01).b * texture2D(uDet, mp.yx / 24. - t * .014).b, foam = uOcean > .5 ? smoothstep(.42, .60, f2) * .14 * (1. - smoothstep(200., 1100., dist)) : smoothstep(-4., -.2, h + sin(t * .7 + d2.b * 9.)) * smoothstep(.18, .4, f2);
            for (int i = 0; i < 4; i++) if (uWake[i].w > 0.) {
              vec2 d = w.xz - uWake[i].xy, f = vec2(sin(uWake[i].z), -cos(uWake[i].z)); float L = uWake[i].w, a = -dot(d, f) + L * .5, s = abs(d.x * f.y - d.y * f.x);
              float tb = exp(-pow(s / (L * .1 + max(a - L, 0.) * .03), 2.)) * smoothstep(L * .8, L, a) * exp(-max(a - L, 0.) / (L * 5.));
              float sd = exp(-pow((s - L * .06 - a * .16) / (1.5 + a * .03), 2.)) * smoothstep(0., L * .1, a) * exp(-a / (L * 1.6));
              foam += (tb * 1.1 + sd) * smoothstep(.1, .36, f2 + .1); }
            vec3 body = deep * 2.4 * mix(1., 1.4, F);
            vec3 wa = mix(body, sky(normalize(rf)) * .85, F) + vec3(1., .9, .72) * sp;
            c = mix(c, mix(wa, vec3(.75, .8, .84), clamp(foam, 0., 1.)), wet);
          }
          gl_FragColor = vec4(mix(uHaze, c, haze(dist)), 1.); ${OUT} }` });
    this.rings = [];
    const make = hole => {
      const P = [], I = [], id = new Map(), W = 2 * N + 1;
      const at = (i, j) => { const k = j * W + i; if (!id.has(k)) { id.set(k, P.length / 3); P.push(i - N, 0, j - N); } return id.get(k); };
      for (let j = 0; j < 2 * N; j++) for (let i = 0; i < 2 * N; i++) {
        if (hole && Math.min(i, j) > N / 2 && Math.max(i, j) < N * 1.5 - 2) continue;
        const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
        if ((i + j) & 1) I.push(a, c, b, b, c, d); else I.push(a, c, d, a, d, b);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g;
    };
    const g0 = make(false), g1 = make(true); this.ground = new THREE.Group(); this.scene.add(this.ground);
    for (let l = 0; l < 6; l++) { const o = new THREE.Mesh(l ? g1 : g0, mat); o.frustumCulled = false; o.matrixAutoUpdate = false; o.renderOrder = 5 + l; this.rings.push(o); this.ground.add(o); }
  }
  _moveGround() {
    const p = this.cam.position; let s = 48;
    for (const o of this.rings) {
      const g = 2 * s; o.matrix.makeScale(s, 1, s).setPosition(Math.round(p.x / g) * g, 0, Math.round(p.z / g) * g); o.matrixWorldNeedsUpdate = true; s *= 2;
    }
  }

  // ---------------------------------------------------------------- clouds
  clouds() {
    if (this.cl) return;
    const c = document.createElement('canvas'), n = c.width = c.height = 128, x = c.getContext('2d'); x.clearRect(0, 0, n, n);
    let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const lob = Array.from({ length: 7 }, () => [rnd() * 6.28, 12 + rnd() * 22, 10 + rnd() * 14]);
    for (let i = 0; i < 420; i++) { const b = lob[i % 7], a = rnd() * 6.28, d = Math.sqrt(rnd()) * b[2], r = 3 + rnd() * 13, X = 64 + Math.cos(b[0]) * b[1] + Math.cos(a) * d, Y = 64 + Math.sin(b[0]) * b[1] * .8 + Math.sin(a) * d, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }
    this.puffTex = new THREE.CanvasTexture(c);
    const K = this.q.clouds, M = 14; this.R = 26000; this.cData = [];
    for (let i = 0; i < K; i++) { const s = 350 + rnd() * 750; const L = []; for (let j = 0; j < M; j++) L.push([(rnd() - .5) * 2.4 * s, rnd() * rnd() * s * .8, (rnd() - .5) * 1.8 * s, s * (.35 + rnd() * .6), rnd()]); this.cData.push({ x: rnd() * 2 * this.R, z: rnd() * 2 * this.R, y: 1500 + rnd() * 900, L, d: 0 }); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.cAt = new THREE.InstancedBufferAttribute(new Float32Array(K * M * 4), 4); this.cBt = new THREE.InstancedBufferAttribute(new Float32Array(K * M * 2), 2); this.cAt.setUsage(THREE.DynamicDrawUsage); this.cBt.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('a', this.cAt); g.setAttribute('b', this.cBt);
    this.cl = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...this.uni, uT: { value: this.puffTex } }, transparent: true, depthWrite: false,
      vertexShader: 'attribute vec4 a; attribute vec2 b; varying vec2 u; varying vec2 k; varying vec3 w; void main(){ u = position.xy * .5 + .5; k = b; vec4 v = viewMatrix * vec4(a.xyz, 1.); float r = b.x * 6.28; vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; w = a.xyz; v.xy += q * a.w; gl_Position = projectionMatrix * v; }',
      fragmentShader: COMMON + `uniform sampler2D uT; varying vec2 u, k; varying vec3 w; void main(){ float d = length(w - cameraPosition), a = texture2D(uT, u).a; a = smoothstep(.02, 1., a) * .8 * smoothstep(150., 900., d) * (1. - smoothstep(20000., 25500., d)); if (a < .01) discard;
        vec3 c = mix(vec3(.50, .57, .68), vec3(1.06, 1.03, .98), smoothstep(-.1, .9, k.y)); gl_FragColor = vec4(mix(uHaze, c, haze(d)), a); ${OUT} }` }));
    this.cl.frustumCulled = false; this.cl.renderOrder = 30; this.scene.add(this.cl);
  }
  _clouds(dt) {
    this.cT = (this.cT ?? 0) - dt; if (this.cT > 0) return; this.cT = .25;
    const p = this.cam.position, R = this.R, w = (v, c) => c + (((v - c) % (2 * R) + 3 * R) % (2 * R)) - R; let k = 0;
    for (const c of this.cData) { c.X = w(c.x + this.uni.uTime.value * 6, p.x); c.Z = w(c.z, p.z); c.d = (c.X - p.x) ** 2 + (c.Z - p.z) ** 2 + (c.y - p.y) ** 2; }
    this.cData.sort((a, b) => b.d - a.d);
    for (const c of this.cData) for (const l of c.L) { this.cAt.setXYZW(k, c.X + l[0], c.y + l[1], c.Z + l[2], l[3]); this.cBt.setXY(k++, l[4], l[1] / l[3] + .35); }
    this.cAt.needsUpdate = this.cBt.needsUpdate = true;
  }

  // ---------------------------------------------------------------- particles, computed on the GPU from their birth data
  particles() {
    if (this.pp) return;
    const n = this.pn = this.q.puffs, g = new THREE.InstancedBufferGeometry(); this.pi = 0; this.pd = [n, 0];
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pa = ['a', 'b', 'c', 'e'].map(k => { const t = new THREE.InstancedBufferAttribute(new Float32Array(n * 4).fill(k === 'a' ? -1e6 : 0), 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, t); return t; });
    this.pp = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...this.uni, uT: { value: this.puffTex } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 a, b, c, e; uniform float uTime; varying vec2 u; varying vec4 k; varying float dd, far;   // a: pos, birth  b: velocity, life  c: colour, alpha  e: size0, size1, glow, drag
        void main(){ float t = uTime - a.w, f = t / max(b.w, .001); if (f < 0. || f > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 p = a.xyz + b.xyz * (e.w > 0. ? (1. - exp(-e.w * t)) / e.w : t); float s = mix(e.x, e.y, 1. - (1. - f) * (1. - f));
          float r = fract(a.x * .37 + a.w) * 6.28; vec4 v = viewMatrix * vec4(p, 1.); dd = -v.z / max(s, 1.); far = -v.z; v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy * s; gl_Position = projectionMatrix * v;
          u = position.xy * .5 + .5; float hot = e.z * pow(1. - f, 2.); k = vec4(c.rgb * (1. + hot * vec3(1.9, 1.15, .55)), c.a * (1. - f) * min(1., f * 12. + .35)); if (e.z > 0.) k.rgb = mix(vec3(.16), k.rgb, clamp(hot * 2.2, 0., 1.)); }`,
      fragmentShader: COMMON + `uniform sampler2D uT; varying vec2 u; varying vec4 k; varying float dd, far; void main(){ float a = smoothstep(.02, .9, texture2D(uT, u).a) * k.a * smoothstep(.7, 2.2, dd); if (a < .004) discard; gl_FragColor = vec4(mix(uHaze, k.rgb, haze(far)), 1.); ${OUT} gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - clamp(max(k.r - 1.6, 0.) * .5, 0., .9)); }` }));
    this.pp.frustumCulled = false; this.pp.renderOrder = 40; this.scene.add(this.pp);
    // glowing points and streaks: flares, bullets, lamps
    const m = 1000, h = new THREE.InstancedBufferGeometry(); this.sn = m; h.setAttribute('position', g.getAttribute('position')); h.setIndex([0, 1, 2, 0, 2, 3]);
    this.sa = ['a', 'b', 'c'].map(k => { const t = new THREE.InstancedBufferAttribute(new Float32Array(m * 4), 4); t.setUsage(THREE.DynamicDrawUsage); h.setAttribute(k, t); return t; });
    this.sp = new THREE.Mesh(h, new THREE.ShaderMaterial({ uniforms: { uH: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,      // c.w: how much of the background a streak hides (0: light only)
      vertexShader: `attribute vec4 a, b, c; varying vec2 u; varying vec4 k; uniform float uH;       // a: head, size m   b: tail, least size px   c: colour
        void main(){ vec4 p = viewMatrix * vec4(a.xyz, 1.), q = viewMatrix * vec4(b.xyz, 1.); vec2 d = p.xy / -p.z - q.xy / -q.z; float l = length(d); vec2 x = l > 1e-5 ? d / l : vec2(1., 0.), y = vec2(-x.y, x.x);
          vec4 v = position.x > 0. ? p : q; float s = max(a.w, b.w * -v.z / uH); v.xy += (x * position.x + y * position.y) * s; gl_Position = p.z > -1. || q.z > -1. ? vec4(2.) : projectionMatrix * v; u = position.xy; k = c; }`,
      fragmentShader: 'varying vec2 u; varying vec4 k; void main(){ float r = max(0., 1. - dot(u, u)); gl_FragColor = vec4(k.rgb * (r * r + pow(r, 12.) * 1.5), k.a * min(1., r * r * 1.6)); }' }));
    this.sp.frustumCulled = false; this.sp.renderOrder = 41; this.scene.add(this.sp); this.sk = 0;
  }
  puff(p, v, life, col, alpha, s0, s1, glow = 0, drag = 1.2) {
    const i = this.pi = (this.pi + 1) % this.pn, [a, b, c, e] = this.pa;
    a.setXYZW(i, p.x, p.y, p.z, this.uni.uTime.value); b.setXYZW(i, v.x, v.y, v.z, life); c.setXYZW(i, col[0], col[1], col[2], alpha); e.setXYZW(i, s0, s1, glow, drag); this.pNew = true;
  }
  glow(p, size, r, g, b, px = 0, tail = p, cover = 0) { const i = this.sk; if (i >= this.sn) return; this.sk++; const [A1, B, C] = this.sa; A1.setXYZW(i, p.x, p.y, p.z, size); B.setXYZW(i, tail.x, tail.y, tail.z, px); C.setXYZW(i, r, g, b, cover); }
  blast(p, k = 1, ground = false) {
    this.onBlast?.(p, k);
    const R = s => (Math.random() - .5) * 2 * s, v = V();
    this.puff(p, v, .22, [1.6, 1.3, .9], 1, 14 * k, 30 * k, 2.4, 0);
    for (let i = 0; i < 12; i++) this.puff(p, v.set(R(60), R(60) + (ground ? 40 : 0), R(60)).multiplyScalar(k), .9 + Math.random() * .9, [1.4, .38, .06], .95, 5 * k, 20 * k, 1.1, 2.2);
    for (let i = 0; i < 9; i++) this.puff(p, v.set(R(40), R(30) + (ground ? 45 : 12), R(40)).multiplyScalar(k), 3 + Math.random() * 2.5, [.12, .115, .11], .7, 9 * k, 34 * k, 0, 1.4);
    for (let i = 0; i < 8; i++) this.puff(p, v.set(R(150), R(120) + 30, R(150)).multiplyScalar(k), .8 + Math.random(), [1.5, .8, .3], 1, 1.2 * k, .4, 2, .6);
  }

  // ---------------------------------------------------------------- objects
  // aircraft parked on the deck: the detailed model with its gear down, one instanced mesh for all aircraft of a type
  async parked(all) {
    const list = all.filter(p => p[0] !== 'P:TUG');
    const mid = V(); for (const p of list) mid.add(tvv.set(p[1], p[2], p[3])); mid.divideScalar(list.length);
    const lod = new THREE.LOD(), near = new THREE.Group(), far = new THREE.Group(); lod.position.copy(mid);
    for (const key of new Set(list.map(p => p[0]))) {
      const at = list.filter(p => p[0] === key).map(p => new THREE.Matrix4().makeRotationY(-p[4]).setPosition(p[1] - mid.x, p[2] - mid.y, p[3] - mid.z)), c = await this.aircraft(key, true, false);
      const many = (m, rel, to) => { const o = new THREE.InstancedMesh(m.geometry, m.material, at.length); at.forEach((a, i) => o.setMatrixAt(i, rel ? a.clone().multiply(rel) : a)); o.castShadow = m.castShadow; o.receiveShadow = m.receiveShadow; o.renderOrder = m.renderOrder; to.add(o); };
      const shown = o => { for (; o && o !== c.near; o = o.parent) if (!o.visible) return false; return true; };
      c.setGear(1); c.g.updateMatrixWorld(true); c.near.traverse(m => { if (m.isMesh && shown(m)) many(m, m.matrixWorld, near); }); many(c.far, null, far); c.dispose();
    }
    for (const p of all) if (p[0] === 'P:TUG') { const m = A.kitMesh('TUG'); m.position.set(p[1] - mid.x, p[2] - mid.y, p[3] - mid.z); m.rotation.y = -p[4]; near.add(m); }
    lod.addLevel(near, 0); lod.addLevel(far, 450); return lod;
  }
  async aircraft(key, near = true, own = false, role = 'AIR') { await A.loadKit(); const [f, m] = await Promise.all([A.farModel(key), near && A.index.models[A.body(key)].parts?.length ? A.model(key) : null]); return new Craft(this, key, f, m, own, role); }
  // a ship scaled to its class; the detailed model of our own ships is loaded when the camera first comes close
  async ship(s) {
    await A.loadKit(); const g = new THREE.Group(), native = { DESTROYER: 155, FRIGATE: 134, SHANDONG: 305, SHIP901: 241, DDG51: 153.8, CG47: 172.8, LHA6: 257 }[s.key], whole = async o => { for (const p of await A.model(s.key)) o.add(new THREE.Mesh(p.geo, p.mat)); }; let far = null, near = null;
    if (s.key === 'SHANDONG' || s.key === 'FRIGATE') await whole(g); else if (s.key === 'SHIP901') { const m = A.kitMesh(s.key); m.castShadow = false; g.add(m); } else { const m = await A.farModel(s.key); g.add(far = new THREE.Mesh(m.geo, m.mat)); }
    const guns = []; if (PLA_PLACES[s.key]) for (const [x, y, n, cx, cn] of PLA_PLACES[s.key].at) {
      const k = PLA_PLACES[s.key].gun, turn = A.kitMesh(k), gun = A.kitMesh(k + 'GUN'); turn.position.set(x, y, -n); turn.rotation.y = Math.atan2(-cx, cn); gun.position.y = PLA_GUNS[k][0]; turn.add(gun); g.add(turn); guns.push({ turn, gun });
    }
    g.scale.setScalar(s.len / native); this.scene.add(g); const fine = far && A.index.models[s.key].parts?.length;
    return { g, guns, update: (p, q) => {
      g.position.copy(p); g.quaternion.copy(q); for (const o of guns) o.turn.visible = p.distanceTo(this.cam.position) < 5000; if (!fine) return; const close = p.distanceTo(this.cam.position) < 800;
      if (close && !near) { near = new THREE.Group(); const o = near; whole(o).then(() => g.add(o)).catch(() => { near = null; }); } if (near) { near.visible = close; far.visible = !close || !near.children.length || !near.parent; }
    }, dispose: () => this.scene.remove(g) };
  }
  render(dt) {
    const u = this.uni; u.uTime.value += dt; this.dome.position.copy(this.cam.position); this.cam.updateMatrixWorld();
    if (this.rings) this._moveGround(); if (this.cl) this._clouds(dt);
    if (this.pNew) { for (const a of this.pa) a.needsUpdate = true; this.pNew = false; }
    if (this.sp) { this.sp.geometry.instanceCount = this.sk; for (const a of this.sa) { a.clearUpdateRanges(); a.addUpdateRange(0, this.sk * 4); a.needsUpdate = true; } this.sp.material.uniforms.uH.value = this.h / (2 * Math.tan(this.cam.fov * Math.PI / 360)); this.sk = 0; }
    this.r.render(this.scene, this.cam);
  }
  shadowAt(p, on) { if (!this.q.shadow) return; this.sun.castShadow = on; this.sun.target.position.copy(p); this.sun.position.copy(p).addScaledVector(SUN, 130); }
}

// Landing-gear hinges in the PC version's axes (+Z forward): pivot, axis, angle when up, turn about the leg itself, shift when up, when the shift starts, how fast the turn goes
const LEGS = {
  F22: [[[0, -1.15, 4], [1, 0, 0], -92, 0, [0, .05, -1.05], .2], [[1.2, -1.6, -2.3], [0, 0, 1], 75, 0, [-1, .35, 0], .4]],
  F16: [[[0, -1.75, 2.1], [1, 0, 0], 95, 90, [0, .25, 0]], [[.75, -1.45, -.9], [1, 0, 0], -127, 0, [-.65, .2, -1.5]]],
  F15: [[[0, -.75, 3.3], [1, 0, 0], -95, 0, [0, 0, 0]], [[1.25, -1.15, -1.7], [1, 0, 0], -92, 90, [-.35, .15, -.6]]],
  F35: [[[0, -.95, 3.8], [1, 0, 0], -95, 0, [0, .1, 0]], [[1.95, -.75, -1.6], [1, 0, 0], -88, 0, [-.18, .72, -.6]]],
  F18: [[[0, -1.05, 4.75], [1, 0, 0], -92, 0, [0, .05, -.8], .2], [[.9, -1.15, -1.85], [1, 0, 0], 90, 90, [.04, -.5, 0], 0, 6]],
};
// room for the stowed wheels: highest point (nose, main) and outer side (main); anything beyond is cut so it cannot show through the skin
const LEG_ROOM = { F22: [-.8, -.55, 9], F16: [-1.45, -.8, .75], F15: [-.45, -.8, 1.6], F35: [-.62, -.5, 2.2], F18: [-1.02, -.9, 1.2] };
const HOOK = { F35: [0, -1.05, -4.6], F18: [0, -1.7, -5.45] };
export const NOZZLES = {
  F22: [[-.8, -1.02, -7.05, .5, .3], [.8, -1.02, -7.05, .5, .3]], F16: [[0, -1.1, -7.05, .46, .46]], F15: [[-.84, -.59, -8.15, .42, .42], [.84, -.59, -8.15, .42, .42]],
  F35: [[0, -.52, -6.15, .5, .5]], J15: [[-1.3, -.88, -9.1, .46, .46], [1.3, -.88, -9.1, .46, .46]], J31: [[-.68, -.16, -7.35, .42, .42], [.68, -.16, -7.35, .42, .42]], F18: [[-.45, -1.06, -7.95, .34, .34], [.45, -1.06, -7.95, .34, .34]], B1: [-4.4, -3.05, 3.05, 4.4].map(x => [x, -3.36, -11.7, .56, .56]),
};
const pair = (x, y, z, roll = 0) => [[x, y, z, roll], [-x, y, z, -roll]];
// F/A-18E: on the lower outer corner of each intake trunk, turned 45 degrees so that the fins pass on both sides of the corner
const cheek = pair(1.31, -2.04, -2.3, Math.PI / 4);
// where missiles hang (outside) or wait behind the doors (inside: not drawn)
export const STATIONS = {
  F22: { inside: true, SRM: pair(1.47, -1.5, .2), LRM: [...pair(.22, -1.9, .12), ...pair(.8, -1.9, .12), ...pair(.51, -1.9, .02)], gun: [1.56, -.4, 2.35] },
  F35: { inside: true, SRM: pair(4.35, -.9, -1.9), LRM: [...pair(.62, -1.5, -.15), ...pair(1.04, -1.5, -.15)], gun: [0, -1.8, 2.05] },
  F16: { SRM: pair(3.03, -1.6, -1.35), LRM: [...pair(4.8, -1.06, -2.35), ...pair(3.97, -1.62, -2.1)], gun: [-.78, -.3, 2.6] },
  F15: { SRM: [...pair(2.46, -.69, -.85), ...pair(3.39, -.69, -.85)], LRM: [...pair(2.03, -1.5, .1), ...pair(2.03, -1.46, -3.9), ...pair(.98, -1.58, -1.85), ...pair(.98, -1.5, -5.6)], gun: [1.55, .05, 2.9] },
  // both sides of the intakes, then a twin launcher under each of the four wing pylons (10 in all)
  F18: { SRM: pair(6.62, -.91, -2.1), LRM: [...cheek, ...pair(2, -1.76, -.7), ...pair(2.48, -1.76, -.7), ...pair(3.18, -1.76, -1.1), ...pair(3.66, -1.76, -1.1)], rack: [...pair(2.24, -1.6, -.7), ...pair(3.42, -1.6, -1.1)], pad: pair(1.247, -1.977, -2.4, Math.PI / 4), gun: [0, -.45, 8] },
};
const SEA = { F35: { LRM: pair(.58, -1.22, -.15), ASM: pair(.98, -1.13, -.17) }, F18: { LRM: cheek, rack: null, ASM: [...pair(2.24, -1.73, -.75), ...pair(3.42, -1.73, -1.05)] } };
// EA-18G from the wing tip inwards: ALQ-218 receiver, AGM-88, ALQ-99 jammer, 480 gallon tank, AIM-120 on the intake; the third jammer under the belly
STATIONS.EA18G = { LRM: cheek, pad: STATIONS.F18.pad, ASM: pair(4.62, -1.62, -1.55), gun: STATIONS.F18.gun, fixed: [['ALQ218', pair(6.62, -.8, -2.35)], ['ALQ99', [...pair(3.42, -1.92, -1), [0, -2.42, -.6, 0]]], ['TANK480', pair(2.24, -1.98, -.7)]] };
// J-15: 8 PL-15 and 4 PL-10
STATIONS.J15 = { gun: [1.2, .1, 5], fixed: [['PL15', [[0, -.78, .6, 0], [0, -.78, -3.7, 0], ...pair(1.56, -1.86, -3.2), ...pair(3.36, -1.16, -2.3), ...pair(4.65, -1.16, -3.4)]], ['PL10', [...pair(7.42, -.62, -4.5), ...pair(5.95, -.86, -4)]]] };
STATIONS.J31 = { inside: true, gun: [.9, .3, 4.5] };      // everything inside
export const stations = (key, role) => (role === 'SEA' || role === 'SEAD') && SEA[key] ? { ...STATIONS[key], ...SEA[key] } : STATIONS[key];
// the same with the exact places inside the weapon bays, for the crew and the cockpit display
export const loading = (key, role) => ({ ...stations(key, role), ...A.index.racks[A.index.racks[key + role] ? key + role : key] });
const bombMat = new THREE.MeshStandardMaterial({ color: 0x2c3424, roughness: .6 }), bombGeo = new THREE.CapsuleGeometry(.24, 2.4, 4, 10).rotateX(Math.PI / 2), ssmGeo = new THREE.CapsuleGeometry(.28, 4.8, 4, 10).rotateX(Math.PI / 2), ssmMat = new THREE.MeshStandardMaterial({ color: 0x9a9c98, roughness: .5 });
export const MISSILE = { SRM: 'AIM9', LRM: 'AIM120', ASM: 'AGM84', JSOW: 'AGM154', HARM: 'AGM88', SHIPSAM: 'SHIPSAM', PL15: 'PL15', PL10: 'PL10' };
const rackMat = new THREE.MeshStandardMaterial({ color: 0x8f9698, roughness: .7 }), rackGeo = new THREE.BoxGeometry(.56, .1, 2.3), railGeo = new THREE.BoxGeometry(.1, .3, 2.6), padGeo = new THREE.BoxGeometry(.1, .13, 1.3);
export function missileMesh(kind, flying) { if (kind === 'JSOW' && flying) { const g = new THREE.Group(), w = A.kitMesh('GLIDEWING'); g.add(A.kitMesh('AGM154'), w); g.userData.wing = w; return g; } return MISSILE[kind] ? A.kitMesh(MISSILE[kind]) : kind === 'SSM' ? new THREE.Mesh(ssmGeo, ssmMat) : new THREE.Mesh(bombGeo, bombMat); }

// Exhaust flame: a short ray march through a box behind the nozzle (as on the PC, with fewer steps).
// It covers part of the background, so it stays visible against a bright sky.
const plumeGeo = new THREE.BoxGeometry(4.4, 4.4, 1).translate(0, 0, .5);
const plumeMat = steps => new THREE.ShaderMaterial({ uniforms: { burn: { value: 0 }, mil: { value: 0 }, t: { value: 0 }, flat_: { value: 0 }, thin: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.BackSide,
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  vertexShader: 'varying vec3 q; varying vec3 e; void main(){ q = position; e = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `precision highp float; uniform float burn, mil, t, flat_, thin; varying vec3 q, e;
    float h(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      vec3 d = q - e, a = (vec3(-2.2, -2.2, 0.) - e) / d, b = (vec3(2.2, 2.2, 1.) - e) / d, lo = min(a, b), hi = max(a, b); float t0 = max(max(max(lo.x, lo.y), lo.z), 0.), t1 = min(min(hi.x, hi.y), hi.z); if (t1 <= t0) discard;
      float ds = (t1 - t0) / float(${steps}), j = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5), cells = 5. + 4. * burn, core = 0., outer = 0., hot = 0.;
      for (int i = 0; i < ${steps}; i++) { vec3 p = e + d * (t0 + (float(i) + j) * ds); float z = p.z;
        float r = mix(length(p.xy), pow(pow(abs(p.x), 6.) + pow(abs(p.y), 6.), 1. / 6.), flat_ * exp(-z * 5.)), u = n(vec3(p.xy * 2.4, z * 16. - t * 34.)), w = 1. + (.3 + thin * .9) * z + (u - .5) * .5 * z;
        outer += exp(-r * r / (w * w) * 2.4) * pow(1. - z, 1.4) * (.65 + .5 * u); core += exp(-r * r / (w * w) * 6.8) * pow(1. - z, 2.2);
        float c = pow(z, .88) * cells, f = abs(fract(c) - .5) * 2., g = (1. - f) * .72; hot += (1. - smoothstep(g - .1, g + .16, r)) * (1. - smoothstep(.15, .95, f)) * exp(-c * .42) * step(.18, c) * (1. - z); }
      float len = min(length(d * vec3(1., 1., cells * 1.3)) * ds, .35);
      vec3 col = mix(vec3(.10, .12, .20) * .5, vec3(1., .25, .05) * 1.6, burn) * outer + mix(vec3(.30, .38, .62) * .5, vec3(1., .5, .19) * 1.75, burn) * core + vec3(1., .74, .46) * 1.9 * burn * hot; col *= len * mil * (.95 + .05 * sin(t * 71.));
      float o = 1. - exp(-(outer * .55 + core + hot) * len * mil * mix(.12, 1.15, burn)); col = 1. - exp(-col * 1.15); gl_FragColor = vec4(pow(col, vec3(.80)), o * .82); }` });

// Weapon bays open by hiding part of the skin; the doors are copies of the same skin turned about their hinges.
const INSIDE = `varying vec3 vO; uniform float uTol; bool inBox(vec4 a, vec4 b) { vec2 q = vO.xy - a.xy; float s = dot(q, a.zw), d = dot(q, vec2(a.w, -a.z)), k = abs(fract((abs(vO.x) + vO.y) / .31) - .5) * .2; return s > 0. && s < abs(b.x) && abs(d) < uTol && vO.z > b.y + k && vO.z < b.z - k; }\n`;
function carve(mat, key, head, body, uniforms) {
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, uniforms); s.vertexShader = 'varying vec3 vO;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = vec3(position.xy, -position.z);'); s.fragmentShader = INSIDE + head + s.fragmentShader.replace('#include <clipping_planes_fragment>', body + '\n#include <clipping_planes_fragment>'); };
  mat.customProgramCacheKey = () => key; return mat;
}

export class Craft {
  constructor(world, key, far, near, own = false, role = 'AIR') {
    this.st = stations(key, role); this.role = role; this.arm = LOADS[key]?.[role]?.arm || 'ASM'; this.world = world; this.kind = key; this.key = key = A.body(key); this.g = new THREE.Group(); this.gear = 0; this.nearD = 500; this.far = new THREE.Mesh(far.geo, far.mat); this.g.add(this.far); this.own = own; this.mats = [];
    this.near = new THREE.Group(); this.g.add(this.near); this.legs = []; this.doors = []; this.shut = []; this.pit = []; this.skin = []; this.stores = {}; this.flaps = []; world.scene.add(this.g);
    this.bays = own && A.index.bays[key] || []; this.bay = 0; this.cut = { uHole: { value: new THREE.Vector4() }, uA: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uB: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uN: { value: 0 }, uTol: { value: .3 } };
    if (near) this._near(near); this.has = !!near; this.near.visible = false; if (this.bays.length) this._bays(); const wells = near && own && A.index.wells[key]; if (wells) { this.cut.uTol.value = .13; this.wellN = wells.length; this.wellDoors = this._hang(wells); } if (near) for (const [L, geo, y] of [[this.st?.rack, rackGeo, 0], [key === 'F35' && this.st.SRM, railGeo, .11], [this.st?.pad, padGeo, 0]]) for (const p of L || []) { const b = new THREE.Mesh(geo, rackMat); b.position.set(p[0], p[1] + y, -p[2]); b.rotation.z = p[3] || 0; b.castShadow = true; this.near.add(b); } if (near && key === 'F18') this.setHook(0);
    if (this.st?.fixed) { this.pods = new THREE.Group(); for (const [n, L] of this.st.fixed) for (const p of L) { const m = A.kitMesh(n); m.position.set(p[0], p[1], -p[2]); this.pods.add(m); } this.g.add(this.pods); } if (A.kit[key + 'GEAR']) { this.wheels = A.kitMesh(key + 'GEAR'); this.g.add(this.wheels); }
    this.plumes = (NOZZLES[key] || []).map(n => { const m = new THREE.Mesh(plumeGeo, plumeMat(world.q.plume)); m.position.set(n[0], n[1], -n[2]); m.userData.r = n; m.visible = false; m.renderOrder = 42; m.frustumCulled = false; m.material.uniforms.flat_.value = key === 'F22' ? 1 : 0; this.g.add(m); return m; });
  }
  _near(near) {
    const hinge = LEGS[this.key], piv = {}, defs = A.index.models[this.key].doors || [], hung = {}, surf = {};
    for (const p of near) {
      let mat = p.mat; if (this.own && p.kind !== 2) { mat = p.mat.clone(); this.mats.push(mat); carve(mat, 'skin', 'uniform vec4 uHole, uA[4], uB[4]; uniform int uN;\n', 'for (int i = 0; i < 4; i++) if (i < uN && inBox(uA[i], uB[i])) discard;\nif (uHole.w > .5 && length((vO - uHole.xyz) * vec3(1.45, vO.y < uHole.y ? .8 : 1.6, vO.z < uHole.z ? .62 : .60)) < 1.) discard;', this.cut); }
      const m = new THREE.Mesh(p.geo, mat); m.castShadow = p.kind < 2 || p.kind === 4; m.receiveShadow = p.kind < 2; const L = p.leg || '', i = +L.slice(1);
      if (p.kind === 1 && hinge && L[0] === 'l') {
        if (!piv[i]) {
          const h = hinge[i ? 1 : 0], s = i === 2 ? -1 : 1, o = new THREE.Group(), at = V(h[0][0] * s, h[0][1], -h[0][2]); o.position.copy(at);
          // mirrored handedness: a turn about (a,b,c) by w becomes a turn about (a,b,-c) by -w
          const ax = V(h[1][0], h[1][1] * s, -h[1][2] * s); piv[i] = { o, at, ax, w: -h[2] * Math.PI / 180, turn: h[3] * s * Math.PI / 180, off: V(h[4][0] * s, h[4][1], -h[4][2]), late: h[5] || 0, quick: h[6] || 1.3, n: i, clip: this.own ? [new THREE.Plane(), new THREE.Plane()] : null }; this.near.add(o); this.legs.push(piv[i]);
        }
        const q = piv[i]; if (q.clip) { m.material = p.mat.clone(); m.material.clippingPlanes = q.clip; this.mats.push(m.material); } m.position.copy(q.at).negate(); q.o.add(m);
      } else if (p.kind === 1 && L[0] === 'd') {
        if (!hung[i]) { const d = defs[i], o = new THREE.Group(); if (d.axis === 2) o.position.set(d.p[0], d.p[1], 0); else o.position.set(0, d.p[0], -d.p[1]); hung[i] = { o, axis: d.axis, a: d.a * Math.PI / 180, ajar: d.ajar, leg: d.leg, at: o.position.clone(), slide: d.slide }; this.near.add(o); this.doors.push(hung[i]); }
        m.position.copy(hung[i].o.position).negate(); hung[i].o.add(m);
      } else if (L[0] === 's') {      // control surface or nozzle flap, turned about its own hinge line (axis mirrored like the legs)
        if (!surf[i]) { const h = A.index.models[this.key].surf[i], o = new THREE.Group(); o.position.set(h.p[0], h.p[1], -h.p[2]); surf[i] = { o, i, ax: V(h.a[0], h.a[1], -h.a[2]) }; this.near.add(o); this.flaps.push(surf[i]); }
        m.position.copy(surf[i].o.position).negate(); surf[i].o.add(m);
      } else { this.near.add(m); if (p.kind === 1) { m.userData.gear = L === 't' ? 2 : 1; this.shut.push(m); } if (p.kind === 4) { m.userData.gear = 0; this.shut.push(m); } if (p.kind === 5) this.pit.push(m); else if (p.kind !== 2) this.skin.push(m); else this.glass = m; }
    }
  }
  _bays() {
    this.boxes = new THREE.Group(); this.near.add(this.boxes); for (const b of this.bays) this.boxes.add(A.kitMesh(`BAY:${this.key}:${b.name}`)); this.bayDoors = this._hang(this.bays);
    const R = loading(this.key, this.role); this.rack = {}; for (const k of ['SRM', 'LRM', 'ASM']) if (R[k] && !(this.key === 'F35' && k === 'SRM')) this.rack[k] = R[k].map(p => { const m = missileMesh(k === 'ASM' ? this.arm : k); m.position.set(p[0], p[1], -p[2]); this.near.add(m); return m; });
  }
  // cuts the openings (weapon bays, or the F/A-18E's wheel wells) and hangs their doors
  _hang(list) {
    const out = []; const sk = this.skin.filter(m => m.userData.gear === undefined || m.userData.gear === 0), a = V();
    list.forEach((b, i) => {
      this.cut.uA.value[i].fromArray(b.cut, 0); this.cut.uB.value[i].fromArray(b.cut, 4);
      for (const d of b.doors) {
        const o = new THREE.Group(); o.position.set(d[0], d[1], 0); const uni = { uDA: { value: new THREE.Vector4(...d.slice(0, 4)) }, uDB: { value: new THREE.Vector4(...d.slice(4)) }, uTol: this.cut.uTol };
        for (const m of sk) {      // only the triangles near this door
          const p = m.geometry.attributes.position, I = m.geometry.index.array, keep = []; const ok = k => { a.fromBufferAttribute(p, k); return a; };
          for (let k = 0; k < I.length; k += 3) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z0 = 99, z1 = -99; for (let e = 0; e < 3; e++) { ok(I[k + e]); x0 = Math.min(x0, a.x); x1 = Math.max(x1, a.x); y0 = Math.min(y0, a.y); y1 = Math.max(y1, a.y); z0 = Math.min(z0, -a.z); z1 = Math.max(z1, -a.z); } const ex = d[0] + d[2] * d[4], ey = d[1] + d[3] * d[4]; if (x1 > Math.min(d[0], ex) - .1 && x0 < Math.max(d[0], ex) + .1 && y1 > Math.min(d[1], ey) - .3 && y0 < Math.max(d[1], ey) + .3 && z1 > d[5] && z0 < d[6]) keep.push(I[k], I[k + 1], I[k + 2]); }
          if (!keep.length) continue; const g = new THREE.BufferGeometry(); for (const n in m.geometry.attributes) g.setAttribute(n, m.geometry.attributes[n]); g.setIndex(keep); const M = m.material.clone(); M.side = THREE.DoubleSide; this.mats.push(M);
          carve(M, 'door', 'uniform vec4 uDA, uDB;\n', 'if (!inBox(uDA, uDB)) discard;', uni); const q = new THREE.Mesh(g, M); q.position.copy(o.position).negate(); o.add(q);
        }
        // outward side of the opening decides which way the door turns
        const n = V(d[3], -d[2], 0).multiplyScalar(Math.sign(d[2])); out.push({ o, w: d[7] * Math.sign(d[2] * n.y - d[3] * n.x) }); this.near.add(o); }
    });
    return out;
  }
  setBay(k, n, fresh) {
    if (!this.bayDoors) return; this.bay = k; const e = k * k * (3 - 2 * k), on = k > .002; this.cut.uN.value = on ? this.bays.length : 0; this.boxes.visible = on; for (const d of this.bayDoors) { d.o.visible = on; d.o.rotation.z = d.w * e; }
    for (const q in this.rack) this.rack[q].forEach((m, i) => m.visible = on && (i < n[q] || !!fresh?.has(q + i)));
  }
  setHook(k, max = 9) {
    const h = HOOK[this.key]; if (!h) return null; if (!this.hook) { this.hook = A.kitMesh('HOOK'); this.hook.position.set(h[0], h[1], -h[2]); this.g.add(this.hook); } const fix = this.key === 'F18'; this.hook.visible = fix || k > .01; const a = Math.min(max, ((fix ? -7 : 4) + (fix ? 55 : 44) * k * k * (3 - 2 * k)) / 57.3); this.hook.rotation.x = a;
    return V(h[0], h[1] - Math.sin(a) * 2.6, -h[2] + Math.cos(a) * 2.6);
  }
  // k: 0 up .. 1 down
  // going up: the shut doors open, the legs swing, then every door closes flush and is swapped for the closed skin
  setGear(k) {
    const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, leg = ease((.86 - k) / .54), shut = ease((.32 - k) / .3), open = ease((1 - k) / .12), up = k < .003;
    for (const l of this.legs) { l.o.quaternion.setFromAxisAngle(l.ax, l.w * leg); if (l.turn) l.o.quaternion.multiply(tq.setFromAxisAngle(UP, -l.turn * Math.min(1, leg * l.quick))); l.o.position.copy(l.at).addScaledVector(l.off, l.late ? ease((leg - l.late) / (1 - l.late)) : leg); l.o.visible = k > .14;
      if (l.clip) { const c = LEG_ROOM[this.key], s = Math.sign(l.at.x); l.clip[0].set(DOWN, c[l.n ? 1 : 0]).applyMatrix4(this.g.matrixWorld); l.clip[1].set(tvv.set(-(s || 1), 0, 0), (l.n ? c[2] : 9) + (1 - leg) * 4).applyMatrix4(this.g.matrixWorld); } }
    for (const d of this.doors) { const e = d.leg ? leg : d.ajar ? open * (1 - shut) : shut; if (d.axis === 2) d.o.rotation.z = d.a * e; else d.o.rotation.x = -d.a * e; if (d.slide) d.o.position.set(d.at.x + d.slide[0] * shut, d.at.y + d.slide[1] * shut, d.at.z - d.slide[2] * shut); d.o.visible = !up && !(d.leg && k < .14); }
    if (this.wellDoors) { const e = ease((k - .02) / .3), on = e > .001; this.cut.uN.value = on ? this.wellN : 0; for (const d of this.wellDoors) { d.o.visible = on; d.o.rotation.z = d.w * e; } }
    for (const m of this.shut) m.visible = m.userData.gear === 2 ? k >= .3 : m.userData.gear ? !up : up;
  }
  setStores(n, fresh) {
    const st = this.st; if (!st) return;
    for (const kind of ['SRM', 'LRM', 'ASM']) {
      if (!st[kind] || (st.inside && !(this.key === 'F35' && kind === 'SRM'))) continue; const L = this.stores[kind] ??= st[kind].map(p => { const m = missileMesh(kind === 'ASM' ? this.arm : kind); m.position.set(p[0], p[1], -p[2]); m.rotation.z = p[3] || 0; this.near.add(m); return m; });
      L.forEach((m, i) => m.visible = i < n[kind] || !!fresh?.has(kind + i));
    }
  }
  update(pos, quat, { gear = 0, burn = 0, thr = 0, inside = false, eye = null, surf = null } = {}) {
    this.g.position.copy(pos); this.g.quaternion.copy(quat); const d = pos.distanceTo(this.world.cam.position), near = this.has && (d < this.nearD || inside); if (this.pods) this.pods.visible = d < 1600; if (this.wheels) this.wheels.visible = gear > .5;
    this.near.visible = near; this.far.visible = !near;
    if (near) { this.g.updateMatrixWorld(); this.setGear(gear); for (const p of this.pit) p.visible = !inside && d < 60; if (this.glass) this.glass.visible = !inside; if (this.own) { const h = this.cut.uHole.value; if (inside && eye) h.set(eye[0], eye[1], eye[2], 1); else h.w = 0; } }
    if (surf && near) for (const f of this.flaps) f.o.quaternion.setFromAxisAngle(f.ax, -surf[f.i] / 57.3);
    const mil = Math.max(burn, thr), show = mil > .05 && d < (burn > .03 ? 5000 : 300) && !inside, W = this.world, thin = 1 - Math.exp(-Math.max(0, pos.y) / 9000);
    for (const p of this.plumes) { p.visible = show; if (!show) continue; const r = p.userData.r, u = p.material.uniforms, R = Math.sqrt(r[3] * r[4]); const pt = surf && this.key === 'F22' ? -(r[0] > 0 ? surf[10] + surf[12] : surf[11] + surf[13]) / 114.6 : 0; p.rotation.x = -pt; p.position.set(r[0], r[1] + Math.sin(pt) * .9, -r[2]); p.scale.set(r[3], r[4], (5 + 10 * burn) * R * 1.8 * (.45 + .55 * mil) * (1 + .5 * thin)); u.burn.value = burn; u.mil.value = mil; u.thin.value = thin; u.t.value = W.uni.uTime.value;
      if (burn > .03) { tvv.set(r[0], r[1], -r[2] + .1).applyQuaternion(quat).add(pos); const f = burn * (.9 + .1 * Math.sin(u.t.value * 71)); W.glow(tvv, R * 2.3, 1.1 * f, .55 * f, .2 * f, 1.4); } }
  }
  dispose() { this.world.scene.remove(this.g); for (const p of this.plumes) p.material.dispose(); for (const m of this.mats) m.dispose(); }
}
const tq = new THREE.Quaternion(), tvv = V(), UP = V(0, 1, 0), DOWN = V(0, -1, 0);
