"""D24 — tempel rekaman gameplay Kurir Senja ke berkas segmen hasil render.py (sesudah render, sebelum --lanjut menggabung).

Adegan kanvas menggambar bingkai "kabin arcade" dengan lubang hitam di L.LAYOUT; skrip ini menaruh klip MP4 / gambar diam
(klip.json) tepat di lubang itu, pada waktu yang sama dengan narasi (waktu kata dari timeline "words").

  python3 episodes/dok/D24/tempel_klip.py 2 3      # segmen 2 dan 3
  python3 episodes/dok/D24/tempel_klip.py           # semua segmen yang punya klip

Idempoten: berkas render asli disimpan sebagai *_seg<n>.polos.mp4; bila segmen dirender ulang (ukurannya beda dengan cap),
berkas baru dipakai sebagai polos yang baru. Sumber klip: $KLIP_DIR (bawaan /home/user/klip, cadangan folder Library).
Aturan waktu:
  - entri pertama beat mulai di awal beat (beat pertama bab: +0,9 dtk, sesudah kartu bab memudar), entri berikut di kata "dari";
  - klip berakhir di akhir beat + 0,5 dtk (ikut silang-pudar antarbeat), atau di kata "dari" entri berikutnya;
  - beat terakhir bab: klip berhenti di akhir ucapan, lalu dibekukan (freeze) sampai kartu bab muncul.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT_REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
VIDEO = os.path.join(HERE, "video")
TAG = "D24_suara"
KLIP = [d for d in [os.environ.get("KLIP_DIR"), "/home/user/klip", "/mnt/project-files/game-dari-nol/kurir/klip"] if d and os.path.isdir(d)]
AUDIT = "/mnt/project-files/game-dari-nol/kurir/audit"
LAYOUT = {"besar": [192, 112, 1536, 864], "kiri": [80, 176, 1152, 648], "kanan": [688, 176, 1152, 648], "kecil": [96, 200, 960, 540],
          "penuh": [0, 0, 1920, 1080], "hp1": [560, 150, 360, 800], "hp2": [1000, 150, 360, 800]}
TR = 0.5          # silang-pudar antarbeat di sinema_dok.js
CARD_IN = 0.9     # kartu bab menutup awal beat pertama bab

TL = json.load(open(os.path.join(HERE, "timeline.json")))
KJ = json.load(open(os.path.join(HERE, "klip.json")))
BEATS = TL["beats"]


def lead(b):
    return b["speech"] - b["start"] if b.get("speech") is not None else 0.4


def word_at(b, s):
    """waktu (relatif awal beat) kata pertama potongan s, sama dengan word() di sinema_dok.js."""
    i = b["text"].find(s)
    if i < 0:
        raise SystemExit(f"{b['id']}: potongan '{s}' tidak ada di teks")
    toks = b["text"].split()
    ws = b.get("words")
    if ws and len(ws) == len(toks):
        pos = 0
        for k, tok in enumerate(toks):
            j = b["text"].find(tok, pos)
            if j + len(tok) > i:
                return ws[k][1]
            pos = j + len(tok)
    return lead(b) + i / len(b["text"]) * (b.get("audio") or b["dur"])


def speech_end(b):
    ws = b.get("words")
    return ws[-1][2] if ws else lead(b) + (b.get("audio") or b["dur"])


def sumber(k):
    if k.startswith("audit/"):
        return os.path.join(AUDIT, k[6:]), True
    for d in KLIP:
        p = os.path.join(d, k) if k.startswith("stills/") else os.path.join(d, k + ".mp4")
        if os.path.exists(p):
            return p, k.startswith("stills/")
    raise SystemExit(f"sumber klip '{k}' tidak ditemukan di {KLIP}")


def durasi(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout
    return float(out.strip())


def jadwal(seg):
    """daftar tempelan untuk satu segmen: (mulai, selesai, beku_mulai, sumber, diam, off, layout, fade_in, fade_out) relatif awal segmen."""
    sb = [b for b in BEATS if b["seg"] == seg]
    t0 = sb[0]["start"]
    out = []
    for bi, b in enumerate(sb):
        E = KJ.get(b["id"])
        if not E:
            continue
        first_in_seg, last_in_seg = bi == 0, bi == len(sb) - 1
        for ei, e in enumerate(E):
            s = word_at(b, e["dari"]) if e.get("dari") else (CARD_IN if first_in_seg and seg > 0 else 0.0)
            nx = E[ei + 1] if ei + 1 < len(E) else None
            beku = None
            if e.get("sampai"):
                end, fo = word_at(b, e["sampai"]) + (0 if nx and nx.get("dari") == e["sampai"] else TR), (0.3 if nx and nx.get("dari") == e["sampai"] else TR)
            elif nx and nx.get("dari"):
                end, fo = word_at(b, nx["dari"]), 0.3
            elif last_in_seg:
                se = speech_end(b)
                card = se + b.get("cardDelay", 0.3)
                end, fo, beku = card + b.get("cardFade", 0.5), b.get("cardFade", 0.5), se
            else:
                end, fo = b["dur"] + TR, TR
            fi = 0.4 if (e.get("dari") or first_in_seg) else TR
            if first_in_seg and seg == 0 and not e.get("dari"): fi = 0.05   # kait: gambar game langsung dari detik pertama
            if ei > 0 and E[ei - 1]["lay"] == e["lay"]:
                fi = 0.25   # ganti klip di bingkai yang sama: potong cepat
            p, diam = sumber(e["k"])
            out.append(dict(mulai=b["start"] - t0 + s, selesai=b["start"] - t0 + end, beku=None if beku is None else b["start"] - t0 + beku,
                            src=p, diam=diam, off=float(e.get("off") or 0), lay=e["lay"], fi=fi, fo=fo, id=b["id"]))
    return out


def tempel(seg):
    seg_mp4 = os.path.join(VIDEO, f"{TAG}_seg{seg}.mp4")
    polos = seg_mp4.replace(".mp4", ".polos.mp4")
    cap = seg_mp4.replace(".mp4", ".klip.json")
    if not os.path.exists(seg_mp4):
        raise SystemExit(f"{seg_mp4} belum ada; render dulu: render.py dok/D24 --suara --seg={seg}")
    capd = json.load(open(cap)) if os.path.exists(cap) else {}
    if not (os.path.exists(polos) and capd.get("size") == os.path.getsize(seg_mp4)):
        os.replace(seg_mp4, polos)   # segmen baru dari render.py
    items = jadwal(seg)
    if not items:
        subprocess.run(["cp", "-p", polos, seg_mp4], check=True)
        json.dump({"size": os.path.getsize(seg_mp4), "items": 0}, open(cap, "w"))
        print(f"seg{seg}: tanpa klip"); return
    args = ["ffmpeg", "-v", "error", "-y", "-i", polos]
    fc, last = [], "0:v"
    for i, it in enumerate(items, 1):
        D = it["selesai"] - it["mulai"]
        x, y, w, h = LAYOUT[it["lay"]]
        if it["diam"]:
            args += ["-loop", "1", "-framerate", "30", "-t", f"{D:.3f}", "-i", it["src"]]
            pre = ""
        else:
            src_d = durasi(it["src"]) - it["off"]
            play = D if it["beku"] is None else it["beku"] - it["mulai"]
            play = max(0.1, min(play, src_d - 0.05))
            args += ["-ss", f"{it['off']:.3f}", "-t", f"{play:.3f}", "-i", it["src"]]
            pre = f"tpad=stop_mode=clone:stop_duration={D - play + 0.2:.3f},"
        fc.append(f"[{i}:v]fps=30,setpts=PTS-STARTPTS,{pre}scale={w}:{h}:force_original_aspect_ratio=decrease,"
                  f"pad={w}:{h}:(ow-iw)/2:(oh-ih)/2:black,trim=duration={D:.3f},format=yuva420p,"
                  f"fade=t=in:st=0:d={it['fi']}:alpha=1,fade=t=out:st={max(0, D - it['fo']):.3f}:d={it['fo']}:alpha=1,"
                  f"setpts=PTS+{it['mulai']:.3f}/TB[k{i}]")
        fc.append(f"[{last}][k{i}]overlay={x}:{y}:eof_action=pass:enable='between(t,{it['mulai']:.3f},{it['selesai']:.3f})'[v{i}]")
        last = f"v{i}"
    tmp = seg_mp4.replace(".mp4", ".tmp.mp4")
    args += ["-filter_complex", ";".join(fc), "-map", f"[{last}]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
             "-tune", "animation", "-pix_fmt", "yuv420p", "-r", "30", tmp]
    subprocess.run(args, check=True)
    os.replace(tmp, seg_mp4)
    json.dump({"size": os.path.getsize(seg_mp4), "items": len(items)}, open(cap, "w"))
    print(f"seg{seg}: {len(items)} klip ditempel -> {seg_mp4}", flush=True)


if __name__ == "__main__":
    segs = [int(a) for a in sys.argv[1:]] or sorted({b["seg"] for b in BEATS})
    for s in segs:
        tempel(s)
