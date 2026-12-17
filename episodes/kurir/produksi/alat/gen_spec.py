"""Buat <EP>/spec.py untuk rakit.py dari naskah.py (tampilan per beat) + rekaman yang sudah ada.
Pakai: python3 alat/gen_spec.py [EP ...]   (tanpa argumen: semua EP)"""
import json, os, re, sys, pprint
sys.path.insert(0, "/home/user/kurir-prod")
import naskah as N
P = "/home/user/kurir-prod"
KLIP = f"{P}/klip"; KLIP_D24 = "/home/user/klip"
JUDUL_BAB = [N.JUDUL[f"B{n:02d}"][1] for n in range(1, 13)]
# kalimat (indeks) tempat bagian rekaman/klip mulai, bila tidak bawaan
JANGKAR = {("B02", 1): 3, ("B12", 1): 2, ("B05", 10): 4, ("B07", 4): 4, ("B11", 2): 2,
           ("B01", 6): {"klip": 2}, ("B02", 4): {"klip": 2}, ("B03", 10): {"klip": 2}, ("B04", 10): {"klip": 1}, ("B05", 15): {"klip": 1},
           ("B06", 7): {"klip": 1}, ("B07", 9): {"klip": 2}, ("B08", 6): {"klip": 3}, ("B09", 15): {"klip": 2}, ("B10", 11): {"klip": 1},
           ("B11", 10): {"klip": 1}, ("B12", 4): {"klip": 2}}
# kalimat tempat tiap baris catatan muncul
MUNCUL = {("B05", 10): [1, 2], ("B07", 4): [1, 2, 5], ("B09", 5): [1, 2, 3], ("B10", 3): [1, 1, 2], ("B11", 2): [1, 1, 2],
          ("P1", 1): [0, 1, 1], ("B12", 4): [0, 1, 2]}
# montase versi lengkap (bab 12, beat 6): (klip D24, dari, sampai, jangkar kalimat)
LENGKAP = [("kota_drone_senja", 0, 6, 0), ("zebra_rhk", 0, 3.5, 1), ("gerobak_malam", 0, 3, None), ("kucing", 0, 3.5, None),
           ("gang_melati", 0, 5, None), ("hook_kopi", 0, 7, 2)]
ASET_URL = ["github.com/listyantidewi1/animasi-informatika", "/raw/main/bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip"]

def kalimat(teks): return [k for k in re.split(r"(?<=[.!?])\s+", teks) if k.strip()]

def pastikan_klip(base, nama, src_mp4, durasi):
    """Klip dipakai rakit sebagai rekaman bernama <nama> (butuh <nama>.json dan <nama>_cam.mp4 di folder EP)."""
    j = f"{base}/{nama}.json"
    if not os.path.exists(j):
        json.dump({"src": [1920, 1080], "durasi": durasi, "tanda": [], "kamera": [], "label": [], "berkas": [], "ketik": []}, open(j, "w"))
    cam = f"{base}/{nama}_cam.mp4"
    if os.path.islink(cam) or os.path.exists(cam): os.remove(cam)
    os.symlink(src_mp4, cam)

