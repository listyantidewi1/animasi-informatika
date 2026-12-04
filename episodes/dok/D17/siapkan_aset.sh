#!/bin/bash
# D17 — potong rekaman OBS Bu Dewi (prompt interaktif laravel new, 4-5 Des 2026) menjadi bingkai JPEG di aset/ (tidak di-commit).
# Sumber: Library /mnt/project-files/laravel-rust-go/D17/obs/obs_{php,rust,go}.mp4. Bingkai kembar dibuang; aset/obs.json = urutan per klip.
set -e
cd "$(dirname "$0")"; SRC=${SRC:-/mnt/project-files/laravel-rust-go/D17/obs}
mkdir -p aset; rm -f aset/obs_*.jpg
python3 - "$SRC" <<'P'
import subprocess, sys, hashlib, json, os, glob
src = sys.argv[1]; FPS = 8
K = {"php": (17.0, 29.5), "rust": (17.0, 26.0), "go": (13.0, 20.5)}
out = {"fps": FPS, "w": 840, "h": 620}
for k, (a, b) in K.items():
    tmp = f"/tmp/obs_{k}"; os.makedirs(tmp, exist_ok=True); [os.remove(f) for f in glob.glob(tmp + "/*.jpg")]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(b - a), "-i", f"{src}/obs_{k}.mp4", "-vf", f"fps={FPS},crop=840:620:0:40", "-q:v", "3", f"{tmp}/%04d.jpg"], check=True)
    seq, last, n = [], None, 0
    for f in sorted(glob.glob(tmp + "/*.jpg")):
        h = hashlib.md5(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", "scale=210:160,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout).hexdigest()
        if h != last: n += 1; os.replace(f, f"aset/obs_{k}_{n:03d}.jpg"); last = h
        seq.append(n)
    out[k] = seq; print(k, len(seq), "bingkai,", n, "unik")
open("aset/obs.json", "w").write(json.dumps(out)); open("obs.js", "w").write("/* D17 — urutan bingkai rekaman OBS (dibuat siapkan_aset.sh). */\n(function (g) { g.Kiko.d17obs = " + json.dumps(out) + "; })(typeof window !== \"undefined\" ? window : globalThis);\n")
P
