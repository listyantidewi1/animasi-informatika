# Short CC01 (vertikal 1080x1920) dari potongan video jadi: perubahan warna yang tidak disukai lalu dibatalkan dengan /rewind.
# Narasi = potongan narasi video utama (tanpa suara baru). Jalankan dari folder cc01 sesudah render video utama:
#   python3 short/buat_short.py
import json, os, re, subprocess
from PIL import Image, ImageDraw, ImageFont

H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(H, "short")
VID = next(os.path.join(H, "video", f) for f in os.listdir(os.path.join(H, "video")) if f.startswith("Informatika_CC01_") and f.endswith("_suara.mp4"))
SRT = os.path.join(H, "video", "Informatika_CC01_suara.srt")
TL = {b["id"]: b for b in json.load(open(os.path.join(H, "timeline.json")))["beats"]}
# (beat, mulai relatif, panjang): b10_3 hanya sampai ucapannya selesai
POTONG = [("b10_3", 0.2, TL["b10_3"]["audio"] + 0.5), ("b10_4", 0.0, TL["b10_4"]["audio"] + 0.6),
          ("b10_5", 0.0, TL["b10_5"]["audio"] + 0.6), ("b10_6", 0.0, TL["b10_6"]["audio"] + 1.2)]
AKHIR = 3.5  # kartu penutup (detik)
KAIT = "Hasil AI-nya norak?\nBatalkan dengan satu perintah."
CROP = (140, 60, 1380, 890)  # x, y, w, h dari bingkai 1920x1080 (area terminal/browser)

F = lambda w, s: ImageFont.truetype(f"/usr/share/fonts/opentype/inter/Inter-{w}.otf", s)
def tengah(d, teks, y, font, warna, lebar=1080, jarak=1.2):
    for i, baris in enumerate(teks.split("\n")):
        w = d.textlength(baris, font=font); d.text(((lebar - w) / 2, y + i * font.size * jarak), baris, font=font, fill=warna)

# latar (kertas buku tulis) + teks kait di atas + ajakan di bawah
bg = Image.new("RGB", (1080, 1920), "#F4ECDD"); d = ImageDraw.Draw(bg)
for y in range(0, 1920, 46): d.line([(0, y), (1080, y)], fill="#E3D7C2", width=2)
d.line([(96, 0), (96, 1920)], fill="#E7A3A3", width=3)
tengah(d, KAIT, 150, F("ExtraBold", 60), "#22303F")
d.rounded_rectangle([250, 380, 830, 450], 35, fill="#D97757"); tengah(d, "Claude Code untuk pemula", 393, F("Bold", 36), "#FFFFFF")
tengah(d, "Tutorial lengkap: install sampai website pertama\n(link di bawah judul)", 1660, F("SemiBold", 36), "#5B6878")
bg.save("/tmp/cc01_short_bg.png")
# kartu penutup
akhir = bg.copy(); d = ImageDraw.Draw(akhir); d.rectangle([0, 470, 1080, 1620], fill="#F4ECDD")
tengah(d, "Belum pernah pakai\nClaude Code?", 700, F("ExtraBold", 72), "#22303F")
tengah(d, "Tonton tutorial lengkapnya:\npasang, login, plan mode,\nizin, git, dan /rewind.", 980, F("SemiBold", 46), "#2F6FB5", jarak=1.3)
akhir.save("/tmp/cc01_short_akhir.png")

# subtitle: ambil isyarat srt yang jatuh di potongan, geser waktunya
def t2s(s): h, m, r = s.split(":"); return int(h) * 3600 + int(m) * 60 + float(r.replace(",", "."))
def s2t(x): h = int(x // 3600); m = int(x % 3600 // 60); return f"{h:02d}:{m:02d}:{x % 60:06.3f}".replace(".", ",")
cues = [(t2s(a), t2s(b), txt.strip()) for a, b, txt in re.findall(r"\d+\n([\d:,]+) --> ([\d:,]+)\n(.*?)(?:\n\n|\Z)", open(SRT, encoding="utf-8").read(), re.S)]
srt, n, pos, parts = [], 1, 0.0, []
for bid, g, ln in POTONG:
    s0 = TL[bid]["start"] + g; parts.append((s0, ln))
    for a, b, txt in cues:
        if b > s0 and a < s0 + ln:
            srt.append(f"{n}\n{s2t(pos + max(0, a - s0))} --> {s2t(pos + min(ln, b - s0))}\n{txt}\n"); n += 1
    pos += ln
open("/tmp/cc01_short.srt", "w", encoding="utf-8").write("\n".join(srt))

x, y, w, h = CROP; vh = round(1080 * h / w / 2) * 2
fc, ins = [], []
for i, (s0, ln) in enumerate(parts):
    fc.append(f"[0:v]trim={s0:.3f}:{s0 + ln:.3f},setpts=PTS-STARTPTS,crop={w}:{h}:{x}:{y},scale=1080:{vh}[v{i}];"
              f"[0:a]atrim={s0:.3f}:{s0 + ln:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.15,afade=t=out:st={ln - 0.3:.3f}:d=0.3[a{i}];")
    ins.append(f"[v{i}][a{i}]")
k = len(parts)
fc.append("".join(ins) + f"concat=n={k}:v=1:a=1[vc][ac];")
fc.append(f"[1:v][vc]overlay=0:520:shortest=1,subtitles=/tmp/cc01_short.srt:force_style='FontName=Inter,FontSize=8,Bold=1,PrimaryColour=&H0022303F,OutlineColour=&H00F4ECDD,BorderStyle=1,Outline=1,Shadow=0,Alignment=2,MarginV=62,MarginL=20,MarginR=20'[vm];")
fc.append(f"[2:v]trim=0:{AKHIR},setpts=PTS-STARTPTS[ve];[vm][ve]concat=n=2:v=1:a=0[v];")
fc.append(f"anullsrc=r=44100:cl=stereo,atrim=0:{AKHIR}[as];[ac][as]concat=n=2:v=0:a=1[a]")
tot = sum(p[1] for p in parts)
cmd = ["ffmpeg", "-y", "-v", "error", "-i", VID, "-loop", "1", "-t", f"{tot:.2f}", "-i", "/tmp/cc01_short_bg.png",
       "-loop", "1", "-t", f"{AKHIR}", "-i", "/tmp/cc01_short_akhir.png", "-filter_complex", "".join(fc),
       "-map", "[v]", "-map", "[a]", "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
       "-c:a", "aac", "-b:a", "160k", os.path.join(OUT, "CC01_Short_Rewind.mp4")]
subprocess.run(cmd, check=True)
print("Short:", round(tot + AKHIR, 1), "detik ->", os.path.join(OUT, "CC01_Short_Rewind.mp4"))
