# Menyusun data33.js (isi terminal per beat dari log asli + jadwal ketik) dan hold_ketik.json (tambahan hold agar ketikan selesai).
# Urutan: buat_script.py -> voice.py -> buat_data.py -> buat_script.py (memakai hold_ketik.json) -> voice.py -> buat_data.py (jadwal final).
# Jalankan dari folder D33.
import json, re, os
LAY = json.load(open("layar33.json")); LAY.pop("_ket", None)
TL = json.load(open("timeline.json")); BEATS = {b["id"]: b for b in TL["beats"]}
LOG = {f[:-5]: json.load(open("log/" + f)) for f in os.listdir("log") if f.endswith(".json")}
TARGET = {"b2_gudang": "gudang", "b3_toko": "toko"}
CPS, CPS_FILE, PER, PER_LAMBAT = 15, 28, 0.035, 0.11
COLS = 96

def bersih(st, log):
    out = st.get("out", "")
    if st["cmd"].startswith("curl -LO"):
        ls = [x for x in out.split("\n") if x.strip()]
        out = "\n".join(ls[:2] + [ls[-1]])
    ls = out.rstrip("\n").split("\n") if out.strip() else []
    res = []
    for x in ls:
        if len(x) > COLS * 2 and set(x.strip()) <= set(".+*-"):   # titik-titik pembuatan kunci openssl
            x = x[:COLS * 2 - 1] + "…"
        res.append(x)
    return res

def mesin(log, st): return TARGET.get(log, st["mesin"]) if st["mesin"] == "host" else st["mesin"]

def baris_cmd(cmd):
    """pecah perintah: baris berakhir '\\' -> lanjutan ('> '), selain itu perintah baru."""
    parts, cur = [], []
    for ln in cmd.split("\n"):
        cur.append(ln)
        if not ln.endswith("\\"): parts.append(cur); cur = []
    if cur: parts.append(cur)
    return parts

def lead(b): return b["speech"] - b["start"]

data, extra = {}, {}
riw = {}   # (log, mesin) -> baris riwayat [{p, s} | {o}]
order = [b["id"] for b in TL["beats"]]
for bid in order:
    if bid not in LAY: continue
    L = LAY[bid]; b = BEATS[bid]; log = LAY[bid]["log"]; steps = LOG[log]
    t = lead(b) + 0.35; items = []; ent = {"log": log}
    if "berkas" in L:
        st = steps[L["berkas"]]; isi = st["isi"].rstrip("\n").split("\n"); dari, sampai = L["dari"], min(L["sampai"], len(isi))
        n = sum(len(isi[i].lstrip()) + 1 for i in range(dari, sampai))
        ent.update(mesin=mesin(log, st), berkas={"path": st["path"], "lines": isi, "dari": dari, "sampai": sampai, "mulai": round(t, 2), "cps": CPS_FILE,
                                                   "sisip": dari < sampai and dari > 0 and L.get("sisip", st["path"].endswith("backup-toko.service") and L["berkas"] == 7)})
        t += n / CPS_FILE + 0.8
    else:
        m = None
        for k in L.get("berkasCepat", []):
            st = steps[k]; items.append({"at": round(t, 2), "berkas": st["path"], "lines": st["isi"].rstrip("\n").split("\n")}); t += 3.2; m = mesin(log, st)
        for k in L.get("langkah", []):
            st = steps[k]; m2 = mesin(log, st); m = m or m2
            for j, part in enumerate(baris_cmd(st["cmd"])):
                for q, ln in enumerate(part):
                    d = len(ln) / CPS; items.append({"at": round(t, 2), "dur": round(d, 2), "cmd": ln, "m": m2, "lanjut": q > 0}); t += d + (0.25 if q < len(part) - 1 else 0.5)
            if k not in L.get("tanpaOut", []):
                ls = bersih(st, log)
                for i, x in enumerate(ls): items.append({"at": round(t + i * PER, 2), "out": x, "m": m2})
                t += len(ls) * PER + 0.7
        for k in L.get("out", []):
            st = steps[k]; ls = bersih(st, log); m = m or mesin(log, st)
            for i, x in enumerate(ls): items.append({"at": round(t + i * PER_LAMBAT, 2), "out": x, "m": mesin(log, st)})
            t += len(ls) * PER_LAMBAT + 0.5
        if m is None:   # beat tanpa langkah: pakai mesin langkah terakhir yang dirujuk
            ref = L.get("sorotLangkah", L.get("sorotCmd"))
            m = mesin(log, steps[ref]) if ref is not None else ("toko" if log != "b2_gudang" and log != "b6_rawat" else "gudang")
        ent["mesin"] = m
        ent["items"] = items
        if L.get("dua"):
            ent["riw2"] = [r for r in riw.get((log, "gudang"), [])][-30:]
        ent["riw"] = [r for r in riw.get((log, m), [])][-40:]
        # perbarui riwayat
        for it in items:
            key = (log, it.get("m", m))
            if "cmd" in it: riw.setdefault(key, []).append({"p": it["m"], "s": it["cmd"], "lanjut": it["lanjut"]})
            elif "out" in it: riw.setdefault(key, []).append({"o": it["out"]})
    for k in ("sorot", "sorotBaris", "sorotLangkah", "sorotCmd", "sorotAkhir", "salin", "dua"):
        if k in L: ent[k] = L[k]
    if "sorotLangkah" in L:
        st = steps[L["sorotLangkah"]]; ent["sorotTeks"] = bersih(st, log)
    if "sorotCmd" in L: ent["sorotCmdTeks"] = steps[L["sorotCmd"]]["cmd"].split("\n")
    ent["selesai"] = round(t, 2)
    data[bid] = ent
    se = lead(b) + b["audio"]
    perlu = t + 1.8
    if perlu > se + 0.6: extra[bid] = round(perlu - se - 0.6, 2)
json.dump(extra, open("hold_ketik.json", "w"), indent=0)
open("data33.js", "w").write("/* D33 — isi terminal per beat dari log asli (log/*.json), dibuat buat_data.py. Jangan disunting tangan. */\n"
                             "(function (g) { g.Kiko.d33data = " + json.dumps(data, ensure_ascii=False) + "; })(typeof window !== 'undefined' ? window : globalThis);\n")
print(len(data), "beat layar;", len(extra), "beat butuh tambahan hold, total +%.1f dtk" % sum(extra.values()))
