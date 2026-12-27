"""Bake phone-sized assets from the PC version of Vector Dominion.
usage: python bake.py <PC project>/native <output assets folder>
Output space is three.js: +X right, +Y up, -Z forward (the PC game is left-handed, +Z forward)."""
import io, json, math, os, subprocess, sys, zipfile, zlib
import numpy as np
sys.path.insert(1, os.path.dirname(os.path.abspath(__file__)))
import gear
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); SRC, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
sys.path.insert(0, SRC); os.chdir(SRC)
os.environ.update(SDL_VIDEODRIVER="dummy", SDL_AUDIODRIVER="dummy")
os.makedirs(OUT + "/tex", exist_ok=True); os.makedirs(OUT + "/snd", exist_ok=True)
index = {"models": {}, "batches": {}}


def pack(name, meshes):
    """meshes: list of (meta, pos, nor, uv|None, col|None, idx) -> one deflated file."""
    blob, metas = b"", []
    for meta, P, N, U, C, I in meshes:
        P = np.asarray(P, np.float32); lo, hi = P.min(0), P.max(0); sc = np.maximum(hi - lo, 1e-6)
        q = np.round((P - lo) / sc * 65535).astype("<u2")
        n = np.clip(np.round(np.asarray(N) * 127), -127, 127).astype("i1")
        parts = [("p", q.T.tobytes()), ("n", n.T.tobytes())]
        if U is not None: parts.append(("u", np.asarray(U, "<f4").T.tobytes()))
        if C is not None: parts.append(("c", np.asarray(C, "u1").T.tobytes()))
        parts.append(("i", np.asarray(I, "<u4").tobytes() if len(P) > 65535 else np.asarray(I, "<u2").tobytes()))
        m = dict(meta, nv=len(P), ni=len(I), lo=lo.tolist(), sc=sc.tolist(), at={})
        for k, b in parts:
            blob += b"\0" * (-len(blob) % 4); m["at"][k] = len(blob); blob += b
        metas.append(m)
    open(f"{OUT}/{name}.bin", "wb").write(zlib.compress(blob, 9))
    return metas


def flip(P, N, I):
    P, N = np.array(P, float), np.array(N, float); P[:, 2] *= -1; N[:, 2] *= -1
    return P, N, np.asarray(I).reshape(-1, 3)[:, ::-1].ravel()


def compact(P, N, U, C, I):
    used, inv = np.unique(I, return_inverse=True)
    return P[used], N[used], None if U is None else U[used], None if C is None else C[used], inv


def flat(V, F, C):
    P = V[F].reshape(-1, 3); n = np.cross(P[1::3] - P[0::3], P[2::3] - P[0::3])
    n /= np.maximum(1e-9, np.linalg.norm(n, axis=1))[:, None]
    P, N, I = flip(P, np.repeat(n, 3, 0), np.arange(len(P)))
    q = np.round(np.c_[P, N * 4, np.repeat(C, 3, 0)], 3); _, a, inv = np.unique(q, axis=0, return_index=True, return_inverse=True)
    return P[a], N[a], np.repeat(C, 3, 0)[a].astype(np.uint8), inv.ravel()[I]


from gpu import parts


def arrays(v, at=(0, 0, 0)):
    """Triangles of a model built in code (gpu/parts.py): (part, P, N, U, C, I)"""
    P, N, I = flip(v["p"] + np.array(at, float), v["n"][:, :3] / 127.0, np.arange(len(v))); t = I.reshape(-1, 3)
    bad = (np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]) * N[t].sum(1)).sum(1) < 0; t[bad] = t[bad][:, ::-1]
    q = np.round(np.c_[P, N * 4, v["uv"], v["c"][:, :3]], 4); _, a, inv = np.unique(q, axis=0, return_index=True, return_inverse=True)
    return None, P[a], N[a], None, v["c"][a, :3], inv.ravel()[t.ravel()]


