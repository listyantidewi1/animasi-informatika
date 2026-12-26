/* D36 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + pop + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d36 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]); out.push([+(c0 + 0.25).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.0).toFixed(3), "clack", 0.28]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "sudah ditukar", "clack", 0.55); A("b0_2", "stiker", "pop", 0.35); A("b0_3", "terduga pelaku", "clack", 0.4); A("b0_4", "membedahnya", "riser", 0.28);
    A("b1_2", "sebelas menit", "clack", 0.4); A("b1_3", "dua puluh juta", "clack", 0.5); A("b1_4", "mudah percaya", "pop", 0.35);
    A("b2_1", "mengamankan", "whoosh", 0.3); A("b2_3", "identitas", "pop", 0.35); A("b2_3", "dijual lagi", "pop", 0.35); A("b2_4", "sudah lebih dulu", "clack", 0.5);
    A("b3_2", "nama pemesan", "pop", 0.3); A("b3_2", "nomor pesanan", "pop", 0.3); A("b3_2", "tautan", "pop", 0.3); A("b3_4", "siapa saja", "clack", 0.45);
    A("b3_5", "laporan media", "riser", 0.28); A("b3_5", "tautan itu", "clack", 0.5); A("b3_6", "bearer token", "shimmer", 0.3); A("b3_7", "ditiru", "whoosh", 0.3);
    A("b4_2", "tiga belas tiket", "pop", 0.35); A("b4_3", "hanya dua tiket", "clack", 0.5); A("b4_4", "menangkapnya", "clack", 0.4);
    A("b5_3", "dua miliar", "clack", 0.45); A("b5_4", "tidak ada", "clack", 0.4); A("b5_5", "dibawa kabur", "clack", 0.5); A("b5_6", "tanda bahaya", "clack", 0.55); A("b5_9", "dibuat atau dipinjam", "pop", 0.35);
    ["b6_2", "b6_3", "b6_4", "b6_5", "b6_6"].forEach(id => A(id, null, "pop", 0.3, 0.4)); A("b6_7", "daftar periksa", "shimmer", 0.3);
    A("b7_4", "Indonesia Anti-Scam Centre", "pop", 0.35); A("b7_5", "diblokir", "clack", 0.4);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
