/* D20 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d20 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.25 + k * 0.24).toFixed(3), "clack", 0.18]);
      out.push([+(c0 + 1.3).toFixed(3), "pop", 0.4]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "modal yang sama", "pop", 0.4); A("b0_3", "langsung dihentikan", "clack", 0.45); A("b0_4", "Hasilnya mengejutkan", "riser", 0.3);
    A("b1_1", "Kali ini", "shimmer", 0.35); A("b1_5", "dua kali lebih banyak", "pop", 0.35); A("b1_9", "menghentikan agen begitu", "clack", 0.4);
    A("b3_3", "empat gambar diam", "pop", 0.35); A("b3_7", "lima dari lima", "shimmer", 0.4);
    A("b4_1", "gagal", "clack", 0.45); A("b4_2", "ditolak", "clack", 0.45); A("b4_4", "Hanya tiga menit", "pop", 0.4); A("b4_5", "Ingat error ini", "riser", 0.3); A("b4_9", "Astra mendapat nilai", "pop", 0.35);
    A("b5_1", "terminalnya diam", "riser", 0.3); A("b5_2", "langsung berhasil", "pop", 0.4); A("b5_3", "modal Fable", "clack", 0.4); A("b5_4", "belum ia periksa", "shimmer", 0.3); A("b5_8", "Fable mendapat nilai", "pop", 0.35);
    A("b6_3", "hampir separuh", "clack", 0.4); A("b6_6", "dua kali lipat", "clack", 0.45); A("b7_1", "Pertama", "pop", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
