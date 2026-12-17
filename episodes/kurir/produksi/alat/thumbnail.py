"""Thumbnail tutorial ketik-ikut Kurir Senja: game yang sedang dibangun + kode di VS Code.
python3 alat/thumbnail.py <frame_game.jpg> <keluar.jpg> [crop_x0 crop_y0 crop_lebar]"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H = 1280, 720
F = "/usr/share/fonts/opentype/inter/"
def font(n, s): return ImageFont.truetype(F + n, s)
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

src = Image.open(sys.argv[1]).convert("RGB")
if len(sys.argv) > 4:
    x0, y0, lw = map(int, sys.argv[3:6]); src = src.crop((x0, y0, x0 + lw, y0 + lw * 9 // 16))
img = src.resize((W, H), Image.LANCZOS)
d = ImageDraw.Draw(img, "RGBA")
# gelap di kiri supaya teks dan kode terbaca
for x in range(W):
    a = int(max(0, 235 - x * 0.42)) if x < 560 else 0
    d.line([(x, 0), (x, H)], fill=(10, 12, 24, a))

# jendela editor (kode asli dari motor.js)
ex, ey, ew, eh = 34, 318, 560, 330
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((ex + 8, ey + 12, ex + ew + 8, ey + eh + 12), 14, fill=(0, 0, 0, 150))
img.paste(sh.filter(ImageFilter.GaussianBlur(10)), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)))
d = ImageDraw.Draw(img, "RGBA")
d.rounded_rectangle((ex, ey, ex + ew, ey + eh), 14, fill=(30, 30, 30, 245), outline=(70, 70, 70, 255), width=2)
d.rounded_rectangle((ex, ey, ex + ew, ey + 38), 14, fill=(45, 45, 48, 255)); d.rectangle((ex, ey + 24, ex + ew, ey + 38), fill=(45, 45, 48, 255))
for i, c in enumerate([(255, 95, 87), (255, 189, 46), (40, 200, 64)]): d.ellipse((ex + 16 + i * 22, ey + 13, ex + 28 + i * 22, ey + 25), fill=c)
d.text((ex + 96, ey + 10), "motor.js", font=font("Inter-SemiBold.otf", 18), fill=(220, 220, 220))
K, FN, NUM, TXT, KOM, OP = (197, 134, 192), (220, 220, 170), (181, 206, 168), (156, 220, 254), (106, 153, 85), (212, 212, 212)
kode = [
    [("// Lingkaran gesek: gaya ban ≤ μ · Fz", KOM)],
    [("export function ", K), ("lingkaranGesek", FN), ("(Fx, Fy, Fz, mu) {", OP)],
    [("  const ", K), ("maks", TXT), (" = mu * Fz;", OP)],
    [("  const ", K), ("total", TXT), (" = Math.", OP), ("hypot", FN), ("(Fx, Fy);", OP)],
    [("  if ", K), ("(total > maks) {", OP)],
    [("    const ", K), ("k", TXT), (" = maks / total;", OP)],
    [("    return ", K), ("[Fx * k, Fy * k, ", OP), ("1", NUM), ("];", OP)],
    [("  }", OP)],
]
fm = ImageFont.truetype(MONO, 17); y = ey + 56
for n, baris in enumerate(kode, 24):
    d.text((ex + 14, y), f"{n:>2}", font=fm, fill=(110, 118, 129)); x = ex + 58
    for t, c in baris: d.text((x, y), t, font=fm, fill=c); x += d.textlength(t, font=fm)
    y += 32
d.rectangle((x + 2, y - 30, x + 4, y - 8), fill=(230, 230, 230))  # kursor

# judul
def teks_bayang(xy, s, f, isi, bayang=(0, 0, 0, 200), o=5):
    d.text((xy[0] + o, xy[1] + o), s, font=f, fill=bayang); d.text(xy, s, font=f, fill=isi)
fx = "Inter-ExtraBold.otf" if __import__("os").path.exists(F + "Inter-ExtraBold.otf") else "Inter-Bold.otf"
import os
L1, L2 = os.environ.get("L1", "TUTORIAL VIBE CODING"), os.environ.get("L2", "GAME 3D")
S1, S2 = int(os.environ.get("S1", 64)), int(os.environ.get("S2", 132))
teks_bayang((38, 22), L1, font(fx, S1), (255, 255, 255), o=4)
teks_bayang((36, 34 + S1 * 1.05), L2, font(fx, S2), (255, 176, 59))
f2 = font("Inter-Bold.otf", 30); s = os.environ.get("CHIP", "dari folder kosong"); tw = d.textlength(s, font=f2)
d.rounded_rectangle((40, 258, 40 + tw + 32, 302), 10, fill=(255, 92, 92, 255)); d.text((56, 261), s, font=f2, fill=(255, 255, 255))
f3 = font("Inter-SemiBold.otf", 22); s = "Jangan Langsung Percaya Hasil AI"; tw = d.textlength(s, font=f3)
d.rounded_rectangle((W - tw - 52, H - 54, W - 20, H - 18), 8, fill=(10, 12, 24, 200)); d.text((W - tw - 36, H - 50), s, font=f3, fill=(255, 220, 150))
img.save(sys.argv[2], quality=92)
print("ok", sys.argv[2])