def built(key, at=(0, 0, 0), uv=False):
    v, _, subs = parts.build(key); out = []
    for part, a, n, *_ in subs:
        q = v[a:a + n]; m = list(arrays(q, at)); m[0] = part
        if uv and part >= 7:         # printed panel and displays need their texture coordinates
            P, N, I = flip(q["p"], q["n"][:, :3] / 127.0, np.arange(n)); m = [part, P, N, q["uv"].astype(np.float32), None, I]
        out.append(tuple(m))
    return out


from control_surfaces import NAMES as SURF
from gpu.world import LEGS
LANDS = ("F22", "F16", "F15", "F35", "F18")
PAINT = {"CARRIER": 2048, "SHANDONG": 2048, "J15": 1024, "FRIGATE": 1024, "E2D": 1024, "E2DDOME": 512, "E2DPROP": 256, "E2DGEAR": 512, "DDG51": 1024, "CG47": 1024, "J31": 1024}      # models that keep only their paint, and its size
zt = zipfile.ZipFile("assets/gpu/textures.zip")
for key in ["F22", "F16", "F15", "F35", "F18", "B52", "B1", "B2", "CARRIER", "SHANDONG", "J15", "FRIGATE", "E2D", "E2DDOME", "E2DPROP", "E2DGEAR", "DDG51", "CG47", "J31"]:
    f = np.load(f"assets/gpu/{key}.npz"); v, idx, subs = f["v"], f["i"], f["s"]
    out, texs = [], {}
    P0, N0 = v["p"].astype(float), v["n"][:, :3] / 127.0
    S = subs.tolist(); tris = lambda k: {i: idx[q[1]:q[1] + q[2]].reshape(-1, 3) for i, q in enumerate(S) if q[0] == k}
    wheels, hinges, G = {}, [], None
    if key in gear.DOORS:       # legs, doors and wells are already sorted by the PC project's tools/build_gear.py
        with np.load("assets/gpu/gear.npz") as z:
            G = json.loads(str(z["table"]))[key]; idx = z[key + "_i"]; S = z[key + "_s"].tolist(); hinges = G["hinges"]; v = v.copy(); v["c"][z[key + "_w"], :3] = 214; v["c"][z[key + "_d"], :3] = (92, 89, 84)
    if key in LANDS:      # control surfaces, cut out by the PC project's tools/build_surfaces.py
        with np.load("assets/gpu/surfaces.npz") as z:
            T_ = json.loads(str(z["table"]))[key]; v = np.concatenate([v, z[key + "_v"]]); idx = z[key + "_i"]; S = z[key + "_s"].tolist()
        if G: G["labels"] = T_["labels"]
        index["models"].setdefault(key, {})["surf"] = {str(SURF.index(n)): h for n, h in T_["hinges"].items()}
        P0, N0 = v["p"].astype(float), v["n"][:, :3] / 127.0
    for si, (kind, a, n, t0, t1, t2) in enumerate(S):
        if key == "F18" and kind == 1 or key == "J15" and kind == 5: continue
        if not n: continue
        I = idx[a:a + n]
        if key in PAINT: t1 = -1
        if key in PAINT and key not in ("CARRIER", "SHANDONG"): t2 = -1        # paint only
        for t, size in ((t0, PAINT.get(key, 1024)), (t1, 1024), (t2, 512)):
            if t >= 0 and t not in texs:
                im = Image.open(io.BytesIO(zt.read(f"{key}_{t}.jpg"))).convert("RGB"); s = min(1, size / max(im.size))
                if s < 1: im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
                texs[t] = f"{key}_{t}.jpg"; im.save(f"{OUT}/tex/{key}_{t}.jpg", quality=84, progressive=False)
        tri = I.reshape(-1, 3)
        groups = {None: tri}
        if kind == 1 and G:
            l = G["labels"][str(a)]
            if l == "none": continue
            groups = {l: tri}
        if kind in (0, 3) and key in LANDS:
            own = v["n"][tri[:, 0], 3]; groups = {None if q == 0 else f"s{q - 1}": tri[own == q] for q in np.unique(own)}
        for leg, T in groups.items():
            if not len(T): continue
            P, N, J = flip(P0, N0, T.ravel()); P, N, U, C, J = compact(P, N, v["uv"].astype(np.float32), v["c"][:, :3], J)
            plain = t0 < 0
            out.append((dict(kind=kind, leg=leg, t0=t0, t1=t1, t2=t2), P, N, None if plain else U, C if plain or (C < 250).any() else None, J))
    if key == "F18":            # the source has no usable wheels: ours are built in code
        nose, main = LEGS[key][0][0], LEGS[key][1][0]
        for leg, name, at in ((0, "N", nose), (1, "R", main), (2, "L", (-main[0], main[1], main[2]))):
            for m in built("P:LEG:" + name, at): out.append((dict(kind=1, leg=f"l{leg}", t0=-1, t1=-1, t2=-1), *m[1:]))
    if hinges: index["models"].setdefault(key, {})["doors"] = hinges
    index["models"].setdefault(key, {})["parts"] = pack(key, out)

