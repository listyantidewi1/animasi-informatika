"""Membuat salinan kode Kurir Senja per bab (bab-01..bab-12) dari kode akhir.
Setiap versi berkas ditulis sebagai 'kode akhir dikurangi bagian yang belum dibuat'."""
import os, shutil, sys
AKHIR = "/home/user/kurir-prod/kode_akhir"; OUT = "/home/user/kurir-tutor/bab"
def baca(f): return open(f"{AKHIR}/{f}").read()
def hapus(t, mulai, akhir=None, n=None):
    """Hapus baris dari baris yang memuat `mulai` sampai baris yang memuat `akhir` (inklusif), atau n baris."""
    L = t.split("\n"); i = [k for k, x in enumerate(L) if mulai in x]; assert len(i) == 1, (mulai, len(i)); i = i[0]
    if n is not None: j = i + n - 1
    elif akhir is None: j = i
    else: j = next(k for k in range(i, len(L)) if akhir in L[k])
    return "\n".join(L[:i] + L[j + 1:])
def hapus_blok(t, mulai, komentar=True):
    """Hapus blok (fungsi/const array) yang dimulai di baris memuat `mulai` sampai kurung penutupnya,
    beserta komentar tepat di atasnya dan satu baris kosong sesudahnya."""
    L = t.split("\n"); i = [k for k, x in enumerate(L) if mulai in x]; assert len(i) == 1, (mulai, len(i)); i = i[0]
    d = 0; j = i
    while True:
        d += L[j].count("{") + L[j].count("[") + L[j].count("(") - L[j].count("}") - L[j].count("]") - L[j].count(")")
        if d <= 0: break
        j += 1
    while komentar and i > 0 and L[i - 1].strip().startswith("//"): i -= 1
    if j + 1 < len(L) and L[j + 1].strip() == "": j += 1
    return "\n".join(L[:i] + L[j + 1:])
def ganti(t, lama, baru):
    assert t.count(lama) == 1, (lama[:60], t.count(lama)); return t.replace(lama, baru)

# ---------- index.html ----------
html_akhir = baca("index.html")
html1 = hapus(hapus(html_akhir, '<div id="hud">', '</div>\n  <div id="sentuh">'.split("\n")[0] if False else '<div id="pesan"></div>'), "", n=0) if False else None
L = html_akhir.split("\n")
def tanpa_blok(t, buka, n):  # hapus n baris mulai dari baris yang memuat buka
    return hapus(t, buka, n=n)
html_tanpa_sentuh = tanpa_blok(html_akhir, '<div id="sentuh">', 6)
html1 = tanpa_blok(html_tanpa_sentuh, '<div id="hud">', 8)
# ---------- style.css ----------
css_akhir = baca("src/style.css")
css_tanpa_sentuh = css_akhir[:css_akhir.index("#sentuh {")]
css1 = css_akhir[:css_akhir.index("#hud {")]
# ---------- dunia.js ----------
dunia_akhir = baca("src/dunia.js")
dunia1 = dunia_akhir[:dunia_akhir.index("// Langit senja")].rstrip("\n") + "\n"
dunia1 = ganti(dunia1, "import { Sky } from 'three/addons/objects/Sky.js';\n", "")
dunia2 = ganti(dunia_akhir, "export function aturMatahari(tinggi, potret = true) {", "export function aturMatahari(tinggi) {")
dunia2 = hapus(dunia2, "if (!potret) return;")
# ---------- kota.js ----------
kota_akhir = baca("src/kota.js")
kota4 = kota_akhir[:kota_akhir.index("// Tinggi permukaan")].rstrip("\n") + "\n"
kota3 = kota4
for blok in ["function rumahTeks(malam)", "function papanNama(nama, warna)", "const NAMA_TOKO = [", "function titikDepan(u)",
             "function isiRumah(daftar)", "function pasangToko(daftar)", "function pasangLampu()", "function pasangPolisiTidur()"]:
    kota3 = hapus_blok(kota3, blok)
