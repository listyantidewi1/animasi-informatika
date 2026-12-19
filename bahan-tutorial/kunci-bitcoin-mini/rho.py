# Pollard rho untuk logaritma diskret kurva eliptik y^2 = x^3 + 7 (mod p)
# Diberi titik G dan Q = k*G, cari k. Dipakai untuk demo video D27.
import json, random, sys, time

def tambah(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x1, y1 = P; x2, y2 = Q
    if x1 == x2 and (y1 + y2) % p == 0: return None
    if P == Q: m = 3 * x1 * x1 * pow(2 * y1, -1, p) % p
    else:      m = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (m * m - x1 - x2) % p
    return (x3, (m * (x1 - x3) - y1) % p)

def kali(k, P, p):
    R = None
    while k:
        if k & 1: R = tambah(R, P, p)
        P = tambah(P, P, p); k >>= 1
    return R

def rho(G, Q, n, p, seed=1):
    rnd = random.Random(seed)
    # 20 "langkah acak" tetap: titik a*G + b*Q
    L = []
    for _ in range(20):
        a, b = rnd.randrange(n), rnd.randrange(n)
        L.append((a, b, tambah(kali(a, G, p), kali(b, Q, p), p)))
    def langkah(X, a, b):
        i = X[0] % 20
        la, lb, LP = L[i]
        return tambah(X, LP, p), (a + la) % n, (b + lb) % n
    a0, b0 = rnd.randrange(n), rnd.randrange(n)
    kura = (tambah(kali(a0, G, p), kali(b0, Q, p), p), a0, b0)
    kelinci = kura
    lompat = 0
    while True:
        kura = langkah(*kura)
        kelinci = langkah(*langkah(*kelinci))
        lompat += 3
        if kura[0] == kelinci[0]:
            _, a1, b1 = kura; _, a2, b2 = kelinci
            if (b2 - b1) % n == 0: return None, lompat
            return (a1 - a2) * pow(b2 - b1, -1, n) % n, lompat

if __name__ == '__main__':
    K = json.load(open('kurva.json'))
    for bits in sys.argv[1:]:
        c = K[bits]; p, n, G = c['p'], c['n'], tuple(c['G'])
        rahasia = random.Random(int(bits)).randrange(1, n)
        Q = kali(rahasia, G, p)
        t = time.time(); k, lompat = rho(G, Q, n, p)
        dt = time.time() - t
        print(f"{bits} bit: kunci={k} benar={k == rahasia} lompatan={lompat:,} waktu={dt:.2f} dtk", flush=True)
