/* CC01 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan halus; ketukan tombol saat perintah dijalankan. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.cc = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.35]); out.push([+(c0 + 0.75).toFixed(3), "pop", 0.3]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "lewat WhatsApp.", "pop", 0.3); A("b0_2", "meminta izin", "clack", 0.3); A("b0_4", "pojok layar.", "pop", 0.3);
    A("b1_5", "adalah Pro", "pop", 0.3); A("b2_3", "tekan Enter.", "clack", 0.35); A("b2_4", "Installation complete.", "shimmer", 0.3);
    A("b2_6", "nomor versi", "pop", 0.3); A("b3_6", "pilih yes.", "clack", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