for key, l in {"F22": 1, "F16": 1, "F15": 1, "F35": 1, "F18": 1, "B52": 1, "B1": 1, "B2": 1}.items():
    d = np.load(f"assets/models/{key}.npz"); keep = ~np.isin(d[f"p{l}"], (1, 5))
    P, N, C, I = flat(d[f"v{l}"], d[f"f{l}"][keep], d[f"c{l}"][keep])
    index["models"].setdefault(key, {})["far"] = pack(key + "_far", [({}, P, N, None, C, I)])


def simplified(key, faces, z_scale=None):
    """Textured PC model -> vertex-coloured model with about this many triangles."""
    import fast_simplification
    f = np.load(f"assets/gpu/{key}.npz"); v, idx = f["v"], f["i"]; Ps, Cs = [], []
    for kind, a, n, t, *_ in f["s"].tolist():
        if kind == 2: continue
        tri = idx[a:a + n].reshape(-1, 3); c = v["c"][tri, :3].astype(float).mean(1)
        if t >= 0:
            im = np.asarray(Image.open(io.BytesIO(zt.read(f"{key}_{t}.jpg"))).convert("RGB").resize((1024, 1024), Image.BOX), float); uv = v["uv"][tri].astype(float); smp = 0
            for w in ((.6, .2, .2), (.2, .6, .2), (.2, .2, .6), (.34, .33, .33)):
                u = (uv * np.array(w)[None, :, None]).sum(1) % 1; smp = smp + im[np.minimum((u[:, 1] * 1024).astype(int), 1023), np.minimum((u[:, 0] * 1024).astype(int), 1023)] / 4
            c = smp * c / 255
        Ps.append(v["p"][tri].astype(float)); Cs.append(c)
    P, C = np.concatenate(Ps), np.concatenate(Cs); q, inv = np.unique(np.round(P.reshape(-1, 3), 3), axis=0, return_inverse=True); F = inv.reshape(-1, 3); ok = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2]); F, C, src = F[ok], C[ok], P[ok]
    from scipy.spatial import cKDTree
    face = lambda T: (lambda n: n / np.maximum(1e-9, np.linalg.norm(n, axis=1))[:, None])(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]))
    size = np.ptp(q, axis=0).max() * .03; red = (C[:, 0] > 1.6 * C[:, 1]) & (C[:, 0] > 60) if key == "DESTROYER" else np.zeros(len(C), bool); Vs, Fs, Cs, base = [], [], [], 0      # the red bottom by itself keeps the waterline straight
    parts_ = (red, ~red)
    if key == "LHA6": tone = np.unique(C, axis=0, return_inverse=True)[1].ravel(); parts_ = [tone == q for q in range(tone.max() + 1)]      # every paint by itself, or the few big plates take each other's colour
    for part in parts_:
        if not part.any(): continue
        u, inv = np.unique(F[part], return_inverse=True); a, b = fast_simplification.simplify(q[u].astype(np.float32), inv.reshape(-1, 3).astype(np.int32), target_reduction=max(0., 1 - faces / len(F)), agg=4); T = a[b].astype(float)
        _, i = cKDTree(np.c_[src[part].mean(1), face(src[part]) * size]).query(np.c_[T.mean(1), face(T) * size], k=1 if key == "DESTROYER" else [1, 2, 3, 4, 5]); Cs.append(C[part][i].reshape(len(b), -1, 3).mean(1)); Vs.append(a); Fs.append(b + base); base += len(a)      # colour: the nearest old triangles that face the same way
    V2, F2, C = np.concatenate(Vs), np.concatenate(Fs), np.concatenate(Cs)
    print(key, len(F), "->", len(F2)); return V2.astype(float), F2, C


