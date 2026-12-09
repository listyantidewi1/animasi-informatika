/* D18 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketikan judul; stempel: ketukan;
   teka-teki terjawab (gembok terbuka): kilau; jeda "pikirkan dulu": riser. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d18 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+(c0 + 0.1).toFixed(3), "whoosh", 0.4]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.4 + k * 0.16).toFixed(3), "clack", 0.12]);
      out.push([+(c0 + 1.1).toFixed(3), "pop", 0.35]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "tidak bisa", "clack", 0.45);
    A("b1_3", "photo-taking", "clack", 0.45, -0.2);
    A("b1_6", "membuat kita lupa", "clack", 0.45); A("b1_6", "lebih lega", "clack", 0.45);
    A("b1_7", "Pikirkan dulu", "riser", 0.3);
    A("b2_5", "tidak ada satu kalimat", "clack", 0.45, -0.1); A("b2_7", "diperdebatkan", "clack", 0.4, -0.2);
    A("b3_5", "inilah jawabannya", "shimmer", 0.4); A("b3_8", "berbalik", "clack", 0.45);
    A("b4_2", "berantakan", "clack", 0.35); A("b4_6", "menempel ke pengetahuan lama", "clack", 0.4);
    A("b4_9", "jangan proses semuanya", "clack", 0.45, -0.2);
    A("b5_5", "ia bekerja", "clack", 0.4, -0.2); A("b5_9", "Pikirkan dulu", "riser", 0.3);
    A("b6_2", "dibaca sekali", "clack", 0.4, -0.2); A("b6_7", "kehabisan cerita", "clack", 0.4);
    A("b7_4", "kembali menjadi kolektor", "clack", 0.45, -0.2);
    A("b8_1", "hanya disimpan", "clack", 0.45); A("b8_4", "Pikirkan dulu", "riser", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
