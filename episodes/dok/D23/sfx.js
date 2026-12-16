/* D23 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketukan; sisanya pada kata kunci. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } if (p == null || isNaN(p)) return null; } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d23 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+c0.toFixed(3), "whoosh", 0.45]);
      out.push([+(c0 + 0.2).toFixed(3), "pop", 0.35]); out.push([+(c0 + 0.95).toFixed(3), "shimmer", 0.25]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "Sepuluh", "clack", 0.4); A("b0_2", "Empat ribu", "riser", 0.3); A("b0_3", "itu benar.", "clack", 0.5); A("b0_4", "Tiga model", "pop", 0.35); A("b0_4", "tiga dolar", "shimmer", 0.35);
    A("b0_5", "lantai kosong", "clack", 0.4);
    A("b1_3", "dua tahun", "pop", 0.35); A("b1_4", "beberapa bulan kemudian", "riser", 0.3); A("b1_6", "itu benar", "clack", 0.45); A("b1_8", "memecah GTA", "whoosh", 0.35);
    A("b2_3", "Kalau setiap ranting", "shimmer", 0.35); A("b2_8", "orisinal", "clack", 0.5);
    A("b3_4", "npm run cek", "clack", 0.35); A("b3_5", "Begitu modalnya habis", "clack", 0.4);
    A("b4_2", "empat menit", "pop", 0.35); A("b4_4", "kesepuluh fitur", "shimmer", 0.35); A("b4_6", "ditolak", "clack", 0.45); A("b4_6", "modalnya habis", "whoosh", 0.35); A("b4_7", "Ini hasil", "riser", 0.3);
    A("b5_2", "tanpa error", "pop", 0.35); A("b5_5", "berhenti sendiri", "shimmer", 0.35); A("b5_6", "Ini hasil", "riser", 0.3); A("b5_8", "tertangkap polisi", "clack", 0.45);
    A("b6_1", "gagal", "clack", 0.45); A("b6_5", "modalnya habis", "clack", 0.5); A("b6_7", "empat puluh delapan sen", "pop", 0.4); A("b6_8", "Ini hasil", "riser", 0.3); A("b6_9", "lantai abu-abu", "clack", 0.45);
    A("b7_5", "seribu kali", "riser", 0.35); A("b7_8", "paling sulit", "clack", 0.4);
    A("b8_2", "menyambungkan", "shimmer", 0.35); A("b8_2a", "sebelas koma enam", "clack", 0.45); A("b8_2c", "waktu habis, misi gagal", "clack", 0.45);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