TONE = {"CG47": .62, "LHA6": .75}       # how bright the PC version draws the paint
for key, n in {"J15": 6500, "DESTROYER": 15000, "DDG51": 9000, "CG47": 9000, "LHA6": 9000, "J31": 4500}.items():
    P, N, C, I = flat(*simplified(key, n)); C = (C * TONE.get(key, 1) ** (1 / 2.2)).astype(np.uint8); index["models"].setdefault(key, {})["far"] = pack(key + "_far", [({}, P, N, None, C, I)])
f = np.load("assets/gpu/LHA6.npz"); v = f["v"]; P, N, I = flip(v["p"].astype(float), v["n"][:, :3] / 127.0, f["i"]); C = (v["c"][:, :3] * TONE["LHA6"] ** (1 / 2.2)).astype(np.uint8)
index["models"]["LHA6"]["parts"] = pack("LHA6", [(dict(kind=0, leg=None, t0=-1, t1=-1, t2=-1), P, N, None, C, I)])     # no pictures, only colours: one piece


class Thing: pass


def batch(name, sb, drop=()):
    skip = np.zeros(len(sb.faces), bool)
    for a, b in drop: skip[a:b] = True
    lists = {"ground": [], "solid": []}
    for f, ix in enumerate(sb.faces):
        if skip[f]: continue
        which = "ground" if sb.layer[f] <= 2 and not sb.lit[f] else "solid"
        pts = sb.V[ix]
        if which == "ground": pts = pts + np.array([0, sb.layer[f] * .03, 0])
        for a in range(1, len(pts) - 1): lists[which].append((pts[[0, a, a + 1]], sb.normal[f], sb.rgb[f]))
    out = []
    for w, L in lists.items():
        if not L: continue
        P = np.concatenate([q[0] for q in L]); N = np.repeat([q[1] for q in L], 3, 0); C = np.repeat(np.clip([q[2] for q in L], 0, 255), 3, 0)
        P, N, I = flip(P, N, np.arange(len(P)))
        # the source draws both windings: turn every triangle to match its normal
        t = I.reshape(-1, 3); nn = np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]); bad = (nn * N[t[:, 0]]).sum(1) < 0; t[bad] = t[bad][:, ::-1]
        q = np.round(np.c_[P, N, C], 3); _, a, inv = np.unique(q, axis=0, return_index=True, return_inverse=True)
        out.append((dict(name=w), P[a], N[a], None, C[a].astype(np.uint8), inv.ravel()[t.ravel()]))
    index["batches"][name] = pack(name, out)


