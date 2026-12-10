/* D19 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d19 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.25 + k * 0.24).toFixed(3), "clack", 0.18]);
      out.push([+(c0 + 1.3).toFixed(3), "pop", 0.4]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "Kami penasaran", "pop", 0.4); A("b0_4", "padahal hasilnya", "riser", 0.3); A("b3_8", "Model ini tidak", "clack", 0.4);
    A("b4_3", "Coba tebak", "riser", 0.3); A("b4_4", "Jawabannya", "pop", 0.4); A("b4_7", "Akibatnya", "clack", 0.4); A("b4_10", "Bayangkan", "clack", 0.35);
    A("b5_2", "GLM hanya", "pop", 0.35); A("b6_6", "Apa yang salah", "riser", 0.3); A("b6_7", "", "pop", 0.35);
    A("b6_9", "", "riser", 0.3); A("b6_10", "Hitam polos", "clack", 0.45); A("b6_13", "Jangan percaya", "shimmer", 0.35); A("b10_1", "Bisa, tetapi", "pop", 0.4);
    A("b7_1", "kartun lucu", "pop", 0.35); A("b7_6", "kucing oranye", "shimmer", 0.35); A("b7_7", "Hasilnya hampir", "pop", 0.4); A("b7_9", "Bagaimana dengan", "riser", 0.3);
    A("b7_10", "Hasilnya nol", "clack", 0.45); A("b8_2", "apakah ukuran", "riser", 0.3); A("b8_3", "nilai sempurna", "pop", 0.4); A("b8_5", "coba perhatikan", "riser", 0.3);
    A("b8_5", "justru menyusut", "clack", 0.4); A("b8_6", "kembali melaporkan", "clack", 0.4); A("b8_7", "nilai nol", "clack", 0.45);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
