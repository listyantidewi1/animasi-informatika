"""youtube_template.md -> youtube.md (judul, bab, durasi, layar akhir). Pakai: python3 alat/isi_youtube.py <video.mp4> <short.mp4>"""
import subprocess, sys
P = "/home/user/kurir-prod"
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
def tc(x): x = int(x); h, m, s = x // 3600, x % 3600 // 60, x % 60; return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"
v, s = sys.argv[1], sys.argv[2]; D = dur(v); DS = dur(s)
JUDUL_A = "Cara Membuat Game 3D dari Nol Pake Claude: Ketik Bareng Kode Game Motor Kurir Senja"
assert len(JUDUL_A) <= 100
bab = open(v[:-4] + "_bab.txt").read().strip()
t = open(f"{P}/youtube_template.md").read()
t = t.replace("{JUDUL_A}", JUDUL_A).replace("{BAB}", bab).replace("{DURASI}", tc(D)).replace("{AKHIR20}", tc(D - 20)).replace("{DURASI_SHORT}", f"{DS:.0f} detik")
assert "{" not in t.replace("{ ", ""), [l for l in t.splitlines() if "{" in l]
open(f"{P}/youtube.md", "w").write(t); print("ok", tc(D), len(JUDUL_A))