# cockpits and everything the ground crew needs
import pygame, mfd, real_meshes
pygame.init(); pygame.image.save(mfd.panel_print(), OUT + "/tex/panel.png"); Image.open(OUT + "/tex/panel.png").convert("RGB").save(OUT + "/tex/panel.jpg", quality=88); os.remove(OUT + "/tex/panel.png")
info = real_meshes.fighter_meshes()[2]
index["eye"] = {k: [float(q) for q in np.asarray(info[k]["eye"])] for k in parts.COCKPITS}
index["pit"] = {k: pack("pit_" + k, [(dict(part=m[0]), *m[1:]) for m in built("P:COCKPIT:" + k, uv=True)]) for k in parts.COCKPITS}
from weapon_show import LAYOUT, layout
openings = lambda bays: [dict(name=n, cut=[float(q) for r in b.cut() for q in r], doors=[[float(q) for r in d for q in r] for d in b.doors(1)]) for n, b in bays.items()]
index["bays"] = {k: openings(LAYOUT[k]["bays"]) for k in ("F22", "F35")}
index["wells"] = {"F18": openings(LAYOUT["F18"]["wells"])}
index["racks"] = {k: {j: [[float(q) for q in s.pos] for s in LAYOUT[k][i] if s.bay] for i, j in (("SRM5", "SRM"), ("LRM15", "LRM"))} for k in ("F22", "F35")}
index["racks"]["F35SEA"] = {j: [[float(q) for q in s.pos] for s in layout("F35", "SEA")[i]] for i, j in (("LRM15", "LRM"), ("AGM154", "ASM"))}
index["racks"]["F35SEAD"] = index["racks"]["F35SEA"]
KIT = [f"BAY:{k}:{b['name']}" for k in index["bays"] for b in index["bays"][k]] + "LOADER LARM LTABLE TRAILER TRUCK HOOK JBD AIM120 AIM9 AGM84 GLIDEWING CIWSBASE CIWSDECK CIWSGUN AGM88 PL15 PL10 ALQ99 ALQ218 TANK480 SHIPSAM SHIP901 J15GEAR J31GEAR TUG".split() + [f"CREW:{c}:{p}" for c, ps in
    {"red": "stand work", "olive": "stand work", "brown": "stand work", "green": "kneel", "yellow": "stand up up2 wave point"}.items() for p in ps.split()]
def coloured(key):
    """A model without pictures."""
    f = np.load(f"assets/gpu/{key}.npz"); v = f["v"]; P, N, I = flip(v["p"], v["n"][:, :3] / 127.0, f["i"]); return dict(name=key), P, N, None, v["c"][:, :3], I
def painted(key):
    """A textured model with its picture sampled at the corners, so that it can use the plain kit material."""
    f = np.load(f"assets/gpu/{key}.npz"); v, a, n, t = f["v"], *[int(q) for q in f["s"][0][1:4]]; P, N, I = flip(v["p"], v["n"][:, :3] / 127.0, f["i"][a:a + n])
    im = Image.open(io.BytesIO(zt.read(f"{key}_{t}.jpg"))).convert("RGB"); im = np.asarray(im.resize((256, round(256 * im.height / im.width)), Image.BOX)); u = v["uv"].astype(float) % 1
    C = im[np.minimum((u[:, 1] * im.shape[0]).astype(int), im.shape[0] - 1), np.minimum((u[:, 0] * 256).astype(int), 255)]; return dict(name=key), P, N, None, C, I


index["kit"] = pack("kit", [(dict(name=k), *m[1:]) for k in KIT for m in built("P:" + k)] + [painted("AGM154")] + [coloured(k) for k in ("T1130", "T1130GUN", "T730", "T730GUN")])

import scenery
from terrain import terrain_height_surface
g = Thing(); base = np.array([0.0, float(terrain_height_surface(0.0, 0.0)), 0.0])
from guardian_entities import AirbaseDefense, BaseFacility
fac = {"runway": (0, .2, 0), "radar": (-520, 14, 360), "command": (420, 10, -290)}
g.facility = lambda k: BaseFacility(k, k, base + np.array(fac[k], float), 1, 1, 1); g.defense = AirbaseDefense(base); g.base_pos = base
sb, L, _ = scenery.build_airbase(g); batch("airbase", sb)
index["base_y"] = float(base[1])
index["papi"] = [[float(p[0]), float(p[1]), -float(p[2])] for p in g.papi_units]


def lights(L):
    P, C = np.array(L.P), np.array(L.C); return [[round(float(p[0]), 1), round(float(p[1]), 2), round(-float(p[2]), 1), *[int(x) for x in c]] for p, c in zip(P, C)]


