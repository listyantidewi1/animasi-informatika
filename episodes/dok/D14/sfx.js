/* D14 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan perintah; sisanya mengikuti kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d14 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.25 + k * 0.24).toFixed(3), "clack", 0.18]);
      out.push([+(c0 + 1.3).toFixed(3), "pop", 0.4]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "sama sekali", "clack", 0.35); A("b0_1", "satu lagi", "pop", 0.4); A("b0_2", "delapan belas", "riser", 0.35);
    A("b1_2", "Laravel Rust", "whoosh", 0.35); A("b1_3", "Laravel Go", "whoosh", 0.35); A("b1_6", "dua ratus", "pop", 0.35);
    A("b2_6", "tidak akan", "clack", 0.4);
    A("b3_4", "seribu tujuh", "pop", 0.4); A("b3_4", "sembilan puluh tujuh", "clack", 0.4); A("b3_4", "sekitar delapan", "shimmer", 0.35);
    A("b3_8", "tiga menit", "clack", 0.35);
    A("b4_3", "mematikan", "clack", 0.45); A("b4_4", "dua kali", "pop", 0.35); A("b4_7", "mengejutkan", "riser", 0.35);
    A("b5_3", "dua bulan", "pop", 0.4); A("b5_4", "oleh AI", "shimmer", 0.35);
    A("b6_1", "ke mana-mana", "shimmer", 0.35);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
