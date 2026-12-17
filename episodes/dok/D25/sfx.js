/* D25 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan + kilau; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d25 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      out.push([+(c0 + 0.2).toFixed(3), "pop", 0.35]); out.push([+(c0 + 0.95).toFixed(3), "shimmer", 0.25]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "di-backup.", "shimmer", 0.3); A("b0_2", "aktivitas tidak normal", "riser", 0.35); A("b0_3", "lumpuh,", "clack", 0.4); A("b0_3", "sistem backup", "clack", 0.5);
    A("b0_3", "CEO-nya", "pop", 0.35); A("b0_4", "apa sebenarnya", "riser", 0.3);
    A("b1_2", "empat Desember", "pop", 0.35); A("b1_4", "sebelas Desember", "pop", 0.35); A("b1_5", "empat belas", "pop", 0.4); A("b1_5", "infrastruktur backup", "clack", 0.45);
    A("b1_6", "lima belas", "pop", 0.35); A("b1_6", "dua puluh dua", "pop", 0.35); A("b1_6", "Keesokan harinya", "shimmer", 0.3); A("b1_7", "enam puluh delapan", "riser", 0.3);
    A("b2_1", "data kita", "pop", 0.3); A("b2_1", "hoaks", "pop", 0.3); A("b2_1", "cara yang lebih tenang", "shimmer", 0.3);
    A("b2_2", "pertama adalah klaim", "clack", 0.4); A("b2_3", "kedua adalah pengakuan", "clack", 0.4); A("b2_4", "ketiga adalah bukti", "clack", 0.45);
    A("b2_5", "PINTU", "pop", 0.3); A("b2_5", "Toyota", "pop", 0.3); A("b2_5", "Sushi Tei", "pop", 0.3); A("b2_6", "Biznet", "pop", 0.35);
    A("b2_7", "Semakin besar angka", "riser", 0.3); A("b2_7", "data lama", "clack", 0.45);
    A("b3_1", "password", "pop", 0.3); A("b3_1", "akun tanpa", "pop", 0.3); A("b3_1", "software", "pop", 0.3); A("b3_2", "sembilan puluh tujuh", "riser", 0.3);
    A("b3_3", "tempat backup", "clack", 0.45); A("b3_4", "mengenkripsi", "clack", 0.45); A("b3_4", "pemerasan ganda", "pop", 0.35);
    A("b4_1", "infrastruktur backup", "shimmer", 0.3); A("b4_2", "dijangkau", "pop", 0.3); A("b4_2", "akun admin yang sama", "pop", 0.3); A("b4_2", "bisa dihapus", "clack", 0.45);
    A("b4_3", "pencuri", "whoosh", 0.3); A("b4_5", "secara mandiri", "whoosh", 0.3);
    A("b5_1", "tiga, dua", "pop", 0.3); ["b5_2", "b5_3", "b5_4", "b5_5", "b5_6"].forEach(id => A(id, "", "clack", 0.35, 0.3)); A("b5_5", "tidak bisa dihapus", "clack", 0.45); A("b5_7", "Yang paling sering terlewat", "riser", 0.3);
    A("b6_2", "Artinya", "shimmer", 0.3); A("b6_3", "Snapshot pertama", "pop", 0.35); A("b6_4", "restic forget", "riser", 0.35);
    A("b6_5", "empat nol tiga", "clack", 0.55); A("b6_6", ".terkunci", "clack", 0.45); A("b6_7", "kembali utuh", "shimmer", 0.4); A("b6_7", "tidak ada error", "pop", 0.4);
    A("b7_1", "Pertama", "pop", 0.35); A("b7_2", "Kedua", "pop", 0.35); A("b7_2", "Ketiga", "pop", 0.35); A("b7_3", "tiga puluh satu", "clack", 0.4);
    A("b7_4", "pisahkan", "pop", 0.3); A("b7_4", "buat satu salinan", "pop", 0.3); A("b7_4", "jadwalkan", "pop", 0.3); A("b7_7", "Kalau jawabannya bisa", "clack", 0.45);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
