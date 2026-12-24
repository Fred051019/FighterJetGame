"""Splits the landing-gear part of a baked aircraft into legs, moving doors and fixed pieces.
Writes native/assets/gpu/gear.npz, which gpu/world.py reads beside the models (needs scipy; only for rebuilding).
The source models only have "gear down" and "closed doors" shapes, so the hinge line and the
closing angle of each door are fitted from the open door to its closed counterpart.
Axes here are the PC game's: +X right, +Y up, +Z forward."""
import json
from pathlib import Path

import numpy as np
from scipy.optimize import minimize
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

# seed box (centre of the piece must be inside), hinge axis, first guess: pivot (2 values) and angle in degrees
# how: "fit" to the closed skin; "fixed" uses the guess; "ajar" is shut already and opens while the legs move
DOORS = {
    "F16": [dict(at=(.88, -1.85, -1.07), axis=2, g=(.68, -1.53, -95), how="fit", twin=True), dict(at=(.24, -2.2, 1.45), axis=2, g=(.24, -1.95, -95), how="fit")],
    "F15": [dict(at=(.81, -1.69, -1.93), axis=2, g=(.80, -1.455, 90), how="fixed", twin=True), dict(at=(.78, -1.36, -.96), axis=2, g=(.30, -1.33, -72), how="ajar", twin=True), dict(at=(0, -1.6, 3.03), axis=0, g=(-1.2, 3.2, -112), how="fit")],
    "F35": [dict(at=(2.24, -1.05, -1.93), axis=2, g=(2.18, -.7, -60), how="fit", twin=True), dict(at=(1.86, -.81, -.73), axis=2, g=(2.15, -.62, 80), how="ajar", twin=True),
            dict(at=(.44, -1.22, 4.75), axis=2, g=(.35, -1.05, -80), how="fit", twin=True), dict(at=(0, -1.6, 2.95), axis=0, g=(-1.3, 2.5, 40), how="fit")],
    "F22": [dict(at=(1.71, -1.72, -3.46), axis=2, g=(1.74, -1.21, -42), how="fixed", twin=True, slide=(.055, -.05, .97)), dict(at=(.34, -1.98, 4.15), axis=2, g=(.37, -1.84, -78), how="fixed", twin=True)],
}
PLAIN = set()           # parts of the model without a texture
FIXED_SKIN = {"F22": [(.87, -1.4, 3.6), (1.14, -1.45, 2.75)]}       # intake ducts, wrongly filed under landing gear


def pieces(P, T, tol=.004):
    _, inv = np.unique(np.round(P / tol).astype(int), axis=0, return_inverse=True); W = inv.ravel()[T]; m = W.max() + 1
    g = coo_matrix((np.ones(len(W) * 2), (np.r_[W[:, 0], W[:, 1]], np.r_[W[:, 1], W[:, 2]])), shape=(m, m))
    return connected_components(g, False)[1][W[:, 0]]


def sample(P, T, n, rng=np.random.default_rng(1)):
    a, b, c = P[T[:, 0]], P[T[:, 1]], P[T[:, 2]]; w = np.linalg.norm(np.cross(b - a, c - a), axis=1)
    i = rng.choice(len(T), n, p=w / w.sum()); u, v = rng.random((2, n, 1)); f = u + v > 1; u[f], v[f] = 1 - u[f], 1 - v[f]
    return a[i] + (b[i] - a[i]) * u + (c[i] - a[i]) * v


def turn(X, axis, piv, deg):
    i, j = [(1, 2), (2, 0), (0, 1)][axis]; a = np.radians(deg); Y = X.copy(); u, v = X[:, i] - piv[0], X[:, j] - piv[1]
    Y[:, i], Y[:, j] = piv[0] + u * np.cos(a) - v * np.sin(a), piv[1] + u * np.sin(a) + v * np.cos(a); return Y


