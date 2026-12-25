/* D33 — isyarat efek suara (dibaca sfx_dok.py): kartu bab (desir + ketuk + kilau), ketukan pelan setiap Enter di terminal,
   dan aksen pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d33 = TL => {
    const D = K.dok, out = [], bs = TL.beats, data = K.d33data || {};
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      out.push([+(c0 + 0.2).toFixed(3), "pop", 0.35]); out.push([+(c0 + 0.95).toFixed(3), "shimmer", 0.25]); });
    bs.forEach(b => { const d = data[b.id]; if (!d || !d.items) return; d.items.forEach(it => { if (it.cmd != null && it.cmd.length) out.push([+(b.start + it.at + it.dur + 0.05).toFixed(3), "clack", 0.14]); }); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "password gudang", "pop", 0.3); A("b0_2", "menekan Enter", "boom", 0.4, 0.3); A("b0_3", "membayar tebusan", "pop", 0.3); A("b0_3", "kehilangan semua", "clack", 0.4);
    A("b0_4", "kita menyerangnya", "riser", 0.3); A("b0_5", "memasang backup", "pop", 0.3); A("b0_5", "menguji sendiri", "pop", 0.3);
    A("b1_3", "boleh mengirim", "pop", 0.3); A("b1_3", "tidak boleh menghapus", "clack", 0.45); A("b1_4", "artinya gudang", "shimmer", 0.3);
    A("b2_2", "Kalau hasilnya OK", "pop", 0.3); A("b2_12", "sudah berjalan", "shimmer", 0.3); A("b3_8", "sama persis", "shimmer", 0.35);
    A("b4_4", "memang ada", "pop", 0.3); A("b5_7", "unable to open cache", "clack", 0.35); A("b5_9", "no errors were found", "shimmer", 0.3);
    A("b6_7", "dua snapshot dihapus", "pop", 0.3);
    A("b7_1", "berpura-pura", "riser", 0.35); A("b7_4", "empat nol tiga", "boom", 0.5); A("b7_5", "keempat snapshot", "shimmer", 0.35);
    A("b7_6", "tetap menjawab", "clack", 0.45); A("b7_7", "empat nol satu", "clack", 0.45); A("b7_9", "sudah terkunci", "boom", 0.35);
    A("b7_13", "sudah bisa dibaca", "shimmer", 0.3); A("b7_14", "Ketiga pesanan kembali", "shimmer", 0.35); A("b7_15", "adalah tidak", "boom", 0.5);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
