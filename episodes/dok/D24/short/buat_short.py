"""D24 Short (vertikal 1080x1920, tanpa kredit ElevenLabs): potongan video panjang yang sudah jadi (narasi + musik + klip),
disusun ulang per beat menjadi tumpukan potongan layar, dengan judul huruf piksel di atas dan subtitel per kata di bawah.

  python3 episodes/dok/D24/short/buat_short.py   ->  episodes/dok/D24/video/D24_short.mp4

Butuh video panjang di ../video/Informatika_D24_*_suara.mp4 (render.py --lanjut sesudah tempel_klip.py)."""
import glob, json, os, re, subprocess
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE); VIDEO = os.path.join(EP, "video")
SRC = glob.glob(os.path.join(VIDEO, "Informatika_D24_*_suara.mp4"))[0]
TL = json.load(open(os.path.join(EP, "timeline.json"))); BEAT = {b["id"]: b for b in TL["beats"]}
W, H = 1080, 1920
BG = (22, 12, 42); EMAS = (255, 210, 63); KREM = (255, 243, 224); JINGGA = (255, 138, 61)
TITLE = "KENAPA ES KOPINYA TUMPAH?"
END = ["VIDEO LENGKAP:", "BEDAH GAME", "KURIR SENJA", "", "fisika motor, tabrakan,", "kota hidup, dan 5 agen AI"]
FONT = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"

# potongan per beat: (x, y, w, h, lebar keluaran) dari bingkai 1920x1080
PARTS = [
    ("b0_1", [(170, 20, 1580, 980, 1080)]),
    ("b0_2", [(60, 120, 1210, 750, 1080), (1270, 170, 580, 680, 700)]),
    ("b3_4", [(190, 240, 720, 580, 740), (1010, 240, 720, 580, 740)]),
    ("b3_5", [(150, 140, 1620, 380, 1080), (230, 560, 1480, 340, 1080)]),
]
TOP, BOTTOM = 330, 1580   # area potongan: di bawah judul, di atas subtitel


def glyphs():
    js = open(os.path.join(EP, "kit24.js"), encoding="utf-8").read()
    body = js[js.index("const F = {"):js.index("const GL")]
    return {(a or b): v.split() for a, b, v in re.findall(r'(?:"([^"]+)"|(\w)):\s*"([01 ]{41})"', body)}


G = glyphs()


def px(dr, s, x, y, cell, col, center=True, bayang=True):
    s = s.upper(); w = len(s) * 6 * cell - cell; x0 = x - w // 2 if center else x
    for dx, dy, c in ([(cell * 0.6, cell * 0.6, (0, 0, 0))] if bayang else []) + [(0, 0, col)]:
        for i, ch in enumerate(s):
            g = G.get(ch, G.get("?"))
            for r in range(7):
                for q in range(5):
                    if g[r][q] == "1":
                        gx = x0 + i * 6 * cell + q * cell + dx; gy = y + r * cell + dy
                        dr.rectangle([gx, gy, gx + cell - 1, gy + cell - 1], fill=c)


