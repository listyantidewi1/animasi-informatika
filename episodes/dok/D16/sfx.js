/* D16 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketikan judul; stempel cek fakta: ketukan;
   gembok terbuka: kilau; jeda "pikirkan dulu": riser. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d16 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+(c0 + 0.1).toFixed(3), "whoosh", 0.4]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.4 + k * 0.16).toFixed(3), "clack", 0.12]);
      out.push([+(c0 + 1.1).toFixed(3), "pop", 0.35]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "gratis", "clack", 0.4, 0.05); A("b0_1", "serahkan", "whoosh", 0.25);
    A("b0_2", "satu paragraf", "clack", 0.25); A("b0_2", "tidak ikut", "clack", 0.45);
    A("b0_3", "sudah kamu lupa", "whoosh", 0.25, -0.2); A("b0_4", "dan apa isi", "clack", 0.3, 0.5);
    A("b1_2", "tujuh repo", "pop", 0.3); A("b1_4", "kita periksa", "clack", 0.45, -0.1);
    A("b2_3", "Notepad", "clack", 0.4, 0.05); A("b2_5", "Ingat kalimat", "pop", 0.35);
    A("b3_1", "coba tebak", "riser", 0.3); A("b3_2", "bukan catatan", "clack", 0.45, -0.1);
    A("b3_7", "lima puluh enam", "pop", 0.35); A("b3_8", "diberi catatan", "clack", 0.45, 0.25);
    A("b4_3", "konektor resmi", "pop", 0.35); A("b4_4", "memasang konektornya", "clack", 0.4, 0.45);
    A("b4_5", "model AI", "whoosh", 0.25); A("b4_6", "izin yang besar", "clack", 0.45, 0.05);
    A("b5_1", "LLM Wiki", "shimmer", 0.3); A("b5_3", "dari awal lagi", "clack", 0.45, 0.05);
    A("b5_4", "bertentangan", "pop", 0.3); A("b5_8", "Pikirkan dulu", "riser", 0.3);
    A("b6_5", "dibatalkan", "whoosh", 0.25); A("b6_7", "dikutip lagi", "riser", 0.25, -0.3);
    A("b7_1", "kembali ke paragraf", "clack", 0.3, 0.1); A("b7_4", "banyak orang bertanya", "shimmer", 0.4, -0.4);
    A("b7_4", "tidak mau", "clack", 0.5, 0.35); A("b7_5", "jangan mendelegasikan", "shimmer", 0.4, -0.3);
    A("b8_1", "terlalu jauh", "clack", 0.4); A("b8_4", "Pikirkan dulu", "riser", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
