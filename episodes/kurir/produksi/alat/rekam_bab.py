"""Rekam satu bagian tutorial Kurir Senja di VS Code (code-server) sesuai naskah.py + langkah.py.
python3 alat/rekam_bab.py B03   -> B03/rek.mkv + B03/rek.json; lalu kode proyek dicek sama dengan salinan bab-03."""
import sys, os, time, json, subprocess, shutil, re
sys.path.insert(0, "/home/user/kurir-prod/alat"); sys.path.insert(0, "/home/user/kurir-prod")
import naskah as N
from langkah import langkah as daftar_langkah, diff_git
from bab import B
P = "/home/user/proyek/kurir-senja"; PROD = "/home/user/kurir-prod"
ep = sys.argv[1]; n = int(ep[1:]) if ep.startswith("B") else 0
os.makedirs(f"{PROD}/{ep}", exist_ok=True)
BERKAS_KODE = ["index.html", "src", "test", "dist"]

def sh(c): return subprocess.run(c, shell=True, capture_output=True, text=True).stdout
# ---------- siapkan proyek sesuai akhir bab sebelumnya ----------
def matikan_vite_proyek():
    for d in os.listdir("/proc"):
        if not d.isdigit(): continue
        try:
            if b"vite" in open(f"/proc/{d}/cmdline", "rb").read() and os.readlink(f"/proc/{d}/cwd").startswith(P): os.kill(int(d), 15)
        except Exception: pass
matikan_vite_proyek(); time.sleep(0.5)
if ep == "P1":
    shutil.rmtree(P, ignore_errors=True); os.makedirs(P)
    sh("cp /home/user/animasi-informatika/bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip /root/Downloads/")
else:
    assert os.path.exists(f"{P}/package.json") and os.path.isdir(f"{P}/node_modules") and os.path.isdir(f"{P}/public"), "rekam P1 dulu"
    for f in BERKAS_KODE: shutil.rmtree(f"{P}/{f}", ignore_errors=True) if os.path.isdir(f"{P}/{f}") else (os.remove(f"{P}/{f}") if os.path.exists(f"{P}/{f}") else None)
    for f, t in B.get(n - 1, {}).items():
        os.makedirs(os.path.dirname(f"{P}/{f}"), exist_ok=True); open(f"{P}/{f}", "w").write(t)
subprocess.run(f"DIR={P} {PROD}/alat/reset_vs.sh", shell=True)

from rekam_vs import VS
r = VS(f"{PROD}/{ep}/rek", url=f"http://localhost:8080/?folder={P}")
L = daftar_langkah(n) if n else []

def tunggu_selesai(maks=180):
    """Tunggu perintah terminal (npm/unzip) selesai, kecuali server dev yang memang terus berjalan."""
    t0 = time.time()
    while time.time() - t0 < maks:
        ps = sh("ps -eo args")
        if not re.search(r"^(npm (install|init|test|run build)|node .*(vitest|vite build|npm-cli\.js (install|init|test|run build))|unzip)", ps, re.M): return
        time.sleep(0.3)
def ke_baris(b, kolom=1):
    r.pg.keyboard.press("Control+P"); time.sleep(0.6); r.ketik(f":{b}:{kolom}", 22, _catat=False); time.sleep(0.5); r.pg.keyboard.press("Enter"); time.sleep(0.5)
def ke_akhir_baris(f, b):
    """Kursor ke ujung baris LOGIS b (End hanya sampai ujung baris visual bila word wrap menyala). Berkas selalu disimpan tiap langkah."""
    isi = open(os.path.join(P, f)).read().split("\n"); ke_baris(b, len(isi[b - 1]) + 1)
def ketik_teks(teks):
    baris = teks.split("\n"); a = 0
    while a < len(baris) and baris[a] == "": r.tekan("Enter", 0.12); a += 1
    z = len(baris)
    while z > a and baris[z - 1] == "": z -= 1
    if z > a: r.ketik_kode("\n".join(baris[a:z]), cps=16)
    for _ in range(len(baris) - z): r.tekan("Enter", 0.12)
def simpan(): r.tekan("Control+s", 0.5)
def jalankan_op(f, s):
    """Langkah sisip/ganti/hapus pada berkas f (baris = nomor baris tempat teks baru dimulai)."""
    if r.berkas != f or not r._di_editor(): r.kamera(None); r.buka(f)
    b = s["baris"]; nama = os.path.basename(f)
    if s["n_hapus"]:
        ke_baris(b); r.kamera_editor()
        r.label(f"{nama} · hapus baris {b}" + (f"–{b + s['n_hapus'] - 1}" if s["n_hapus"] > 1 else ""), 2.8)
        for _ in range(s["n_hapus"]): r.tekan("Control+l", 0.12)  # pilih baris logis (Shift+ArrowDown ikut baris visual saat word wrap)
        time.sleep(1.1); r.tekan("Delete", 0.4)
    if s["teks"]:
        if b > 1:
            if s["n_hapus"]: simpan()
            ke_akhir_baris(f, b - 1); r.tekan("Enter", 0.2)
        else: ke_baris(1); r.tekan("Enter", 0.2); r.tekan("ArrowUp", 0.2)
        r.kamera_editor()
        if not s["n_hapus"]: r.label(f"{nama} · sisip di baris {b}", 2.8)
        ketik_teks(s["teks"])
