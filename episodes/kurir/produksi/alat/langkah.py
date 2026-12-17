"""Langkah ketik per bab: berkas baru dipotong per paragraf (baris kosong), berkas lama lewat diff baris.
Dipakai untuk naskah (nomor langkah) dan rekam.py (urutan ketikan)."""
import difflib, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from bab import B
URUT = ["package.json", "index.html", "src/style.css", "src/dunia.js", "src/kota.js", "src/motor.js", "test/fisika.test.js", "src/input.js",
        "src/model.js", "src/kamera.js", "src/tabrakan.js", "src/paket.js", "src/hud.js", "src/misi.js", "src/lalulintas.js", "src/cuaca.js", "src/main.js"]
URUT_BAB = {9: ["src/motor.js", "src/paket.js", "index.html", "src/style.css", "src/hud.js", "src/misi.js", "src/main.js"],
            11: ["src/dunia.js", "src/model.js", "src/cuaca.js", "src/main.js"],
            12: ["index.html", "src/style.css", "src/input.js"]}
def paragraf(teks, maks=22):
    """Potong teks berkas baru di baris kosong tingkat atas; potongan kecil digabung sampai ±maks baris."""
    L = teks.rstrip("\n").split("\n"); blok = []; cur = []
    for x in L:
        if x.strip() == "" and cur: blok.append(cur); cur = []
        else: cur.append(x)
    if cur: blok.append(cur)
    out = []
    for b in blok:
        if out and len(out[-1]) + len(b) + 1 <= maks and len(b) < 6: out[-1] = out[-1] + [""] + b
        else: out.append(b)
    return out
import subprocess, re, tempfile
def diff_git(f, ta, tb):
    """Hunk -U0 dari git diff (histogram + indent heuristic: potongan dimulai/berakhir di tempat yang wajar)."""
    with tempfile.TemporaryDirectory() as d:
        open(f"{d}/a", "w").write(ta); open(f"{d}/b", "w").write(tb)
        out = subprocess.run(["git", "diff", "--no-index", "--histogram", "--indent-heuristic", "-U0", f"{d}/a", f"{d}/b"], capture_output=True, text=True).stdout
    a = ta.rstrip("\n").split("\n"); b = tb.rstrip("\n").split("\n"); hasil = []; geser = 0
    for m in re.finditer(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@", out, re.M):
        i1, ni, j1, nj = int(m.group(1)), int(m.group(2) or 1), int(m.group(3)), int(m.group(4) or 1)
        i0 = i1 - 1 if ni else i1; j0 = j1 - 1 if nj else j1   # indeks 0-based baris pertama hunk (ni=0: sisip SESUDAH baris i1)
        jenis = "ganti" if ni and nj else ("hapus" if ni else "sisip")
        hasil.append(dict(berkas=f, jenis=jenis, baris=i0 + 1 + geser, n_hapus=ni, teks="\n".join(b[j0:j0 + nj]), lama="\n".join(a[i0:i0 + ni])))
        geser += nj - ni
    # potong sisipan panjang per paragraf: potongan berikutnya disisipkan tepat di bawah potongan sebelumnya
    pecah = []
    for h in hasil:
        L = h["teks"].split("\n") if h["teks"] else []
        if len(L) <= 24: pecah.append(h); continue
        awal_kosong = L and L[0] == ""
        bag = paragraf("\n".join(L[1:] if awal_kosong else L))
        baris = h["baris"]
        bagian = [(([""] if (k == 0 and awal_kosong) or k > 0 else []) + p) for k, p in enumerate(bag)]
        n_sisa = len(L) - sum(len(t) for t in bagian)  # baris kosong di ujung hunk yang terbuang oleh paragraf()
        if n_sisa > 0 and L[-n_sisa:] == [""] * n_sisa: bagian[-1] = bagian[-1] + [""] * n_sisa
        assert sum(bagian, []) == L, (f, h["baris"], "pecahan paragraf tidak utuh")
        for k, t in enumerate(bagian):
            pecah.append(dict(h, jenis=h["jenis"] if k == 0 else "sisip", baris=baris, n_hapus=h["n_hapus"] if k == 0 else 0, teks="\n".join(t), lama=h["lama"] if k == 0 else ""))
            baris += len(t)
    return pecah
def langkah(n):
    lama = B.get(n - 1, {}); baru = B[n]; urut = URUT_BAB.get(n, URUT); hasil = []
    berkas = [f for f in urut if f in baru] + sorted(f for f in baru if f not in urut)
    for f in berkas:
        if f not in lama:
            for i, p in enumerate(paragraf(baru[f])):
                hasil.append(dict(berkas=f, jenis="baru" if i == 0 else "lanjut", teks="\n".join(p)))
            continue
        if lama[f] == baru[f]: continue
        hasil += diff_git(f, lama[f], baru[f])
    return hasil
if __name__ == "__main__":
    for n in ([int(x) for x in sys.argv[1:]] or B):
        print(f"===== BAB {n}")
        for k, s in enumerate(langkah(n), 1):
            t = s["teks"].split("\n"); c = len(s["teks"].replace(" ", ""))
            print(f"L{k:02d} {s['jenis']:6} {s['berkas']:20} baris {s.get('baris','-')} -{s.get('n_hapus',0)} +{len(t) if s['teks'] else 0} ({c} kar) | {t[0][:70]}")
