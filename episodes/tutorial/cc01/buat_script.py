# Menyusun script.json CC01 "Claude Code Tutorial untuk Pemula" (rencana monetisasi minggu 2, izin Bu Dewi 17 Des 2026 "Keduanya").
# Naskah: naskah_cc01.py (cermin Claude Doc https://claude.ai/artifact/GPzFNiL3TfeKMyC4pKcRia). Beat bertanda "[REKAMAN]" diisi ulang
# setelah sesi Claude Code sungguhan direkam di laptop; beat itu diberi kunci "rekaman" dan suaranya dibuat paling akhir.
# Jalankan dari folder cc01:  python3 buat_script.py   (lalu suara_elevenlabs.py tutorial/cc01 --hanya <beat non-rekaman>)
import json, re, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from naskah_cc01 import SEG, B

# pelafalan untuk TTS (teks layar tetap seperti naskah); urutan penting: yang panjang dulu
UCAP = [(r"C:\\belajar\\warung-bu-tini", "C titik dua, garis miring terbalik, belajar, garis miring terbalik, warung strip bu strip tini"),
        (r"claude\.ai garis miring install\.ps1", "klod titik A I, garis miring, install titik P S satu"),
        (r"claude --version", "klod, strip strip version"), (r"claude -c\b", "klod strip C"),
        (r"\bCLAUDE\.md\b", "Klod titik M D"), (r"\bindex\.html\b", "index titik H T M L"), (r"\bstyle\.css\b", "style titik C S S"),
        (r"\bscript\.js\b", "script titik J S"), (r"\bwa\.me\b", "W A titik M E"), (r"\.local\b", "titik local"),
        (r"/(init|help|model|clear|rewind|usage|exit)\b", r"garis miring \1"), (r"\bclaude is not recognized\b", "klod is not recognized"),
        (r"\bClaude Code\b", "Klod Code"), (r"\bClaude\b", "Klod"), (r"\bclaude\b", "klod"),
        (r"\birm\b", "I R M"), (r"\biex\b", "I E X"), (r"\bmkdir\b", "M K dir"), (r"\bcd\b", "C D"),
        (r"\b2\.1\.283\b", "dua titik satu titik dua delapan tiga"), (r"\b1809\b", "delapan belas nol sembilan"),
        (r"\bF12\b", "F dua belas"), (r"\bCtrl\b", "Control"), (r"\bPATH\b", "path"), (r"\bGitHub\b", "Git Hab"),
        (r"\bPowerShell\b", "Power Shell"), (r"\bVS Code\b", "V S Code"), (r"\bmacOS\b", "Mac O S"), (r"\bMCP\b", "M C P"),
        (r"\bHP\b", "H P"), (r"\bAI\b", "A I"), (r"\bRAM\b", "Ram"), (r"\bcurl\b", "kerl"), (r"\bdi-hosting\b", "di-hosting"),
        (r"\bdi-reset\b", "di-riset"), (r"\bNode\b", "Noud"), (r"\bF5\b", "F lima")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); rek = text.startswith("[REKAMAN]")
    text = text.replace("[REKAMAN]", "").strip()
    b = {"id": bid, "text": text, "seg": seg, "scene": "cc_b%d" % seg, "hold": 0.6}
    if rek: b["rekaman"] = True
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
# jeda setelah perintah diketik / langkah yang perlu diikuti penonton (standar tutorial: beri waktu mengetik)
JEDA = {"b0_2": 1.0, "b2_1": 2.5, "b2_3": 4.0, "b2_4": 2.0, "b2_5": 2.5, "b2_6": 3.0, "b3_1": 3.0, "b3_2": 3.0, "b3_3": 2.0,
        "b3_4": 1.5, "b3_6": 1.5, "b3_6b": 2.0, "b5_4": 3.0, "b6_4": 2.0, "b7_4": 2.5, "b8_5": 3.0, "b9_3": 2.0, "b10_4": 2.5, "b10_6": 1.5, "b4_1": 4.0, "b4_4": 2.0, "b4_6": 2.0, "b5_1": 6.0, "b6_2": 2.0, "b6_5": 3.0, "b6_7": 2.5,
        "b7_1": 6.0, "b8_3": 5.0, "b9_2": 3.0, "b10_1": 4.0, "b10_3": 4.0, "b10_5": 3.0, "b11_1": 2.5, "b11_3": 2.5}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
for b in beats: b["zoom"] = 0   # tutorial: tanpa dorong kamera agar teks terminal tidak terpotong
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "CC01", "title": "Claude Code Tutorial untuk Pemula: Cara Install, Setup, dan Membuat Website Pertama dari Nol",
     "kind": "dokumenter", "label": "Tutorial · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js",
                "../../dok/D19/kit19.js", "../../dok/D19/kit19b.js", "kitcc.js", "layar.js", "aset/daftar.js", "aset.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"CC01": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(
         ["hangat", "hangat", "renung", "renung", "kagum", "kagum", "hangat", "hangat", "tegang", "renung", "misteri", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
rek = [b for b in beats if b.get("rekaman")]
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap;", len(rek), "beat rekaman ditunda:", " ".join(b["id"] for b in rek))