def langkah_ke(k):
    s = L[k - 1]; f = s["berkas"]
    if s["jenis"] == "baru":
        r.kamera(None)
        if not r._di_editor(): r.fokus_editor()
        r.berkas_baru(f, akar=True); r.kamera_editor(); ketik_teks(s["teks"])
    elif s["jenis"] == "lanjut":
        if r.berkas != f: r.buka(f); r.tekan("Control+End", 0.3)
        r.kamera_editor(); r.tekan("Enter", 0.12); r.tekan("Enter", 0.2); ketik_teks(s["teks"])
    else:
        jalankan_op(f, s)
    if s["jenis"] in ("baru", "lanjut") and not (k < len(L) and L[k]["jenis"] == "lanjut" and L[k]["berkas"] == f):
        r.tekan("Enter", 0.15)  # baris baru di akhir berkas
    simpan()
def term(cmd, tunggu):
    if r._di_editor() or not getattr(r, "_term", False): r.fokus_terminal(); time.sleep(0.3)
    r._term = True; r.kamera_terminal(); r.terminal(cmd, tunggu=tunggu)
    if "npm run dev" not in cmd: tunggu_selesai()
    time.sleep(0.6)
def pkg():
    """Ubah package.json hasil npm init menjadi versi tutorial: type module + tiga script."""
    f = "package.json"; t = open(f"{P}/{f}").read(); L0 = t.split("\n"); out = []
    i = 0
    while i < len(L0):
        x = L0[i]
        if x.strip().startswith('"type":'): i += 1; continue
        if x.strip().startswith('"main":'): out.append('  "type": "module",'); i += 1; continue
        if x.strip().startswith('"scripts":'):
            out += ['  "scripts": {', '    "dev": "vite --host",', '    "build": "vite build",', '    "test": "vitest run"', '  },']
            while not L0[i].strip().startswith("}"): i += 1
            i += 1; continue
        out.append(x); i += 1
    target = "\n".join(out)
    if r.berkas != f: r.kamera(None); r.fokus_editor(); r.buka(f)
    for s in diff_git(f, t, target): jalankan_op(f, s)
    simpan()

# ---------- rekam ----------
if ep != "P1" and ep != "B01":
    # server dev sudah berjalan di terminal pertama seperti di akhir bab sebelumnya
    r.fokus_terminal(); time.sleep(0.4); r.terminal("npm run dev", tunggu=3.0, ikuti=False); r._term = True
    r.fokus_editor(); time.sleep(0.3)
r.mulai(); r.kamera(None); time.sleep(0.8)
for no, beat in enumerate(N.N[ep], 1):
    if not beat["aksi"]: continue
    r.tanda(f"b{no:02d}")
    for a in beat["aksi"]:
        if isinstance(a, str) and a.startswith("L"):
            m = re.match(r"L(\d+)(?:-L(\d+))?$", a); k0 = int(m.group(1)); k1 = int(m.group(2) or k0)
            for k in range(k0, k1 + 1): langkah_ke(k)
        elif a == "PKG": pkg()
        elif a == "TERM": r.perintah("Terminal: Create New Terminal", 1.2); r._term = True; r.kamera_terminal()
        elif a == "TERM2": r.perintah("Terminal: Create New Terminal", 1.2); r._term = True; r.kamera_terminal()
        elif a == "ASET": pass
        elif isinstance(a, tuple) and a[0] == "term": term(a[1], a[2])
    time.sleep(1.0); r.tanda(f"b{no:02d}_akhir")
time.sleep(0.8); r.kamera(None); time.sleep(1.0); r.selesai()

# ---------- cek kode hasil rekaman ----------
if n:
    beda = [f for f, t in B[n].items() if not os.path.exists(f"{P}/{f}") or open(f"{P}/{f}").read() != t]
    if beda:
        print("GAGAL: kode berbeda dari salinan bab:", beda)
        for f in beda: print(sh(f"diff <(echo) /dev/null; true") or "", end="")
        sys.exit(1)
    print("kode sama dengan salinan bab", n)
else:
    print(open(f"{P}/package.json").read())