def buat(ep):
    base = f"{P}/{ep}"; bab_no = 0 if ep == "P0" else int(ep[1:]) if ep[0] == "B" else 0
    rek = None
    if os.path.exists(f"{base}/rek.json"): rek = dict((n, t) for t, n in json.load(open(f"{base}/rek.json"))["tanda"])
    rekaman = ["rek"] if rek else []; beats = {}
    for no, b in enumerate(N.N[ep], 1):
        kal = kalimat(b["teks"]); n = len(kal); tampil = b["tampil"] or (["rek"] if b["aksi"] else None)
        assert tampil, (ep, no, "beat tanpa tampilan")
        jk = JANGKAR.get((ep, no)); parts = []; ada_adegan = False
        for x in tampil:
            if x == "rek":
                assert rek and f"b{no:02d}" in rek, (ep, no, "rekaman belum ada")
                p = dict(k="rek", a=f"b{no:02d}", b=f"b{no:02d}_akhir")
                if isinstance(jk, int): p["kalimat"] = jk
                elif ada_adegan and n >= 3: p["kalimat"] = n - 1
                parts.append(p)
            elif x[0] == "kartu":
                j, sub = N.JUDUL[ep]
                parts.append(dict(k="adegan", nama="kartuBab", min=5.0, bobot=.2,
                                  a=dict(bab=("Bab %d" % bab_no) if ep[0] == "B" else j, judul=sub, sub="", no=bab_no)))
                ada_adegan = True
            elif x[0] == "klip":
                _, nama, a, bb = x
                if ep == "B12" and nama == "p0":  # versi lengkap: montase klip D24
                    for i, (k, k0, k1, kj) in enumerate(LENGKAP):
                        nm_ = f"lengkap_{k}"; pastikan_klip(base, nm_, f"{KLIP_D24}/{k}.mp4", k1)
                        if nm_ not in rekaman: rekaman.append(nm_)
                        p = dict(k="klip", r=nm_, a=k0, b=k1, asli=True)
                        if kj is not None: p["kalimat"] = kj
                        parts.append(p)
                    continue
                if nama == "p0": nama = ["p0a", "p0b", "p0c"][no - 1]; a, bb = 0, None
                info = json.load(open(f"{KLIP}/{nama}.json")); nm_ = f"klip_{nama}"
                pastikan_klip(base, nm_, f"{KLIP}/{nama}_cam.mp4", info["durasi"])
                if nm_ not in rekaman: rekaman.append(nm_)
                p = dict(k="klip", r=nm_, a=a, b=bb if bb is not None else info["durasi"], asli=True)
                if isinstance(jk, dict) and "klip" in jk: p["kalimat"] = jk["klip"]
                parts.append(p)
            elif x[0] == "catatan":
                _, judul, baris, warna = x
                a = dict(judul=judul, baris=baris, warna=warna)
                if (ep, no) in MUNCUL: a["muncul"] = MUNCUL[(ep, no)]
                p = dict(k="adegan", nama="cekAI" if warna == "coral" else "catatanK", min=6.0, a=a)
                sebelum = f"b{no - 1:02d}_akhir"
                if rek and sebelum in rek: p["bg"] = ["rek", sebelum]
                parts.append(p); ada_adegan = True
            elif x[0] == "diagram":
                _, nama, a = x; a = dict(a)
                if nama == "peta": a["bab"] = JUDUL_BAB
                parts.append(dict(k="adegan", nama=nama, min=6.0, bobot=2, a=a)); ada_adegan = True
        if ep == "P1" and no == 6:  # alamat unduhan aset tampil dulu, baru perintah unzip
            parts.insert(0, dict(k="adegan", nama="catatanK", min=8.0, a=dict(judul="Unduh aset game", baris=["Tekstur Poly Haven (CC0) dan model motor + helm", "Ekstrak ke folder kurir-senja → folder public"], warna=None, url=ASET_URL),
                                 bg=["rek", "b05_akhir"]))
        beats[no] = parts
    nama = {"P0": "P0_Pembuka", "P1": "P1_Persiapan"}.get(ep, f"{ep}_" + re.sub(r"[^A-Za-z0-9]+", "_", N.JUDUL[ep][1]).strip("_"))
    with open(f"{base}/spec.py", "w") as f:
        f.write(f'"""Spesifikasi rakit {ep} (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""\n')
        f.write(f"NAMA = {nama!r}\nREKAMAN = {rekaman!r}\nBEATS = ")
        f.write(pprint.pformat(beats, width=160, sort_dicts=False) + "\n")
    print(ep, nama, len(beats), "beat", rekaman)

if __name__ == "__main__":
    for ep in (sys.argv[1:] or N.URUT): buat(ep)
