"""Dunia film mainan "Maling Tempe": bahan, warung, dan gang kampung.

Semua bentuk dan tekstur dibuat dengan kode (Blender lewat modul bpy).
Satuan: meja setinggi 2, kucing setinggi kira-kira 1,5. x kanan, y menjauhi kamera, z atas.
"""
import math
import random

import bmesh
import bpy
from mathutils import Vector

FONT = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
_mat = {}


# ---------- bahan ----------
def _hex(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]


def _baru(nama):
    m = bpy.data.materials.new(nama)
    m.use_nodes = True
    n = m.node_tree.nodes
    return m, n, m.node_tree.links, n["Principled BSDF"]


def _tekstur(n, l, jenis, skala, koordinat="Object", rentang=(1, 1, 1), **isi):
    tc = n.new("ShaderNodeTexCoord")
    mp = n.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = rentang
    t = n.new(jenis)
    t.inputs["Scale"].default_value = skala
    for k, v in isi.items():
        t.inputs[k].default_value = v
    l.new(tc.outputs[koordinat], mp.inputs["Vector"])
    l.new(mp.outputs["Vector"], t.inputs["Vector"])
    return t


def _ramp(n, l, sumber, titik):
    r = n.new("ShaderNodeValToRGB")
    e = r.color_ramp.elements
    while len(e) < len(titik):
        e.new(0.5)
    for el, (p, c) in zip(e, titik):
        el.position = p
        el.color = _hex(c)
    l.new(sumber, r.inputs["Fac"])
    return r