kota3 = ganti(kota3, "  const ruko = [[], [], []], deretRumah = [];", "  const ruko = [[], [], []];")
kota3 = ganti(kota3, """      for (const u of petakBlok(i, j)) {
        if ((i + j) % 2 === 0) deretRumah.push(u);
        else ruko[Math.floor(rnd() * 3)].push(u);
      }""", """      for (const u of petakBlok(i, j)) ruko[Math.floor(rnd() * 3)].push(u);""")
kota3 = ganti(kota3, """  isiRumah(deretRumah);
  pasangToko(ruko.flat());
  pasangLampu();
  pasangPolisiTidur();
""", "")
# ---------- motor.js ----------
motor_akhir = baca("src/motor.js")
motor7 = hapus(motor_akhir, "// Percepatan yang dirasakan paket", n=7)
motor5 = motor7
motor5 = hapus(motor5, "if (M.jatuh > 0) {", n=11)
motor5 = ganti(motor5, """  // Bantuan setir: v² / R tidak boleh melebihi grip ban
  const dGrip = Math.atan((BK.bantuSetir * M.mu * g * L) / Math.max(1, M.u * M.u));
  const dMaks = Math.min(0.5 / (1 + (M.u / 6.5) ** 2) + 0.025, dGrip);""", """  // Makin cepat, setir makin sedikit diputar
  const dMaks = 0.5 / (1 + (M.u / 6.5) ** 2) + 0.025;""")
