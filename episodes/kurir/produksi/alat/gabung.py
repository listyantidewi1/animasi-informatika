"""Gabung semua bagian (P0, P1, B01..B12) jadi satu video + .srt + daftar bab (chapter) untuk deskripsi YouTube.
Pakai: python3 alat/gabung.py <keluar.mp4>"""
import json, os, re, subprocess, sys, importlib.util
sys.path.insert(0, "/home/user/kurir-prod"); import naskah as N
P = "/home/user/kurir-prod"
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
def nama(ep):
    s = importlib.util.spec_from_file_location("s", f"{P}/{ep}/spec.py"); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.NAMA
def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}"
def tc(x): x = int(x); h, m, s = x // 3600, x % 3600 // 60, x % 60; return f"{h}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"
out = sys.argv[1]; daftar = []; t = 0.0; srt = []; k = 1; bab = []
for ep in N.URUT:
    v = f"{P}/{ep}/{nama(ep)}.mp4"; d = dur(v); daftar.append(v)
    j, sub = N.JUDUL[ep]; bab.append(f"{tc(t)} {j}" + (f": {sub}" if sub else ""))
    for blok in open(v[:-4] + ".srt").read().strip().split("\n\n"):
        L = blok.split("\n"); a, b = L[1].split(" --> ")
        sec = lambda s: int(s[:2]) * 3600 + int(s[3:5]) * 60 + int(s[6:8]) + int(s[9:12]) / 1000
        srt.append(f"{k}\n{ts(sec(a) + t)} --> {ts(sec(b) + t)}\n" + "\n".join(L[2:]) + "\n"); k += 1
    t += d
lst = out + ".daftar.txt"; open(lst, "w").write("".join(f"file '{v}'\n" for v in daftar))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", out], check=True)
os.remove(lst); open(out[:-4] + ".srt", "w").write("\n".join(srt))
bab[0] = "00:00 " + bab[0].split(" ", 1)[1]
open(out[:-4] + "_bab.txt", "w").write("\n".join(bab) + "\n")
print(out, tc(dur(out))); print("\n".join(bab))
