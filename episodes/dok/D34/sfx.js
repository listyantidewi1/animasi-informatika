/* D34 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + pop + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d34 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]); out.push([+(c0 + 0.25).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.0).toFixed(3), "clack", 0.28]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "Isinya", "pop", 0.35); A("b0_2", "mempercepat", "clack", 0.35); A("b0_3", "menulis puisi", "shimmer", 0.3); A("b0_3", "pernikahan", "shimmer", 0.3);
    A("b0_4", "tunda", "clack", 0.5); A("b0_5", "satu detail kecil", "riser", 0.28);
    A("b1_2", "EIM-1", "pop", 0.35); A("b1_4", "enam belas subagen", "whoosh", 0.3); A("b1_6", "software adalah seni", "clack", 0.4);
    A("b2_4", "menyalin memori", "shimmer", 0.3); A("b2_6", "musiknya keren", "pop", 0.4); A("b2_7", "tanpa diminta", "clack", 0.45); A("b2_8", "festival", "shimmer", 0.3);
    A("b3_1", "tidak pernah", "clack", 0.45); A("b3_3", "anak perempuan", "shimmer", 0.3); A("b3_7", "menikah", "shimmer", 0.35); A("b3_8", "Heart of the Lake", "whoosh", 0.3);
    A("b4_2", "bagaimana caranya", "riser", 0.3); A("b4_4", "akses internet sebagian", "clack", 0.5); A("b4_5", "menghentikan para agen", "clack", 0.45);
    A("b4_6", "dengan sengaja", "clack", 0.55); A("b4_8", "tidak memanggil", "riser", 0.28);
    A("b5_3", "detail kecil", "clack", 0.5); A("b5_6", "Setelah diperiksa", "clack", 0.45); A("b5_9", "empat puluh persen", "pop", 0.35); A("b5_11", "bukan bukti", "clack", 0.5);
    A("b6_2", "keluar dari sandbox", "riser", 0.28); ["b7_2", "b7_3", "b7_4", "b7_5", "b7_6"].forEach(id => A(id, null, "pop", 0.3, 0.4));
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