motor5 = hapus(motor5, "// Mundur: motor bebek didorong kaki", n=12)
motor5 = ganti(motor5, motor5[motor5.index("  // Suspensi:"):motor5.index("  // Gaya dorong roda belakang")], """  // Beban roda: berat motor dibagi ke roda depan dan belakang
  const Fzf = (m * g * BK.b) / L;
  const Fzr = (m * g * BK.a) / L;

""")
motor5 = hapus(motor5, "if (!inp.mundur && M.u < 0)")
motor5 = hapus(motor5, "// Sudut miring: tan θ", n=5)
motor5 = hapus(motor5, "// Tergelincir: ban belakang", "\n  }".strip() if False else "M.phi = beta > 0 ? -0.1 : 0.1;")
motor5 = ganti(motor5, "  M.gripDepan = sf; M.gripBelakang = sr;\n", "")
# hapus sisa '  }' tergelincir + baris kosong sebelum penutup
motor5 = ganti(motor5, "  M.z += (M.u * fz + M.v * lz) * dt;\n\n  }\n}\n", "  M.z += (M.u * fz + M.v * lz) * dt;\n}\n") if "  M.z += (M.u * fz + M.v * lz) * dt;\n\n  }\n}\n" in motor5 else motor5
# ---------- input.js ----------
input_akhir = baca("src/input.js")
input7 = input_akhir[:input_akhir.index("\nfor (const tombol")] + "\n"
input5 = hapus(input7, "input.mundur = !!tekan.KeyR;")
# ---------- model.js ----------
model_akhir = baca("src/model.js")
_i = model_akhir.index("\n  // Lampu depan motor"); _j = model_akhir.index("  return mdl;")
model6 = model_akhir[:_i] + "\n" + model_akhir[_j:]
# ---------- main.js per bab ----------
MAIN = {}
MAIN[1] = """import * as THREE from 'three';
import { renderer, scene, camera } from './dunia.js';

const kotak = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshNormalMaterial());
scene.add(kotak);
camera.lookAt(kotak.position);

function loop() {
  kotak.rotation.y += 0.01;
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
"""
MAIN[2] = MAIN[1].replace("new THREE.MeshNormalMaterial()", "new THREE.MeshStandardMaterial({ color: 0xff9a2a })")
MAIN[3] = """import { renderer, scene, camera } from './dunia.js';
import { bangunKota, LUAS } from './kota.js';

bangunKota();

// Sementara: kamera terbang mengelilingi kota
let sudut = 0;
function loop() {
  sudut += 0.002;
  camera.position.set(LUAS / 2 + Math.cos(sudut) * 200, 70, LUAS / 2 + Math.sin(sudut) * 200);
  camera.lookAt(LUAS / 2, 0, LUAS / 2);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
"""
MAIN[4] = MAIN[3].replace("Math.cos(sudut) * 200, 70,", "Math.cos(sudut) * 120, 22,").replace("Math.sin(sudut) * 200)", "Math.sin(sudut) * 120)")
MAIN[5] = """import * as THREE from 'three';
import { renderer, scene, camera } from './dunia.js';
import { bangunKota, P } from './kota.js';
import { buatMotor, langkahMotor } from './motor.js';
import { input } from './input.js';

bangunKota();
const motor = buatMotor(30, 2 * P - 1.75, -Math.PI / 2);
const datar = () => 0;

// Sementara: motor digambar sebagai kotak oranye
const kotak = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 1.9), new THREE.MeshStandardMaterial({ color: 0xff9a2a }));
scene.add(kotak);

// Langkah fisika tetap: 120 kali per detik, berapa pun FPS layarnya
const DT = 1 / 120;
let sisa = 0, lalu = performance.now();

function loop() {
  const sekarang = performance.now();
  const dt = Math.min(0.1, (sekarang - lalu) / 1000);
  lalu = sekarang;
  sisa += dt;
  while (sisa >= DT) {
    langkahMotor(motor, input, DT, datar);
    sisa -= DT;
  }
  kotak.position.set(motor.x, 0.6, motor.z);
  kotak.rotation.y = motor.psi;
  camera.position.set(motor.x + Math.sin(motor.psi) * 8, 4, motor.z + Math.cos(motor.psi) * 8);
  camera.lookAt(motor.x, 1, motor.z);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
"""
MAIN[6] = """import { renderer, scene, camera } from './dunia.js';
import { bangunKota, P } from './kota.js';
import { buatMotor, langkahMotor } from './motor.js';
import { buatModelMotor, perbaruiModel } from './model.js';
import { input } from './input.js';
import { ikutiMotor } from './kamera.js';

bangunKota();
const motor = buatMotor(30, 2 * P - 1.75, -Math.PI / 2);
const model = buatModelMotor();
const datar = () => 0;

// Langkah fisika tetap: 120 kali per detik, berapa pun FPS layarnya
const DT = 1 / 120;
let sisa = 0, lalu = performance.now();

function loop() {
  const sekarang = performance.now();
  const dt = Math.min(0.1, (sekarang - lalu) / 1000);
  lalu = sekarang;
  sisa += dt;
  while (sisa >= DT) {
    langkahMotor(motor, input, DT, datar);
    sisa -= DT;
  }
  perbaruiModel(model, motor, dt);
  ikutiMotor(camera, motor, dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
"""
MAIN[7] = MAIN[6].replace("import { bangunKota, P } from './kota.js';", "import { bangunKota, tinggiTanah, P } from './kota.js';").replace("const datar = () => 0;\n", "").replace("langkahMotor(motor, input, DT, datar);", "langkahMotor(motor, input, DT, tinggiTanah);")
MAIN[8] = MAIN[7].replace("import { ikutiMotor } from './kamera.js';\n", "import { ikutiMotor } from './kamera.js';\nimport { tabrakMotor } from './tabrakan.js';\n").replace(
    "    langkahMotor(motor, input, DT, tinggiTanah);\n", "    langkahMotor(motor, input, DT, tinggiTanah);\n    const dv = tabrakMotor(motor, []);\n    if (dv > 5.2) motor.jatuh = 1.8;\n")
