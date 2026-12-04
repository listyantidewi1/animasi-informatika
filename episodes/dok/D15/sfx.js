/* D15 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir foil + gemerisik; stempel cek fakta: ketukan; sisanya kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d15 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+(c0 + 0.1).toFixed(3), "whoosh", 0.45]);
      for (let k = 0; k < 3; k++) out.push([+(c0 + 0.35 + k * 0.2).toFixed(3), "clack", 0.14]);
      out.push([+(c0 + 0.95).toFixed(3), "pop", 0.4]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "lima puluh", "pop", 0.4, 0.4); A("b0_2", "sekarat", "clack", 0.4); A("b0_3", "percuma", "riser", 0.3, -0.3);
    A("b0_4", "satu per satu", "pop", 0.3);
    A("b1_4", "keuntungannya", "clack", 0.3, 0.2); A("b1_4", "pelindungnya", "clack", 0.3, 0.2); A("b1_4", "kekayaan", "clack", 0.3, 0.2);
    A("b1_6", "Yang hilang", "clack", 0.4, 0.6);
    A("b2_1", "coba pikirkan", "riser", 0.3);
    A("b2_3", "Klaim ini benar", "clack", 0.45); A("b2_4", "dua ratus delapan puluh lima", "pop", 0.4);
    A("b2_5", "terbit sehari", "clack", 0.45, 2.2); A("b2_6", "bukan sekadar", "clack", 0.45, 2.4);
    A("b2_9", "satu koma enam", "pop", 0.35); A("b2_9", "tagihan", "clack", 0.45, 1.6);
    A("b2_10", "Lima puluh jam", "clack", 0.4, 0.2); A("b2_10", "sebelas ribu", "pop", 0.35);
    A("b2_11", "tebakan", "clack", 0.45);
    A("b3_4", "dua puluh sembilan", "whoosh", 0.3); A("b3_5", "lima ribu", "pop", 0.35);
    A("b4_1", "aluminium", "shimmer", 0.35); A("b4_2", "Sejarawan", "clack", 0.4, 0.2); A("b4_4", "listrik", "shimmer", 0.3);
    A("b4_6", "menyobek", "whoosh", 0.4);
    A("b5_2", "jauh lebih kecil", "clack", 0.4); A("b5_3", "satu dari sepuluh", "clack", 0.4, 0.3); A("b5_8", "Pikirkan dulu", "riser", 0.3);
    A("b6_2", "lukisan potret yang murah", "clack", 0.4, 0.4); A("b6_5", "tidak boleh salah", "clack", 0.45);
    A("b6_8", "memastikan program", "shimmer", 0.35); A("b6_9", "Pikirkan dulu", "riser", 0.3);
    A("b7_2", "tidak boleh salah", "shimmer", 0.35); A("b7_3", "tonton juga", "clack", 0.35);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
