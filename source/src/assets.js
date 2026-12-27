// Loads the baked models, terrain and sounds (see tools/bake.py for the file layout).
import * as THREE from 'three';

const ROOT = new URL('assets/', document.baseURI).href;
const VER = '?v=13';        // raise with every release (also in index.html) so browsers never mix old and new files
export let index = null;
export const body = k => k === 'EA18G' ? 'F18' : k;      // the Growler shares the Super Hornet's airframe

const texLoader = new THREE.TextureLoader();
const cache = new Map();

export async function loadIndex() { index = await (await get('index.json')).json(); return index; }
async function get(name) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(ROOT + name + VER); if (r.ok) return r; throw new Error(name + ' ' + r.status); }
    catch (e) { if (i >= 2) throw e; await new Promise(r => setTimeout(r, 600 * (i + 1))); }
  }
}
export async function inflate(name) {
  const r = await get(name);
  return new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
}

export function texture(name, srgb = true) {
  const key = name + srgb;
  if (!cache.has(key)) cache.set(key, texLoader.loadAsync(ROOT + 'tex/' + name + VER).then(t => {
    t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }));
  return cache.get(key);
}

function geometry(buf, m) {
  const g = new THREE.BufferGeometry(), n = m.nv;
  const q = new Uint16Array(buf, m.at.p, n * 3), P = new Float32Array(n * 3);
  for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) P[i * 3 + k] = q[k * n + i] / 65535 * m.sc[k] + m.lo[k];
  const woven = (T, at, c) => { const a = new T(buf, at, n * c), b = new T(n * c); for (let k = 0; k < c; k++) for (let i = 0; i < n; i++) b[i * c + k] = a[k * n + i]; return b; };
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(woven(Int8Array, m.at.n, 3), 3, true));
  if ('u' in m.at) g.setAttribute('uv', new THREE.BufferAttribute(woven(Float32Array, m.at.u, 2), 2));
  if ('c' in m.at) {      // stored as sRGB bytes: the lights need linear values
    const c = woven(Uint8Array, m.at.c, 3), f = new Float32Array(c.length);
    for (let i = 0; i < c.length; i++) { const s = c[i] / 255; f[i] = s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4; }
    g.setAttribute('color', new THREE.BufferAttribute(f, 3));
  }
  g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(buf, m.at.i, m.ni) : new Uint16Array(buf, m.at.i, m.ni), 1));
  return g;
}

const LOOK = { F22: [.35, .5, .75], F18: [.1, .55, 1], B52: [0, .62, .9], B1: [0, .58, .8], B2: [0, .5, .55], CARRIER: [0, .85, .95], SHANDONG: [0, .8, .95], FRIGATE: [0, .75, .95], J15: [.05, .6, .95], E2D: [0, .6, .95], E2DDOME: [0, .6, .95], E2DPROP: [0, .6, .95], E2DGEAR: [0, .7, .95], DDG51: [0, .7, .95], CG47: [0, .75, .62], LHA6: [0, .75, 1], J31: [.05, .6, .95] };

export async function model(key) {
  key = body(key);
  if (!cache.has('m' + key)) cache.set('m' + key, (async () => {
    const buf = await inflate(key + '.bin'), out = [];
    for (const p of index.models[key].parts) {
      const look = LOOK[key] || [1, 1, 1];
      const mat = new THREE.MeshStandardMaterial({ metalness: look[0], roughness: look[1], vertexColors: 'c' in p.at, side: key === 'J15' ? THREE.DoubleSide : THREE.FrontSide });      // the J-15's skin has patches wound the other way
      const white = look[2]; mat.color.setRGB(white, white, white);
      if (p.t0 >= 0) mat.map = await texture(`${key}_${p.t0}.jpg`);
      if (p.t1 >= 0) mat.normalMap = await texture(`${key}_${p.t1}.jpg`, false);
      if (p.t2 >= 0) { mat.roughnessMap = mat.metalnessMap = await texture(`${key}_${p.t2}.jpg`, false); mat.metalness = mat.roughness = 1; }
      if (p.kind === 2) Object.assign(mat, { transparent: true, opacity: .42, roughness: .06, metalness: .55, depthWrite: false, vertexColors: false, map: null, normalMap: null, roughnessMap: null, metalnessMap: null, color: new THREE.Color(.10, .10, .09) });
      out.push({ kind: p.kind, leg: p.leg, geo: geometry(buf, p), mat });
    }
    return out;
  })());
  return cache.get('m' + key);
}
// Models built in code on the PC: ground crew, vehicles, missiles, open bays and the cockpits
const kitMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .05, side: THREE.DoubleSide });
export const kit = {};
export async function loadKit() {
  if (!cache.has('kit')) cache.set('kit', inflate('kit.bin').then(b => { for (const p of index.kit) (kit[p.name] ??= []).push(geometry(b, p)); }));
  return cache.get('kit');
}
export function kitMesh(name) { const m = new THREE.Mesh(kit[name][0], kitMat); m.castShadow = true; return m; }
export async function pit(key) {
  key = body(key);
  if (!cache.has('p' + key)) cache.set('p' + key, Promise.all([inflate('pit_' + key + '.bin'), texture('panel.jpg')]).then(([b, print]) => ({ print, parts: index.pit[key].map(p => ({ part: p.part, geo: geometry(b, p) })) })));
  return cache.get('p' + key);
}
const farMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .05 });
export async function farModel(key) {
  key = body(key); if (!index.models[key].far) return model(key);
  if (!cache.has('f' + key)) cache.set('f' + key, inflate(key + '_far.bin').then(b => ({ geo: geometry(b, index.models[key].far[0]), mat: farMat })));
  return cache.get('f' + key);
}
export async function batch(name) {
  const buf = await inflate(name + '.bin'), g = new THREE.Group();
  for (const p of index.batches[name]) {
    const ground = p.name === 'ground';
    const m = new THREE.Mesh(geometry(buf, p), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: ground ? .95 : .8, polygonOffset: ground, polygonOffsetFactor: -3, polygonOffsetUnits: -30 }));
    m.receiveShadow = true; g.add(m);
  }
  return g;
}

export async function terrain() {
  const t = index.terrain, n = t.n, a = new Uint8Array(await inflate('terrain.bin')), H = new Float32Array(n * n), N2 = n * n;
  const q = new Int32Array(N2);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i, r = a[k] | a[N2 + k] << 8, d = r & 1 ? -((r + 1) >> 1) : r >> 1;
    q[k] = d + (i ? q[k - 1] : j ? q[k - n] : 0); H[k] = t.lo + q[k] * t.scale;
  }
  return { n, step: t.step, H };
}
export const soundUrl = n => ROOT + 'snd/' + n + '.mp3';
