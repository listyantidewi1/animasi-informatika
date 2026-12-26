# Menyusun data37.js (isi terminal per beat dari log asli + jadwal ketik) dan hold_ketik.json. Pola D33/D35.
# Urutan (setelah narasi + timeline.json siap):
#   buat_script.py -> voice.py dok/D37 -> buat_data.py -> buat_script.py -> voice.py dok/D37 -> buat_data.py
# Jalankan dari folder D37.
import json, os

LAY = json.load(open("layar37.json"))
LAY.pop("_ket", None)
TL = json.load(open("timeline.json"))
BEATS = {b["id"]: b for b in TL["beats"]}
LOG = {f[:-5]: json.load(open("log/" + f)) for f in os.listdir("log") if f.endswith(".json")}
CPS, PER, PER_LAMBAT = 16, 0.035, 0.09
COLS = 96


def bersih(st):
    out = st.get("out", "")
    return out.rstrip("\n").split("\n") if out.strip() else []


def lead(b):
    return b["speech"] - b["start"]


data, extra, riw = {}, {}, {}
for bid in [b["id"] for b in TL["beats"]]:
    if bid not in LAY:
        continue
    L = LAY[bid]
    b = BEATS[bid]
    log = L["log"]
    steps = LOG[log]
    t = lead(b) + 0.35
    items = []
    ent = {"log": log}
    m = L.get("mesin")
    tanpa_out = set(L.get("tanpaOut", []))

    for k in L.get("out", []):
        st = steps[k]
        m2 = st["cwd"]
        m = m or m2
        ls = bersih(st)
        for i, x in enumerate(ls):
            items.append({"at": round(t + i * PER_LAMBAT, 2), "out": x, "m": m2})
        t += len(ls) * PER_LAMBAT + 0.5

    for k in L.get("langkah", []):
        st = steps[k]
        m2 = st["cwd"]
        m = m or m2
        d = len(st["cmd"]) / CPS
        items.append({"at": round(t, 2), "dur": round(d, 2), "cmd": st["cmd"], "m": m2, "lanjut": False})
        t += d + 0.5
        if k not in tanpa_out:
            ls = bersih(st)
            for i, x in enumerate(ls):
                items.append({"at": round(t + i * PER, 2), "out": x, "m": m2})
            t += len(ls) * PER + (0.7 if ls else 0.2)

    h = riw.get(log, [])
    if m is None:
        m = next((r["p"] for r in reversed(h) if "p" in r), "~/vibe-coding-aman-lab")
    ent.update(mesin=m, items=items, riw=h[-60:])

    # Kait (b0_2) meminjam langkah 0 b4_retas tanpa merusak riwayat bab 4
    if bid != "b0_2":
        for it in items:
            if "cmd" in it:
                riw.setdefault(log, []).append({"p": it["m"], "s": it["cmd"], "lanjut": False})
            else:
                riw.setdefault(log, []).append({"o": it["out"]})

    for k in ("sorot", "salin"):
        if k in L:
            ent[k] = L[k]
    ent["selesai"] = round(t, 2)
    data[bid] = ent
    se = lead(b) + b["audio"]
    perlu = t + 1.8
    if perlu > se + 0.6:
        extra[bid] = round(perlu - se - 0.6, 2)

json.dump(extra, open("hold_ketik.json", "w"), indent=0)
open("data37.js", "w").write(
    "/* D37 — isi terminal per beat dari log asli (log/*.json), dibuat buat_data.py. Jangan disunting tangan. */\n"
    "(function (g) { g.Kiko.d37data = "
    + json.dumps(data, ensure_ascii=False)
    + "; })(typeof window !== 'undefined' ? window : globalThis);\n"
)
print(len(data), "beat layar;", len(extra), "beat butuh tambahan hold, total +%.1f dtk" % sum(extra.values()))