def tanah_liat(nama, warna, kasar=0.62, benjol=0.25, skala=5, sss=0.12, warna2=None, kilap=0.0):
    """Bahan clay/vinil: warna sedikit belang, benjolan bekas jari, dan cahaya yang meresap."""
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    t = _tekstur(n, l, "ShaderNodeTexNoise", skala, Detail=4)
    r = _ramp(n, l, t.outputs["Fac"], [(0.3, warna2 or warna), (0.7, warna)])
    l.new(r.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = kasar
    b.inputs["Subsurface Weight"].default_value = sss
    b.inputs["Subsurface Radius"].default_value = (0.25, 0.1, 0.06)
    b.inputs["Subsurface Scale"].default_value = 0.3
    b.inputs["Coat Weight"].default_value = kilap
    b.inputs["Coat Roughness"].default_value = 0.2
    if benjol:
        h = _tekstur(n, l, "ShaderNodeTexNoise", skala * 2.2, Detail=6, Roughness=0.6)
        bp = n.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = benjol
        bp.inputs["Distance"].default_value = 0.05
        l.new(h.outputs["Fac"], bp.inputs["Height"])
        l.new(bp.outputs["Normal"], b.inputs["Normal"])
    _mat[nama] = m
    return m


def kayu(nama, gelap, terang, arah=(1, 9, 9), skala=1.2, kasar=0.5):
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    t = _tekstur(n, l, "ShaderNodeTexNoise", skala, rentang=arah, Detail=8, Distortion=1.1)
    r = _ramp(n, l, t.outputs["Fac"], [(0.32, gelap), (0.52, terang), (0.6, gelap), (0.72, terang)])
    l.new(r.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = kasar
    bp = n.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.35
    bp.inputs["Distance"].default_value = 0.03
    l.new(t.outputs["Fac"], bp.inputs["Height"])
    l.new(bp.outputs["Normal"], b.inputs["Normal"])
    _mat[nama] = m
    return m


def cahaya(nama, warna, kuat):
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    b.inputs["Base Color"].default_value = _hex(warna)
    b.inputs["Emission Color"].default_value = _hex(warna)
    b.inputs["Emission Strength"].default_value = kuat
    _mat[nama] = m
    return m


def logam(nama, warna, kasar=0.3):
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    b.inputs["Base Color"].default_value = _hex(warna)
    b.inputs["Metallic"].default_value = 1
    b.inputs["Roughness"].default_value = kasar
    _mat[nama] = m
    return m


def kaca():
    """Kaca tipis: tembus pandang dengan pantulan di sudut miring (cepat dirender)."""
    if "kaca" in _mat:
        return _mat["kaca"]
    m = bpy.data.materials.new("kaca")
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.clear()
    out = n.new("ShaderNodeOutputMaterial")
    mix = n.new("ShaderNodeMixShader")
    tr = n.new("ShaderNodeBsdfTransparent")
    tr.inputs["Color"].default_value = (0.95, 0.98, 0.97, 1)
    gl = n.new("ShaderNodeBsdfGlossy")
    gl.inputs["Roughness"].default_value = 0.03
    lw = n.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.5
    pk = n.new("ShaderNodeMath")
    pk.operation = "POWER"
    pk.inputs[1].default_value = 4
    kl = n.new("ShaderNodeMath")
    kl.operation = "MULTIPLY_ADD"
    kl.inputs[1].default_value = 0.5
    kl.inputs[2].default_value = 0.035
    l.new(lw.outputs["Facing"], pk.inputs[0])
    l.new(pk.outputs[0], kl.inputs[0])
    l.new(kl.outputs[0], mix.inputs[0])
    l.new(tr.outputs[0], mix.inputs[1])
    l.new(gl.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], out.inputs["Surface"])
    _mat["kaca"] = m
    return m


def garis(nama, a, b_, skala, arah="X"):
    """Bahan belang dua warna (terpal warung)."""
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    t = _tekstur(n, l, "ShaderNodeTexWave", skala)
    t.bands_direction = arah
    r = _ramp(n, l, t.outputs["Fac"], [(0.49, a), (0.51, b_)])
    l.new(r.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.75
    b.inputs["Subsurface Weight"].default_value = 0.3
    b.inputs["Subsurface Radius"].default_value = (0.4, 0.2, 0.15)
    _mat[nama] = m
    return m


def bertitik(nama, dasar, titik, skala, besar=0.22):
    """Kain dengan titik-titik bulat kecil."""
    if nama in _mat:
        return _mat[nama]
    m, n, l, b = _baru(nama)
    t = _tekstur(n, l, "ShaderNodeTexVoronoi", skala, Randomness=0.35)
    r = _ramp(n, l, t.outputs["Distance"], [(besar, titik), (besar + 0.03, dasar)])
    l.new(r.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.8
    b.inputs["Sheen Weight"].default_value = 0.3
    _mat[nama] = m
    return m


# ---------- bentuk ----------
def _obj(nama, me, mat=None, induk=None, halus=True):
    o = bpy.data.objects.new(nama, me)
    bpy.context.scene.collection.objects.link(o)
    if mat:
        me.materials.append(mat)
    if halus and hasattr(me, "polygons"):
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if induk:
        o.parent = induk
    return o


def kosong(nama, induk=None, loc=(0, 0, 0)):
    o = bpy.data.objects.new(nama, None)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    if induk:
        o.parent = induk
    return o


def bola(nama, loc, skala, mat, induk=None, seg=48, bentuk=None):
    """Bola yang bisa dibentuk: bentuk(v) mengubah tiap titik (radius 1) sebelum diskala."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1)
    if bentuk:
        for v in bm.verts:
            v.co = bentuk(v.co.copy())
    me = bpy.data.meshes.new(nama)
    bm.to_mesh(me)
    bm.free()
    o = _obj(nama, me, mat, induk)
    o.location = loc
    o.scale = skala if hasattr(skala, "__len__") else (skala,) * 3
    return o


def kotak(nama, loc, ukuran, mat, induk=None, bulat=0.04, seg=3):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * ukuran[0], v.co.y * ukuran[1], v.co.z * ukuran[2]))
    if bulat:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(bulat, min(ukuran) * 0.45), segments=seg,
                        profile=0.5, affect="EDGES")
    me = bpy.data.meshes.new(nama)
    bm.to_mesh(me)
    bm.free()
    o = _obj(nama, me, mat, induk)
    o.location = loc
    return o


def putar(nama, profil, mat, induk=None, loc=(0, 0, 0), seg=64):
    """Benda putar dari daftar (jari-jari, tinggi)."""
    vs, fs = [], []
    for r, z in profil:
        for k in range(seg):
            a = 2 * math.pi * k / seg
            vs.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(len(profil) - 1):
        for k in range(seg):
            a, b = i * seg + k, i * seg + (k + 1) % seg
            fs.append((a, b, b + seg, a + seg))
    me = bpy.data.meshes.new(nama)
    me.from_pydata(vs, [], fs)
    me.update()
    o = _obj(nama, me, mat, induk)
    o.location = loc
    return o


def pipa(nama, titik, r, mat, induk=None, jari=None):
    """Tabung melengkung; titik bisa diganti tiap frame lewat atur_pipa."""
    cu = bpy.data.curves.new(nama, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 6
    cu.use_fill_caps = True
    s = cu.splines.new("NURBS")
    s.points.add(len(titik) - 1)
    s.use_endpoint_u = True
    s.order_u = min(4, len(titik))
    s.resolution_u = 8
    o = bpy.data.objects.new(nama, cu)
    bpy.context.scene.collection.objects.link(o)
    cu.materials.append(mat)
    if induk:
        o.parent = induk
    atur_pipa(o, titik, jari)
    return o


def atur_pipa(o, titik, jari=None):
    for k, (p, q) in enumerate(zip(o.data.splines[0].points, titik)):
        p.co = (*q, 1)
        p.radius = jari[k] if jari else 1


def tulisan(teks, loc, ukuran, mat, induk=None, tebal=0.02, rot=(math.pi / 2, 0, 0), renggang=1.0, huruf=FONT):
    cu = bpy.data.curves.new("teks", "FONT")
    cu.body = teks
    cu.font = bpy.data.fonts.load(huruf, check_existing=True)
    cu.size = ukuran
    cu.extrude = tebal
    cu.bevel_depth = min(tebal * 0.5, 0.012)
    cu.space_character = renggang
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    cu.materials.append(mat)
    o = bpy.data.objects.new("teks", cu)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = rot
    if induk:
        o.parent = induk
    return o


# ---------- gorengan ----------
def tempe(loc, rot=0.0, induk=None, seed=0):
    acak = random.Random(seed)
    m = tanah_liat("tempe", "#E0A04A", 0.45, 1.0, 9, 0.2, "#8F4D17", 0.25)
    o = kotak("tempe", loc, (0.42, 0.27, 0.1), m, induk, 0.04)
    for v in o.data.vertices:
        v.co += Vector((acak.uniform(-1, 1), acak.uniform(-1, 1), acak.uniform(-1, 1))) * 0.008
    o.rotation_euler = (0, 0, rot)
    return o


def isi_etalase(induk):
    acak = random.Random(4)
    putih = tanah_liat("nampan", "#F3EEE2", 0.3, 0.05, 3, 0, None, 0.5)
    tahu = tanah_liat("tahu", "#F0BE62", 0.5, 0.8, 8, 0.2, "#C07A28", 0.15)
    pisang = tanah_liat("pisang", "#E9A83C", 0.5, 1.2, 10, 0.2, "#9A5315", 0.2)
    for z in (0.08, 0.86):
        kotak("nampan", (0, 0, z), (2.0, 0.95, 0.05), putih, induk, 0.02)
    for i in range(4):
        for j in range(3):
            tempe((-0.75 + i * 0.13 + acak.uniform(-.02, .02), -0.28 + j * 0.28, 0.17 + i * 0.045),
                  acak.uniform(-0.15, 0.15), induk, i * 7 + j).rotation_euler[1] = -0.35
    for i in range(4):
        for j in range(3):
            o = kotak("tahu", (0.05 + i * 0.24, -0.28 + j * 0.28, 0.22), (0.2, 0.2, 0.2), tahu, induk, 0.05)
            o.rotation_euler = (acak.uniform(-.1, .1), acak.uniform(-.1, .1), acak.uniform(-.4, .4))
    for i in range(3):
        o = kotak("tahu", (0.17 + i * 0.25, -0.12 + 0.1 * (i % 2), 0.41), (0.2, 0.2, 0.2), tahu, induk, 0.05)
        o.rotation_euler = (0, 0, acak.uniform(-.6, .6))
    for i in range(9):
        o = bola("pisang", (-0.8 + i * 0.2, acak.uniform(-0.12, 0.12), 0.97), (0.09, 0.32, 0.085), pisang, induk, 24)
        o.rotation_euler = (0, 0, acak.uniform(-0.3, 0.3))


# ---------- warung ----------
def bangun():
    """Bangun seluruh latar. Mengembalikan benda yang digerakkan."""
    acak = random.Random(11)
    g = {}
    k_tua = kayu("kayu_tua", "#5A2F16", "#8E5529")
    k_muda = kayu("kayu_muda", "#A8692F", "#D79A55")
    k_tegak = kayu("kayu_tegak", "#6B3B1C", "#9C6131", (9, 9, 1))

    # lantai gang: ubin semen
    semen = [tanah_liat(f"semen{i}", c, 0.7, 0.35, 6, 0, d) for i, (c, d) in
             enumerate([("#B7A79A", "#998A7E"), ("#C6B6A6", "#AA9A8B"), ("#A8998D", "#8D7F74")])]
    for i in range(-9, 10):
        for j in range(-5, 7):
            kotak("ubin", (i * 1.02 + (j % 2) * 0.5, j * 1.02, -0.06 + acak.uniform(-.012, .012)),
                  (0.98, 0.98, 0.12), semen[acak.randrange(3)], None, 0.04, 2)

    # meja
    for i in range(3):
        kotak("papan", (0, -0.56 + i * 0.56, 1.93), (6.4, 0.53, 0.14), k_muda, None, 0.04)
    for x in (-2.9, 2.9):
        for y in (-0.6, 0.6):
            kotak("kaki", (x, y, 0.93), (0.2, 0.2, 1.86), k_tegak, None, 0.04)
    kotak("palang", (0, -0.6, 1.72), (5.7, 0.08, 0.26), k_tua, None, 0.03)
    # kain meja bertuliskan GORENGAN
    kain = tanah_liat("kain", "#2C7F86", 0.8, 0.15, 4, 0.2, "#236B73")
    kotak("kain", (0, -0.87, 1.36), (4.9, 0.04, 1.0), kain, None, 0.02)
    krem = tanah_liat("krem", "#FFF1D2", 0.6, 0.05, 4, 0.1)
    tulisan("GORENGAN", (0, -0.905, 1.42), 0.56, krem, None, 0.02)
    for i in range(12):
        bola("renda", (-2.25 + i * 0.41, -0.87, 0.86), (0.2, 0.03, 0.13), krem, None, 24)

    # etalase kaca, sisi kiri terbuka
    et = kosong("etalase", None, (1.75, 0, 2.0))
    isi_etalase(et)
    rangka = logam("rangka", "#D9DEE2", 0.28)
    for x in (-1.06, 1.06):
        for y in (-0.53, 0.53):
            kotak("tiang", (x, y, 0.8), (0.074, 0.074, 1.64), rangka, et, 0.012)
    for y in (-0.53, 0.53):
        for z in (0.03, 1.58):
            kotak("rel", (0, y, z), (2.08, 0.06, 0.06), rangka, et, 0.015)
    for x in (-1.06, 1.06):
        for z in (0.03, 1.58):
            kotak("rel", (x, 0, z), (0.052, 1.02, 0.052), rangka, et, 0.015)
    kc = kaca()
    kotak("kaca_dpn", (0, -0.53, 0.8), (2.06, 0.012, 1.5), kc, et, 0)
    kotak("kaca_knn", (1.06, 0, 0.8), (0.012, 1.0, 1.5), kc, et, 0)
    kotak("kaca_atas", (0, 0, 1.6), (2.1, 1.06, 0.012), kc, et, 0)

    # botol saus dan cabai di meja
    merah = tanah_liat("saus", "#D9261C", 0.25, 0, 3, 0.2, None, 0.6)
    kecap = tanah_liat("kecap", "#3A1A10", 0.2, 0, 3, 0, None, 0.7)
    for x, y, m in ((-2.95, 0.3, merah), (-2.68, 0.55, kecap)):
        putar("botol", [(0, 0), (0.15, 0), (0.16, 0.05), (0.16, 0.45), (0.07, 0.6), (0.06, 0.7), (0, 0.7)], m, None, (x, y, 2.0))
        putar("tutup", [(0.075, 0.69), (0.07, 0.75), (0.02, 0.95), (0, 0.95)], krem, None, (x, y, 2.0))
    hijau = tanah_liat("cabai", "#4E9A2E", 0.3, 0.1, 4, 0.3, "#2F7A20", 0.5)
    piring = tanah_liat("piring", "#5AA9C9", 0.25, 0, 3, 0, None, 0.6)
    putar("piring", [(0, 0.02), (0.24, 0.02), (0.34, 0.09), (0.35, 0.09), (0.25, 0), (0, 0)], piring, None, (2.2, 0.0, 9.0))
    for i in range(11):
        o = bola("cabai", (2.2 + acak.uniform(-.14, .14), 0.0 + acak.uniform(-.14, .14), 9.07 + acak.uniform(0, .06)),
                 (0.03, 0.12, 0.03), hijau, None, 16)
        o.rotation_euler = (acak.uniform(-.3, .3), 0, acak.uniform(0, 6))

    # dapur di belakang: kompor dan wajan
    bata = tanah_liat("bata", "#E9D9BE", 0.55, 0.2, 5, 0.05, "#D8C4A3")
    kotak("dapur", (-0.5, 3.75, 0.85), (3.6, 1.2, 1.7), bata, None, 0.05)
    toska = tanah_liat("keramik", "#3E9C95", 0.25, 0.1, 3, 0, "#2F837E", 0.6)
    for i in range(9):
        kotak("ubin_dpr", (-2.1 + i * 0.4, 3.13, 1.45), (0.37, 0.05, 0.37), toska, None, 0.02)
    kotak("kompor", (-0.5, 3.7, 1.8), (1.5, 0.9, 0.2), logam("kompor", "#8B9298", 0.35), None, 0.05)
    putar("wajan", [(0, 0.02), (0.35, 0.05), (0.62, 0.2), (0.78, 0.42), (0.82, 0.42), (0.65, 0.16), (0.35, 0.0), (0, -0.03)],
          logam("wajan", "#3B3D42", 0.38), None, (-0.5, 3.7, 1.95))
    putar("minyak", [(0, 0), (0.6, 0)], tanah_liat("minyak", "#D98A1E", 0.08, 0.3, 6, 0.3, "#B96C10", 1.0), None, (-0.5, 3.7, 2.19))
    g["goreng"] = [tempe((-0.5 + 0.3 * math.cos(a), 3.7 + 0.3 * math.sin(a), 2.22), a, None, i)
                   for i, a in enumerate((0.3, 1.9, 3.3, 4.9))]
    api = cahaya("api", "#FF8A2A", 14)
    for k in range(10):
        a = k * math.tau / 10
        bola("api", (-0.5 + 0.3 * math.cos(a), 3.7 + 0.3 * math.sin(a), 1.94), (0.03, 0.03, 0.06), api, None, 12)
    # tabung gas
    gas = tanah_liat("gas", "#5FB548", 0.35, 0.08, 3, 0.05, "#4FA43A", 0.4)
    putar("tabung", [(0, 0), (0.34, 0), (0.42, 0.12), (0.42, 0.6), (0.3, 0.78), (0.1, 0.84), (0, 0.84)], gas, None, (-2.95, 3.4, 0))
    putar("kerah", [(0.22, 0.78), (0.24, 1.0), (0.21, 1.0), (0.19, 0.78)], gas, None, (-2.95, 3.4, 0))

    # tiang bambu, atap terpal, dan bohlam
    bambu = tanah_liat("bambu", "#D9B25C", 0.4, 0.15, 3, 0.1, "#B98E3C", 0.3)
    for x in (-3.55, 3.55):
        for y, tinggi in ((-0.95, 5.3), (4.4, 5.9)):
            prof = []
            for k in range(8):
                z0 = tinggi * k / 8
                prof += [(0.1, z0), (0.115, z0 + 0.03), (0.1, z0 + 0.06)]
            putar("bambu", prof + [(0.1, tinggi), (0, tinggi)], bambu, None, (x, y, 0), 24)
    terpal = garis("terpal", "#FFF3DC", "#D9483B", 0.62)
    vs, fs, nx, ny = [], [], 60, 24
    for j in range(ny + 1):
        for i in range(nx + 1):
            u, v = i / nx, j / ny
            x = -4.1 + 8.2 * u
            y = -1.75 + 6.6 * v
            lengkung = -0.16 * math.sin(math.pi * ((u * 2) % 1)) * math.sin(math.pi * min(1, v * 1.2))
            vs.append((x, y, 5.15 + 0.85 * v + lengkung))
    # rumbai depan
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i
            fs.append((a, a + 1, a + nx + 2, a + nx + 1))
    n0 = len(vs)
    for i in range(nx + 1):
        u = i / nx
        vs.append((-4.1 + 8.2 * u, -1.78, 5.15 - 0.3 - 0.14 * abs(math.sin(math.pi * u * 13))))
    for i in range(nx):
        fs.append((i, i + 1, n0 + i + 1, n0 + i))
    me = bpy.data.meshes.new("terpal")
    me.from_pydata(vs, [], fs)
    me.update()
    o = _obj("terpal", me, terpal)
    o.modifiers.new("tebal", "SOLIDIFY").thickness = 0.03

    g["bohlam"] = []
    hitam = tanah_liat("kabel", "#2A2422", 0.6, 0, 3, 0)
    nyala = cahaya("bohlam", "#FFB95C", 9)
    titik = [(-3.55 + 7.1 * k / 6, -0.95, 4.72 - 0.34 * math.sin(math.pi * ((k / 6 * 2) % 1.0001))) for k in range(7)]
    pipa("kabel", [(-3.55, -0.95, 4.75), (-2.7, -0.95, 4.35), (-1.0, -0.95, 4.3), (0, -0.95, 4.72), (1.0, -0.95, 4.3), (2.7, -0.95, 4.35), (3.55, -0.95, 4.75)], 0.018, hitam)
    for x, z in ((-2.75, 4.43), (-1.85, 4.32), (-0.85, 4.42), (0.85, 4.42), (1.85, 4.32), (2.75, 4.43)):
        p = kosong("lampu", None, (x, -0.95, z))
        putar("fitting", [(0, 0), (0.05, 0), (0.06, -0.13), (0, -0.13)], hitam, p, seg=20)
        bola("kaca_lampu", (0, 0, -0.23), (0.1, 0.1, 0.125), nyala, p, 24)
        g["bohlam"].append(p)

    # tembok gang, jendela, pot, dan poster
    tembok = tanah_liat("tembok", "#A5DACF", 0.85, 0.5, 2.2, 0, "#8FC9C0")
    kotak("tembok", (0, 7.0, 2.6), (22, 0.4, 5.2), tembok, None, 0.05)
    kotak("plint", (0, 6.75, 0.35), (22, 0.12, 0.7), tanah_liat("plint", "#E9DCC0", 0.8, 0.4, 3, 0, "#D6C6A5"), None, 0.03)
    biru = kayu("kusen", "#C25A35", "#DB7A48", (9, 9, 1), 1.0, 0.6)
    for x in (-5.4, 5.6):
        kotak("jendela", (x, 6.78, 3.1), (1.9, 0.14, 2.0), biru, None, 0.04)
        kotak("kaca_jdl", (x, 6.7, 3.1), (1.5, 0.05, 1.6), cahaya("jendela", "#FFB55A", 1.3), None, 0.02)
        kotak("palang_v", (x, 6.66, 3.1), (0.08, 0.06, 1.6), biru, None, 0.01)
        kotak("palang_h", (x, 6.66, 3.1), (1.5, 0.06, 0.08), biru, None, 0.01)
    # atap genting di atas tembok
    genting = tanah_liat("genting", "#C25A3A", 0.7, 0.4, 5, 0.05, "#9E4128")
    for j in range(4):
        for i in range(44):
            o = bola("genting", (-10.8 + i * 0.5 + (j % 2) * 0.25, 6.55 + j * 0.42, 5.3 + j * 0.3), (0.27, 0.36, 0.1), genting, None, 14)
            o.rotation_euler = (0.6, 0, 0)
    pot = tanah_liat("pot", "#C8623C", 0.7, 0.3, 4, 0.05, "#B0502E")
    daun = [tanah_liat(f"daun{i}", c, 0.45, 0.1, 4, 0.25, d, 0.2) for i, (c, d) in
            enumerate([("#4FA04A", "#357A35"), ("#79B84A", "#569437"), ("#2F8560", "#1F6648")])]
    for x, y, s in ((-4.7, 5.9, 1.25), (-6.3, 5.6, 1.0), (4.5, 5.9, 1.1), (6.2, 5.5, 1.35), (-4.3, 0.6, 1.0), (4.6, 0.9, 1.15)):
        putar("pot", [(0, 0), (0.3 * s, 0), (0.42 * s, 0.6 * s), (0.48 * s, 0.6 * s), (0.48 * s, 0.7 * s), (0.38 * s, 0.7 * s), (0.36 * s, 0.6 * s), (0, 0.58 * s)], pot, None, (x, y, 0), 40)
        m = daun[acak.randrange(3)]
        for k in range(20):
            a, c = k * 2.4, 0.35 + 0.55 * (k / 20)
            p = kosong("tangkai", None, (x, y, 0.6 * s))
            p.rotation_euler = (0, c * 1.15, a)
            bola("daun", (0, 0, 0.55 * s), (0.13 * s, 0.03, 0.5 * s), m, p, 16)

    # tiang listrik dan rumah jauh
    kotak("listrik", (-7.4, 8.5, 4.5), (0.28, 0.28, 9), semen[0], None, 0.05)
    kotak("palang_l", (-7.4, 8.5, 8.2), (2.2, 0.14, 0.14), k_tua, None, 0.03)
    for dx in (-0.9, 0.0, 0.9):
        pipa("kawat", [(-20, 8.5, 8.6), (-13, 8.5, 7.9), (-7.4 + dx, 8.5, 8.3), (2, 8.5, 7.3), (14, 8.5, 8.6)], 0.02, hitam)
    for x, w, h, c in ((-3.2, 4.2, 7.4, "#7FB7A8"), (2.6, 5.0, 6.6, "#E7C36A"), (8.6, 4.4, 8.0, "#D98C7E"), (-10.5, 4.2, 7.0, "#C7A7CC")):
        kotak("rumah", (x, 12.5, h / 2), (w, 3, h), tanah_liat("rumah" + c, c, 0.8, 0.2, 2, 0), None, 0.12)
        for a in (-0.25, 0.25):
            kotak("jdl", (x + a * w, 10.95, h - 1.0), (0.7, 0.1, 0.9), cahaya("jendela", "#FFB55A", 1.3), None, 0.03)
        ap = kotak("atap", (x, 12.5, h + 0.75), (w * 1.15, 3.9, 1.5), genting, None, 0)
        for v in ap.data.vertices:
            if v.co.z > 0:
                v.co.y = 0

    # uap dari wajan: gumpalan kapas mainan
    kapas, n, l, b = _baru("kapas")
    b.inputs["Base Color"].default_value = _hex("#FFF6E8")
    b.inputs["Roughness"].default_value = 1
    b.inputs["Emission Color"].default_value = _hex("#FFF6E8")
    b.inputs["Emission Strength"].default_value = 0.3
    g["uap"] = []
    from tokoh import _rambut
    for i in range(7):
        o = kosong("uap")
        for j in range(5):
            r = 0.75 if j == 0 else acak.uniform(0.4, 0.6)
            p = bola("kapas", (0, 0, 0) if j == 0 else (0.6 * math.cos(j * 1.6 + i), 0.45 * math.sin(j * 1.6 + i), 0.3 * math.sin(j * 2.3 + i)),
                     r, kapas, o, 24)
            _rambut(p, 90, 0.16, j)
        g["uap"].append(o)

    # papan judul yang turun di akhir
    pj = kosong("papan_judul", None, (0, -1.6, 12))
    kotak("papan_j", (0, 0, 0), (3.7, 0.16, 1.25), k_tua, pj, 0.07)
    kotak("bingkai_j", (0, 0.04, 0), (3.9, 0.12, 1.45), k_muda, pj, 0.08)
    tulisan("Maling Tempe", (0, -0.1, 0.02), 0.6, cahaya("judul", "#FFF4DA", 0.35), pj, 0.012, renggang=1.05,
            huruf=FONT.replace("Black", "Bold"))
    for x in (-1.5, 1.5):
        pipa("tali", [(x, 0, 0.7), (x * 1.02, 0, 3), (x, 0, 9)], 0.03, tanah_liat("tali", "#D9B77A", 0.9, 0.5, 14, 0), pj)
    g["judul"] = pj
    return g


def cahaya_senja():
    sc = bpy.context.scene
    w = bpy.data.worlds.new("langit")
    sc.world = w
    w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links
    bg = n["Background"]
    tc = n.new("ShaderNodeTexCoord")
    sp = n.new("ShaderNodeSeparateXYZ")
    l.new(tc.outputs["Generated"], sp.inputs[0])
    r = _ramp(n, l, sp.outputs["Z"], [(0.0, "#FFB27A"), (0.12, "#FFA98A"), (0.32, "#B98BB8"), (0.7, "#5C6FB8")])
    l.new(r.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.7

    def lampu(nama, jenis, loc, ke, daya, warna, ukuran):
        d = bpy.data.lights.new(nama, jenis)
        d.energy = daya
        d.color = _hex(warna)[:3]
        if jenis == "SUN":
            d.angle = ukuran
        elif jenis == "AREA":
            d.size = ukuran
        else:
            d.shadow_soft_size = ukuran
        o = bpy.data.objects.new(nama, d)
        sc.collection.objects.link(o)
        o.location = loc
        o.visible_glossy = jenis != "AREA"
        o.rotation_euler = (Vector(ke) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        return o

    lampu("matahari", "SUN", (-9, -7, 6.0), (0, 1, 1.5), 3.4, "#FFD2A3", 0.06)
    lampu("isi", "AREA", (5, -9, 5), (0, 0, 2.5), 620, "#DCE2FF", 6)
    lampu("warung", "AREA", (0, 1.9, 4.9), (0, 2.6, 2), 130, "#FFDDB0", 2.4)
