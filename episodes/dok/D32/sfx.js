/* D32 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + sobek karcis + cap; sisanya pada kata kunci (diisi per bab). */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d32 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]); out.push([+(c0 + 0.2).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.8).toFixed(3), "clack", 0.45]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    (K.d32sfx || []).forEach(a => A(...a));
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
(function (g) { const K = g.Kiko;
  K.d32sfx = [["b0_3", "Simpan dulu", "pop", 0.5], ["b4_3", "ketiga model menjawab", "shimmer", 0.5], ["b4_5", "jauh lebih sulit", "pop", 0.45],
    ["b5_10", "Film A dibuat", "pop", 0.55, 1.0], ["b5_10", "Film B dibuat", "pop", 0.55, 1.0], ["b5_10", "Film C dibuat", "pop", 0.55, 1.0],
    ["b5_11", "nilai delapan", "clack", 0.5], ["b5_11", "tujuh setengah", "clack", 0.5], ["b5_11", "enam setengah", "clack", 0.5],
    ["b5_14", "tidak membayar", "boom", 0.35], ["b6_4", "enam putaran", "levelup", 0.4], ["b6_6", "tidak ikut dinilai", "clack", 0.5], ["b7_1", "hampir pasti ya", "levelup", 0.4]];
})(typeof window !== "undefined" ? window : globalThis);
