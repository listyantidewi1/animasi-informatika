# Menyusun script.json D32 "Claude Opus 5.6 vs Opus 5.5 (+ Gemini Helium)" dari naskah.py.
# Topik: rilis Claude Opus 5.6 (21 Des 2026). Bu Dewi 22 Des 14.09 WIB: perbandingan Opus 5.6 vs Opus 5.5 + Helium sebagai pembanding,
# memakai kredit langganan (Claude Code login langganan, Helium lewat Antigravity), uji berupa animasi lucu yang realistis; cerita
# "Maling Tempe" dipilih 14.47 WIB. Bahan uji dan log: repo laravel-tiga-bahasa cabang claude/project-thread-gflg5v, uji-gratis/d32.
# Sumber berita: anthropic.com/news/claude-opus-5-6, SiliconANGLE dan TNW (21 Des 2026). Jalankan dari folder D32.
import json, re
from naskah import SEG, BEATS
UCAP = [(r"\bOpus 5\.6\b", "Opus lima koma enam"), (r"\bOpus 5\.5\b", "Opus lima koma lima"), (r"\bOpus 5\b", "Opus lima"),
        (r"\bSonnet 5\.6\b", "Sonet lima koma enam"), (r"\bFable 5\.2\b", "Feibel lima koma dua"), (r"\bClaude Code\b", "Klod Code"),
        (r"\bClaude\b", "Klod"), (r"\bAnthropic\b", "Anthropik"), (r"\bGemini\b", "Jemini"), (r"\bAntigravity\b", "Antigraviti"),
        (r"\bAPI\b", "A P I"), (r"\bAI\b", "A I"), (r"\bFrontierCode\b", "Frontir Code"), (r"\bTerminal-Bench\b", "Terminal Bench"),
        (r"\bArtificial Analysis\b", "Artifisyel Analisis"), (r"\bHugging Face\b", "Haging Feis"), (r"\bClément Delangue\b", "Klemon Delang"),
        (r"\bCB-2\b", "C B dua"), (r"\bpretraining\b", "pritrening"), (r"\bGoogle\b", "Gugel"), (r"\bPython\b", "Paiton"), (r"\b2026\b", "dua ribu dua puluh enam"),
        (r"\bthree\.js\b", "tri J S"), (r"\bthree dimensi\b", "tiga dimensi")]
beats = []
for bid, text in BEATS:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d32_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.4, "b0_3": 1.6, "b1_3": 1.4, "b1_4": 1.4, "b2_2": 1.4, "b4_2": 1.6, "b4_3": 2.0, "b4_4": 1.4,
        "b5_3": 1.4, "b5_5": 3.0, "b5_7": 3.0, "b5_9": 2.5, "b5_10": 2.5, "b5_11": 1.6, "b5_14": 1.4, "b0_0": 1.0, "b6_3": 26.5, "b6_4": 1.6, "b6_5": 1.4, "b7_1": 1.4}
for k, h in JEDA.items():
    b = next((b for b in beats if b["id"] == k), None)
    if b: b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D32", "title": "Claude Opus 5.6 Sudah Rilis: Benarkah Lebih Pintar dari Opus 5.5? Kami Uji dengan Film Kucing Maling Tempe",
     "kind": "dokumenter", "label": "Uji AI · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "rekam.js", "rekam_boneka.js", "aset.js", "../D19/kit19.js", "kit32.js"] + ["bab%d.js" % i for i in range(NBAB) if __import__("os").path.exists("bab%d.js" % i)] + ["kartu.js", "sfx.js"],
     "parts": {"D32": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "tegang", "hangat", "tegang", "hangat", "misteri", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