def split(key, P, tris, closed):
    """tris: {sub: triangles of kind 1}; closed: triangles of kind 4. Returns [(sub, label, triangles)], hinges"""
    out, hinges, seeds = [], [], []
    allp = []
    for s, T in tris.items():
        lab = pieces(P, T)
        if key == "F15":            # front and rear half of the main door are joined in the source
            lab = lab * 2 + (P[T].mean(1)[:, 2] < -1.46)
        for q in np.unique(lab): t = T[lab == q]; p = P[np.unique(t)]; allp.append(dict(s=s, t=t, c=(p.min(0) + p.max(0)) / 2, p=p, label=None))
    area = lambda t: np.linalg.norm(np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]), axis=1).sum() / 2
    big = [q for q in allp if area(q["t"]) > .25]
    target = sample(P, closed, 9000) if len(closed) else None
    for d in DOORS.get(key, []):
        for sg in ((1, -1) if d.get("twin") else (1,)):
            at = np.array(d["at"]) * (sg, 1, 1); q = max((q for q in big if np.linalg.norm(q["c"] - at) < .22), key=lambda q: area(q["t"])); assert np.linalg.norm(q["c"] - at) < .22, (key, d, q["c"])
            g = np.array(d["g"], float) * ((sg, 1, sg) if d["axis"] == 2 else (1, 1, 1)); n = len(hinges); S = sample(P, q["t"], 1500)
            if d["how"] == "fit":
                box = lambda Y: target[((target > Y.min(0) - .12) & (target < Y.max(0) + .12)).all(1)]
                tree = cKDTree(target); cost = lambda x: np.minimum(tree.query(turn(S, d["axis"], x[:2], x[2]))[0], .3).mean() + .25 * max(0, np.hypot(x[0] - g[0], x[1] - g[1]) - .1)
                best = min((minimize(cost, g + (dx, dy, da), method="Nelder-Mead", options=dict(maxiter=300, initial_simplex=(g + (dx, dy, da)) + np.array([[0, 0, 0], [.05, 0, 0], [0, .05, 0], [0, 0, 12]]))) for dx in (0,) for dy in (0,) for da in (-12, 0, 12)), key=lambda r: r.fun)
                print(key, d["at"], sg, "hinge", np.round(best.x, 3), "error %.3f" % best.fun); g = best.x
            hinges.append(dict(slide=[(sg, 1, 1)[i] * float(w) for i, w in enumerate(d.get("slide", (0, 0, 0)))], axis=d["axis"], p=[float(g[0]), float(g[1])], a=float(g[2]), ajar=d["how"] == "ajar", leg=False)); q["label"] = f"d{n}"; seeds.append((n, cKDTree(sample(P, q["t"], 6000))))
    for q in allp:
        if q["label"]: continue
        for f in FIXED_SKIN.get(key, []):
            if np.linalg.norm(q["c"] * (np.sign(q["c"][0]), 1, 1) - f) < .1: q["label"] = "skin"
        if q["label"]: continue
        for n, tr in seeds:
            if tr.query(q["p"])[0].max() < .075: q["label"] = f"d{n}"; break
        if q["label"]: continue
        c = q["c"]
        if key == "F22" and .7 < abs(c[0]) < 1.17 and np.ptp(q["p"][:, 1]) < .11 and c[1] < -1.8: q["label"] = "none"; continue     # black slabs beside the real wells
        if key == "F22" and 1.1 < abs(c[0]) < 1.6 and (np.ptp(q["p"][:, 2]) > 1.05 or c[1] > -1.68) and c[1] > -1.7: q["label"] = "bay" if np.ptp(q["p"][:, 2]) > 1.05 else "l1" if c[0] > 0 else "l2"; continue
        if key == "F22" and np.ptp(q["p"][:, 1]) < .11 and c[1] < -1.8 and area(q["t"]) > .4 and abs(c[1] + 1.86) < .05: q["label"] = "bay"; continue
        if key == "F15" and c[2] > 4 and abs(c[1] + 1.16) < .06 and area(q["t"]) > .3: q["label"] = "bay"; continue
        if key == "F22" and abs(c[0]) < .2 and c[2] < 0: q["label"] = "none"; continue           # stray hub under the belly
        if key == "F35" and c[2] > 4.9 and .2 < abs(c[0]) < .5 and q["p"][:, 1].min() < -1.05: q["label"] = "d4" if c[0] > 0 else "d5"; continue      # door links
        if (key == "F35" and (c[2] > 4.7 or -.4 < c[2] < .6)) or (key == "F15" and c[2] > 4.6): q["label"] = "bay"; continue
        if key == "F35" and abs(c[0]) < .12 and 2 < c[2] < 3.2: q["label"] = "brace"; continue
        if key == "F35" and abs(c[0]) < .2 and q["p"][:, 2].min() < 2.6 and q["p"][:, 2].max() < 3.6 and c[2] > 2: q["label"] = "brace"; continue
        if key == "F22" and len(q["t"]) == 16 and 1.1 < abs(c[0]) < 1.3 and np.ptp(q["p"][:, 2]) > .6 and c[1] < -1.9 and q["s"] not in PLAIN: q["label"] = "none"; continue   # black twin of the leg fairing
        if key == "F16":        # trunnions, door links and brackets stay in the well
            a = abs(c[0])
            if c[2] < .6 and c[2] > -.6: q["label"] = "d0" if c[0] > 0 else "d1"; continue
            if c[2] > 1.8 and c[0] > .15: q["label"] = "d2"; continue
            if (c[2] < .6 and c[1] > -1.75 and c[2] > -1.4) or (c[2] > .6 and (c[2] < 1.8 or c[1] > -2.1)): q["label"] = "t"; continue
        q["label"] = "l0" if c[2] > .6 else ("l1" if c[0] > 0 else "l2")
    if any(q["label"] == "brace" for q in allp):      # folds up about its rear end together with the leg
        for q in allp:
            if q["label"] == "brace": q["label"] = f"d{len(hinges)}"
        hinges.append(dict(slide=[0, 0, 0], axis=0, p=[-1.08, 2.38], a=-27.5, ajar=False, leg=True))
    for s in tris:
        for l in sorted({q["label"] for q in allp if q["s"] == s}): out.append((s, l, np.concatenate([q["t"] for q in allp if q["s"] == s and q["label"] == l])))
    return out, hinges


