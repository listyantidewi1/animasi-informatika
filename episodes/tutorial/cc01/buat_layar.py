# Menyusun layar.js (Kiko.ccLayar) dari rekaman terminal: rekaman laptop (rekaman/*.cast, sesi sungguhan), rekaman cloud
# (rekam/cloud/*.cast, layar pertama Claude Code asli; URL login disamarkan) dan rekaman susunan (rekam/sintetis/*.cast).
# Pakai: python3 buat_layar.py   (butuh node_modules di rekam/: npm install di folder rekam)
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, "rekam")
SUMBER = {"pasang": "rekam/sintetis/pasang.cast", "versi_sintetis": "rekam/sintetis/versi.cast", "folder_sintetis": "rekam/sintetis/folder.cast",
          "pertama_cloud": "rekam/cloud/pertama.cast", "login": "rekam/cloud/login.cast", "utama": "rekaman/cc01.cast"}
# rekaman mentah laptop TIDAK disimpan di repo publik (memuat nama pengguna Windows dan daftar konektor pribadi);
# salinannya ada di Library proyek. layar.js yang di-commit sudah disamarkan.
if not os.path.exists(os.path.join(H, SUMBER["utama"])): SUMBER["utama"] = "/mnt/project-files/claude-code-pemula/rekaman-mentah/cc01.cast"
# penyamaran baris (panjang dijaga): nama pengguna Windows, email (cadangan; rekam.mjs sudah menyamarkan email)
SAMARAN = [[r"C:\\Users\\[^\\\s>]+", "C:\\Users\\Rani"], [r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "kamu@contoh.id"],
           [r"C:/Users/[^/\s\"]+", "C:/Users/Rani"],
           # rekaman cloud dibuat dengan versi 2.1.351; disamakan dengan versi rekaman laptop
           [r"2\.1\.351", "2.1.345"],
           # jawaban /init menyebut aplikasi lain yang terpasang di laptop: baris itu dikosongkan
           [r".*(Satu tawaran: di komputer ini|[Cc]odex|/import|claude import).*", ""],
           # nama konektor pribadi yang muncul di daftar perintah garis miring
           [r"([Ff]igma|[Vv]ercel|vid[Ii][Qq])", "Konektor"]]
json.dump(SAMARAN, open("/tmp/samaran_cc01.json", "w"))
out = {}
for nama, rel in SUMBER.items():
    p = os.path.join(H, rel)
    if not os.path.exists(p): print("lewati (belum ada):", rel); continue
    tmp = f"/tmp/layar_{nama}.json"
    subprocess.run(["node", os.path.join(R, "layar_cast.mjs"), p, tmp, "/tmp/samaran_cc01.json"], check=True)
    out[nama] = json.load(open(tmp))
js = "/* dibuat buat_layar.py — jangan disunting manual */\n(function (g) { g.Kiko.ccLayar = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "; })(typeof window !== 'undefined' ? window : globalThis);\n"
open(os.path.join(H, "layar.js"), "w").write(js); print("layar.js", len(js) // 1024, "KB:", ", ".join(out))
