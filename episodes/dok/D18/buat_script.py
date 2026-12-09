# Menyusun script.json D18 dari naskah.py (salinan Claude Doc KxdQVckWQbHn7E43XNhz9N, 9 Des 2026; Bu Dewi mengizinkan produksi langsung).
# Beat b8_99 = kalimat keterbukaan AI (wajib, PANDUAN.md).
import json, re, runpy, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
N = runpy.run_path("naskah.py")["BAB"]
SEG = [b for b, _ in N]
B = [(bid, text) for _, bs in N for bid, text, _ in bs]
B.append(("b8_99", "Naskah video ini disusun dengan bantuan AI, termasuk Claude buatan Anthropic, lalu diperiksa faktanya dan disunting oleh manusia. Semua sumber ada di deskripsi."))
# pelafalan untuk TTS (teks layar tetap seperti naskah)
UCAP = [(r"\bRPL\b", "R P L"), (r"\bPDF\b", "P D F"), (r"\bMIT\b", "M I T"), (r"\bChatGPT\b", "Chat G P T"), (r"\bHP-mu\b", "H P-mu"),
        (r"\bREADME\b", "read me"), (r"\bSteph\b", "Stef"), (r"\bCEO\b", "C E O"), (r"\bPARA\b", "para"), (r"\bCODE\b", "code")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d18_b%d" % seg, "hold": 0.5}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda "Pikirkan dulu" + napas pada kalimat penting
for k, h in {"b0_1": 1.0, "b0_3": 1.2, "b1_7": 3.5, "b2_3": 1.0, "b2_7": 1.2, "b3_5": 1.8, "b3_8": 1.4, "b3_9": 1.2, "b3_10": 1.6,
             "b4_6": 1.0, "b5_9": 3.5, "b5_10": 1.2, "b6_7": 1.0, "b7_4": 1.2, "b7_9": 1.2, "b8_1": 1.2, "b8_4": 3.5, "b8_5": 1.6}.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
d = {"episode": "D18", "title": "Sudah Punya Second Brain di Obsidian atau Notion, Tetapi Mengapa Kamu Masih Lupa Semua yang Kamu Catat?",
     "kind": "dokumenter", "label": "Dokumenter · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "kit18.js"] + ["bab%d.js" % i for i in range(9)] + ["kartu.js", "sfx.js"],
     "parts": {"D18": {"segs": list(range(9))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {"0": "misteri", "1": "misteri", "2": "tegang", "3": "misteri", "4": "hangat", "5": "hangat", "6": "hangat", "7": "hangat", "8": "hangat"}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
