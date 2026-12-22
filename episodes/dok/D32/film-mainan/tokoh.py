"""Tokoh film mainan: kucing oranye berbulu dan ibu penjual bergaya boneka kayu."""
import math
import random

import bpy
from mathutils import Vector

from dunia import _baru, _hex, _mat, _ramp, _tekstur, bertitik, bola, kosong, kotak, logam, pipa, putar, tanah_liat


SKEMA = {
    "oranye": ("#D9741E", "#FFB04D", "#FFF6E4", "#F79A38"),
    "abu": ("#4F5661", "#8D97A3", "#F2F2EE", "#737D89"),
    "hitam": ("#17161A", "#2C2A31", "#F4EFE6", "#222027"),
    "putih": ("#EBDDC6", "#FFF8EA", "#FFFDF6", "#FBEFD9"),
    "cokelat": ("#5B3218", "#94592C", "#F7E3C4", "#7C4720"),
}


def _bulu(nama, polos=None, dada=False, kepala=False, skema="oranye"):
    """Warna bulu dari koordinat bentuk (Generated), supaya helai rambut mewarisi belangnya."""
    nama += skema
    if nama in _mat:
        return _mat[nama]
    gelap, terang, warna_krem, _ = SKEMA[skema]
    m, n, l, b = _baru(nama)
    b.inputs["Roughness"].default_value = 0.75
    b.inputs["Sheen Weight"].default_value = 0.25
    if polos:
        b.inputs["Base Color"].default_value = _hex(polos)
        if min(_hex(polos)[:3]) > 0.6:  # bulu terang: cahaya di antara helai supaya tidak tampak kelabu
            b.inputs["Emission Color"].default_value = _hex(polos)
            b.inputs["Emission Strength"].default_value = 0.24
        _mat[nama] = m
        return m
    tc = n.new("ShaderNodeTexCoord")
    sp = n.new("ShaderNodeSeparateXYZ")
    l.new(tc.outputs["Generated"], sp.inputs[0])
    w = _tekstur(n, l, "ShaderNodeTexWave", 1.45, "Generated", Distortion=2.2, Detail=1)
    w.inputs["Detail Scale"].default_value = 1.4
    w.bands_direction = "X" if kepala else "Z"
    r = _ramp(n, l, w.outputs["Fac"], [(0.2, gelap), (0.42, terang)])

    def ambang(keluar, a, c):
        mr = n.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = a
        mr.inputs["From Max"].default_value = c
        l.new(keluar, mr.inputs["Value"])
        return mr.outputs[0]

    if skema == "putih":
        b.inputs["Emission Color"].default_value = _hex(terang)
        b.inputs["Emission Strength"].default_value = 0.24
    if dada or kepala:
        # bercak krem: jarak ke titik di depan badan / moncong
        vd = n.new("ShaderNodeVectorMath")
        vd.operation = "DISTANCE"
        mp = n.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (1.35, 1, 0.8) if dada else (0.8, 1, 1.25)
        l.new(tc.outputs["Generated"], mp.inputs["Vector"])
        vd.inputs[1].default_value = (0.675, 0.0, 0.34) if dada else (0.4, 0.0, 0.3)
        l.new(mp.outputs[0], vd.inputs[0])
        f = ambang(vd.outputs["Value"], 0.47 if dada else 0.36, 0.4 if dada else 0.29)
        mix = n.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        l.new(f, mix.inputs["Factor"])
        l.new(r.outputs["Color"], mix.inputs[6])
        mix.inputs[7].default_value = _hex(warna_krem)
        l.new(mix.outputs[2], b.inputs["Base Color"])
    else:
        l.new(r.outputs["Color"], b.inputs["Base Color"])
    _mat[nama] = m
    return m


