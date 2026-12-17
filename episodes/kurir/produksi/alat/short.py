"""Short vertikal "Klaim AI: rem 40 km/jam = 8 meter. Benarkah?" dari narasi Bab 5 (tanpa kredit suara baru).
Pakai: python3 alat/short.py <keluar.mp4>"""
import json, os, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont
P = "/home/user/kurir-prod"; TMP = "/tmp/short_kurir"; os.makedirs(TMP, exist_ok=True)
FB = "/usr/share/fonts/opentype/inter/Inter-Black.otf"; FX = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"; FM = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"
W, H, FPS = 1080, 1920, 30
def sh(*a): subprocess.run(a, check=True)
def dur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
naskah = {b["no"]: b["teks"] for b in json.load(open(f"{P}/naskah_B05.json"))}
import re
def kal(no): return [k for k in re.split(r"(?<=[.!?])\s+", naskah[no]) if k.strip()]
def wj(no): return json.load(open(f"{P}/B05/suara/b{no:02d}.json"))
# potongan narasi: (beat, kalimat dari, kalimat sampai-eksklusif)
POT = [(10, 1, 4), (11, 2, 3), (12, 1, 4)]
JEDA = 0.35; AWAL = 0.6
# ---- audio
segs = []; t = AWAL; subs = []
for no, k0, k1 in POT:
    w = wj(no); ks = w["kalimat"] + [w["akhir"]]; a, b = ks[k0], ks[k1] if k1 < len(w["kalimat"]) else w["akhir"]
    out = f"{TMP}/a{no}.wav"; sh("ffmpeg", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", f"{P}/B05/suara/b{no:02d}.mp3", "-ar", "48000", "-ac", "2", out)
    for j in range(k0, k1):
        s0 = t + ks[j] - a; s1 = t + (ks[j + 1] if j + 1 < len(ks) else w["akhir"]) - a; subs.append((s0, s1, kal(no)[j]))
    segs.append((out, t, b - a)); t += b - a + JEDA
T_NARASI = t; T_AKHIR = 3.8; TOTAL = T_NARASI + T_AKHIR
# ---- latar statis + teks kait
def latar():
    im = Image.new("RGB", (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        f = y / H; c = (int(18 + 60 * f), int(15 + 22 * f), int(40 + 16 * f)); d.line([(0, y), (W, y)], fill=c)
    f1 = ImageFont.truetype(FB, 74); f2 = ImageFont.truetype(FX, 40)
    d.rounded_rectangle([60, 150, 430, 214], 32, fill=(255, 107, 107)); d.text((245, 182), "CEK KERJAAN AI", font=f2, fill=(22, 18, 38), anchor="mm")
    y = 270
    for ln in ["AI bilang: dari 40 km/jam,", "motor ini berhenti", "dalam 8 meter."]:
        d.text((60, y), ln, font=f1, fill=(255, 233, 199)); y += 92
    d.text((60, y + 10), "Benarkah? Kita uji sendiri.", font=ImageFont.truetype(FX, 52), fill=(255, 179, 107))
    return im
latar().save(f"{TMP}/latar.png")
# ---- subtitle per kalimat (PNG transparan)
fs = ImageFont.truetype(FX, 54)
for i, (s0, s1, tx) in enumerate(subs):
    im = Image.new("RGBA", (W, 420), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    lines = textwrap.wrap(tx, 30); y = 10
    for ln in lines: d.text((W / 2, y + 34), ln, font=fs, fill=(255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=(14, 10, 28)); y += 72
    im.save(f"{TMP}/sub{i}.png")
# ---- kartu akhir
im = Image.new("RGBA", (W, H), (14, 10, 28, 235)); d = ImageDraw.Draw(im)
d.text((W / 2, 700), "Tutorial lengkapnya:", font=ImageFont.truetype(FX, 56), fill=(255, 179, 107), anchor="mm")
d.text((W / 2, 820), "Bikin game 3D ini", font=ImageFont.truetype(FB, 88), fill=(255, 233, 199), anchor="mm")
d.text((W / 2, 930), "dari folder kosong", font=ImageFont.truetype(FB, 88), fill=(255, 233, 199), anchor="mm")
d.text((W / 2, 1060), "12 bab · ketik bareng · kode di GitHub", font=ImageFont.truetype(FM, 44), fill=(200, 190, 230), anchor="mm")
d.rounded_rectangle([250, 1180, 830, 1290], 55, fill=(255, 138, 61)); d.text((W / 2, 1235), "Tonton video lengkap ↑", font=ImageFont.truetype(FX, 50), fill=(22, 18, 38), anchor="mm")
im.save(f"{TMP}/akhir.png")
# ---- jalur video tengah (1080x608): klip rem kering -> kode uji -> hasil uji -> rem basah
REK = json.load(open(f"{P}/B05/rek.json")); tanda = dict((n, t) for t, n in REK["tanda"])
CROP = sys.argv[2] if len(sys.argv) > 2 else "0.06:0.06:0.62"  # x:y:lebar (pecahan) area kode dari rek_cam
cx, cy, cw = [float(v) for v in CROP.split(":")]
def potong(src, a, d, out, crop=False, kec=1.0):
    x_, y_, w_ = crop if isinstance(crop, tuple) else (cx, cy, cw)
    vf = (f"crop=iw*{w_}:iw*{w_}*608/1080:iw*{x_}:ih*{y_}," if crop else "") + f"setpts=(PTS-STARTPTS)/{kec},scale=1080:608:flags=lanczos,fps={FPS},tpad=stop_mode=clone:stop_duration=20"
    sh("ffmpeg", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-i", src, "-t", f"{d:.3f}", "-vf", vf, "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", out)
A1 = segs[0][1] + segs[0][2]; B1 = segs[1][1] + segs[1][2]
bag = [("/home/user/klip/rem_40.mp4", 0, A1 * .55, False, 1.0),
       (f"{P}/B05/rek_cam.mp4", tanda["b11"] + 2, A1 * .45 + JEDA, True, 3.0),
       (f"{P}/B05/rek_cam.mp4", tanda["b11"] + 30, B1 - A1, True, 2.0),
       (f"{P}/B05/rek_cam.mp4", tanda["b12_akhir"] - 3, (TOTAL - B1) * .5, (0.03, 0.38, 0.62), 1.0),
       ("/home/user/klip/rem_40_basah.mp4", 0, TOTAL - B1 - (TOTAL - B1) * .5, False, 1.0)]
lst = open(f"{TMP}/v.txt", "w")
for i, (src, a, d, crop, k) in enumerate(bag): o = f"{TMP}/v{i}.mp4"; potong(src, a, d, o, crop, k); lst.write(f"file '{o}'\n")
lst.close(); sh("ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/v.txt", "-c", "copy", f"{TMP}/tengah.mp4")
# ---- susun
inp = ["-loop", "1", "-framerate", str(FPS), "-t", f"{TOTAL:.3f}", "-i", f"{TMP}/latar.png", "-i", f"{TMP}/tengah.mp4"]
fc = "[0:v][1:v]overlay=0:650:shortest=0[v0];"; cur = "v0"; n = 2
for i, (s0, s1, _) in enumerate(subs):
    inp += ["-i", f"{TMP}/sub{i}.png"]; fc += f"[{cur}][{n}:v]overlay=0:1310:enable='between(t,{s0:.3f},{s1 - 0.02:.3f})'[s{i}];"; cur = f"s{i}"; n += 1
inp += ["-loop", "1", "-framerate", str(FPS), "-t", f"{TOTAL:.3f}", "-i", f"{TMP}/akhir.png"]
fc += f"[{n}:v]format=rgba,fade=t=in:st={T_NARASI:.3f}:d=0.4:alpha=1[ak];[{cur}][ak]overlay=0:0:enable='gte(t,{T_NARASI:.3f})'[vout];"; n += 1
for out, t0, d in segs: inp += ["-i", out]
fc += "".join(f"[{n + i}:a]adelay={int(t0 * 1000)}|{int(t0 * 1000)}[a{i}];" for i, (_, t0, _) in enumerate(segs))
fc += "".join(f"[a{i}]" for i in range(len(segs))) + f"amix=inputs={len(segs)}:normalize=0,apad,atrim=0:{TOTAL:.3f},loudnorm=I=-15:TP=-1.5[aout]"
sh("ffmpeg", "-loglevel", "error", "-y", *inp, "-filter_complex", fc, "-map", "[vout]", "-map", "[aout]", "-t", f"{TOTAL:.3f}", "-r", str(FPS),
   "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", sys.argv[1])
print(sys.argv[1], round(dur(sys.argv[1]), 1))
