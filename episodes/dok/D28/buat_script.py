# Menyusun script.json D28 "Gemini Helium melawan model frontier" dari naskah.py + isian hasil uji (isian.json).
# Topik dipilih Bu Dewi 19 Des 2026 19.17 WIB (kartu "Uji Gemini Helium $1,50"); peserta Fable + Neon ditambahkan Bu Dewi 20.50-20.53 WIB
# ("compare the frontier models"). Naskah otomatis tanpa menunggu tinjauan (Bu Dewi 19 Des 20.38 WIB).
# Visual baru "papan menu kantin" (kit28.js), alur baru: pembuka kejadian sehari-hari, transisi bab = papan dihapus lalu ditulis ulang.
# Jalankan dari folder D28.
import json, re, os
from naskah import SEG, BEATS
ISI = json.load(open("isian.json")) if os.path.exists("isian.json") else {}
B = []
for bid, text in BEATS:
    for k, v in ISI.items(): text = text.replace("{" + k + "}", v)
    if "{" in text: text = "(isian " + re.search(r"\{(\w+)\}", text).group(1) + " belum ada.) Kalimat sementara untuk pratinjau."
    B.append((bid, text))
UCAP = [(r"\bGPT-6\.3\b", "G P T enam koma tiga"), (r"\bOpus 5\.5\b", "Opus lima koma lima"), (r"\bFable 5\.2\b", "Feibel lima koma dua"),
        (r"\bFable\b", "Feibel"), (r"\bOpenAI\b", "Open A I"), (r"\bOpenRouter\b", "Open Router"), (r"\bAnthropic\b", "Anthropik"), (r"\bAI\b", "A I"),
        (r"\bAPI\b", "A P I"), (r"\bCLI\b", "C L I"), (r"\bClaude Code\b", "Klod Code"), (r"\bClaude\b", "Klod"), (r"\bGitHub\b", "Git Hab"),
        (r"\bSiKantin\b", "Si Kantin"), (r"\bGemini\b", "Jemini"), (r"\blaravel-tiga-bahasa\b", "laravel tiga bahasa"), (r"\buji-gratis\b", "uji gratis"),
        (r"\bstartOfDay\b", "start of day"), (r"\bendOfMonth\b", "end of month"), (r"\bsoft delete\b", "soft dilit"),
        (r"\bdeleted_at\b", "dilitid et"), (r"\bwithoutTrashed\b", "widaut trasyt"), (r"\bwithTrashed\b", "wid trasyt")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d28_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.2, "b0_3": 1.2, "b0_5": 1.2, "b1_3": 1.6, "b1_4": 1.2, "b2_2": 1.2, "b3_2": 1.4, "b3_3": 1.4, "b3_4": 1.4, "b3_5": 1.4,
        "b3_6": 1.4, "b3_7": 1.6, "b4_2": 1.6, "b4_4": 1.4, "b5_4": 1.6, "b5_5": 1.6, "b5_6": 1.6, "b5_7": 1.6, "b5_8": 1.6, "b6_1": 2.0, "b7_4": 1.2}
for k, h in JEDA.items():
    b = next((b for b in beats if b["id"] == k), None)
    if b: b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D28", "title": "Gemini Helium Diadu dengan Model Frontier: Apakah AI Seharga $1,50 Sudah Cukup untuk Programmer?",
     "kind": "dokumenter", "label": "Uji AI · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js", "rekam.js", "aset.js", "kit28.js", "data28.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D28": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["hangat", "hangat", "tegang", "misteri", "tegang", "hangat", "tegang", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
