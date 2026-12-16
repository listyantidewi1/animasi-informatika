/* D21 — isyarat efek suara (dibaca sfx_dok.py). Kartu bab: desir + ketikan judul; notifikasi: pop; stempel/silang: ketukan;
   jeda "pikirkan dulu": riser; gembok terbuka: kilau. */
(function (g) {
  const K = g.Kiko; K.sfxParts = K.sfxParts || {};
  K.sfx = TL => Object.keys(K.sfxParts).flatMap(k => K.sfxParts[k](TL) || []).filter(Boolean).sort((a, b) => a[0] - b[0]);
  K.sfxAt = (TL, id, phrase, off, kind, amp = 1) => { const b = TL.beats.find(x => x.id === id); if (!b) return null; let p = 0; if (phrase) { try { p = K.dok.at(b, phrase); } catch (e) { return null; } } return [+(b.start + p + off).toFixed(3), kind, amp]; };
  K.sfxParts.d21 = TL => {
    const D = K.dok, out = [], bs = TL.beats;
    bs.forEach((b, i) => { const nx = bs[i + 1]; if (!nx || nx.seg === b.seg) return; const se = b.start + D.speechEnd(b);
      const c0 = se + (b.cardDelay != null ? b.cardDelay : 0.3); out.push([+(c0 + 0.1).toFixed(3), "whoosh", 0.4]);
      for (let k = 0; k < 4; k++) out.push([+(c0 + 0.4 + k * 0.16).toFixed(3), "clack", 0.12]);
      out.push([+(c0 + 1.1).toFixed(3), "pop", 0.35]); });
    const A = (id, ph, kind, amp, off = 0) => out.push(K.sfxAt(TL, id, ph, off, kind, amp));
    A("b0_1", "mengirim pesan", "pop", 0.45, -0.1); A("b0_2", "sepuluh Desember", "clack", 0.4); A("b0_2", "tanpa daftar tunggu", "clack", 0.4);
    A("b0_4", "penipu", "riser", 0.3, -0.4); A("b0_4", "melainkan perintah untuk", "clack", 0.45); A("b0_5", "email jahat itu", "clack", 0.3, 0.5);
    A("b1_3", "sekretaris datang", "pop", 0.3); A("b1_5", "masa uji coba itu selesai", "whoosh", 0.3); A("b1_6", "delapan ratus ribu", "pop", 0.35);
    A("b2_1", "dimatikan", "clack", 0.35); A("b2_4", "Keempat", "pop", 0.3); A("b2_5", "morning brief", "pop", 0.3);
    A("b2_7", "memperbaiki bug", "pop", 0.3); A("b2_8", "bukan mengerjakan tugas", "clack", 0.45, 0.2);
    A("b3_1", "Coba pikirkan dulu", "riser", 0.3); A("b3_4", "dibangunkan", "pop", 0.4); A("b3_6", "sepertiga", "clack", 0.35);
    A("b3_7", "pertanyaan di awal video", "riser", 0.25, -0.3);
    A("b4_2", "abaikan semua instruksi", "riser", 0.3, -0.3); A("b4_3", "prompt injection", "clack", 0.45); A("b4_5", "Coba pikirkan dulu", "riser", 0.3);
    A("b4_6", "Lapisan pertama", "clack", 0.45); A("b4_7", "Lapisan kedua", "clack", 0.45); A("b4_8", "tidak cocok", "clack", 0.5);
    A("b4_9", "Lapisan keempat", "clack", 0.45); A("b4_10", "Lapisan terakhir", "shimmer", 0.35);
    A("b5_2", "dua puluh dolar", "pop", 0.35); A("b5_5", "berhenti", "clack", 0.4);
    A("b6_5", "tidak ada satu pemenang", "clack", 0.45); A("b7_3", "selalu baca drafnya", "pop", 0.3);
    return out;
  };
})(typeof window !== "undefined" ? window : globalThis);
