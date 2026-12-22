/* D31 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan map; sisanya pada kata kunci (cap, kertas, klik). */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d31 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.4]);
      out.push([+(c0 + 0.25).toFixed(3), "pop", 0.32]); out.push([+(c0 + 1.0).toFixed(3), "clack", 0.3]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "Coba tebak.", "pop", 0.3); A("b0_3", "Jawaban itu salah.", "clack", 0.5); A("b0_3", "Pada tanggal", "whoosh", 0.3); A("b0_4", "apa yang sebenarnya", "riser", 0.28);
    A("b1_1", "LinkedIn.", "pop", 0.35); A("b1_3", "live coding challenge", "clack", 0.35); A("b1_4", "kode milik penyerang.", "riser", 0.3);
    A("b2_1", "koneksi SSH", "whoosh", 0.3); A("b2_3", "token OAuth", "clack", 0.4); A("b2_4", "pertama kalinya", "pop", 0.35);
    A("b2_6", "branch yang tidak dilindungi", "riser", 0.28); A("b2_7", "tag rilis.", "clack", 0.4); A("b2_8", "SELECT bintang,", "clack", 0.4); A("b2_9", "Dua puluh empat menit", "shimmer", 0.3);
    A("b3_3", "vault terenkripsi,", "shimmer", 0.3); A("b3_5", "tetap serius.", "clack", 0.35);
    A("b4_2", "dugaan.", "clack", 0.5); A("b4_4", "Pintu pertama", "pop", 0.35); A("b4_5", "Pintu kedua", "pop", 0.35); A("b4_6", "Pintu ketiga", "pop", 0.35); A("b4_8", "lebih berharga,", "riser", 0.28);
    A("b5_3", "tetap berjalan.", "clack", 0.45); A("b5_4", "tidak muncul,", "shimmer", 0.3); A("b5_5", "Ternyata,", "pop", 0.35);
    A("b5_6", "notifikasi kecil", "pop", 0.35); A("b5_7", "menekan Allow,", "clack", 0.5); A("b5_7", "repository kedua", "riser", 0.28); A("b5_8", "kembalikan pengaturan", "pop", 0.3);
    A("b5_9", "tombol salin,", "clack", 0.4); A("b5_9", "isinya ternyata berbeda.", "clack", 0.5); A("b5_10", "bash langsung", "riser", 0.28);
    A("b6_2", "Pertama,", "pop", 0.3); A("b6_3", "Kedua,", "pop", 0.3); A("b6_4", "Ketiga,", "pop", 0.3); A("b6_5", "Keempat,", "pop", 0.3); A("b6_6", "cek-tes-coding,", "shimmer", 0.35);
    A("b6_7", "label bahaya", "clack", 0.4); A("b6_8", "Kelima,", "pop", 0.3);
    A("b7_1", "Pertama,", "clack", 0.35); A("b7_2", "Kedua,", "clack", 0.35); A("b7_3", "Ketiga,", "clack", 0.35); A("b7_5", "tempat yang aman.", "clack", 0.45); A("b7_5", "Daftar periksa", "shimmer", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
