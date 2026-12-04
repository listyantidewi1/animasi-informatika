# Thumbnail 1280x720 tutorial film 3D: frame shot 2 film versi 4 + teks. python3 thumb.py
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
RAW = "/home/user/animasi-informatika/episodes/tutorial/film3d/raw"; OUT = "/home/user/animasi-informatika/episodes/tutorial/film3d/prod/thumb.png"
FB = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"; FS = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", "15", "-i", f"{RAW}/film_v4.mkv", "-frames:v", "1", "/tmp/th_film.png"], check=True)
im = Image.open("/tmp/th_film.png").convert("RGB").crop((27, 115, 1377, 875)).resize((1280, 720), Image.LANCZOS)
im = ImageEnhance.Brightness(im).enhance(1.35); im = ImageEnhance.Contrast(im).enhance(1.1)
g = Image.new("L", (1280, 720), 0); dg = ImageDraw.Draw(g)
for x in range(1280): dg.line([(x, 0), (x, 720)], fill=int(max(0, 225 * (1 - x / 760))))
im = Image.composite(Image.new("RGB", (1280, 720), (8, 10, 20)), im, g); d = ImageDraw.Draw(im)
def t(xy, s, f, c): d.text(xy, s, font=f, fill=c, stroke_width=6, stroke_fill=(8, 10, 20))
t((48, 92), "BIKIN FILM 3D", ImageFont.truetype(FB, 100), (255, 196, 40))
t((48, 205), "DARI NOL", ImageFont.truetype(FB, 100), (255, 255, 255))
t((52, 330), "pakai AI", ImageFont.truetype(FB, 64), (255, 255, 255))
f = ImageFont.truetype(FS, 40); s = "Claude Code + Blender"; w = d.textlength(s, font=f)
d.rounded_rectangle([48, 440, 48 + w + 44, 506], 18, fill=(255, 196, 40)); d.text((70, 473), s, font=f, fill=(20, 24, 38), anchor="lm")
t((52, 640), "Jangan Langsung Percaya Hasil AI", ImageFont.truetype(FS, 30), (200, 210, 230))
im.save(OUT); print(OUT)
