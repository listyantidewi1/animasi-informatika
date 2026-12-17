# Thumbnail CC01 (1280x720): A = website jadi di laptop + HP, B = kotak prompt terminal + website. Gambar website dari aset/.
#   python3 thumbnail/buat_thumbnail.py
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(H, "thumbnail")
F = lambda w, s: ImageFont.truetype(f"/usr/share/fonts/opentype/inter/Inter-{w}.otf", s)
M = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", s)
KERTAS, TINTA, JINGGA = "#F4ECDD", "#22303F", "#D97757"

def latar():
    im = Image.new("RGB", (1280, 720), KERTAS); d = ImageDraw.Draw(im)
    for y in range(0, 720, 36): d.line([(0, y), (1280, y)], fill="#E3D7C2", width=2)
    d.line([(70, 0), (70, 720)], fill="#E7A3A3", width=3); return im

def bayang(im, kotak, r=18):
    s = Image.new("L", im.size, 0); ImageDraw.Draw(s).rounded_rectangle(kotak, r, fill=120)
    s = s.filter(ImageFilter.GaussianBlur(14)); hitam = Image.new("RGB", im.size, "#3A2A10"); im.paste(hitam, (8, 12), s)

def laptop(im, x, y, w):
    web = Image.open(os.path.join(H, "aset", "web_akhir.jpg")); h = int(w * 0.64)
    bayang(im, [x, y, x + w, y + h]); d = ImageDraw.Draw(im)
    d.rounded_rectangle([x, y, x + w, y + h], 14, fill="#FFFFFF"); d.rounded_rectangle([x, y, x + w, y + 34], 14, fill="#E9ECEF")
    for i, c in enumerate(["#FF5F57", "#FEBC2E", "#28C840"]): d.ellipse([x + 14 + i * 20, y + 11, x + 26 + i * 20, y + 23], fill=c)
    isi = web.resize((w, int(web.height * w / web.width))).crop((0, 0, w, h - 34)); im.paste(isi, (x, y + 34))

def hp(im, x, y, tinggi, nama):
    web = Image.open(os.path.join(H, "aset", nama)); w = int(tinggi * 0.49)
    bayang(im, [x, y, x + w, y + tinggi], 40); d = ImageDraw.Draw(im); d.rounded_rectangle([x, y, x + w, y + tinggi], 40, fill="#1B1E22")
    iw = w - 20; isi = web.resize((iw, int(web.height * iw / web.width))).crop((0, 0, iw, tinggi - 20))
    m = Image.new("L", isi.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, isi.width, isi.height], 30, fill=255); im.paste(isi, (x + 10, y + 10), m)

def tagline(d):
    d.text((100, 668), "Jangan Langsung Percaya Hasil AI", font=F("SemiBold", 24), fill="#8A7A62")

# ---------- A: judul besar kiri, website jadi kanan ----------
im = latar(); d = ImageDraw.Draw(im)
laptop(im, 630, 120, 590); hp(im, 1010, 250, 430, "web_hp_keranjang.jpg")
d = ImageDraw.Draw(im)
d.rounded_rectangle([96, 70, 470, 130], 30, fill=JINGGA); d.text((120, 80), "CLAUDE CODE", font=F("ExtraBold", 38), fill="#FFFFFF")
d.text((96, 165), "untuk", font=F("Bold", 60), fill=TINTA); d.text((96, 235), "PEMULA", font=F("Black", 112), fill=TINTA)
d.text((100, 410), "dari folder kosong", font=F("Bold", 46), fill="#2F6FB5"); d.text((100, 470), "sampai website jadi", font=F("Bold", 46), fill="#2F6FB5")
tagline(d); im.save(os.path.join(OUT, "CC01_thumbnail_A.jpg"), quality=92)

# ---------- B: kotak prompt terminal di kiri atas, website di kanan bawah ----------
im = latar(); d = ImageDraw.Draw(im)
laptop(im, 560, 250, 560); hp(im, 1040, 300, 380, "web_akhir_hp.jpg")
d = ImageDraw.Draw(im); bayang(im, [96, 70, 800, 250]); d = ImageDraw.Draw(im)
d.rounded_rectangle([96, 70, 800, 250], 16, fill="#0C0C0C"); d.text((124, 96), "PS C:\\belajar\\warung-bu-tini> claude", font=M(24), fill="#CCCCCC")
d.text((124, 146), "> Buatkan website untuk", font=M(34), fill="#FFFFFF"); d.text((124, 192), "  Warung Bu Tini", font=M(34), fill="#F9D86A")
d.text((96, 300), "TANPA", font=F("Black", 96), fill=TINTA); d.text((96, 400), "NGETIK", font=F("Black", 96), fill=JINGGA)
d.text((96, 500), "KODE?", font=F("Black", 96), fill=TINTA)
tagline(d); im.save(os.path.join(OUT, "CC01_thumbnail_B.jpg"), quality=92)
print("thumbnail A, B ->", OUT)
