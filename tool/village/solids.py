"""Clay houses, as a hand would shape them: soft solids, cut and joined, then turned to meshes."""
import numpy as np
from skimage.measure import marching_cubes
import layout

V = .1


def box(p, c, h, r=.1):
    q = [np.abs(p[i] - c[i]) - (h[i] - r) for i in range(3)]
    return np.sqrt(sum(np.maximum(a, 0) ** 2 for a in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - r


def join(a, b, k=.12):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)


def cut(a, b, k=.05): return -join(-a, b, k)


def arch(u, y, w, h):
    """A pointed opening w wide and h high, standing on y = 0, as a flat distance."""
    s = h - w * .62; r = w * .86  # two arcs that meet at the crown
    lower = np.maximum(np.abs(u) - w / 2, y - s); up = np.maximum(np.hypot(np.abs(u) + (r - w / 2), y - s) - r, s - y)
    return np.maximum(np.minimum(lower, up), -y - .3)


def extrude(d, t, half): return np.maximum(d, np.abs(t) - half)


def house(kind, w, d, h, seed):
    """Returns the solid and its openings: (kind, x, y, z, turn, width, height)."""
    rng = np.random.default_rng(seed); top = h + 3.6 if kind != 'mosque' else 19.5
    wide = w / 2 + (2.6 if kind in ('two',) else 1.0); deep = d / 2 + 1.0
    if kind == 'mosque': wide, deep = w / 2 + 3.4, d / 2 + 3.2
    ax = [np.arange(-wide, wide, V), np.arange(-1.0, top, V), np.arange(-deep, deep, V)]
    X, Y, Z = np.meshgrid(*ax, indexing='ij', sparse=True); X, Y, Z = [np.asarray(a, np.float32) for a in (X, Y, Z)]
    n1 = layout.noise(X[:, 0] / 1.9 + seed + .37, Z[0, 0] / 1.9 + .31 + 0 * X[:, 0], 7)[:, None, :].astype('f4'); n2 = layout.noise(Y[0, :, 0][None, :] / 1.6 + .43, (X[:, 0, 0][:, None]) / 1.9 + seed, 8)[:, :, None].astype('f4')
    lean = 1 + np.clip(h - Y, 0, None) * .012; P = [X / lean, Y, Z / lean]; ops = []
    def flat(hh, x0, z0, ww, dd, wall=.36, para=.42):
        s = box(P, (x0, (hh - 1) / 2, z0), (ww / 2, (hh + 1) / 2, dd / 2), .17)
        return cut(s, box(P, (x0, hh, z0), (ww / 2 - wall, para, dd / 2 - wall), .1), .08)
    def ball(x0, y0, z0, r, sq=1.08): return (np.sqrt((X - x0) ** 2 + ((Y - y0) / sq) ** 2 + (Z - z0) ** 2) - r)
    if kind == 'cube':
        s = flat(h, 0, 0, w, d)
        for sx in (-1, 1): s = join(s, box(P, (sx * (w / 2 - .25), h + .12, d / 2 - .25), (.24, .3, .24), .16), .2)
    elif kind == 'two':
        s = flat(h, 0, 0, w, d); k = rng.choice([-1, 1]); s = join(s, flat(h + 2.5, k * w * .22, -d * .12, w * .5, d * .7), .15)
        steps = 11
        for i in range(steps): # stairs up the side
            hh = (i + 1) * h / steps; z0 = d / 2 - .4 - i * .5; s = np.minimum(s, box(P, (-k * (w / 2 + .55), hh / 2 - .5, z0 - .1), (.62, hh / 2 + .5, .36), .05))
        ops.append(('window', k * w * .22, h + .95, d * .23 + .0, 0, .8, 1.05))
    elif kind == 'dome':
        s = flat(h, 0, 0, w, d, para=.3); r = min(w, d) * .33; s = join(s, np.maximum(ball(0, h + .25, 0, r), h - .4 - Y), .3)
        s = join(s, np.maximum(np.hypot(X, Z) - r - .12, np.abs(Y - h - .1) - .32), .15); s = join(s, box(P, (0, h + r * 1.08 + .35, 0), (.09, .28, .09), .09), .25)
    elif kind == 'vault':
        s = box(P, (0, (h - 1) / 2, 0), (w / 2, (h + 1) / 2, d / 2), .2); rv = w / 4
        for sx in (-1, 1): s = join(s, np.maximum(np.maximum(np.hypot(X - sx * rv, (Y - h + .15) / .95) - rv * .94, np.abs(Z) - d / 2 + .12), h - .6 - Y), .22)
    else: # the mosque: hall, dome, a porch of three arches, and the minaret
        s = flat(h, 0, -1, w, d - 2); r = 3.0
        s = join(s, np.maximum(np.maximum(np.abs(X) + 0 * Z, np.abs(Z + 1)), (np.abs(X) + np.abs(Z + 1)) * .7071) - r - .2 + np.maximum(np.abs(Y - h - .4) - .75, -.1) * 1.4 + .12, .15)
        s = join(s, np.maximum(ball(0, h + 1.0, -1, r * .98, 1.12), h - Y), .1); s = join(s, box(P, (0, h + 4.75, -1), (.08, .5, .08), .08), .5)
        por = box(P, (0, 1.6, d / 2 - .3), (w / 2, 2.6, 1.5), .16); por = cut(por, box(P, (0, 1.4, d / 2 - .75), (w / 2 - .5, 2.1, 1.05), .1))
        for x0 in (-4.5, 0, 4.5): por = cut(por, extrude(arch(X - x0, Y, 2.7, 3.3), Z - (d / 2 + 1), 1.0), .06)
        s = cut(s, extrude(arch(X, Y, 1.7, 2.9), Z - (d / 2 - 2), .45)); s = join(s, por, .08)
        mx, mz = w / 2 - .4, d / 2 + .3; a = np.maximum(np.abs(X - mx), np.abs(Z - mz)); half = 1.55 - Y * .035
        m = np.maximum(a - half, Y - 11.4) - .06; m = join(m, np.maximum(a - 1.62, np.abs(Y - 11.35) - .22) - .05, .3); m = cut(m, np.maximum(a - 1.28, np.abs(Y - 12.0) - .45), .05)
        o = np.maximum(a, (np.abs(X - mx) + np.abs(Z - mz)) * .7071); m = join(m, np.maximum(o - .82, np.abs(Y - 13.0) - 2.0) - .05, .08)
        for q in (0, 1): m = cut(m, extrude(arch((X - mx) if q else (Z - mz), Y - 12.5, .72, 1.75), 0 * X, 9), .04)
        m = join(m, np.maximum(o - .98, np.abs(Y - 14.95) - .1) - .04, .1); m = join(m, np.maximum(np.sqrt((X - mx) ** 2 + ((Y - 15.05) / 1.35) ** 2 + (Z - mz) ** 2) - .86, 15 - Y), .1)
        for yy in (4.2, 7.8): m = cut(m, extrude(arch(X - mx, Y - yy, .5, 1.3), Z - mz - 1.5, .5), .04); m = cut(m, extrude(arch(Z - mz, Y - yy, .5, 1.3), X - mx - 1.5, .5), .04)
        s = join(s, m, .1); ops += [('door', 0, 0, d / 2 - 2.32, 0, 1.7, 2.9), ('finial', 0, h + 5.2, -1, 0, .5, 0), ('finial', mx, 16.2, mz, 0, .42, 0), ('lamp', mx, 13.2, mz, 0, 0, 0)]
        for x0 in (-4.6, 4.6): ops.append(('window', x0, 1.1, d / 2 - 2.0, 0, .9, 1.4))
        for z0 in (-4, 0): ops += [('window', w / 2, 1.5, z0, 90, .9, 1.5), ('window', -w / 2, 1.5, z0, -90, .9, 1.5)]
    if kind != 'mosque':
        x0 = rng.choice([-1, 1]) * w * .2 if kind != 'dome' else 0
        ops.append(('door', x0, 0, d / 2 - .04, 0, 1.15, 2.25)); ops.append(('window', -x0 if x0 else w * .3, 1.15, d / 2 - .03, 0, .8, 1.1))
        if x0 == 0: ops.append(('window', -w * .3, 1.15, d / 2 - .03, 0, .8, 1.1))
        for q in (90, -90):
            if not (kind == 'two'): ops.append(('window', (w / 2 - .03) * (1 if q > 0 else -1), 1.25, rng.uniform(-.8, .8), q, .75, 1.05))
    for i, (what, x, y, z, q, a, b) in enumerate(ops):
        if what not in ('door', 'window') or kind == 'mosque' and what == 'door': continue
        U, T = (X - x, Z - z) if q in (0, 180) else (Z - z, X - x)
        s = cut(s, extrude(arch(U, Y - y, a, b), T, .30), .05)
        if what == 'window': s = join(s, box([U, Y, T], (0, y - .07, 0), (a / 2 + .12, .07, .12), .05), .05)
    if kind in ('cube', 'dome') and rng.random() < .7: # a clay bench by the door
        s = join(s, box(P, (w * .28 * rng.choice([-1, 1]), .15, d / 2 + .25), (1.0, .32, .38), .1), .1)
    s = s + n1 * .035 + n2 * .035
    return mesh(s, ax), ops


def mesh(s, ax):
    s = np.broadcast_to(s, tuple(len(a) for a in ax)).astype('f4').copy()
    for i in range(3): # close the box
        for e in (0, -1): s[tuple(e if j == i else slice(None) for j in range(3))] = 1
    v, f, _, _ = marching_cubes(s, 0); v = v * V + [a[0] for a in ax]
    return v, f[:, ::-1]


def wall(line, h, t=.42, bump=.03, seed=0, flat=False):
    """A low wall of field stones along points on the ground."""
    line = np.asarray(line); lo, hi = line[:, [0, 2]].min(0) - 1, line[:, [0, 2]].max(0) + 1; y0 = line[:, 1].min() - .6
    ax = [np.arange(lo[0], hi[0], .08), np.arange(y0, line[:, 1].max() + h + .5, .08), np.arange(lo[1], hi[1], .08)]
    X, Z = np.meshgrid(ax[0], ax[2], indexing='ij'); best = np.full(X.shape, 1e9); g = np.zeros(X.shape)
    for a, b in zip(line, line[1:]):
        d = np.array([b[0] - a[0], b[2] - a[2]]); k = np.clip(((X - a[0]) * d[0] + (Z - a[2]) * d[1]) / (d @ d), 0, 1); r = np.hypot(X - a[0] - k * d[0], Z - a[2] - k * d[1])
        g = np.where(r < best, a[1] + k * (b[1] - a[1]), g); best = np.minimum(best, r)
    n = layout.noise(X / .5, Z / .5, 11 + seed); Y = ax[1][None, :, None]; rr = .12 if not flat else .05
    q0 = best[:, None, :] - (t / 2 - rr) + layout.noise(Y / .35, (X + Z)[:, None, :] / .45, 12) * bump; q1 = Y - (g[:, None, :] + h - rr) + n[:, None, :] * (bump * .8 if not flat else .006)
    s = np.sqrt(np.maximum(q0, 0) ** 2 + np.maximum(q1, 0) ** 2) + np.minimum(np.maximum(q0, q1), 0) - rr
    for i in range(3):
        for e in (0, -1): s[tuple(e if j == i else slice(None) for j in range(3))] = 1
    v, f, _, _ = marching_cubes(s.astype('f4'), 0); return v * .08 + [a[0] for a in ax], f[:, ::-1]


def gateway(w, h, deep, wide):
    """An arch over the path; its middle at x = 0, the path along z."""
    ax = [np.arange(-wide / 2 - .4, wide / 2 + .4, V), np.arange(-1, h + 2.6, V), np.arange(-deep / 2 - .4, deep / 2 + .4, V)]
    X, Y, Z = np.meshgrid(*ax, indexing='ij'); P = [X, Y, Z]
    s = box(P, (0, (h + .9) / 2, 0), (wide / 2, (h + 1.4) / 2 + .5, deep / 2), .16); s = cut(s, extrude(arch(X, Y, w, h), Z, 9), .1)
    s = cut(s, extrude(np.maximum(arch(X, Y, w + .7, h + .4), -arch(X, Y, w + .25, h + .15)), np.abs(Z) - deep / 2, .06), .04)
    s = join(s, box(P, (0, h + 1.35, 0), (wide / 2 + .1, .12, deep / 2 + .1), .06), .08)
    return mesh(s + layout.noise(X / 2.3 + .37, Y / 2.1 + .41, 13) * .022, ax)
