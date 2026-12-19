/* D28 — isyarat efek suara (dibaca sfx_dok.py). Transisi bab: gesek penghapus lalu ketuk kapur; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d28 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+(c0 + 0.1).toFixed(3), "whoosh", 0.35]); out.push([+(c0 + 0.55).toFixed(3), "whoosh", 0.25]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 1.2 + k * 0.16).toFixed(3), "pop", 0.10 + k * 0.03]); out.push([+(c0 + 2.0).toFixed(3), "shimmer", 0.22]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    (K.d28sfx || []).forEach(x => A(...x));
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
