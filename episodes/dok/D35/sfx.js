/* D35 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + pop + ketukan; terminal: klik ketik per perintah; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d35 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]); out.push([+(c0 + 0.25).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.0).toFixed(3), "clack", 0.28]); });
    const dat = K.d35data || {};
    bs.forEach(b => { const d = dat[b.id]; if (!d) return; (d.items || []).forEach(it => { if (it.cmd != null) out.push([+(b.start + it.at + it.dur + 0.1).toFixed(3), "clack", 0.22]); }); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "memasangnya", "whoosh", 0.3); A("b0_2", "workspace", "pop", 0.4); A("b0_3", "sepuluh ribu", "clack", 0.55); A("b0_4", "satu detik", "riser", 0.3);
    A("b1_4", "orang asing", "clack", 0.45); A("b1_6", "Ingat", "pop", 0.3);
    A("b2_2", "tiga ribu", "pop", 0.35); A("b2_2", "enam ribu", "pop", 0.35); A("b2_4", "dua puluh sembilan persen", "clack", 0.5); A("b2_5", "seratus enam puluh tiga", "clack", 0.45); A("b2_6", "menghapus", "whoosh", 0.3); A("b2_6", "enam belas", "clack", 0.4);
    A("b3_4", "menimpa", "shimmer", 0.3); A("b3_4", "selalu mencetak", "pop", 0.35); A("b3_6", "dxgibudget.exe", "clack", 0.45); A("b3_7", "EtherHiding", "pop", 0.35);
    A("b4_3", "tidak dipindai", "clack", 0.5); A("b4_4", "lima skill", "pop", 0.3); A("b4_4", "Socket", "pop", 0.3); A("b4_4", "Snyk", "pop", 0.35); A("b4_5", "dua jam", "clack", 0.45); A("b4_7", "foto", "shimmer", 0.3);
    A("b5_10", "Padahal", "riser", 0.3); A("b5_11", "berubah", "clack", 0.5); A("b7_2", "sudah berjalan", "clack", 0.5); A("b7_3", "Pagar", "whoosh", 0.3); A("b8_5", "Skill adalah kode", "pop", 0.4);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
