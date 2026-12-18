# Menyusun script.json D27 "Apakah AI baru saja membobol kunci Bitcoin?" (pracetak Kaiyi Zhang L[1/2] buatan Codex,
# pernyataan bersama OpenAI-Anthropic 5 Des, serangan Ethereum Foundation yang belum dirilis, demo Pollard rho kurva mini).
# Topik dipilih Bu Dewi 18 Des 2026 22.48 WIB; naskah disetujui Bu Dewi 18 Des 23.04 WIB ("Oke buat videonya"), panjang penuh,
# tanpa Catatan Bu Dewi. Bu Dewi 18 Des 23.04 WIB: visual baru sama sekali (tidak memakai kit video lain) agar tidak dianggap templat.
# Naskah: Claude Doc https://claude.ai/artifact/HDFcnrbeLoA1iUsrabvFMg (diekstrak ke naskah_doc.json).
# Demo diuji 18 Des: demo/rho.py (Python murni) di kurva y^2 = x^3 + 7 berorde prima 16-44 bit (kurva.json, cypari2).
# Jalankan dari folder D27.
import json, re
SEG = ["Kait", "Kunci Bitcoin dengan jam dinding", "Mencoba membobol kurva mini", "Tiga minggu yang membuat pasar panik",
       "Apa yang sebenarnya diklaim makalah AI", "Lolos Lean belum tentu dipahami", "Serangan yang belum dirilis",
       "Apa artinya bagi kita"]
N = json.load(open("naskah_doc.json"))
B = [tuple(b) for b in N["beats"]]
# Alur baru (Bu Dewi 18 Des 23.05 WIB, supaya tidak terasa bertemplat): konsep jam + demo dulu, baru kronologi.
# Bab di naskah: 1 = kronologi, 2 = jam, 3 = demo  ->  di video: 1 = jam, 2 = demo, 3 = kronologi.
PETA = {"1": "3", "2": "1", "3": "2"}
def _ganti(bid):
    s, n = bid[1:].split("_"); return "b%s_%s" % (PETA.get(s, s), n)
B = [(_ganti(i), t) for i, t in B]
B.sort(key=lambda b: (int(b[0][1:].split("_")[0]), int(b[0].split("_")[1])))
B = [(i, t.replace("Di sinilah tokoh utama kita masuk.", "Di sinilah Kaiyi Zhang masuk ke dalam cerita.")) for i, t in B]
# narator memakai "kami" (kanal), bukan "saya"
B = [(i, t.replace("saya membuat", "kami membuat").replace("yang saya simpan", "yang kami simpan").replace("program Python saya", "program Python kami")) for i, t in B]
# keterbukaan di akhir (pedoman kanal)
B = [(i, t.replace("Menurutmu, perlukah", "Sebagai keterbukaan, video ini dibuat dengan bantuan Claude buatan Anthropic, salah satu perusahaan yang kita bahas, untuk riset, pengujian, dan animasi, dan narasinya memakai suara sintetis. Menurutmu, perlukah")) for i, t in B]
UCAP = [(r"\bsecp256k1\b", "sek p dua lima enam k satu"), (r"\bGPT-6\.3\b", "G P T enam koma tiga"), (r"\bNSA\b", "N S A"),
        (r"\bCISA\b", "C I S A"), (r"\bOpenAI\b", "Open A I"), (r"\bAI\b", "A I"), (r"\bGitHub\b", "Git Hab"), (r"\bPython\b", "Paiton"),
        (r"\bBN254\b", "B N dua lima empat"), (r"\bML-KEM\b", "M L kem"), (r"\bRSA\b", "R S A"), (r"\bTsinghua\b", "Cinghua"),
        (r"\bKaiyi Zhang\b", "Kai-yi Cang"), (r"\bZhang\b", "Cang"), (r"\bPollard rho\b", "Pollard ro"), (r"\bBochum\b", "Bokhum"),
        (r"\bLean\b", "Lin"), (r"\bEthereum\b", "Itherium"), (r"\bBinance\b", "Bainens"), (r"\bpasskey\b", "paski"),
        (r"\bClaude\b", "Klod"), (r"\b1978\b", "seribu sembilan ratus tujuh puluh delapan"), (r"\b2027\b", "dua ribu dua puluh tujuh"),
        (r"\btest-nya\b", "tes-nya"), (r"\bunit test\b", "unit tes"), (r"\bsubagen\b", "sub-agen"), (r"\bCodex\b", "Kodeks"),
        (r"\bpascadoktoral\b", "pasca-doktoral"), (r"\bpasca-kuantum\b", "pasca kuantum")]
beats = []
for bid, text in B:
    seg = int(bid[1:].split("_")[0]); b = {"id": bid, "text": text, "seg": seg, "scene": "d27_b%d" % seg, "hold": 0.6}
    u = text
    for a, c in UCAP: u = re.sub(a, c, u)
    if u != text: b["ucap"] = u
    beats.append(b)
for i, b in enumerate(beats):
    if i == 0: b["lead"] = 0.3
    if i + 1 < len(beats) and beats[i + 1]["seg"] != b["seg"]:
        b.update(hold=5.3, cardDelay=2.5, cardFade=0.5); beats[i + 1].update(lead=1.8, cardOut=0.9)
JEDA = {"b0_1": 1.2, "b0_5": 1.4, "b1_2": 1.0, "b1_7": 1.4, "b2_4": 1.2, "b2_5": 2.0, "b2_7": 1.6, "b2_8": 1.4,
        "b4_4": 1.6, "b4_5": 1.2, "b4_9": 1.4, "b5_5": 1.2, "b6_4": 1.2, "b7_4": 1.2, "b7_7": 1.6, "b7_8": 1.4}
for k, h in JEDA.items():
    b = next(b for b in beats if b["id"] == k); b["hold"] = max(b["hold"], h)
beats[-1].update(hold=20.0, noCam=True)
NBAB = len(SEG)
d = {"episode": "D27", "title": "Apakah AI Baru Saja Membobol Kunci Bitcoin? Begini Cara Kerja Kunci Itu, dan Apa yang Sebenarnya Terjadi",
     "kind": "dokumenter", "label": "Kriptografi · I Teach Software Engineering",
     "engine": ["../../_alat/kiko-core.js", "../../_alat/tiktok-core.js", "../../_alat/sinema_dok.js", "../../_alat/short_dok.js", "kit27.js"]
               + ["bab%d.js" % i for i in range(NBAB)] + ["kartu.js", "sfx.js"],
     "parts": {"D27": {"segs": list(range(NBAB))}}, "segments": SEG, "browser_args": ["--allow-file-access-from-files"], "audio_rate": 44100,
     "musik": {"versi": 2, "mood": {str(i): m for i, m in enumerate(["misteri", "hangat", "tegang", "tegang", "misteri", "misteri", "tegang", "hangat"][:NBAB])}},
     "beats": beats}
json.dump(d, open("script.json", "w"), ensure_ascii=False, indent=1)
print(len(beats), "beat;", sum(len(b.get("ucap", b["text"])) for b in beats), "karakter ucap")
