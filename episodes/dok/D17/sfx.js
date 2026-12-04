/* D17 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan perintah; sisanya mengikuti kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d17 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.25 + k * 0.24).toFixed(3), "clack", 0.18]);
      out.push([+(c0 + 1.3).toFixed(3), "pop", 0.4]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "hanya satu", "pop", 0.4); A("b0_2", "apa saja", "riser", 0.3);
    A("b1_7", "binary", "pop", 0.35); A("b2_10", "tujuh menit", "clack", 0.35); A("b2_15", "Rust", "shimmer", 0.35);
    A("b3_13", "Tidak ada error", "clack", 0.4); A("b3_14", "", "clack", 0.35); A("b3_15", "", "clack", 0.35);
    A("b5_10", "tidak bisa dikompilasi", "clack", 0.4); A("b6_3", "201", "pop", 0.35);
    A("b7_6", "enam belas ribu", "pop", 0.4); A("b7_7", "mengejutkan", "riser", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
