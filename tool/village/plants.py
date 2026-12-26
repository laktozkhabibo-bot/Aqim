"""One palm and one broad tree, as triangles; the site plants them again and again."""
import numpy as np


def palm(seed=1, n=46, M=34, fat=1.):
    """Fronds of a palm whose crown is at the origin: position, normal, (along frond, shade), tint."""
    r = np.random.default_rng(seed); P, N, A = [], [], []
    for i in range(n):
        az = i * 2.39996 + r.uniform(-.2, .2); up = 1.32 - 1.75 * (i / n) ** .85 + r.uniform(-.1, .1); L = r.uniform(2.5, 3.2) * (.72 if i < 7 else 1); droop = r.uniform(.8, 1.25) * (.55 + .5 * i / n)
        pts = []; a = up; p = np.zeros(2)
        for k in range(M + 1): pts.append((p.copy(), a)); a -= droop * 1.9 / M * (.35 + 1.3 * k / M); p = p + np.array([np.cos(a), np.sin(a)]) * L / M
        out = np.array([np.sin(az), 0, np.cos(az)]); side = np.array([np.cos(az), 0, -np.sin(az)]); twist = r.uniform(-.3, .3)
        W = lambda q: out * q[0] + np.array([0, 1, 0]) * q[1]
        for k in range(0, M, 4 if M > 20 else 6): # the rib
            q0, a0 = pts[k]; q1, _ = pts[min(M, k + (4 if M > 20 else 6))]; w0, w1 = .035 * (1 - k / M) + .006, .035 * (1 - (k + 4) / M) + .006; nn = W((-np.sin(a0), np.cos(a0)))
            for tri in ((W(q0) - side * w0, W(q0) + side * w0, W(q1) + side * w1), (W(q0) - side * w0, W(q1) + side * w1, W(q1) - side * w1)): P += tri; N += [nn] * 3; A += [(k / M, .35)] * 3
        for k in range(M // 8, M + 1):
            for hand in (-1, 1):
                q, a = pts[k]; f = k / M; ll = .62 * np.sin(np.pi * min(1, f * .92 + .1)) ** .55 * (1 - .35 * f) + .08; fwd = np.array([np.cos(a), np.sin(a)]); up1 = np.array([-np.sin(a), np.cos(a)])
                v = side * hand * (.80 - .25 * f) + W(fwd) * (.55 + .3 * f) + W(up1) * (.34 + r.uniform(-.12, .14)) + side * twist * .2; v /= np.linalg.norm(v); tip = W(q) + v * ll * r.uniform(.85, 1.1); tip[1] -= ll * .13
                w = W(fwd) * .021 * fat; nn = np.cross(v, W(fwd)) * hand; nn /= np.linalg.norm(nn); nn = nn if nn @ W(up1) > 0 else -nn
                mid = W(q) + v * ll * .5
                P += [W(q) - w, W(q) + w, mid + w * 1.25, W(q) - w, mid + w * 1.25, mid - w * 1.25, mid - w * 1.25, mid + w * 1.25, tip]; N += [nn] * 9; A += [(f, .55 + .45 * f)] * 6 + [(f, 1.)] * 3
    # dates, hanging under the crown
    return np.array(P, 'f4'), np.array(N, 'f4'), np.array(A, 'f4')


def trunk(h, seed=1, rings=26, sides=12):
    r = np.random.default_rng(seed); V, F = [], []; bend = r.uniform(-.09, .09, 2) * h
    for i in range(rings + 1):
        t = i / rings; rad = (.27 - .10 * t + .12 * np.exp(-t * 14)) * (1 + .12 * (i % 2)) * (1 + .5 * np.exp(-((t - 1) / .05) ** 2)); c = np.array([bend[0] * t * t, t * h, bend[1] * t * t])
        for k in range(sides): a = 2 * np.pi * (k + .5 * (i % 2)) / sides; V.append(c + np.array([np.cos(a) * rad, 0, np.sin(a) * rad]))
    for i in range(rings):
        for k in range(sides): a, b = i * sides + k, i * sides + (k + 1) % sides; F += [(a, a + sides, b), (b, a + sides, b + sides)]
    return np.array(V), np.array(F), np.array([bend[0], h, bend[1]])


def tree(seed=4):
    """A broad old tree about 6 m high. Returns limbs (V, F) and leaves (P, N, A) in a mixed order."""
    r = np.random.default_rng(seed); V, F, tips = [], [], []
    def limb(p, d, L, rad, level):
        n = max(3, int(7 - level)); sides = max(4, 9 - level * 2); ring0 = None
        for i in range(n + 1):
            t = i / n; q = rad * (1 - .38 * t) * (1 + (.45 * np.exp(-t * 7) if level == 0 else 0)); a = np.cross(d, [0, 0, 1.0001]); a /= np.linalg.norm(a); b = np.cross(d, a); base = len(V)
            for k in range(sides): w = 2 * np.pi * k / sides; V.append(p + (a * np.cos(w) + b * np.sin(w)) * q * (1 + .1 * r.uniform(-1, 1) * (level < 2)))
            if i:
                for k in range(sides): x, y = base - sides + k, base - sides + (k + 1) % sides; F.extend([(x, x + sides, y), (y, x + sides, y + sides)])
            if i < n:
                d = d + r.normal(0, .13 + .05 * level, 3) + np.array([0, .05 if level < 3 else -.03, 0]); d /= np.linalg.norm(d); p = p + d * L / n
                if level >= 3 and i > 0: tips.append((p.copy(), d.copy()))
        if level == 4: tips.append((p, d)); return
        kids = [5, 4, 4, 3][level]
        for k in range(kids):
            w = 2 * np.pi * (k + r.uniform(-.25, .25)) / kids + level; a = np.cross(d, [0, 0, 1.0001]); a /= np.linalg.norm(a); b = np.cross(d, a); s = [.95, .72, .7, .7][level] * r.uniform(.75, 1.2)
            e = d * np.cos(s) + (a * np.cos(w) + b * np.sin(w)) * np.sin(s); e[1] = max(e[1], -.12); e /= np.linalg.norm(e); limb(p - d * L * r.uniform(0, .16), e, L * r.uniform(.62, .82) * (.92 if level else .95), rad * [.56, .6, .58, .55][level], level + 1)
    limb(np.zeros(3), np.array([.06, 1., .03]) / np.linalg.norm([.06, 1, .03]), 1.9, .23, 0)
    T = np.array([t[0] for t in tips]); D = np.array([t[1] for t in tips]); c = T.mean(0); P, N, A = [], [], []; far = np.linalg.norm((T - c) / T.std(0), axis=1)
    want = 9000; pick = r.integers(0, len(T), want)
    for i in pick:
        p = T[i] + r.normal(0, .13, 3); u = D[i] * .6 + r.normal(0, .7, 3); u /= np.linalg.norm(u); out = (p - c) / (T.std(0) * 1.6); nn = out * .55 + np.array([0, .75, 0]) + r.normal(0, .5, 3); nn -= u * (nn @ u); nn /= np.linalg.norm(nn); s = np.cross(nn, u)
        l, w = r.uniform(.12, .2), r.uniform(.05, .075); sh = np.clip(np.linalg.norm(out) * .75, .12, 1); soft = out / max(np.linalg.norm(out), .2) * .75 + nn * .45 + np.array([0, .25, 0]); soft /= np.linalg.norm(soft)
        a, b, d1, e = p, p + u * l * .5 + s * w * .5 + nn * .012, p + u * l, p + u * l * .5 - s * w * .5 + nn * .012
        P += [a, b, d1, a, d1, e]; N += [soft] * 6; A += [(r.random(), sh)] * 6
    return np.array(V), np.array(F), np.array(P, 'f4'), np.array(N, 'f4'), np.array(A, 'f4')
