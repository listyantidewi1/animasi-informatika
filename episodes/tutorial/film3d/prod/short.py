# Short 2 vertikal 1080x1920 "Paket Terakhir": frame kabur di pergantian shot (kesalahan nyata, bab F09).
# python3 short.py  -> prod/short/Film3D_Short2.mp4 (narasi hanya dibuat bila MP3 belum ada)
import os, sys, json, subprocess, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw, ImageFont
import rakit as R
OUT = f"{R.ROOT}/short"; os.makedirs(OUT, exist_ok=True)
FB = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
if not os.path.exists(FB): FB = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
KUNING, MERAH, HIJAU = (255, 176, 32), (255, 90, 90), (163, 230, 53)
JUDUL = "Kesalahan ini hanya muncul di satu frame"
F169 = 168 / 24  # detik frame 169 (frame 1 = detik 0)

BEATS = [
 ("Film animasi ini sudah dirender selama tiga puluh empat jam. Tapi coba lihat frame ini dengan teliti. Tulisan di layar HP-nya berbayang dan dobel.",
  [("frame", 0.0)]),
 ("Saat ditonton dengan kecepatan normal, kesalahan ini tidak terlihat, karena hanya muncul selama satu frame. Tapi penonton YouTube sering menjeda video, dan kesalahan sekecil ini bisa membuat filmmu terlihat murahan.",
  [("film", 6.2, 7.8, 1.0, "Kecepatan normal"), ("film", 6.85, 7.2, 0.1, "Diperlambat 10×")]),
 ("Yang menangkap kesalahan ini bukan mata saya, melainkan skrip pemeriksa yang membandingkan setiap frame dengan frame sebelumnya. Jadi, jangan langsung percaya hasil render. Periksa dulu, frame demi frame.",
  [("lembar",)]),
 ("Film ini dibuat oleh manusia bersama Claude Code dan Blender. Cara membuatnya dari nol, termasuk cara memeriksanya, ada di video lengkap.",
  [("sesudah",), ("akhir",)]),
]
VX, VY, VW, VH = 40, 330, 1000, 1170
CROP = f"crop=924:1080:498:0,scale={VW}:{VH}:flags=lanczos"

def sh(*a): subprocess.run(a, check=True)
def wrap(d, s, f, w):
    out, line = [], ""
    for x in s.split():
        t = (line + " " + x).strip()
        if d.textlength(t, font=f) > w and line: out.append(line); line = x
        else: line = t
    out.append(line); return out

