# Cari kurva y^2 = x^3 + 7 (bentuk sama dengan secp256k1) berorde prima untuk berbagai ukuran bit
# Catatan: titik G diambil acak oleh PARI, jadi menjalankan ulang bisa memberi G lain.
# kurva.json di folder ini adalah hasil yang dipakai di video.
import cypari2, json, random
pari = cypari2.Pari()
random.seed(27)
hasil = {}
for bits in range(16, 57, 4):
    while True:
        p = int(pari.nextprime(random.getrandbits(bits) | (1 << (bits-1))))
        E = pari.ellinit([0, 7], p)
        n = int(pari.ellcard(E))
        if pari.isprime(n) and n != p:
            pt = pari.random(E)
            G = [int(pt[0]), int(pt[1])]
            hasil[bits] = dict(p=p, n=n, G=G)
            print(bits, p, n, G)
            break
json.dump(hasil, open('kurva.json', 'w'), indent=1)
