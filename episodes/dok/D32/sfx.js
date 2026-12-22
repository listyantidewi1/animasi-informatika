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