def latar(judul=True):
    im = Image.new("RGB", (1080, 1920)); d = ImageDraw.Draw(im)
    for y in range(1920):
        k = y / 1920; d.line([(0, y), (1080, y)], fill=(int(18 + 9 * k), int(24 + 12 * k), int(41 + 23 * k)))
    if judul:
        f = ImageFont.truetype(FB, 64); L = wrap(d, JUDUL, f, 900); lh = 78
        d.rounded_rectangle([60, 70, 1020, 70 + 40 + lh * len(L)], 30, fill=KUNING)
        for i, l in enumerate(L): d.text((540, 90 + i * lh + lh // 2), l, font=f, fill=(20, 24, 38), anchor="mm")
    return im

def bingkai(im, lab=None, warna=KUNING):
    d = ImageDraw.Draw(im); d.rounded_rectangle([VX - 12, VY - 12, VX + VW + 12, VY + VH + 12], 26, fill=(11, 15, 26), outline=(58, 69, 102), width=4)
    if lab:
        f = ImageFont.truetype(FB, 40); w = d.textlength(lab, font=f)
        d.rounded_rectangle([VX + 24, VY + 24, VX + 24 + w + 48, VY + 24 + 70], 22, fill=warna)
        d.text((VX + 48 + w / 2, VY + 59), lab, font=f, fill=(20, 24, 38), anchor="mm")
    return im

def caption(teks, path):
    im = Image.new("RGBA", (1080, 330), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FB, 54)
    L = wrap(d, teks, f, 960); lh = 68; y0 = (330 - lh * len(L)) // 2
    for i, l in enumerate(L): d.text((540, y0 + i * lh + lh // 2), l, font=f, fill=(255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=(10, 14, 28))
    im.save(path)

def enc(inp, fc, D, out):
    sh("ffmpeg", "-loglevel", "error", "-y", *inp, "-filter_complex", fc, "-t", f"{D:.3f}", "-r", "30", "-an",
       "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", out)

def vis(v, D, out, key):
    bg = f"{OUT}/bg{key}.png"; ov = f"{OUT}/ov{key}.png"
    if v[0] == "frame":
        # frame 169 film versi 2, kotak merah muncul pada tulisan yang dobel
        bingkai(latar()).save(bg)
        im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        f = ImageFont.truetype(FB, 40); d.rounded_rectangle([VX + 24, VY + 24, VX + 24 + 260, VY + 94], 22, fill=MERAH)
        d.text((VX + 154, VY + 59), "Frame 169", font=f, fill=(20, 24, 38), anchor="mm")
        d.rounded_rectangle([VX + 230, VY + 380, VX + 770, VY + 900], 30, outline=(255, 70, 70), width=12); im.save(ov)
        enc(["-loop", "1", "-i", bg, "-ss", f"{F169:.4f}", "-i", f"{R.RAW}/film_v2.mkv", "-loop", "1", "-i", ov],
            f"[1:v]trim=end_frame=1,{CROP},tpad=stop_mode=clone:stop_duration=60,fps=30[p];[0:v][p]overlay={VX}:{VY}[q];[q][2:v]overlay=0:0:enable='gte(t,2.2)'", D, out)
    elif v[0] == "film":
        _, a, b, sp, lab = v
        bingkai(latar()).save(bg)
        im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); bingkai(im, lab, KUNING if sp >= 1 else MERAH); im = im.crop((0, 0, 1080, VY + 120))
        full = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); full.paste(im, (0, 0)); d = ImageDraw.Draw(full)
        d.rectangle([0, 0, 1080, VY + 20], fill=(0, 0, 0, 0)); full.save(ov)
        enc(["-loop", "1", "-i", bg, "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", f"{R.RAW}/film_v2.mkv", "-loop", "1", "-i", ov],
            f"[1:v]setpts=(PTS-STARTPTS)/{sp},fps=30,{CROP},tpad=stop_mode=clone:stop_duration=60[p];[0:v][p]overlay={VX}:{VY}[q];[q][2:v]overlay=0:0", D, out)
    else:
        im = latar(v[0] != "akhir"); d = ImageDraw.Draw(im)
        if v[0] == "lembar":
            bingkai(im, "Laporan Claude dari periksa.py", MERAH)
            lap = f"{OUT}/laporan.png"
            if not os.path.exists(lap):
                sh("ffmpeg", "-loglevel", "error", "-y", "-ss", "1785.8", "-i", f"{R.RAW}/F09c_periksa.mkv", "-frames:v", "1", "-vf", "crop=1140:210:1245:625", lap)
            fr = Image.open(lap).convert("RGB"); fr = fr.resize((VW - 40, int(fr.height * (VW - 40) / fr.width)), Image.LANCZOS)
            y0 = VY + 200; d.rounded_rectangle([VX + 8, y0 - 12, VX + VW - 8, y0 + fr.height + 12], 14, fill=(30, 30, 30)); im.paste(fr, (VX + 20, y0))
            d.rounded_rectangle([VX + 8, y0 - 12, VX + VW - 8, y0 + fr.height + 12], 14, outline=KUNING, width=5)
            fm = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 44); y = y0 + fr.height + 60
            d.rounded_rectangle([VX + 8, y, VX + VW - 8, y + 330], 24, fill=(28, 28, 30)); y += 40
            d.text((VX + 50, y), "Lompatan:", font=ImageFont.truetype(FB, 50), fill=KUNING); y += 80
            for l in wrap(d, "frame 169-171, 239-240, 961-962, dan 1152 kabur atau berbayang tepat di sekitar pergantian shot.", fm, VW - 100):
                d.text((VX + 50, y), l, font=fm, fill=(238, 242, 251)); y += 62
            y = VY + VH - 150
            for l in ["Setiap frame dibandingkan", "dengan frame sebelumnya."]:
                d.text((540, y), l, font=ImageFont.truetype(FB, 48), fill=(190, 200, 225), anchor="mm"); y += 62
        elif v[0] == "sesudah":
            bingkai(im, "Sesudah diperbaiki", HIJAU)
            ss = Image.open(f"{R.RAW}/F09_ss_hp.png").convert("RGB")
            a = ss.crop((0, 0, 972, 549)).resize((VW, int(549 * VW / 972)), Image.LANCZOS)
            b = ss.crop((972, 0, 1944, 549)).resize((VW, int(549 * VW / 972)), Image.LANCZOS)
            im.paste(a, (VX, VY + 110)); im.paste(b, (VX, VY + 110 + a.height + 30))
            f = ImageFont.truetype(FB, 40)
            d.text((VX + 20, VY + 110 + a.height - 50), "Sebelum", font=f, fill=MERAH, stroke_width=4, stroke_fill=(10, 14, 28))
            d.text((VX + 20, VY + 140 + 2 * a.height - 50), "Sesudah", font=f, fill=HIJAU, stroke_width=4, stroke_fill=(10, 14, 28))
        elif v[0] == "akhir":
            d.text((540, 600), "Video lengkap", font=ImageFont.truetype(FB, 50), fill=KUNING, anchor="mm")
            f = ImageFont.truetype(FB, 86); y = 720
            for l in ["Bikin Film", "Animasi 3D", "dari Nol"]: d.text((540, y), l, font=f, fill=(255, 255, 255), anchor="mm"); y += 104
            d.text((540, 1080), "Claude Code + Blender", font=ImageFont.truetype(FB, 48), fill=(190, 200, 225), anchor="mm")
            d.text((540, 1200), "@iTeachSWE", font=ImageFont.truetype(FB, 56), fill=KUNING, anchor="mm")
        im.save(bg)
        sh("ffmpeg", "-loglevel", "error", "-y", "-loop", "1", "-i", bg, "-t", f"{D:.3f}", "-r", "30", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", out)

def main():
    teks = [t for t, _ in BEATS]
    for i, t in enumerate(teks):
        mp3 = f"{OUT}/s{i:02d}.mp3"
        if os.path.exists(mp3): continue
        body = {"text": R.tts_teks(t), "model_id": R.MODEL, "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "speed": 1.0}}
        if i: body["previous_text"] = R.tts_teks(teks[i - 1])
        if i + 1 < len(teks): body["next_text"] = R.tts_teks(teks[i + 1])
        r = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{R.VID}?output_format=mp3_44100_128",
                                   data=json.dumps(body).encode(), headers={"xi-api-key": "dummy", "Content-Type": "application/json"})
        open(mp3, "wb").write(urllib.request.urlopen(r, timeout=180).read()); print("tts", i, len(t))
    segs, auds = [], []
    for i, (t, vs) in enumerate(BEATS):
        mp3 = f"{OUT}/s{i:02d}.mp3"; da = R.dur(mp3); D = da + 0.45 + (1.5 if i == len(BEATS) - 1 else 0)
        ds = [D * 0.42, D * 0.58] if len(vs) == 2 else [D]
        if vs[-1][0] == "akhir": ds = [da * 0.5, D - da * 0.5]
        vids = []
        for j, (v, dv) in enumerate(zip(vs, ds)):
            o = f"{OUT}/v{i}_{j}.mp4"; vis(v, dv, o, f"{i}_{j}"); vids.append(o)
        kal = [k.strip() + "." for k in t.split(".") if k.strip()]
        with open(f"{OUT}/c{i}.txt", "w") as f: f.writelines(f"file '{x}'\n" for x in vids)
        raw = f"{OUT}/r{i}.mp4"; sh("ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{OUT}/c{i}.txt", "-c", "copy", raw)
        seg = f"{OUT}/seg{i}.mp4"; tot = sum(len(k) for k in kal); t0 = 0.15; ins, fc, last = [], [], "0:v"
        for k, s in enumerate(kal):
            p = f"{OUT}/cap{i}_{k}.png"; caption(s, p); ins += ["-i", p]
            t1 = t0 + da * len(s) / tot if k < len(kal) - 1 else D
            fc.append(f"[{last}][{k + 1}:v]overlay=0:1550:enable='between(t,{t0:.2f},{t1:.2f})'[o{k}]"); last = f"o{k}"; t0 = t1
        sh("ffmpeg", "-loglevel", "error", "-y", "-i", raw, *ins, "-filter_complex", ";".join(fc), "-map", f"[{last}]", "-t", f"{D:.3f}", "-r", "30",
           "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", seg)
        segs.append(seg)
        w = f"{OUT}/a{i}.wav"; sh("ffmpeg", "-loglevel", "error", "-y", "-i", mp3, "-af", "adelay=150:all=1,apad", "-t", f"{D:.3f}", "-ar", "48000", "-ac", "2", w); auds.append(w)
    with open(f"{OUT}/v.txt", "w") as f: f.writelines(f"file '{x}'\n" for x in segs)
    with open(f"{OUT}/a.txt", "w") as f: f.writelines(f"file '{x}'\n" for x in auds)
    sh("ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{OUT}/v.txt", "-c", "copy", f"{OUT}/v.mp4")
    sh("ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{OUT}/a.txt", "-af", "loudnorm=I=-15:TP=-1.5", "-ar", "48000", f"{OUT}/a.wav")
    out = f"{OUT}/Film3D_Short2.mp4"
    sh("ffmpeg", "-loglevel", "error", "-y", "-i", f"{OUT}/v.mp4", "-i", f"{OUT}/a.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out)
    print("SHORT", out, R.dur(out))
if __name__ == "__main__": main()
