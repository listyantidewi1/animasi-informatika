"""Film mainan "Maling Tempe" (24 detik, stop-motion 12 frame per detik), 100% kode.

Pakai:  python film.py --keluar /tmp/film --dari 0 --sampai 288 [--langkah 1] [--persen 100] [--sampel 48]
Setiap frame dihitung hanya dari waktunya, jadi render bisa dihentikan dan dilanjutkan kapan saja
(frame yang sudah ada dilewati). Mesin render: Cycles di CPU, tanpa GPU.
"""
import argparse
import math
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from mathutils import Matrix, Vector

import dunia
import tokoh

FPS = 12
DURASI = 24.0
pi = math.pi


# ---------- pembantu gerak ----------
def jepit(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def mulus(t, a, b):
    x = jepit((t - a) / (b - a))
    return x * x * (3 - 2 * x)


def lewat(t, a, b, lebih=1.7):
    """Gerak yang sedikit melewati tujuan lalu kembali."""
    x = jepit((t - a) / (b - a)) - 1
    return x * x * ((lebih + 1) * x + lebih) + 1 if t > a else 0.0


def kunci(t, daftar):
    """Nilai antara titik kunci [(waktu, nilai), ...] dengan perlambatan halus."""
    if t <= daftar[0][0]:
        return daftar[0][1]
    for (a, p), (b, q) in zip(daftar, daftar[1:]):
        if t <= b:
            f = mulus(t, a, b)
            if hasattr(p, "__len__"):
                return tuple(x + (y - x) * f for x, y in zip(p, q))
            return p + (q - p) * f
    return daftar[-1][1]


# ---------- bidikan ----------
def bidikan(t):
    """(posisi kamera, sasaran, lensa, jarak fokus ke titik, bukaan)"""
    if t < 4.5:
        f = mulus(t, -1.5, 5.5)
        return (-2.2 + 1.1 * f, -11.6 + 2.2 * f, 4.7 - 0.6 * f), (0.0 - 0.2 * f, 1.2, 2.75), 42, (0, 0.6, 2.6), 0.5
    if t < 7.0:
        f = mulus(t, 4.5, 7.0)
        return (-2.3 + 0.25 * f, -4.6 - 0.7 * mulus(t, 5.95, 6.4), 2.8 + 0.15 * mulus(t, 5.95, 6.4)), (-1.5, 0.6, 2.55 + 0.5 * mulus(t, 5.95, 6.4)), 46, (-1.7, kunci(t, [(6.0, 1.0), (6.7, 0.0)]), 2.6), 0.3
    if t < 10.0:
        x = kunci(t, [(7.0, -1.7), (10.0, 0.25)])
        return (x - 0.8, -5.9, 3.15), (x + 0.3, 0.3, 2.95), 47, (x, -0.2, 2.8), 0.3
    if t < 12.3:
        f = mulus(t, 10.0, 12.3)
        return (-0.65 - 0.15 * f, -5.3 + 0.45 * f, 3.1), (0.5 - 0.1 * f, 0.0, 2.95), 50, (0.4, -0.4, 2.8), 0.3
    if t < 14.0:
        f = mulus(t, 12.9, 13.6)
        return (-1.75, -3.6 + 0.6 * f, 3.45), (-0.3, 2.3, 2.82), 50, (-0.5, 1.75, 3.0), 0.35
    if t < 18.0:
        f = mulus(t, 14.0, 18.0)
        return (-1.0 + 0.15 * f, -5.7 + 0.5 * f, 3.2), (-0.05, 0.7, 2.9), 44, (0.25, -0.45, 2.9), 0.5
    if t < 19.6:
        return (-1.75, -3.1, 3.45), (-0.3, 2.3, 2.85), 50, (-0.5, 1.75, 3.0), 0.35
    f = mulus(t, 19.8, 21.9)
    p = (0.35 - 0.45 * f, -4.6 - 8.6 * f, 3.1 + 0.95 * f)
    return p, (0.4 - 0.4 * f, 0.5, 2.9 + 0.8 * f), 58 - 23 * f, (0.2, -0.3 - 0.2 * f, 2.8), 0.35 + 0.35 * f


# ---------- gerak tokoh ----------
def gerak_ibu(ibu, t):
    aduk = math.sin(t * 5.2)
    # menggoreng menghadap wajan
    p = dict(rz=pi + 0.05 * math.sin(t * 1.3), condong=-0.05, miring=0.03 * math.sin(t * 2.6),
             kepala=(-0.18, 0.05 * math.sin(t * 2.6), 0.1 * math.sin(t * 1.1)),
             lengan=((0.55, 0.12), (1.0 + 0.12 * aduk, 0.1 + 0.2 * math.cos(t * 5.2))))
    if 12.3 <= t < 18.6:
        henti = mulus(t, 12.6, 12.8)
        ancang = kunci(t, [(12.9, 0), (13.15, 0.28), (13.2, 0.28)])
        putar = lewat(t, 13.15, 13.6, 1.5)
        aduk_ = (1 - henti) * aduk
        rz = pi + ancang * (1 - putar) - (pi - 0.02) * putar
        curiga = mulus(t, 14.4, 15.0)
        cd = 0.16 * mulus(t, 13.3, 13.7) + 0.05 * curiga
        turun = mulus(t, 18.0, 18.35)
        p = dict(rz=rz - 0.12 * curiga * (1 - turun), condong=cd * (1 - turun), miring=0.05 * curiga * math.sin(t * 1.5),
                 gepeng=1 + 0.05 * math.sin(jepit((t - 13.15) / 0.5) * pi * 2) * (t < 13.7),
                 kepala=(kunci(t, [(13.2, -0.18), (13.6, 0.14), (18.0, 0.14), (18.3, -0.02)]),
                         kunci(t, [(14.4, 0), (15.0, 0.2), (16.6, 0.2), (17.1, -0.16), (18.0, -0.16), (18.3, 0.0)]), 0),
                 lengan=((kunci(t, [(13.2, 0.55), (13.6, 0.25)]), 0.25 + 0.5 * mulus(t, 18.0, 18.3)),
                         (kunci(t, [(13.2, 1.0), (13.6, 1.75), (18.0, 1.6), (18.3, 0.7)]) + 0.12 * aduk_,
                          0.1 + 0.5 * mulus(t, 18.0, 18.3))),
                 alis=kunci(t, [(13.2, 0), (13.5, 1), (14.4, 1), (14.9, -0.7), (18.0, -0.7), (18.3, 1.0)]),
                 sipit=kunci(t, [(13.2, 1), (13.4, 1.25), (14.4, 1.25), (14.9, 0.45), (18.0, 0.45), (18.3, 1.0)]),
                 mulut=kunci(t, [(13.2, 0), (13.5, 1), (14.5, 1), (14.9, 0.0), (18.1, 0.0), (18.35, 0.5)]))
    elif 18.6 <= t < 19.6:
        balik = lewat(t, 18.95, 19.45, 1.2)
        p.update(rz=0.02 - 0.15 * mulus(t, 18.8, 18.95) * (1 - balik) + (pi - 0.02) * balik, condong=-0.05 * balik,
                 lengan=((0.25 + 0.3 * balik, 0.75 - 0.6 * balik), (0.7 + 0.3 * balik, 0.6 - 0.5 * balik)),
                 kepala=(-0.02, 0, 0), alis=1.0 - balik, mulut=0.5 * (1 - balik))
    ibu.pose(**p)


MANEKI = 2.78


def gerak_kucing(k, t):
    """Mengembalikan benar bila tempe utama sedang digigit."""
    ek = (0.75 + 0.1 * math.sin(t * 3), t * 4)
    if t < 6.2:
        z = kunci(t, [(3.4, 0.0), (3.7, 0.27), (4.9, 0.27), (5.05, 0.2), (5.25, 0.78), (5.9, 0.78), (6.15, 0.5)])
        lx = kunci(t, [(5.25, 0), (5.35, -0.5), (5.6, -0.5), (5.7, 0.5), (5.95, 0.5)])
        k.pose((-1.7, 1.2, z), 0, kepala=(0.0, 0, lx * 0.5), lihat=(lx, 0), kelopak=0.12, pupil=1.05,
               tangan=((1.6, 0.1), (1.6, 0.1)), ekor=ek, telinga=0.0)
        return False
    if t < 7.0:
        f = jepit((t - 6.2) / 0.42)
        y = 1.2 - 1.2 * f
        z = 0.5 + 1.5 * f + 0.8 * math.sin(pi * f) * (0.75 + 0.25 * f)
        g = 1.18 if 0 < f < 0.95 else 1.0
        if f >= 1:
            u = (t - 6.62)
            g = 1 - 0.34 * math.exp(-7 * u) * math.cos(22 * u)
        k.pose((-1.7, y, z), 0, gepeng=g, tangan=((2.3 * (1 - f) + 0.6, 0.6), (2.3 * (1 - f) + 0.6, 0.6)), kaki=(0.5 * (1 - f), -0.4 * (1 - f)),
               kelopak=0.1, pupil=0.95, ekor=(0.3, t * 4), telinga=0.3 * (1 - f))
        return False
    if t < 10.0:
        # berjingkat di meja sambil melirik ke belakang
        langkah = (t - 7.1) * 1.9
        maju = jepit((t - 7.1) / 2.7)
        x = -1.7 + 2.0 * (maju + 0.045 * math.sin(langkah * 2 * pi * 1.0))
        a = math.sin(langkah * pi * 2) * mulus(t, 7.0, 7.3) * (1 - mulus(t, 9.7, 9.9))
        naik = 0.11 * abs(math.sin(langkah * pi * 2)) * mulus(t, 7.0, 7.3) * (1 - mulus(t, 9.7, 9.9))
        lirik = mulus(t, 8.3, 8.5) - mulus(t, 9.0, 9.2)
        k.pose((x, -0.1, 2.0 + naik), 0.85 * mulus(t, 7.0, 7.3), gepeng=1 + 0.35 * naik, condong=0.16, miring=0.09 * a,
               kepala=(-0.1, 0.06 * a, 0.5 * lirik), tangan=((1.35 + 0.25 * a, 0.12), (1.35 - 0.25 * a, 0.12)),
               kaki=(0.75 * a, -0.75 * a), lihat=(0.35 + 0.35 * lirik, 0), kelopak=0.2 + 0.12 * lirik, ekor=ek)
        return False
    if t < 13.0:
        gapai = kunci(t, [(10.2, 0), (10.65, 1), (10.85, 1), (11.25, 0)])
        gigit = t >= 11.2
        senang = mulus(t, 11.35, 11.6)
        k.pose((0.37 + 0.08 * gapai, -0.12, 2.0), 0.95 - 0.55 * mulus(t, 10.9, 11.4),
               gepeng=1 + 0.05 * math.sin(t * 9) * senang, condong=0.12 + 0.12 * gapai,
               kepala=(0.02 - 0.02 * senang, 0.1 * math.sin(t * 7) * senang, 0), lihat=(0.1, -0.15 * gapai),
               tangan=((0.9, 0.2), (kunci(t, [(10.2, 1.0), (10.65, 1.55), (10.85, 1.55), (11.25, 2.0), (11.6, 0.8)]), 0.05)),
               kelopak=0.05 + 0.85 * senang, pupil=1.2, mulut=0.9 * mulus(t, 10.95, 11.15), ekor=(0.8, t * 7))
        return gigit
    if t < 19.6:
        # membeku seperti patung keberuntungan
        lepas = t >= 15.6
        ikut = mulus(t, 15.6, 15.75) - mulus(t, 17.05, 17.2)
        ayun = 0.28 * math.sin((t - 14.0) * 5.0) * mulus(t, 14.6, 15.0)
        k.pose((0.25, -0.15, 2.0), 0.12, gepeng=1 + 0.12 * math.exp(-9 * (t - 13.0)) * math.cos(20 * (t - 13.0)), condong=0.0, kepala=(0.0, 0.08, 0.0),
               tangan=((MANEKI - 0.28 + ayun, -0.8), (0.75, -0.1)), kelopak=0.0 if not ikut else 0.05, pupil=0.55,
               lihat=(0.0, 0.62 * ikut), mulut=0.55 if t < 17.3 else 0.1, ekor=(0.9, 1.0), telinga=0.25 * (t < 14.6))
        return not lepas
    ayun = 0.28 * math.sin((t - 14.0) * 5.0)
    k.pose((0.25, -0.15, 2.0), 0.12, kepala=(0, 0.08, 0), tangan=((MANEKI - 0.28 + ayun, -0.8), (0.75, -0.1)),
           kelopak=0.0, pupil=0.6, mulut=0.1, ekor=(0.9, 1.0))
    return False


def tempe_utama(o, k, t, digigit):
    awal = Vector((1.0, -0.3, 2.2))
    bpy.context.view_layer.update()
    mulut = k.kepala.matrix_world
    di_mulut = mulut @ Vector((0, -0.55, 0.1))
    rz = k.akar.rotation_euler.z
    if t < 10.65:
        o.location, o.rotation_euler = awal, (0, -0.2, 0.3)
    elif t < 11.2:
        f = mulus(t, 10.65, 11.2)
        o.location = awal.lerp(di_mulut, f) + Vector((0, 0, 0.18 * math.sin(pi * f)))
        o.rotation_euler = (0, -0.2 * (1 - f), rz * f + 0.3 * (1 - f))
    elif digigit:
        geser = 0.05 * mulus(t, 15.2, 15.6)
        o.location = di_mulut - Vector((0, geser, geser))
        o.rotation_euler = (0.5 * mulus(t, 15.2, 15.6), 0.05 * math.sin(t * 9) * (14.0 < t < 15.6), rz)
    else:
        # jatuh dan memantul: parabola dengan pantulan yang mengecil
        u, g, z0, lantai = t - 15.6, 7.0, di_mulut.z - 0.05, 2.055
        t1 = math.sqrt(2 * (z0 - lantai) / g)
        if u < t1:
            z, y, r = z0 - g * u * u / 2, -0.05 * u, 3.0 * u
        else:
            v, z, sisa, y, r = 0.5 * g * t1, lantai, u - t1, 0, 3.0 * t1
            while v > 0.25:
                lama = 2 * v / g
                if sisa < lama:
                    z = lantai + v * sisa - g * sisa * sisa / 2
                    break
                sisa -= lama
                v *= 0.45
            r = kunci(u, [(t1, 3.0 * t1), (t1 + 0.55, pi)])
        o.location = (di_mulut.x - 0.06 * jepit(u / 1.0), di_mulut.y - 0.1 - 0.12 * jepit(u), z + 0.05 * abs(math.sin(r)))
        o.rotation_euler = (r, 0, rz + 0.5 * jepit(u))


LAIN = [  # kucing lain yang ikut berpose: skema, mata, lokasi, arah
    ("abu", "#F2B632", (2.35, -1.25, 5.2), 0.0),
    ("hitam", "#F0D33C", (-2.75, 1.7, 1.75), 0.25),
    ("putih", "#4FA8D8", (-4.25, -1.0, 1.02), 0.5),
    ("cokelat", "#8CC63F", (4.35, -0.7, 1.02), -0.45),
    ("abu", "#7FC241", (-1.55, -0.1, 2.0), 0.2),
]


class Film:
    def __init__(self, persen=100, sampel=48, bulu=True):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = self.sc = bpy.context.scene
        sc.render.engine = "CYCLES"
        c = sc.cycles
        c.device = "CPU"
        c.samples = sampel
        c.use_adaptive_sampling = True
        c.adaptive_threshold = 0.04
        c.use_denoising = True
        c.denoiser = "OPENIMAGEDENOISE"
        c.denoising_prefilter = "FAST"
        c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.transparent_max_bounces = 3, 2, 2, 8
        c.use_fast_gi, c.fast_gi_method, c.ao_bounces_render = True, "REPLACE", 1
        sc.cycles_curves.shape = "RIBBONS"
        c.sample_clamp_indirect = 4
        c.caustics_reflective = c.caustics_refractive = False
        c.blur_glossy = 1
        sc.render.use_persistent_data = True
        sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
        sc.render.resolution_percentage = persen
        sc.render.image_settings.file_format = "PNG"
        sc.render.image_settings.compression = 15
        sc.view_settings.view_transform = "AgX"
        for gaya in ("AgX - Medium High Contrast", "Medium High Contrast"):
            try:
                sc.view_settings.look = gaya
                break
            except TypeError:
                pass
        sc.view_settings.exposure = 0.45
        self.g = dunia.bangun()
        dunia.cahaya_senja()
        self.k = tokoh.Kucing(bulu=bulu)
        self.ibu = tokoh.Ibu((-0.5, 2.3, 0.0))
        self.tempe = dunia.tempe((0, 0, 0), 0, None, 99)
        self.lain = []
        for i, (skema, mata, loc, rz) in enumerate(LAIN):
            x = tokoh.Kucing(f"lain{i}", bulu, mata, skema)
            tm = dunia.tempe((0, -0.55, 0.1), 0, x.kepala, 40 + i)
            self.lain.append((x, tm, loc, rz))
        kt = dunia.kayu("peti", "#7A4A22", "#B57B3E")
        self.peti = [dunia.kotak("peti", (x, y, 0.5), (1.25, 1.1, 1.0), kt, None, 0.05) for x, y in ((-4.25, -1.0), (4.35, -0.7))]
        self.bangku = dunia.kotak("bangku", (-2.75, 1.7, 0.87), (0.9, 0.9, 1.74), kt, None, 0.05)
        cam = bpy.data.cameras.new("kamera")
        self.cam = bpy.data.objects.new("kamera", cam)
        sc.collection.objects.link(self.cam)
        sc.camera = self.cam
        cam.dof.use_dof = True

    def _tampak(self, akar, ya):
        for o in [akar] + list(akar.children_recursive):
            if o.hide_render == ya:
                o.hide_render = not ya

    def atur(self, t):
        gerak_ibu(self.ibu, t)
        gigit = gerak_kucing(self.k, t)
        tempe_utama(self.tempe, self.k, t, gigit)
        ayun = 0.28 * math.sin((t - 14.0) * 5.0)
        ada = t >= 19.6
        self.bangku.hide_render = not ada
        for i, (x, tm, loc, rz) in enumerate(self.lain):
            self._tampak(x.akar, ada)
            x.pose(loc, rz, kepala=(0, 0.08, 0), tangan=((MANEKI - 0.28 + ayun, -0.8), (0.75, -0.1)), kelopak=0.0,
                   pupil=0.55, mulut=0.5, ekor=(0.9, 1.0))
        for i, p in enumerate(self.g["bohlam"]):
            p.rotation_euler = (0.05 * math.sin(t * 1.7 + i), 0.06 * math.sin(t * 1.3 + i * 1.7), 0)
        for i, o in enumerate(self.g["uap"]):
            f = (t * 0.33 + i / 7) % 1
            o.location = (-0.5 + 0.35 * math.sin(i * 2.1 + f * 3), 3.7 + 0.15 * math.cos(i * 1.7), 2.3 + 2.3 * f)
            s = 0.02 + 0.2 * math.sin(pi * f ** 0.8)
            o.scale = (s, s, s * 0.9)
            o.rotation_euler = (f * 1.5, i, f * 2)
        for i, o in enumerate(self.g["goreng"]):
            o.location.z = 2.215 + 0.02 * math.sin(t * 6 + i * 2)
        pj = self.g["judul"]
        f = lewat(t, 22.0, 22.75, 1.3)
        pj.scale = (0.78,) * 3
        pj.location = (-0.95, -4.4, 9.5 - 4.45 * f)
        pj.rotation_euler = (0, 0.05 * math.exp(-2.2 * max(0, t - 22.4)) * math.sin((t - 22.4) * 9) * (t > 22.4), 0)
        pos, ke, lensa, fokus, bukaan = bidikan(t)
        pos, ke = Vector(pos), Vector(ke)
        self.cam.location = pos
        self.cam.rotation_euler = (ke - pos).to_track_quat("-Z", "Y").to_euler()
        d = self.cam.data
        d.lens = lensa
        arah = (ke - pos).normalized()
        d.dof.focus_distance = max(0.5, (Vector(fokus) - pos).dot(arah))
        d.dof.aperture_fstop = bukaan

    def render(self, i, berkas):
        self.sc.frame_set(1)
        self.atur(i / FPS)
        self.sc.cycles.seed = 7
        self.sc.render.filepath = berkas
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--keluar", required=True)
    ap.add_argument("--dari", type=int, default=0)
    ap.add_argument("--sampai", type=int, default=int(DURASI * FPS))
    ap.add_argument("--langkah", type=int, default=1)
    ap.add_argument("--frame", help="daftar frame, dipisah koma")
    ap.add_argument("--persen", type=int, default=100)
    ap.add_argument("--sampel", type=int, default=48)
    ap.add_argument("--batas", type=float, default=1e9, help="berhenti setelah sekian detik")
    ap.add_argument("--tanpa-bulu", action="store_true")
    a = ap.parse_args()
    os.makedirs(a.keluar, exist_ok=True)
    mulai = time.time()
    f = Film(a.persen, a.sampel, not a.tanpa_bulu)
    print("adegan siap", round(time.time() - mulai, 1), "dtk", flush=True)
    daftar = [int(x) for x in a.frame.split(",")] if a.frame else range(a.dari, a.sampai, a.langkah)
    for i in daftar:
        b = os.path.join(a.keluar, f"f{i:04d}.png")
        if os.path.exists(b) and not a.frame:
            continue
        if time.time() - mulai > a.batas:
            print("batas waktu", flush=True)
            break
        t0 = time.time()
        f.render(i, b + ".tmp.png")
        os.replace(b + ".tmp.png", b)
        print(f"frame {i} t={i / FPS:.2f} {time.time() - t0:.1f} dtk", flush=True)
