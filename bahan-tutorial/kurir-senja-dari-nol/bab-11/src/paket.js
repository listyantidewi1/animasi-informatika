// Barang pesanan dan batas guncangannya (g).
// wx: peka gas dan rem, wl: peka belokan, wv: peka polisi tidur
export const BARANG = [
  { nama: 'Martabak manis', toko: 'Martabak Bang Udin', lim: 0.75, wx: 1, wl: 1.2, wv: 1, bayar: 14000 },
  { nama: 'Telur 1 kg', toko: 'Toko Telur Makmur', lim: 0.7, wx: 0.8, wl: 0.8, wv: 1, bayar: 12000 },
  { nama: 'Es kopi susu', toko: 'Kedai Kopi Senja', lim: 0.5, wx: 0.8, wl: 1.4, wv: 0.8, bayar: 13000 },
  { nama: 'Dokumen fotokopi', toko: 'Fotokopi Jaya', lim: 1.6, wx: 1, wl: 1, wv: 1, bayar: 9000 },
  { nama: 'Nasi bungkus', toko: 'Warung Bu Sri', lim: 1.0, wx: 1, wl: 1, wv: 1, bayar: 11000 },
  { nama: 'Roti tawar', toko: 'Toko Roti Melati', lim: 0.9, wx: 1, wl: 1, wv: 1, bayar: 10000 },
  { nama: 'Nasi goreng', toko: 'Nasi Goreng Mas Yanto', lim: 0.9, wx: 1, wl: 1.1, wv: 1, bayar: 13000 },
];

// Guncangan efektif: gabungan tiga arah, masing-masing dikali kepekaan barang
export function guncangan(M, b) {
  return Math.hypot(b.wx * M.glong, b.wl * M.glat, b.wv * M.gvert);
}

// Di atas batas, paket rusak sebanding kuadrat kelebihannya (40 % per g² per detik)
export function guncangPaket(pesanan, M, dt) {
  const ge = guncangan(M, pesanan.barang);
  if (ge > pesanan.barang.lim) {
    pesanan.kondisi = Math.max(0, pesanan.kondisi - 40 * (ge - pesanan.barang.lim) ** 2 * dt);
  }
  return ge;
}
