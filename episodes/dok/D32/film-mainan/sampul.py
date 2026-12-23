"""Gambar dasar thumbnail D32: adegan kucing membeku, digeser ke kanan supaya ada ruang teks di kiri.
Pakai: python sampul.py /tmp/film/sampul.png [persen] [sampel]"""
import sys

import film

berkas, persen, sampel = sys.argv[1], int((sys.argv[2:3] or ["100"])[0]), int((sys.argv[3:4] or ["24"])[0])
f = film.Film(persen, sampel, True)
asli = film.bidikan


def bidikan(t):
    pos, ke, lensa, fokus, bukaan = asli(t)
    return (pos[0] - 0.1, pos[1], pos[2] - 0.15), ke, lensa * 1.12, fokus, 0.9


film.bidikan = bidikan
f.cam.data.shift_x = -0.2
f.cam.data.shift_y = 0.01
f.render(int(15.3 * film.FPS), berkas)