akhir_main = baca("src/main.js")
m9 = akhir_main
m9 = m9.replace("import { buatLaluLintas, langkahLaluLintas, terobosMerah, mobil } from './lalulintas.js';\n", "")
m9 = m9.replace("import { cuaca, pasangCuaca, langkahCuaca } from './cuaca.js';\n", "")
m9 = m9.replace("buatLaluLintas();\npasangCuaca();\n", "")
m9 = m9.replace("    motor.mu = cuaca.mu;\n", "")
m9 = m9.replace("tabrakMotor(motor, mobil);", "tabrakMotor(motor, []);")
m9 = m9.replace("    langkahLaluLintas(DT, waktu, motor);\n    if (terobosMerah(motor, waktu)) denda(5000);\n", "")
m9 = m9.replace("import { misi, pesananBaru, langkahMisi, benturan, denda } from './misi.js';", "import { misi, pesananBaru, langkahMisi, benturan } from './misi.js';")
m9 = m9.replace("  langkahCuaca(dt, model.lampu);\n", "")
MAIN[9] = m9
m10 = akhir_main.replace("import { cuaca, pasangCuaca, langkahCuaca } from './cuaca.js';\n", "").replace("pasangCuaca();\n", "").replace("    motor.mu = cuaca.mu;\n", "").replace("  langkahCuaca(dt, model.lampu);\n", "")
MAIN[10] = m10
MAIN[11] = akhir_main; MAIN[12] = akhir_main
for k in (6, 7, 8): assert "datar" not in MAIN[k] or k == 6
# ---------- susun per bab ----------
B = {}
B[1] = {"index.html": html1, "src/style.css": css1, "src/dunia.js": dunia1, "src/main.js": MAIN[1]}
B[2] = dict(B[1], **{"src/dunia.js": dunia2, "src/main.js": MAIN[2]})
B[3] = dict(B[2], **{"src/kota.js": kota3, "src/main.js": MAIN[3]})
B[4] = dict(B[3], **{"src/kota.js": kota4, "src/main.js": MAIN[4]})
B[5] = dict(B[4], **{"src/motor.js": motor5, "src/input.js": input5, "src/main.js": MAIN[5], "test/fisika.test.js": baca("test/fisika.test.js")})
B[6] = dict(B[5], **{"src/model.js": model6, "src/kamera.js": baca("src/kamera.js"), "src/main.js": MAIN[6]})
B[7] = dict(B[6], **{"src/motor.js": motor7, "src/kota.js": kota_akhir, "src/input.js": input7, "src/main.js": MAIN[7]})
B[8] = dict(B[7], **{"src/tabrakan.js": baca("src/tabrakan.js"), "src/main.js": MAIN[8]})
B[9] = dict(B[8], **{"src/motor.js": motor_akhir, "src/paket.js": baca("src/paket.js"), "src/misi.js": baca("src/misi.js"), "src/hud.js": baca("src/hud.js"),
                     "index.html": html_tanpa_sentuh, "src/style.css": css_tanpa_sentuh, "src/main.js": MAIN[9]})
B[10] = dict(B[9], **{"src/lalulintas.js": baca("src/lalulintas.js"), "src/main.js": MAIN[10]})
B[11] = dict(B[10], **{"src/cuaca.js": baca("src/cuaca.js"), "src/model.js": model_akhir, "src/dunia.js": dunia_akhir, "src/main.js": MAIN[11]})
B[12] = dict(B[11], **{"index.html": html_akhir, "src/style.css": css_akhir, "src/input.js": input_akhir, "src/main.js": MAIN[12]})
# setiap berkas diakhiri tepat satu baris baru (editor menulis begitu; hasil rekaman dibandingkan persis)
for _n in B: B[_n] = {f: t.rstrip("\n") + "\n" for f, t in B[_n].items()}
if __name__ == "__main__":
    shutil.rmtree(OUT, ignore_errors=True)
    for n, files in B.items():
        d = f"{OUT}/bab-{n:02d}"
        for f, t in files.items():
            os.makedirs(os.path.dirname(f"{d}/{f}"), exist_ok=True); open(f"{d}/{f}", "w").write(t)
    # bab 12 harus sama persis dengan kode akhir
    import filecmp
    for f in B[12]: assert open(f"{AKHIR}/{f}").read() == B[12][f], f
    semua = set(os.path.relpath(os.path.join(r, x), AKHIR) for r, _, fs in os.walk(AKHIR) for x in fs if "node_modules" not in r and "/public" not in r and r != AKHIR + "/public")
    print("berkas akhir yang tidak ada di bab 12:", sorted(x for x in semua if x not in B[12] and not x.startswith(("public", "package"))))
    for n in B: print(n, sum(t.count("\n") for t in B[n].values()), "baris")
