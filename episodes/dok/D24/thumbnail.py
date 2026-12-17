"""D24 thumbnail A/B (1280x720) dari tangkapan gameplay Kurir Senja + huruf piksel tema Kabin Arcade Senja.
  python3 episodes/dok/D24/thumbnail.py   ->  thumbnail.jpg (A) dan thumbnail_b.jpg (B)
Gambar sumber: $KLIP_DIR/stills (bawaan /home/user/klip/stills, cadangan folder Library game-dari-nol/kurir/klip/stills)."""
import os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "short"))
from buat_short import px  # huruf piksel 5x7 dari kit24.js

STILLS = next(d for d in [os.environ.get("KLIP_DIR", "") + "/stills", "/home/user/klip/stills", "/mnt/project-files/game-dari-nol/kurir/klip/stills"] if os.path.isdir(d))
W, H = 1280, 720
EMAS = (255, 210, 63); KREM = (255, 243, 224); JINGGA = (255, 138, 61); TOSKA = (61, 219, 217); MERAH = (255, 77, 109); GELAP = (13, 7, 24)


def dasar(nama, geser=0, cerah=1.15, zoom=1.12):
    im = Image.open(os.path.join(STILLS, nama)).convert("RGB")
    s = max(W / im.width, H / im.height) * zoom; im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    x = max(0, min(im.width - W, (im.width - W) // 2 + geser)); y = (im.height - H) // 2
    im = im.crop((x, y, x + W, y + H)); im = ImageEnhance.Brightness(im).enhance(cerah); return ImageEnhance.Contrast(im).enhance(1.12)


def bingkai(dr, col=JINGGA):
    for i, c in enumerate([GELAP, col, GELAP]):
        dr.rectangle([i * 6, i * 6, W - 1 - i * 6, H - 1 - i * 6], outline=c, width=6)
    for x, y in [(10, 10), (W - 26, 10), (10, H - 26), (W - 26, H - 26)]:
        dr.rectangle([x, y, x + 16, y + 16], fill=EMAS)


def panel(dr, x, y, w, h, col):
    dr.rectangle([x - 6, y - 6, x + w + 6, y + h + 6], fill=col); dr.rectangle([x, y, x + w, y + h], fill=(18, 10, 34))


def gradasi_kanan(im, x0):
    m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m)
    for x in range(x0, W): d.line([(x, 0), (x, H)], fill=int(215 * min(1, (x - x0) / 260)))
    gelap = Image.new("RGB", (W, H), GELAP); return Image.composite(gelap, im, m)


def A():
    im = gradasi_kanan(dasar("pengendara_depan.png", geser=330, zoom=1.5), 560); dr = ImageDraw.Draw(im)
    px(dr, "GAME 3D", 965, 110, 14, EMAS)
    px(dr, "DARI NOL", 965, 250, 11, KREM)
    panel(dr, 730, 420, 460, 90, MERAH); px(dr, "TANPA UNITY", 960, 444, 7, MERAH)
    panel(dr, 730, 556, 460, 90, TOSKA); px(dr, "DI BROWSER", 960, 580, 7, TOSKA)
    bingkai(dr); im.save(os.path.join(HERE, "thumbnail.jpg"), quality=92)


def B():
    im = gradasi_kanan(dasar("hujan.png", geser=200, cerah=1.25, zoom=1.35), 600); dr = ImageDraw.Draw(im)
    px(dr, "120×", 990, 90, 22, EMAS)
    px(dr, "PER DETIK", 985, 300, 9, KREM)
    panel(dr, 760, 420, 450, 210, JINGGA); px(dr, "FISIKA", 985, 446, 9, JINGGA); px(dr, "MOTOR KURIR", 985, 530, 6, KREM); px(dr, "DARI NOL", 985, 582, 6, KREM)
    bingkai(dr, TOSKA); im.save(os.path.join(HERE, "thumbnail_b.jpg"), quality=92)


if __name__ == "__main__":
    A(); B(); print("thumbnail.jpg, thumbnail_b.jpg")