def overlay_png(path, end=False):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    if not end:
        dr.rectangle([60, 70, W - 60, 300], fill=(18, 10, 34, 240)); dr.rectangle([60, 70, W - 60, 76], fill=JINGGA); dr.rectangle([60, 294, W - 60, 300], fill=JINGGA)
        px(dr, "KENAPA ES KOPINYA", W // 2, 106, 9, EMAS); px(dr, "TUMPAH?", W // 2, 196, 9, KREM)
    else:
        dr.rectangle([0, 0, W, H], fill=(13, 7, 24, 235))
        y = 560
        for i, s in enumerate(END):
            if not s: y += 40; continue
            if i < 3: px(dr, s, W // 2, y, 12 if i else 8, EMAS if i else KREM); y += 130 if i else 110
            else:
                f = ImageFont.truetype(FONT, 52); tw = dr.textlength(s, font=f); dr.text(((W - tw) / 2, y), s, font=f, fill=KREM); y += 76
    im.save(path)


def ass_time(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def main():
    tmp = os.path.join(VIDEO, "short_tmp"); os.makedirs(tmp, exist_ok=True)
    pieces, subs, t_out = [], [], 0.0
    for bid, crops in PARTS:
        b = BEAT[bid]; lead = b["speech"] - b["start"]
        s0 = b["start"] + (0.0 if bid == "b0_1" else 0.3); words = b["words"]
        s1 = b["start"] + words[-1][2] + 0.45; d = s1 - s0
        # potongan layar ditumpuk di tengah area
        hs = [round(c[3] * c[4] / c[2] / 2) * 2 for c in crops]; gap = 40; tot = sum(hs) + gap * (len(crops) - 1)
        y = TOP + (BOTTOM - TOP - tot) // 2
        fc = [f"color=c=0x160C2A:s={W}x{H}:r=30:d={d:.3f}[bg]", f"[0:v]split={len(crops)}" + "".join(f"[s{i}]" for i in range(len(crops)))]
        last = "bg"
        for i, (c, hh) in enumerate(zip(crops, hs)):
            x, yy, w, h, ow = c
            fc.append(f"[s{i}]crop={w}:{h}:{x}:{yy},scale={ow}:{hh}[c{i}]")
            fc.append(f"[{last}][c{i}]overlay={(W - ow) // 2}:{y}[o{i}]"); last = f"o{i}"; y += hh + gap
        a_in = "afade=t=in:st=0:d=0.12" if bid != "b0_1" else "anull"
        fc.append(f"[0:a]{a_in},afade=t=out:st={d - 0.15:.3f}:d=0.15[a]")
        out = os.path.join(tmp, f"{bid}.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s0:.3f}", "-t", f"{d:.3f}", "-i", SRC, "-filter_complex", ";".join(fc),
                        "-map", f"[{last}]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30",
                        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", out], check=True)
        pieces.append(out)
        # subtitel: kelompok ±4 kata
        grp = []
        for k, (wd, ws, we) in enumerate(words):
            grp.append((wd, ws, we))
            if len(grp) >= 4 or wd.endswith((".", ",", "?")) or k == len(words) - 1:
                a = t_out + b["start"] + grp[0][1] - s0; z = t_out + b["start"] + grp[-1][2] - s0 + 0.05
                subs.append((a, z, " ".join(g[0] for g in grp))); grp = []
        t_out += d
    # penutup 3 detik: bingkai terakhir dibekukan + kartu video lengkap
    endpng = os.path.join(tmp, "akhir.png"); overlay_png(endpng, end=True)
    last = pieces[-1]; endmp4 = os.path.join(tmp, "akhir.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-sseof", "-0.1", "-i", last, "-loop", "1", "-t", "3", "-i", endpng, "-f", "lavfi", "-t", "3", "-i", "anullsrc=r=48000:cl=stereo",
                    "-filter_complex", "[0:v]tpad=stop_mode=clone:stop_duration=3,trim=duration=3,setpts=PTS-STARTPTS[f];[1:v]format=rgba,fade=t=in:st=0:d=0.4:alpha=1[e];[f][e]overlay=0:0[v]",
                    "-map", "[v]", "-map", "2:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", endmp4], check=True)
    pieces.append(endmp4)
    lst = os.path.join(tmp, "list.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in pieces))
    joined = os.path.join(tmp, "joined.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined], check=True)
    ass = os.path.join(tmp, "sub.ass")
    head = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\n\n[V4+ Styles]\n"
            "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
            "Style: S,Inter ExtraBold,68,&H00E0F3FF,&H00FFFFFF,&H002A0C16,&H80000000,0,0,0,0,100,100,0,0,1,6,2,2,70,70,190,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
    open(ass, "w", encoding="utf-8").write(head + "".join(f"Dialogue: 0,{ass_time(a)},{ass_time(z)},S,,0,0,0,,{s}\n" for a, z, s in subs))
    title = os.path.join(tmp, "judul.png"); overlay_png(title)
    out = os.path.join(VIDEO, "D24_short.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", joined, "-loop", "1", "-i", title, "-filter_complex",
                    f"[0:v][1:v]overlay=0:0:shortest=1:enable='lt(t,{t_out:.3f})',subtitles={ass}[v]", "-map", "[v]", "-map", "0:a",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
    print("Short ->", out, f"{t_out + 3:.1f} dtk")


if __name__ == "__main__":
    main()
