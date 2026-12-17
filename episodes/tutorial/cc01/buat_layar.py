# Menyusun layar.js (Kiko.ccLayar) dari rekaman terminal: rekaman laptop (rekaman/*.cast, sesi sungguhan), rekaman cloud
# (rekam/cloud/*.cast, layar pertama Claude Code asli; URL login disamarkan) dan rekaman susunan (rekam/sintetis/*.cast).
# Pakai: python3 buat_layar.py   (butuh node_modules di rekam/: npm install di folder rekam)
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, "rekam")
SUMBER = {"pasang": "rekam/sintetis/pasang.cast", "versi_sintetis": "rekam/sintetis/versi.cast", "folder_sintetis": "rekam/sintetis/folder.cast",
          "pertama_cloud": "rekam/cloud/pertama.cast", "login": "rekam/cloud/login.cast", "utama": "rekaman/cc01.cast"}
# penyamaran baris (panjang dijaga): nama pengguna Windows, email (cadangan; rekam.mjs sudah menyamarkan email)
SAMARAN = [[r"C:\\Users\\[^\\\s>]+", "C:\\Users\\Rani"], [r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "kamu@contoh.id"]]
json.dump(SAMARAN, open("/tmp/samaran_cc01.json", "w"))
out = {}
for nama, rel in SUMBER.items():
    p = os.path.join(H, rel)
    if not os.path.exists(p): print("lewati (belum ada):", rel); continue
    tmp = f"/tmp/layar_{nama}.json"
    subprocess.run(["node", os.path.join(R, "layar_cast.mjs"), p, tmp, "/tmp/samaran_cc01.json"], check=True)
    out[nama] = json.load(open(tmp))
js = "/* dibuat buat_layar.py — jangan disunting manual */\n(function (g) { g.Kiko.ccLayar = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "; })(typeof window !== 'undefined' ? window : globalThis);\n"
open(os.path.join(H, "layar.js"), "w").write(js); print("layar.js", len(js) // 1024, "KB:", ", ".join(out))
