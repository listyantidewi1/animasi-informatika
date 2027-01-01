/* D40 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir halaman + pop + ketukan cap; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d40 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.4]);
      out.push([+(c0 + 0.4).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.1).toFixed(3), "clack", 0.3]); });
    const A = (id, ph, kind, amp, off = 0) => { const v = K.sfxAt(TL, id, ph, off, kind, amp); if (v && !isNaN(v[0])) out.push(v); };
    A("b0_1", "enam belas", "riser", 0.28); A("b0_2", "Sorry", "clack", 0.4); A("b0_3", "Gemini", "whoosh", 0.3); A("b0_4", "kebobolan", "clack", 0.4); A("b0_5", "pintu", "riser", 0.25); A("b0_6", "legal", "pop", 0.3);
    A("b1_1", "tiga belas", "pop", 0.35); A("b1_2", "mengunci file", "clack", 0.4); A("b1_3", "memutus koneksi", "whoosh", 0.3); A("b1_4", "titik sorry", "clack", 0.4); A("b1_6", "dinyatakan pulih", "shimmer", 0.3); A("b1_8", "Bagaimana caranya", "riser", 0.28);
    A("b2_3", "sembilan koma delapan", "riser", 0.3); A("b2_4", "tidak memerlukan kata sandi", "clack", 0.4); A("b2_5", "delapan Desember", "pop", 0.3); A("b2_6", "seribu", "riser", 0.28); A("b2_7", "diketuk", "clack", 0.35);
    A("b3_1", "Alphabet", "pop", 0.35); A("b3_4", "menyalin kode", "whoosh", 0.3); A("b3_6", "bobot", "riser", 0.28); A("b3_7", "restoran", "pop", 0.3); A("b3_10", "Kali ini berbeda", "clack", 0.4);
    A("b4_1", "berdampingan", "whoosh", 0.3); A("b4_5", "tiga ribu persen", "riser", 0.3); A("b4_7", "staging", "pop", 0.3); A("b4_8", "yaitu bahwa", "shimmer", 0.3);
    A("b5_3", "tidak pernah lelah", "whoosh", 0.3); A("b5_4", "sehari", "clack", 0.4); A("b5_6", "Kabar baiknya", "shimmer", 0.3);
    A("b6_2", "melanggar hukum", "clack", 0.35); A("b6_3", "certificate transparency", "pop", 0.3); A("b6_5", "cek_server_lupa", "pop", 0.3); A("b6_7", "dua server", "clack", 0.4); A("b6_8", "dimatikan", "pop", 0.3); A("b6_9", "VPN", "clack", 0.3);
    A("b7_3", "Jangan pernah", "clack", 0.4); A("b7_4", "enam belas Januari", "pop", 0.3); A("b7_6", "sudah lupa", "shimmer", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