if __name__ == "__main__":
    G = Path(__file__).resolve().parent.parent / "native" / "assets" / "gpu"; out, table, WELL = {}, {}, {}
    for key in DOORS:
        f = np.load(G / f"{key}.npz"); P = f["v"]["p"].astype(float); idx = f["i"].copy(); S = f["s"].tolist()
        get = lambda k: {i: idx[a:a + n].reshape(-1, 3) for i, (kind, a, n, *_) in enumerate(S) if kind == k}
        PLAIN.clear(); PLAIN.update(i for i, row in enumerate(S) if row[3] < 0)
        found = get(1)
        if key == "F22":            # wheel wells and struts filed under the hull, and one face of each main door
            for i, T in get(0).items():
                lab = pieces(P, T); keep = np.zeros(len(T), bool)
                for q in np.unique(lab):
                    p = P[T[lab == q]].reshape(-1, 3); lo, hi = p.min(0), p.max(0); m = (lo + hi) / 2
                    keep[lab == q] = m[1] < -1.15 and ((1.1 < abs(m[0]) < 2 and lo[2] > -4.4 and hi[2] < -1.2) or (abs(m[0]) < .5 and lo[2] > 2.6 and hi[2] < 6))
                if keep.any():
                    WELL[i] = T[keep]; T = T[~keep]; row = S[i]; n = T.size
                    idx[row[1]:row[1] + n] = T.ravel(); idx[row[1] + n:row[1] + row[2]] = WELL[i].ravel()
                    S.append([1, row[1] + n, row[2] - n, *row[3:]]); row[2] = n
            found = get(1)
        c = get(4); parts, hinges = split(key, P, {i: t.copy() for i, t in found.items()}, np.concatenate(list(c.values())) if c else [])
        subs, labels = [], {}
        for i, row in enumerate(S):
            if row[0] != 1: subs.append(row); continue
            a = row[1]
            for s, label, t in parts:
                if s != i: continue
                idx[a:a + t.size] = t.ravel(); subs.append([0 if label == "skin" else 1, a, t.size, *row[3:]])
                if label != "skin": labels[a] = label
                a += t.size
            assert a == row[1] + row[2], key
        out[key + "_i"], out[key + "_s"] = idx, np.array(subs); 
        table[key] = dict(labels=labels, hinges=hinges); N = f["v"]["n"][:, 0]; dark, white = [np.zeros(0, int)], [np.zeros(0, int)]
        for r in subs if key == "F22" else ():         # doors: skin colour outside, white inside; leg fairings white
            l = labels.get(r[1], "")
            if r[3] < 0 and l[:1] in ("d", "l") and l:
                q = np.unique(idx[r[1]:r[1] + r[2]]); o = (l[0] == "d") & (N[q] * np.sign(P[q, 0]) > 60); dark.append(q[o]); white.append(q[~o])
        out[key + "_w"], out[key + "_d"] = np.concatenate(white), np.concatenate(dark)
    np.savez_compressed(G / "gear.npz", table=json.dumps(table), **out); print("gear.npz", (G / "gear.npz").stat().st_size)
