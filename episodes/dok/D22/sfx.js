/* D22 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d22 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      out.push([+(c0 + 0.2).toFixed(3), "pop", 0.35]); out.push([+(c0 + 0.95).toFixed(3), "shimmer", 0.25]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "membukanya", "clack", 0.35); A("b0_3", "di balik layar", "riser", 0.3); A("b0_3", "token GitHub", "pop", 0.3); A("b0_3", "kunci cloud", "pop", 0.3); A("b0_3", "password yang", "pop", 0.3);
    A("b0_4", "tiga ratus", "riser", 0.3); A("b0_4", "tombol run", "clack", 0.45);
    A("b1_1", "AI Hulud", "shimmer", 0.35); A("b1_4", "Satu akun", "clack", 0.4); A("b1_5", "sesuatu yang baru", "pop", 0.35);
    A("b2_2", "TeamPCP", "clack", 0.4); A("b2_3", "Miasma", "pop", 0.35); A("b2_3", "Hades", "pop", 0.35); A("b2_4", "file yang dibaca", "shimmer", 0.35);
    A("b3_2", "SessionStart", "pop", 0.35); A("b3_3", "tidak pernah melihat", "riser", 0.3); A("b3_4", "tujuh megabyte", "clack", 0.4); A("b3_5", "empat alat", "clack", 0.45);
    A("b4_2", "menampilkan pertanyaan", "pop", 0.35); A("b4_3", "tidak muncul", "shimmer", 0.3); A("b4_5", "halo.txt langsung", "clack", 0.5);
    A("b4_7", "hook tetap berjalan.", "clack", 0.45); A("b4_7", "tidak muncul lagi.", "shimmer", 0.3); A("b4_8", "hanya melindungi kita sekali", "riser", 0.3);
    A("b5_2", "dikirim", "whoosh", 0.3); A("b5_3", "empat belas repo", "riser", 0.3); A("b5_5", "menghapus isi folder home.", "clack", 0.5);
    A("b6_1", "dua alat gratis.", "shimmer", 0.35); A("b6_4", "Label bahaya", "clack", 0.35); A("b6_5", "memberi peringatan", "pop", 0.4);
    for (let k = 0; k < 4; k++) A("b6_6", "Dengan alarm ini,", "pop", 0.28, 3.5 + k * 0.4);
    A("b7_1", "Pertama,", "clack", 0.4); A("b7_3", "perlakukan file", "pop", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
