"""Label alamat GitHub berkas yang sedang diketik (typing along). Tag per bab: blob/bab-NN/<berkas>."""
import json, os, subprocess
from PIL import Image, ImageDraw, ImageFont
FB = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"; FS = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
REPO = "github.com/listyantidewi1/animasi-informatika/blob/main/bahan-tutorial/kurir-senja-dari-nol"; CACHE = "/home/user/kurir-prod/alat/url_ada.json"
def alamat(berkas, bab):
    """(nama berkas, alamat). Kode tiap bab ada di folder bab-NN repo animasi-informatika."""
    tag = f"bab-{bab:02d}"
    if berkas: return berkas, f"{REPO}/{tag}/{berkas}"
    return None, f"{REPO.replace('/blob/', '/tree/')}/{tag}"
def pil(berkas, bab, besar=False):
    """Pil dua baris: atas 'nama berkas · Salin dari:', bawah alamat lengkap (alamat repo panjang)."""
    nama, url = alamat(berkas, bab); fz = 30 if besar else 25; fu = 27 if besar else 23
    f1 = ImageFont.truetype(FB, fz); f2 = ImageFont.truetype(FS, fz); f3 = ImageFont.truetype(FS, fu)
    a = (nama + "   ") if nama else ""; b = "Salin dari:" if nama else "Kode bab ini:"
    w = int(max(f1.getlength(a) + f2.getlength(b), f3.getlength(url))) + 60; h = (fz + fu) + 44
    im = Image.new("RGBA", (w + 12, h + 12), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([6, 6, w + 6, h + 6], 16, fill=(14, 20, 36, 238), outline=(255, 176, 32, 255), width=2)
    x = 6 + 28; y1 = 6 + 18 + fz / 2; y2 = y1 + fz / 2 + 10 + fu / 2
    if a: d.text((x, y1), a, font=f1, fill=(251, 191, 36, 255), anchor="lm")
    d.text((x + (f1.getlength(a) if a else 0), y1), b, font=f2, fill=(190, 200, 225, 255), anchor="lm")
    d.text((x, y2), url, font=f3, fill=(255, 255, 255, 255), anchor="lm")
    return im