def _rambut(o, jumlah, panjang, benih=1):
    """Rambut pendek seperti boneka bulu."""
    o.modifiers.new("bulu", "PARTICLE_SYSTEM")
    s = o.particle_systems[-1].settings
    s.type = "HAIR"
    s.count = jumlah
    s.hair_length = panjang
    s.hair_step = 3
    s.render_step = 3
    s.display_step = 2
    s.child_type = "INTERPOLATED"
    s.rendered_child_count = 14
    s.child_percent = 1
    s.child_length = 1
    s.clump_factor = 0.15
    s.roughness_1 = 0.012
    s.roughness_2 = 0.02
    s.roughness_endpoint = 0.02
    s.root_radius = 0.9
    s.tip_radius = 0.15
    s.radius_scale = 0.006
    s.use_advanced_hair = True
    s.brownian_factor = 0.02
    s.tangent_factor = 0
    s.normal_factor = 0.02
    o.particle_systems[-1].seed = benih
    return s


def jepit(x):
    return max(0.0, min(1.0, x))


class Kucing:
    """Kucing berdiri tegak. Titik asal di telapak, menghadap -y (ke kamera)."""

    def __init__(self, nama="kucing", bulu=True, bola_mata="#7FC241", skema="oranye"):
        self.akar = kosong(nama)
        self.gepeng = kosong(nama + "_g", self.akar)
        A = self.gepeng
        krem = _bulu("bulu_krem", SKEMA[skema][2], skema=skema)
        polos = _bulu("bulu_polos", skema=skema)
        self.badan = kosong("badan", A, (0, 0, 0.18))
        bd = bola("badan", (0, 0, 0.42), (0.37, 0.33, 0.47), _bulu("bulu_badan", dada=True, skema=skema), self.badan, 48,
                  lambda v: Vector((v.x * (1 - 0.24 * v.z), v.y * (1 - 0.24 * v.z), v.z)))
        # kepala
        self.kepala = kosong("kepala", self.badan, (0, -0.02, 0.86))
        K = self.kepala
        kp = bola("kepala", (0, 0, 0.3), (0.52, 0.44, 0.42), _bulu("bulu_kepala", kepala=True, skema=skema), K, 48,
                  lambda v: Vector((v.x * (1 + 0.06 * (1 - v.z * v.z)), v.y, v.z * (0.96 if v.z > 0 else 1))))
        self.telinga = []
        merah_muda = tanah_liat("telinga", "#F7A6A0", 0.7, 0.05, 4, 0.4)
        for s in (-1, 1):
            t = kosong("telinga", K, (s * 0.31, 0.02, 0.58))
            t.rotation_euler = (0.05, s * 0.32, 0)
            sudut = lambda v: Vector((v.x * (1 - 0.55 * max(0, v.z)) ** 1.2, v.y, v.z))
            e = bola("telinga", (0, 0, 0.1), (0.17, 0.075, 0.27), polos, t, 32, sudut)
            bola("telinga_dlm", (0, -0.052, 0.09), (0.105, 0.04, 0.19), merah_muda, t, 24, sudut)
            if bulu:
                _rambut(e, 260, 0.022, 5)
            self.telinga.append(t)
        # moncong
        mc = [bola("moncong", (s * 0.095, -0.39, 0.19), (0.135, 0.1, 0.1), krem, K, 32) for s in (-1, 1)]
        self.dagu = bola("dagu", (0, -0.35, 0.09), (0.11, 0.08, 0.06), krem, K, 24)
        self.mulut = bola("mulut", (0, -0.4, 0.115), (0.07, 0.05, 0.05), tanah_liat("mulut", "#7A2B2B", 0.5, 0, 3, 0.2), K, 24)
        bola("hidung", (0, -0.485, 0.255), (0.055, 0.035, 0.038), tanah_liat("hidung", "#E8746F", 0.25, 0, 3, 0.3, None, 0.8), K, 24)
        kumis = tanah_liat("kumis", "#FFFDF6", 0.4, 0, 3, 0)
        for s in (-1, 1):
            for k in (-1, 0, 1):
                pipa("kumis", [(s * 0.15, -0.44, 0.2 + k * 0.03), (s * 0.4, -0.5, 0.22 + k * 0.08), (s * 0.68, -0.44, 0.19 + k * 0.15)],
                     0.006, kumis, K, [1, 0.8, 0.2])
        # mata: bola putih mengilap, iris, pupil, dan kelopak
        putih = tanah_liat("putih_mata", "#FFFDF5", 0.08, 0, 3, 0, None, 1.0)
        iris = tanah_liat("iris" + bola_mata, bola_mata, 0.08, 0, 3, 0, None, 1.0)
        hitam = tanah_liat("pupil", "#0A0808", 0.45, 0, 3, 0, None, 0.0)
        kilau = _kilau()
        self.mata, self.kelopak, self.pupil, self.kilau = [], [], [], []
        for s in (-1, 1):
            p = kosong("mata", K, (s * 0.205, -0.335, 0.37))
            bola("putih", (0, 0, 0), (0.135, 0.105, 0.15), putih, p, 40)
            arah = kosong("arah", p)
            bola("iris", (0, -0.062, 0), (0.105, 0.052, 0.118), iris, arah, 32)
            pu = bola("pupil", (0, -0.088, 0), (0.07, 0.036, 0.085), hitam, arah, 32)
            self.kilau.append(bola("kilau", (-0.035, -0.124, 0.045), (0.02, 0.008, 0.024), kilau, p, 16))
            kl = kosong("kelopak", p)
            _belahan("kelopak", (0.15, 0.13, 0.165), tanah_liat("kelopak" + skema, SKEMA[skema][3], 0.7, 0.1, 5, 0.1), kl)
            self.mata.append(arah)
            self.pupil.append(pu)
            self.kelopak.append(kl)
        # tangan dan kaki
        self.tangan, self.kaki = [], []
        for s in (-1, 1):
            t = kosong("tangan", self.badan, (s * 0.25, -0.05, 0.68))
            a = bola("lengan", (0, 0, -0.2), (0.105, 0.105, 0.26), polos, t, 32)
            c = bola("telapak", (0, -0.01, -0.4), (0.12, 0.125, 0.115), krem, t, 32)
            if bulu:
                _rambut(a, 320, 0.03, 7)
                _rambut(c, 220, 0.022, 8)
            self.tangan.append(t)
            f = kosong("kaki", A, (s * 0.18, 0, 0.24))
            a = bola("paha", (0, 0, -0.06), (0.14, 0.14, 0.19), polos, f, 32)
            c = bola("kaki", (0, -0.07, -0.16), (0.14, 0.2, 0.085), krem, f, 32)
            if bulu:
                _rambut(a, 240, 0.028, 9)
                _rambut(c, 240, 0.02, 10)
            self.kaki.append(f)
        self.ekor = []
        me = _bulu("bulu_ekor", SKEMA[skema][3], skema=skema)
        for k in range(13):
            r = 0.085 + 0.03 * math.sin(math.pi * k / 13)
            e = bola("ekor", (0, 0, 0), r, krem if k >= 11 else me, self.badan, 20)
            if bulu:
                _rambut(e, 70, 0.028, 30 + k)
            self.ekor.append(e)
        if bulu:
            _rambut(bd, 1700, 0.036, 2)
            _rambut(kp, 1700, 0.03, 3)
            for i, x in enumerate(mc):
                _rambut(x, 260, 0.014, 20 + i)

    def pose(self, loc, rz=0.0, gepeng=1.0, condong=0.0, miring=0.0, kepala=(0, 0, 0), tangan=((0, 0), (0, 0)),
             kaki=(0, 0), lihat=(0, 0), kelopak=0.25, pupil=1.0, mulut=0.0, ekor=(0.5, 0.0), telinga=0.0):
        self.akar.location = loc
        self.akar.rotation_euler = (0, 0, rz)
        self.gepeng.scale = (1 / math.sqrt(gepeng), 1 / math.sqrt(gepeng), gepeng)
        self.badan.rotation_euler = (condong, miring, 0)
        self.kepala.rotation_euler = kepala
        # tangan: (angkat ke depan, buka ke samping)
        for t, (a, b), s in zip(self.tangan, tangan, (-1, 1)):
            t.rotation_euler = (-a, -s * b, 0)
            angkat = jepit((a - 1.9) / 0.5)
            t.scale = (1, 1, 1 + 0.4 * angkat)
            t.location.x = s * (0.25 + 0.1 * angkat)
        for f, a in zip(self.kaki, kaki):
            f.rotation_euler = (a, 0, 0)
            f.location.z = 0.24 + 0.1 * abs(math.sin(a))
        for kl in self.kilau:  # pantulan cahaya hilang saat mata terpejam
            kl.scale = (0.0001,) * 3 if kelopak > 0.55 else (0.02, 0.008, 0.024)
        for m, k, p in zip(self.mata, self.kelopak, self.pupil):
            m.rotation_euler = (lihat[1], 0, lihat[0])
            k.rotation_euler = (math.radians(-150 + 148 * kelopak), 0, 0)
            # mata terpejam digambar sebagai satu garis gelap di atas kelopak
            p.scale = (0.095, 0.052, 0.013) if kelopak > 0.8 else (0.07 * pupil, 0.036, 0.085 * pupil)
        self.mulut.scale = (0.05 + 0.03 * mulut, 0.05, 0.01 + 0.055 * mulut)
        self.dagu.location.z = 0.09 - 0.045 * mulut
        for t, s in zip(self.telinga, (-1, 1)):
            t.rotation_euler = (0.05 + 0.5 * telinga, s * (0.32 + 0.6 * telinga), 0)
        naik, goyang = ekor
        x = y = 0.0
        z, a, y = 0.12, 1.45, 0.25
        for k, e in enumerate(self.ekor):
            e.location = (x, y, z)
            a -= 0.32 * naik
            y += 0.09 * math.sin(max(a, -0.6))
            z += 0.09 * math.cos(max(a, -0.6))
            x += 0.055 * math.sin(goyang + k * 0.38) * (k / 12)


