/* D27 — isyarat efek suara (dibaca sfx_dok.py). Transisi bab: desir + ketuk bertubi-tubi seperti jarum jam berputar lalu
   ketuk mendarat dan denting; sisanya pada kata kunci (stempel = clack, kartu = pop, angka besar = riser). */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d27 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]); for (let k = 0; k < 6; k++) out.push([+(c0 + 0.2 + k * 0.17).toFixed(3), "pop", 0.12 + k * 0.03]);
      out.push([+(c0 + 1.35).toFixed(3), "clack", 0.45]); out.push([+(c0 + 1.5).toFixed(3), "shimmer", 0.25]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "tujuh detik", "clack", 0.5, 0.2); A("b0_2", "dua ratus lima puluh enam bit", "riser", 0.35); A("b0_3", "enam belas Desember", "pop", 0.35); A("b0_3", "belum ada satu bagian", "pop", 0.3);
    A("b0_4", "Ethereum Foundation", "pop", 0.35); A("b0_4", "harga Bitcoin", "riser", 0.3); A("b0_5", "apakah AI", "shimmer", 0.3);
    A("b0_6", "membaca berita", "pop", 0.3); A("b0_6", "tahu langkah", "pop", 0.3);
    A("b1_2", "angka tiga", "clack", 0.4); A("b1_2", "aritmetika modulo", "pop", 0.3); A("b1_3", "secp256k1", "pop", 0.3); A("b1_4", "mencerminkannya", "shimmer", 0.3);
    A("b1_5", "Kunci publikmu", "pop", 0.35); A("b1_6", "satu, dua, empat", "riser", 0.3); A("b1_7", "logaritma diskret", "clack", 0.4); A("b1_8", "membobolnya sendiri", "shimmer", 0.3);
    A("b2_2", "satu triliun", "pop", 0.35); A("b2_3", "Pollard rho", "shimmer", 0.3); A("b2_4", "lebih dari setengah", "pop", 0.35); A("b2_4", "akar kuadrat", "pop", 0.3);
    ["tiga puluh dua bit", "tiga puluh enam bit", "Kurva empat puluh bit", "empat puluh empat bit"].forEach(p => A("b2_5", p, "pop", 0.3));
    A("b2_5", "sama persis", "clack", 0.45, 0.3); A("b2_7", "dua ratus lima puluh enam bit", "riser", 0.4); A("b2_8", "satu juta komputer", "pop", 0.3); A("b2_9", "lebih cerdik daripada Pollard rho", "pop", 0.35);
    A("b3_1", "tiga minggu", "whoosh", 0.3); A("b3_2", "masih sangat jauh", "clack", 0.4); A("b3_3", "lima belas persen", "clack", 0.45); A("b3_4", "tidak menyebut algoritma", "pop", 0.3);
    A("b3_5", "Pertama", "pop", 0.3); A("b3_5", "Kedua", "pop", 0.3); A("b3_5", "Ketiga", "pop", 0.3); A("b3_5", "teka-teki", "riser", 0.3);
    A("b3_6", "sebelas Desember", "pop", 0.3); A("b3_7", "tiga puluh dua", "clack", 0.4); A("b3_8", "diblokir", "clack", 0.45); A("b3_8", "tiga puluh tujuh halaman", "pop", 0.3);
    A("b4_1", "dua karakter", "shimmer", 0.3); A("b4_3", "di ukuran kunci berapa", "riser", 0.3); A("b4_4", "delapan juta kali", "clack", 0.45); A("b4_5", "dua puluh ribu bit", "whoosh", 0.35);
    A("b4_6", "baju zirah", "pop", 0.3); A("b4_7", "sudah hilang", "riser", 0.3); A("b4_8", "Eike Kiltz", "pop", 0.3); A("b4_8", "trik", "pop", 0.3); A("b4_9", "biaya tersembunyi", "clack", 0.4, 2.5);
    A("b5_1", "belum ada satu bagian", "pop", 0.3); A("b5_3", "setiap langkah bukti", "shimmer", 0.3); A("b5_4", "belum ada pihak independen", "clack", 0.45); A("b5_5", "menguji hal yang salah", "clack", 0.45, 0.6);
    A("b5_6", "komputer sungguhan", "pop", 0.3); A("b5_7", "klaim yang serius", "pop", 0.4); A("b5_7", "klaim yang serius", "clack", 0.4, 1.2);
    A("b6_1", "jauh lebih dahsyat", "riser", 0.35); A("b6_2", "satu miliar dolar", "pop", 0.3); A("b6_2", "Tornado Cash", "pop", 0.3); A("b6_3", "penjahatlah", "pop", 0.3);
    A("b6_5", "masih berupa persiapan", "pop", 0.35); A("b6_5", "masih berupa persiapan", "pop", 0.35, 0.6);
    A("b7_1", "Gembok kecil", "pop", 0.3); A("b7_1", "WhatsApp", "pop", 0.3); A("b7_1", "passkey", "pop", 0.3); A("b7_4", "migrasi darurat", "clack", 0.5, 1.5);
    A("b7_7", "Yang sudah terbukti", "pop", 0.35, 1.5); A("b7_7", "Yang berstatus klaim serius", "pop", 0.35, 1); A("b7_7", "Yang belum bisa diperiksa", "pop", 0.35, 1.5);
    A("b7_8", "retakan di atas kertas", "shimmer", 0.35); A("b7_8", "siapa yang mengklaim", "pop", 0.3); A("b7_8", "apa buktinya", "pop", 0.3); A("b7_8", "siapa yang sudah memeriksanya", "pop", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
