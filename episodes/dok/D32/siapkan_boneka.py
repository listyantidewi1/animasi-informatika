"""D32 — siapkan aset film "Maling Tempe" versi boneka (film-mainan/film.py, 12 gambar per detik) untuk video:
bingkai 1920x1080 -> aset/film_mnk_<nomor 30 fps>.jpg, lembar 288 gambar kecil, dan gambar uji putaran pertama.
Tulis juga rekam_boneka.js. Pakai: python3 siapkan_boneka.py /tmp/film/penuh /tmp/film/uji1"""
import glob, math, os, sys
from PIL import Image

SUMBER, UJI = sys.argv[1:3]
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs("aset", exist_ok=True)
KOL, W, H = 24, 72, 40
lembar = Image.new("RGB", (KOL * W, 12 * H), "#151A28")
nomor = []
for f in sorted(glob.glob(SUMBER + "/f*.png")):
    i = int(os.path.basename(f)[1:5])
    n = math.ceil(i * 2.5)      # 12 gambar per detik -> nomor bingkai 30 fps
    nomor.append(n)
    tujuan = f"aset/film_mnk_{n:04d}.jpg"
    if os.path.exists(tujuan) and os.path.getmtime(tujuan) > os.path.getmtime(f):
        im = Image.open(tujuan)
    else:
        im = Image.open(f).convert("RGB")
        im.save(tujuan, quality=90)
    lembar.paste(im.resize((W, H), Image.BILINEAR), ((i % KOL) * W, i // KOL * H))
lembar.save("aset/boneka_lembar.jpg", quality=92)
for i in (68, 186):
    Image.open(f"{UJI}/f{i:04d}.png").convert("RGB").resize((1280, 720), Image.LANCZOS).save(f"aset/boneka_uji_{i}.jpg", quality=92)
open("rekam_boneka.js", "w").write(
    '/* D32 — daftar bingkai film Maling Tempe versi boneka (nomor frame 30/detik), dibuat siapkan_boneka.py. */\n'
    '(function (g) { g.Kiko.d32rem.mnk = ' + str(sorted(nomor)).replace(" ", "") + '; })(typeof window !== "undefined" ? window : globalThis);\n')
print(len(nomor), "bingkai")
