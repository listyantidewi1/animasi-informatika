/* D38 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + pop + ketukan; terminal: klik ketik per perintah;
   stempel audit: ketukan keras; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d38 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const c0 = b.start + D.speechEnd(b) + (b.cardDelay != null ? b.cardDelay : 0.3);
      out.push([+c0.toFixed(3), "whoosh", 0.4]); out.push([+(c0 + 0.25).toFixed(3), "pop", 0.3]); out.push([+(c0 + 1.0).toFixed(3), "clack", 0.28]); });
    const dat = K.d38data || {};
    bs.forEach(b => { const d = dat[b.id]; if (!d) return; (d.items || []).forEach(it => { if (it.cmd != null) out.push([+(b.start + it.at + it.dur + 0.1).toFixed(3), "clack", 0.22]); }); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    // stempel (waktu sama dengan adegan)
    A("b0_4", "uji saja", "clack", 0.6, 0.15); A("b3_4", "lolos", "clack", 0.6, 0.15); A("b4_4", "lolos", "clack", 0.6, 0.15); A("b5_6", "lolos", "clack", 0.6, 0.15);
    A("b6_4", "kedua test gagal", "clack", 0.7, 0.15); A("b7_6", "lima dari lima", "clack", 0.6, 0.15); A("b8_3", "tidak bisa dinilai", "clack", 0.5, 0.15);
    A("b9_1", "tiga lolos", "clack", 0.45, 0.15); A("b9_1", "satu gagal", "clack", 0.5, 0.15); A("b9_1", "satu tidak bisa", "clack", 0.45, 0.15);
    A("b0_1", "delapan menit", "pop", 0.35); A("b0_2", "siap dipakai", "riser", 0.3); A("b0_3", "lima kesalahan", "whoosh", 0.3); A("b0_4", "Berapa", "pop", 0.35);
    A("b1_4", "Tidak ada satu kata", "pop", 0.4); A("b1_5", "tanpa kami suruh", "shimmer", 0.3);
    A("b3_1", "ganti angka", "whoosh", 0.3); A("b4_1", "untuk setiap tagihan", "riser", 0.3); A("b4_6", "langsung gagal", "clack", 0.5);
    A("b5_2", "user_id", "whoosh", 0.3); A("b6_1", "minimal satu kali", "pop", 0.35); A("b6_6", "dua email", "clack", 0.55);
    A("b7_5", "hanya ada satu email", "shimmer", 0.35); A("b7_7", "Kemungkinannya kecil", "pop", 0.3); A("b9_3", "apa yang terjadi", "riser", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
