/* D39 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir halaman + pop + ketukan cap; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d39 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.4]);
      out.push([+(c0 + 0.4).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.1).toFixed(3), "clack", 0.3]); });
    const A = (id, ph, kind, amp, off = 0) => { const v = K.sfxAt(TL, id, ph, off, kind, amp); if (v && !isNaN(v[0])) out.push(v); };
    A("b0_1", "umber-finch.json.", "pop", 0.35); A("b0_1", "Apa yang sebenarnya", "riser", 0.25); A("b0_3", "pemeriksaan tersembunyi", "clack", 0.4);
    A("b0_4", "Umber Finch,", "shimmer", 0.3); A("b0_5", "empat cerita", "pop", 0.3); A("b0_6", "apakah percakapan", "riser", 0.28);
    A("b1_3", "laporan teknis", "pop", 0.35); A("b1_4", "dienkripsi", "clack", 0.4); A("b1_5", "dikirim oleh server", "whoosh", 0.3); A("b1_6", "menjalankan pemeriksaan", "pop", 0.3);
    A("b2_2", "seratus lima puluh tiga", "riser", 0.28); A("b2_3", "Kelompok pertama", "pop", 0.3); A("b2_4", "Kelompok kedua", "pop", 0.3); A("b2_5", "Kelompok ketiga", "pop", 0.3);
    A("b2_6", "Kelompok keempat", "pop", 0.3); A("b2_7", "port 7890", "clack", 0.45); A("b2_8", "mesin virtual,", "pop", 0.3); A("b2_9", "lima detik.", "clack", 0.35); A("b2_10", "apakah ia juga merekam", "riser", 0.3);
    A("b3_1", "menanggapi", "pop", 0.35); A("b3_3", "tidak membaca chat", "shimmer", 0.35); A("b3_4", "tanpa membaca huruf", "clack", 0.35); A("b3_6", "standar yang lebih tinggi", "pop", 0.3);
    A("b3_7", "kurang dari sepuluh persen", "clack", 0.4); A("b3_9", "sedang dihapus,", "whoosh", 0.3); A("b3_10", "belum terjawab,", "riser", 0.28);
    A("b4_3", "patungan", "pop", 0.35); A("b4_5", "punya alasan", "clack", 0.35); A("b4_6", "Masalahnya", "clack", 0.4); A("b4_7", "keterbukaan dan persetujuan", "shimmer", 0.3);
    A("b5_5", "satu perintah,", "pop", 0.3); A("b5_6", "Status Dimulai", "clack", 0.45); A("b5_7", "Status Aktif", "clack", 0.4); A("b5_7", "status Berjalan", "clack", 0.4); A("b5_9", "memperbarui aplikasi.", "shimmer", 0.3);
    A("b6_2", "Langkah pertama", "pop", 0.3); A("b6_3", "Langkah kedua", "pop", 0.3); A("b6_4", "Langkah ketiga", "pop", 0.3); A("b6_6", "Langkah keempat", "pop", 0.3); A("b6_8", "daftar periksa", "shimmer", 0.35);
    A("b7_1", "burung kecil", "shimmer", 0.3); A("b7_2", "Namun,", "clack", 0.35); A("b7_5", "jangan lupa", "pop", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
