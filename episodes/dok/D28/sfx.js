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
    const CUE = K.d28sfx || [["b0_1", "berkurang empat", "clack", 0.3], ["b0_3", "satu setengah dolar", "pop", 0.3], ["b0_5", "test tersembunyi", "shimmer", 0.2],
      ["b3_6", "test yang hijau", "pop", 0.25], ["b3_7", "tujuh dari delapan", "boom", 0.3], ["b4_2", "lulus delapan dari delapan", "levelup", 0.22], ["b4_7", "tiga setengah detik", "kalah", 0.18],
      ["b5_3", "sengaja salah", "clack", 0.3], ["b5_6", "modal tiga dolarnya habis", "boom", 0.25], ["b5_7", "modal tiga dolarnya habis", "boom", 0.25],
      ["b5_9", "benar-benar bisa dimainkan", "levelup", 0.22], ["b6_1", "Fable paling mahal", "clack", 0.3], ["b6_1", "sembilan puluh satu sen", "pop", 0.3], ["b7_4", "membuktikannya sendiri", "shimmer", 0.2]];
    CUE.forEach(x => A(...x));
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
