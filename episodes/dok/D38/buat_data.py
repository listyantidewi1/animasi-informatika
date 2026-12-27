# Menyusun data38.js (isi terminal per beat dari log asli + jadwal ketik) dan hold_ketik.json. Pola D33 (lihat D33/buat_data.py).
# Urutan: buat_script.py -> voice.py -> buat_data.py -> buat_script.py -> voice.py -> buat_data.py. Jalankan dari folder D38.
import json, os
LAY = json.load(open("layar38.json")); LAY.pop("_ket", None)
TL = json.load(open("timeline.json" if os.path.exists("timeline.json") else "timeline-teks.json"))   # teks = pratinjau sebelum narasi
BEATS = {b["id"]: b for b in TL["beats"]}
LOG = {f[:-5]: json.load(open("log/" + f)) for f in os.listdir("log") if f.endswith(".json")}
CPS, PER = 15, 0.035
COLS = 96
def bersih(st):
    out = st.get("out", "")
    return out.rstrip("\n").split("\n") if out.strip() else []
def lead(b): return b["speech"] - b["start"]
data, extra, riw = {}, {}, {}
for bid in [b["id"] for b in TL["beats"]]:
    if bid not in LAY: continue
    L = LAY[bid]; b = BEATS[bid]; log = L["log"]; steps = LOG[log]
    t = lead(b) + 0.35; items = []; ent = {"log": log}; m = L.get("mesin")
    for k in L.get("langkah", []):
        st = steps[k]; m2 = st["cwd"]; m = m or m2
        d = len(st["cmd"]) / L.get("cps", CPS); items.append({"at": round(t, 2), "dur": round(d, 2), "cmd": st["cmd"], "m": m2, "lanjut": False}); t += d + 0.5
        ls = bersih(st)
        for i, x in enumerate(ls): items.append({"at": round(t + i * PER, 2), "out": x, "m": m2})
        t += len(ls) * PER + (0.7 if ls else 0.2)
    h = riw.get(log, [])
    if m is None: m = next((r["p"] for r in reversed(h) if "p" in r), "~")
    ent.update(mesin=m, items=items, riw=h[-60:])
    for it in items:
        if "cmd" in it: riw.setdefault(log, []).append({"p": it["m"], "s": it["cmd"], "lanjut": False})
        else: riw.setdefault(log, []).append({"o": it["out"]})
    for k in ("sorot", "salin"):
        if k in L: ent[k] = L[k]
    ent["selesai"] = round(t, 2)
    data[bid] = ent
    se = lead(b) + b["audio"]; perlu = t + 1.8
    if perlu > se + 0.6: extra[bid] = round(perlu - se - 0.6, 2)
json.dump(extra, open("hold_ketik.json", "w"), indent=0)
open("data38.js", "w").write("/* D38 — isi terminal per beat dari log asli (log/*.json), dibuat buat_data.py. Jangan disunting tangan. */\n"
                             "(function (g) { g.Kiko.d38data = " + json.dumps(data, ensure_ascii=False) + "; })(typeof window !== 'undefined' ? window : globalThis);\n")
print(len(data), "beat layar;", len(extra), "beat butuh tambahan hold, total +%.1f dtk" % sum(extra.values()))
