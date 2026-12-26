/* D37 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + pop + ketuk; terminal: klik ketik per perintah;
   sisanya ditempelkan pada kata kunci di narasi. */
(function (g) {
  const K = g.Kiko;
  K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => {
    const b = TL.beats.find(x => x.id === id);
    if (!b) return null;
    let p = 0;
    if (phrase) {
      try { p = K.dok.at(b, phrase); } catch (e) { return null; }
      if (p == null || isNaN(p)) return null;
    }
    return [+(b.start + p + off).toFixed(3), kind, amp];
  };

  K.sfxParts.d37 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    // Kartu bab
    bs.forEach((b, i) => {
      const nx = bs[i + 1];
      if (!nx || nx.seg === b.seg) return;
      const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]);
      out.push([+(c0 + 0.25).toFixed(3), "pop", 0.3]);
      out.push([+(c0 + 0.95).toFixed(3), "clack", 0.28]);
    });
    // Klik halus di akhir setiap ketikan perintah terminal
    const dat = K.d37data || {};
    bs.forEach(b => {
      const d = dat[b.id];
      if (!d) return;
      (d.items || []).forEach(it => {
        if (it.cmd != null) out.push([+(b.start + it.at + it.dur + 0.1).toFixed(3), "clack", 0.22]);
      });
    });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_2", "Enter", "clack", 0.55);
    A("b0_3", "enam puluh persen", "boom", 0.45);
    A("b0_4", "meretas", "riser", 0.3);
    A("b1_3", "lima puluh tujuh", "pop", 0.35);
    A("b1_3", "sebelas koma delapan", "clack", 0.5);
    A("b1_6", "enam puluh sembilan", "clack", 0.45);
    A("b2_1", "tiga puluh empat", "clack", 0.45);
    A("b2_3", "seratus tujuh puluh", "clack", 0.45);
    A("b2_5", "USING true", "clack", 0.45);
    A("b2_6", "menghapus", "boom", 0.45);
    A("b4_2", "tumpah keluar", "boom", 0.5);
    A("b4_4", "IDOR", "clack", 0.45);
    A("b4_5", "KUNCI_ADMIN", "clack", 0.45);
    A("b4_7", "satu rupiah", "clack", 0.45);
    A("b4_8", "terekspor", "clack", 0.45);
    A("b4_9", "empat celah", "boom", 0.45);
    A("b5_3", "tiga masalah", "pop", 0.35);
    A("b5_5", "tujuh-tujuhnya gagal", "boom", 0.48);
    A("b6_5", "mencabut", "clack", 0.45);
    A("b6_8", "empat dua sembilan", "pop", 0.35);
    A("b7_2", "empat nol satu", "pop", 0.38);
    A("b7_3", "empat nol tiga", "pop", 0.38);
    A("b7_4", "delapan puluh lima ribu", "shimmer", 0.35);
    A("b7_6", "tujuh dari tujuh", "shimmer", 0.45);
    A("b8_1", "Tidak", "pop", 0.4);
    A("b8_6", "Kelima", "shimmer", 0.35);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
