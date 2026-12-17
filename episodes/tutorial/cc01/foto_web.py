# Tangkapan layar website hasil rekaman laptop (folder rekaman/tahap/<nama>/index.html) -> aset/<nama>.jpg + aset/daftar.js.
#   python3 foto_web.py            (dari folder cc01; butuh pip install playwright==1.63.0)
# Desktop 1300 px (halaman penuh), HP 390 px (halaman penuh, deviceScaleFactor 2). Versi "keranjang": tombol Tambah ditekan dulu.
import json, os, re
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); TAHAP = os.path.join(H, "rekaman", "tahap"); OUT = os.path.join(H, "aset"); os.makedirs(OUT, exist_ok=True)
PETA = {"tahap1": "web_t1", "tahap2": "web_t2", "tahap3": "web_akhir", "tahap5_ungu": "web_ungu", "tahap6_kembali": "web_kembali"}
nama = []
def tekan_tambah(pg, n=3):
    """Tekan beberapa tombol Tambah (teks/aria 'Tambah' atau '+') agar keranjang terisi."""
    tombol = pg.locator("button").filter(has_text=re.compile(r"^\s*(\+|Tambah)\s*$", re.I))
    k = tombol.count()
    for i in [0, 0, min(2, k - 1)][:n]:
        if k: tombol.nth(i).click(); pg.wait_for_timeout(150)
with sync_playwright() as p:
    br = p.chromium.launch()
    for d, n in PETA.items():
        f = os.path.join(TAHAP, d, "index.html")
        if not os.path.exists(f): print("lewati", d); continue
        for hp in (False, True):
            ctx = br.new_context(viewport={"width": 390, "height": 844} if hp else {"width": 1300, "height": 860}, device_scale_factor=2 if hp else 1)
            pg = ctx.new_page(); pg.route(re.compile(r"^https?://"), lambda r: r.abort())   # luring: jangan buka wa.me / CDN
            pg.goto("file://" + f); pg.wait_for_timeout(600)
            nm = n + ("_hp" if hp else ""); pg.screenshot(path=os.path.join(OUT, nm + ".jpg"), full_page=True, type="jpeg", quality=88); nama.append(nm)
            if d in ("tahap2", "tahap3") and hp:
                tekan_tambah(pg); nm2 = ("web_t2_hp_keranjang" if d == "tahap2" else "web_hp_keranjang")
                pg.screenshot(path=os.path.join(OUT, nm2 + ".jpg"), full_page=True, type="jpeg", quality=88); nama.append(nm2)
            ctx.close()
    br.close()
open(os.path.join(OUT, "daftar.js"), "w").write("(function (g) { g.Kiko.ccAset = " + json.dumps(nama) + "; })(typeof window !== 'undefined' ? window : globalThis);\n")
print(len(nama), "gambar:", ", ".join(nama))