def _kilau():
    from dunia import cahaya
    return cahaya("kilau", "#FFFFFF", 3)


def _belahan(nama, skala, mat, induk):
    """Setengah kulit bola untuk kelopak mata (menutup saat diputar)."""
    o = bola(nama, (0, 0, 0), skala, mat, induk, 40)
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.02], context="VERTS")
    # belahan depan (-y); diputar ke atas saat mata terbuka
    bm.to_mesh(o.data)
    bm.free()
    return o


class Ibu:
    """Ibu penjual: boneka kayu berhijab. Menghadap -y saat rz = 0."""

    def __init__(self, loc):
        self.akar = kosong("ibu", None, loc)
        self.badan = kosong("ibu_badan", self.akar)
        B = self.badan
        baju = tanah_liat("baju", "#F2C14E", 0.7, 0.25, 4, 0.15, "#DDA737")
        hijab = bertitik("hijab", "#E8567A", "#FFF1DC", 7.5)
        kulit = tanah_liat("kulit", "#D9925F", 0.5, 0.08, 4, 0.45, "#CF8550")
        celemek = tanah_liat("celemek", "#FFF4DD", 0.8, 0.2, 5, 0.1, "#F3E3C2")
        putar("baju", [(0, 0), (0.78, 0), (0.82, 0.08), (0.74, 0.9), (0.62, 1.7), (0.5, 2.15), (0.3, 2.4), (0, 2.45)], baju, B)
        # celemek: selongsong tipis di depan
        vs = []
        o = putar("celemek", [(0.8, 0.25), (0.78, 0.9), (0.66, 1.65), (0.57, 1.95)], celemek, B)
        import bmesh
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > -0.22], context="VERTS")
        bm.to_mesh(o.data)
        bm.free()
        o.modifiers.new("t", "SOLIDIFY").thickness = 0.04
        kotak("saku", (0, -0.79, 1.0), (0.5, 0.08, 0.34), tanah_liat("saku", "#E9695A", 0.8, 0.2, 5, 0.1), B, 0.04)
        pipa("tali_c", [(0.6, 0.0, 1.62), (0.45, 0.5, 1.64), (0, 0.66, 1.66), (-0.45, 0.5, 1.64), (-0.6, 0, 1.62)], 0.04, celemek, B)
        bola("simpul", (0, 0.68, 1.66), (0.13, 0.06, 0.08), celemek, B, 20)
        self.kepala = kosong("ibu_kepala", B, (0, 0, 2.35))
        K = self.kepala
        lipat = putar("hijab_bawah", [(0.72, -0.42), (0.74, -0.38), (0.62, -0.05), (0.5, 0.25), (0.45, 0.45)], hijab, B, (0, 0, 2.35))
        for v in lipat.data.vertices:
            q = math.atan2(v.co.y, v.co.x)
            f = 1 + 0.045 * math.sin(q * 9) * jepit((0.35 - v.co.z) / 0.7)
            v.co.x, v.co.y = v.co.x * f, v.co.y * f
        lipat.modifiers.new("t", "SOLIDIFY").thickness = 0.05
        bola("hijab", (0, 0.05, 0.55), (0.62, 0.6, 0.63), hijab, K, 48, lambda v: Vector((v.x, v.y * (1.08 if v.y > 0 else 1), v.z)))
        bola("wajah", (0, -0.17, 0.52), (0.48, 0.46, 0.47), kulit, K, 48)
        self.mata, self.alis = [], []
        hitam = tanah_liat("pupil", "#0A0808", 0.45, 0, 3, 0, None, 0.0)
        alis = tanah_liat("alis", "#4A2716", 0.7, 0, 3, 0)
        for s in (-1, 1):
            m = bola("mata_ibu", (s * 0.17, -0.595, 0.56), (0.055, 0.035, 0.075), hitam, K, 24)
            bola("kilau", (s * 0.17 - 0.018, -0.628, 0.585), (0.014, 0.008, 0.018), _kilau(), K, 12)
            a = kotak("alis", (s * 0.18, -0.6, 0.73), (0.17, 0.04, 0.035), alis, K, 0.015)
            bola("pipi", (s * 0.3, -0.52, 0.4), (0.085, 0.045, 0.06), tanah_liat("pipi", "#EF7F6B", 0.7, 0, 3, 0.4), K, 24)
            self.mata.append(m)
            self.alis.append(a)
        bola("hidung_ibu", (0, -0.635, 0.45), (0.06, 0.05, 0.05), kulit, K, 24)
        self.mulut = bola("mulut_ibu", (0, -0.6, 0.3), (0.08, 0.03, 0.025), tanah_liat("mulut", "#7A2B2B", 0.5, 0, 3, 0.2), K, 24)
        self.lengan = []
        for s in (-1, 1):
            t = kosong("lengan_ibu", B, (s * 0.52, -0.02, 2.0))
            bola("lengan", (0, 0, -0.38), (0.17, 0.18, 0.5), baju, t, 32)
            bola("tangan", (0, -0.02, -0.88), (0.13, 0.13, 0.14), kulit, t, 24)
            self.lengan.append(t)
        t = self.lengan[1]
        s = kosong("sutil", t, (0, -0.05, -0.92))
        s.rotation_euler = (0.5, 0, 0)
        kayu_g = tanah_liat("gagang", "#8A5428", 0.5, 0.2, 5, 0)
        pipa("gagang", [(0, 0, 0.15), (0, 0, -0.2), (0, 0, -0.5)], 0.035, kayu_g, s)
        kotak("sutil", (0, 0, -0.68), (0.32, 0.03, 0.36), logam("sutil", "#C9CED2", 0.25), s, 0.02)

    def pose(self, rz=math.pi, condong=0.0, miring=0.0, gepeng=1.0, kepala=(0, 0, 0), lengan=((0.3, 0.15), (0.9, 0.1)),
             alis=0.0, sipit=1.0, mulut=0.0):
        self.akar.rotation_euler = (0, 0, rz)
        self.badan.rotation_euler = (condong, miring, 0)
        self.badan.scale = (1 / math.sqrt(gepeng), 1 / math.sqrt(gepeng), gepeng)
        self.kepala.rotation_euler = kepala
        for t, (a, b), s in zip(self.lengan, lengan, (-1, 1)):
            t.rotation_euler = (-a, -s * b, 0)
        for m in self.mata:
            m.scale = (0.055 * (1 + 0.15 * (1 - sipit)), 0.035, 0.075 * sipit)
        for a, s in zip(self.alis, (-1, 1)):
            a.location.z = 0.73 + 0.07 * alis
            a.rotation_euler = (0, s * (-0.5 * alis if alis < 0 else 0.12 * alis) * (-1 if alis < 0 else 1), 0)
        self.mulut.scale = (0.08 - 0.02 * mulut, 0.03, 0.02 + 0.07 * mulut)
