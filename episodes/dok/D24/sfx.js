/* D24 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d24 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      out.push([+(c0 + 0.2).toFixed(3), "pop", 0.35]); out.push([+(c0 + 0.95).toFixed(3), "shimmer", 0.25]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));

    // gaya game 8-bit: levelup untuk capaian, kalah untuk bug/tumpah/jatuh, pop untuk lencana
    A("b0_1", "tumpah", "kalah", 0.35, 0.3); A("b0_2", "seratus dua puluh", "riser", 0.3); A("b0_4", "Kita juga", "pop", 0.35, 0.4);
    A("b0_5", "fisika", "pop", 0.3, 0.4); A("b0_5", "tabrakan", "pop", 0.3, 0.4); A("b0_5", "lalu lintas", "pop", 0.3, 0.4);
    A("b1_8", "Kolaborasi", "levelup", 0.3, 0.4); A("b2_3", "Dengan langkah tetap", "pop", 0.3);
    A("b2_9", "bukan sekadar", "pop", 0.3); A("b3_5", "jauh melewati", "kalah", 0.4, 0.2); A("b3_5", "menikung terlalu", "pop", 0.35);
    A("b3_7", "tidak adil", "kalah", 0.3); A("b3_8", "benar-benar diuntungkan", "levelup", 0.35);
    A("b4_2", "Kalau jarak", "clack", 0.4); A("b4_4", "terjatuh", "boom", 0.35); A("b4_6", "Karena langkahnya", "levelup", 0.3);
    A("b5_4", "simulasi empat menit", "kalah", 0.3); A("b5_4", "salah satunya", "levelup", 0.3);
    A("b6_3", null, "kalah", 0.35, 0.3); A("b6_4", null, "kalah", 0.35, 0.3); A("b6_5", null, "kalah", 0.35, 0.3); A("b6_7", "JavaScript menolaknya", "boom", 0.35);
    A("b6_7", "harus diganti", "levelup", 0.3); A("b6_8", "pengarah dan pemeriksa", "pop", 0.35);
    A("b7_6", "draw call turun", "levelup", 0.3); A("b7_7", "Ternyata", "clack", 0.35);
    ["Motornya tidak", "Pertokoannya", "pesanan nasi goreng"].forEach(p => A("b8_3", p, "levelup", 0.28, 2.2));
    return out.filter(Boolean);
  };
})(typeof window !== "undefined" ? window : globalThis);