index["lights"] = {"airbase": lights(L)}
sb, L = scenery.build_carrier(g)[:2]; first = sb.gpu_skip[0]; batch("deck", sb, [first] + [s for s, m in zip(sb.gpu_skip, sb.gpu_models) if m[0] in ("DDG51", "CG47", "LHA6", "F18", "F35", "P:TUG")]); index["parked"] = [[m[0], round(m[1][0], 2), round(m[1][1], 2), round(-m[1][2], 2), round(float(m[2]), 4)] for m in sb.gpu_models if m[0] in ("F18", "F35", "P:TUG")]; index["lights"]["deck"] = lights(L)      # the escorts are drawn one by one: they can burn and sink
index["lane"] = dict(angle=scenery.LANE_ANGLE, origin=list(scenery.LANE_ORIGIN), deck=scenery.DECK_Y, cat=[list(p) for p in scenery.CATAPULT1], outline=[list(p) for p in scenery.DECK_OUTLINE])

# terrain: 48 m grid, delta coded, two byte planes; the same periodic 49 km map as on the PC
f = np.load("assets/gpu/terrain.npz"); d = f["d"].astype(np.uint16).copy()
d[:, 0] = np.cumsum(d[:, 0], dtype=np.uint16); d = np.cumsum(d, 1, dtype=np.uint16)
lo, hi = float(f["lo"]), float(f["hi"]); H = lo + d / 65535.0 * (hi - lo)
print("terrain", lo, hi, "centre", H[1024, 1024], float(terrain_height_surface(0, 0)))
h = H[::2, ::2]; q = np.round((h - lo) / (hi - lo) * 65535 / 8).astype(np.int32)      # about 5 cm steps
r = q.copy(); r[:, 1:] -= q[:, :-1]; r[1:, 0] -= q[:-1, 0]; r = np.where(r >= 0, r * 2, -r * 2 - 1).astype("<u2")
open(OUT + "/terrain.bin", "wb").write(zlib.compress((r & 255).astype("u1").tobytes() + (r >> 8).astype("u1").tobytes(), 9))
index["terrain"] = dict(n=1024, step=48.0, lo=lo, scale=(hi - lo) * 8 / 65535)
Image.open("assets/gpu/terrain_mask.png").convert("RGB").resize((512, 512), Image.BOX).save(OUT + "/tex/mask.jpg", quality=88)
im = Image.open("assets/gpu/detail.png"); w = Image.merge("RGB", im.split()[:3]); w.save(OUT + "/tex/detail.png")

z = zipfile.ZipFile("assets/audio/fx/sounds.zip")
for n in "ext_idle ext_mil ext_ab int_mil wind_low gun_loop gun_tail missile_launch missile_pass blast_near_0 blast_far_0 blast_kill crash flare_0 enemy_lock warning altitude_warning lock_seeking lock_solid reload gear tyre roll scramble_alarm burner_light asm_launch jsow_release ship_hit ship_sink ciws jammer hawkeye klaxon radio".split():
    rate = "24000" if n in ("ext_idle", "ext_mil", "int_mil", "wind_low", "roll") else "32000"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "pipe:0", "-ac", "1", "-ar", rate, "-c:a", "libmp3lame", "-b:a", "64k", f"{OUT}/snd/{n}.mp3"], input=z.read(n + ".ogg"), check=True)
# the voices of the fleet strike in one file; the page plays pieces of it
z, GAP, RATE = zipfile.ZipFile("assets/audio/voice/voice.zip"), .25, 24000; clips, parts, at = {}, [], .5; parts.append(np.zeros(int(.5 * RATE), "<i2"))
for f in sorted(z.namelist()):
    p = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "ogg", "-i", "pipe:0", "-ac", "1", "-ar", str(RATE), "-f", "s16le", "pipe:1"], input=z.read(f), stdout=subprocess.PIPE, check=True).stdout, "<i2")
    clips[f[:-4]] = [round(at, 4), round(len(p) / RATE, 4)]; parts += [p, np.zeros(int(GAP * RATE), "<i2")]; at += (len(p) + int(GAP * RATE)) / RATE
p = np.concatenate(parts); index["voice"] = dict(clips=clips, onset=round(int(np.argmax(np.abs(p) >= .02 * 32768)) / RATE, 4))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "48k", f"{OUT}/snd/voice.mp3"], input=p.tobytes(), check=True)
json.dump(index, open(OUT + "/index.json", "w"), separators=(",", ":"))
