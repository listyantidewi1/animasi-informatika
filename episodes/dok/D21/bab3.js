/* D21 bab 3 — kapan boleh mengganggu: 100 amplop + jeda pikirkan dulu, penggeser terlalu sering/terlalu jarang, kutipan Anthropic,
   penguji dibangunkan 05.12, tugas berdebu, sepertiga lebih jarang + menunggu jeda, aturan tetap (amplop merah muncul lagi). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b3_1 = function (ctx, b, l, t) {
    const tKap = L.at(b, "kapan ia boleh"), tPik = L.at(b, "Coba pikirkan dulu"), tSer = L.at(b, "seratus email"), tBer = L.at(b, "berhenti bekerja");
    L.latar(ctx, t);
    const n = Math.round(100 * ramp(l, tSer - 0.4, 1.4));
    for (let i = 0; i < n; i++) { const c = i % 20, r = Math.floor(i / 20); M.amplop(ctx, 210 + c * 79, 380 + r * 92, 64, { jahat: false, a: 0.85, rot: Math.sin(i * 1.7) * 0.08 }); }
    if (n > 0) L.t(ctx, n + " email", 960, 900 - 10, 48, { weight: 800, color: C.ink, align: "center" });
    if (l < tSer - 0.3) L.judul(ctx, "Kapan boleh mengganggu?", l, tKap - 0.2, { y: 520, size: 72 });
    L.pikir(ctx, l, tPik - 0.2, { y: 250, detik: 3.2, mulai: Math.max(0.5, D.speechEnd(b) - tPik + 0.2) });
    if (l > tBer) { const u = ramp(l, tBer, 0.5); L.t(ctx, "berapa yang penting?", 960, 340, 44, { weight: 800, color: C.ye, align: "center", a: u }); }
  };

  S.b3_2 = function (ctx, b, l, t) {
    const tSer = L.at(b, "terlalu sering"), tKes = L.at(b, "kesal"), tJar = L.at(b, "terlalu jarang"), tLew = L.at(b, "terlewat");
    L.latar(ctx, t);
    const pos = l < tJar - 0.3 ? lerp(0.5, 0.06, eio(ramp(l, tSer - 0.3, 0.8))) : lerp(0.06, 0.94, eio(ramp(l, tJar - 0.3, 1.0)));
    // penggeser
    ctx.fillStyle = C.p3; L.rr(ctx, 260, 760, 1400, 24, 12); ctx.fill(); const gx = lerp(260, 1660, pos); ctx.fillStyle = C.or; ctx.beginPath(); ctx.arc(gx, 772, 34, 0, Math.PI * 2); ctx.fill();
    L.t(ctx, "terlalu sering", 260, 850, 40, { weight: 800, color: C.re }); L.t(ctx, "terlalu jarang", 1660, 850, 40, { weight: 800, color: C.bl, align: "right" });
    // kiri: banjir notifikasi
    const pk = L.pop(l, tSer - 0.2); if (pk.a > 0) { L.panel(ctx, 160, 160, 760, 540, { title: "notifikasi tiap menit", col: C.re, a: pk.a, sp: pk.sp, act: l < tJar });
      ctx.save(); ctx.globalAlpha *= pk.a; M.tokoh(ctx, 700, 660, 340, C.ink2, { wajah: l > tKes ? "kesal" : "senang" });
      for (let i = 0; i < 5; i++) { const u = clamp((l - tSer) * 2 - i * 0.4); if (u <= 0) continue; ctx.fillStyle = "rgba(255,252,240,0.92)"; L.rr(ctx, 200, 260 + i * 80, 340, 64, 14); ctx.fill(); ctx.fillStyle = C.or; ctx.fillRect(216, 280 + i * 80, 24, 24); ctx.fillStyle = "#9F9D96"; ctx.fillRect(254, 284 + i * 80, 240, 14); }
      if (l > tKes) L.t(ctx, "matikan!", 700, 300, 52, { weight: 800, color: C.re, align: "center", a: ramp(l, tKes, 0.4) }); ctx.restore(); }
    // kanan: email penting tenggelam
    const pj = L.pop(l, tJar - 0.2); if (pj.a > 0) { L.panel(ctx, 1000, 160, 760, 540, { title: "notifikasi tiap minggu", col: C.bl, a: pj.a, sp: pj.sp, act: true });
      ctx.save(); ctx.globalAlpha *= pj.a; for (let i = 0; i < 12; i++) M.amplop(ctx, 1080 + (i % 6) * 110, 320 + Math.floor(i / 6) * 90, 80, { a: 0.6 });
      const sink = ramp(l, tLew - 0.5, 1.2); M.amplop(ctx, 1380, lerp(500, 640, sink), 150, { col: C.ye, glow: true, a: 1 - sink * 0.6 });
      L.t(ctx, "dari dosen", 1380, lerp(600, 690, sink) + 74, 34, { weight: 800, color: C.ye, align: "center", a: 1 - sink * 0.6 }); ctx.restore(); }
  };

  S.b3_3 = function (ctx, b, l, t) {
    const tMen = L.at(b, "mengakui"), tSal = L.at(b, "salah membaca"), tMen2 = L.at(b, "seberapa mendesak");
    L.latar(ctx, t);
    const p = L.pop(l, tMen - 0.3);
    L.kutip(ctx, 260, 230, 1400, "might misread a thread or miscalibrate what's urgent", "bisa salah membaca percakapan atau salah menilai seberapa mendesak sesuatu", "Anthropic, 21 Okt 2026", { a: p.a, sp: p.sp, size: 60 });
    if (l > tSal) L.stempel(ctx, "MASIH BISA SALAH", 1500, 780, C.ye, clamp((l - tSal) / 0.4), { size: 40 });
    L.sumber(ctx, "CNBC, 21 Okt 2026", ramp(l, tMen, 0.5));
  };

  S.b3_4 = function (ctx, b, l, t) {
    const tPen = L.at(b, "penguji awal"), tBan = L.at(b, "dibangunkan"), tTan = L.at(b, "tanggal yang disebut"), tRen = L.at(b, "hanyalah rencana");
    L.latar(ctx, t);
    // kamar gelap
    const p = L.pop(l, 0.1); L.panel(ctx, 110, 160, 900, 690, { title: "kamar, pagi buta", col: C.bl, a: p.a, sp: p.sp, isi: "#0D0F14" });
    ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = "#1B2230"; ctx.fillRect(150, 640, 520, 150); ctx.fillStyle = C.paper2; L.rr(ctx, 170, 600, 160, 60, 20); ctx.fill();
    ctx.fillStyle = "#26314A"; L.rr(ctx, 300, 610, 360, 90, 30); ctx.fill();
    L.t(ctx, "05.12", 860, 330, 96, { weight: 800, color: C.re, align: "center" });
    if (l > tBan - 0.1) { const g2 = l - tBan + 0.1; M.hp(ctx, 720, 520, 190, 300, t, { getar: g2 % 1.2, jam: false, layar: (c, x, y, w, h) => { c.fillStyle = C.re; c.fillRect(x + 8, y + h * 0.35, w - 16, h * 0.3); L.t(c, "!", x + w / 2, y + h * 0.58, 70, { weight: 800, color: C.paper, align: "center" }); } });
      L.pil(ctx, "TENGGAT HARI INI!", 560, 470, 40, C.re, { isi: true, align: "center" }); }
    ctx.restore();
    const pe = L.pop(l, tTan - 0.2); if (pe.a > 0) { L.panel(ctx, 1070, 260, 740, 400, { num: "@", title: "isi email", col: C.ye, a: pe.a, sp: pe.sp });
      ctx.save(); ctx.globalAlpha *= pe.a; L.t(ctx, "Artikelnya", 1110, 430, 52, { weight: 700, color: C.ink, sans: true }); const w = L.t(ctx, "rencananya", 1110, 510, 52, { weight: 800, color: C.ye, sans: true });
      L.t(ctx, " terbit Jumat.", 1110 + w, 510, 52, { weight: 700, color: C.ink, sans: true });
      if (l > tRen) { ctx.strokeStyle = C.ye; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1110, 530); ctx.lineTo(1110 + w * ramp(l, tRen, 0.5), 530); ctx.stroke(); L.t(ctx, "rencana, bukan tenggat", 1440, 620, 40, { weight: 800, color: C.ye, align: "center", a: ramp(l, tRen, 0.5) }); }
      ctx.restore(); }
  };

  S.b3_5 = function (ctx, b, l, t) {
    const tPan = L.at(b, "pandai mencatat"), tTid = L.at(b, "tidak mengajaknya"), tSel = L.at(b, "menyelesaikan");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); L.panel(ctx, 360, 180, 1200, 640, { num: "T", title: "Tasks", col: C.cy, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a;
    const dust = ramp(l, tTid - 0.3, 2.5);
    ["Kirim revisi proposal", "Jawab pertanyaan klien", "Atur ulang jadwal rapat"].forEach((s, i) => { const u = ramp(l, tPan - 0.2 + i * 0.3, 0.4); if (u <= 0) return; const y = 300 + i * 150;
      ctx.globalAlpha = p.a * u; ctx.fillStyle = C.p3; L.rr(ctx, 420, y, 1080, 120, 8); ctx.fill(); M.centang(ctx, 470, y + 60, 40, C.gr, 1); L.t(ctx, s, 520, y + 74, 44, { weight: 700, color: C.ink, sans: true });
      if (dust > 0) { const r = D.rng(30 + i); ctx.fillStyle = D.hexA(C.ink3, 0.55 * dust); for (let k = 0; k < 70 * dust; k++) ctx.fillRect(420 + r() * 1080, y + r() * 120, 4, 4);
        L.pil(ctx, "belum ditindaklanjuti", 1480, y + 72, 28, C.ye, { align: "right", a: dust }); } });
    ctx.restore();
    if (l > tSel) L.stempel(ctx, "TERCATAT,\nTAPI TERLUPA", 960, 860, C.ye, clamp((l - tSel) / 0.4), { size: 36 });
  };

  S.b3_6 = function (ctx, b, l, t) {
    const tDiu = L.at(b, "versi barunya diubah"), tSep = L.at(b, "sepertiga"), tMen = L.at(b, "menunggu sampai"), tNot = L.at(b, "mengirim notifikasi");
    L.latar(ctx, t);
    const p = L.pop(l, tDiu - 0.3); L.panel(ctx, 110, 170, 820, 680, { num: "1/3", title: "lebih jarang bertanya", col: C.gr, a: p.a, sp: p.sp });
    ctx.save(); ctx.globalAlpha *= p.a; const sh = eio(ramp(l, tSep - 0.2, 1.0));
    [["versi preview", 1, C.ink3], ["versi baru", lerp(1, 0.67, sh), C.gr]].forEach(([s, v, col], i) => { const x = 220 + i * 340; const hh = 420 * v; ctx.fillStyle = col; ctx.fillRect(x, 760 - hh, 220, hh);
      L.t(ctx, s, x + 110, 820, 34, { weight: 700, color: C.ink2, align: "center" }); }); ctx.restore();
    const pq = L.pop(l, tMen - 0.3); if (pq.a > 0) { L.panel(ctx, 990, 170, 820, 680, { title: "menunggu jeda", col: C.cy, a: pq.a, sp: pq.sp });
      ctx.save(); ctx.globalAlpha *= pq.a; const busy = l < tNot - 0.3;
      for (let i = 0; i < 4; i++) { const u = busy ? 1 : 1 - ramp(l, tNot - 0.3, 0.6); if (u <= 0) continue; ctx.globalAlpha = pq.a * u; ctx.fillStyle = i % 2 ? D.hexA(C.cy, 0.4) : C.p3; L.rr(ctx, 1030 + (i % 2) * 260, 280 + i * 90 + Math.sin(t * 6 + i) * 4, 460, 70, 16); ctx.fill(); }
      ctx.globalAlpha = pq.a * (1 - ramp(l, tNot - 0.1, 0.3)); L.t(ctx, busy ? "obrolan ramai..." : "sepi", 1400, 700, 44, { weight: 800, color: busy ? C.ink3 : C.cy, align: "center" });
      if (l > tNot) M.notif(ctx, 1040, 560 - 0, 720, "Claude", "Ada satu hal yang perlu kamu putuskan.", { a: ramp(l, tNot, 0.4), size: 32 });
      ctx.restore(); }
    M.sisip(ctx, l, tSep + 1.0, tMen - 0.4, (a, sp) => {
      M.bukti(ctx, "web_jeda", 400, 160, 1120, { a, sp, url: "claude.com/resources/articles/claude-duet-waitlist-lifted", src: [0, 0, 1536, 600],
        sorot: [{ x: 780, y: 352, w: 552, h: 56, u: ramp(l, tSep + 1.3, 0.5) }, { x: 56, y: 416, w: 1304, h: 56, u: ramp(l, tSep + 1.8, 0.6) }] });
      M.terjemah(ctx, "Kini Duet bertanya sekitar sepertiga lebih jarang sebelum mengerjakan urusan email, kalender, dan dokumen.", 400, 640, 1120, a);
      L.sumber(ctx, "Pengumuman resmi Anthropic, claude.com, 10 Des 2026", a); });
  };

  S.b3_7 = function (ctx, b, l, t) {
    const tAtu = L.at(b, "aturan tetap"), tSla = L.at(b, "channel Slack"), tNam = L.at(b, "Namun"), tAwa = L.at(b, "awal video");
    L.latar(ctx, t);
    const p = L.pop(l, tAtu - 0.2); L.panel(ctx, 260, 230, 1000, 340, { num: "!", title: "aturan tetap", col: C.gr, a: p.a, sp: p.sp, act: true });
    ctx.save(); ctx.globalAlpha *= p.a; L.para(ctx, "Kirim pengumuman ke channel #tim tanpa bertanya.", 300, 380, 50, 900, { weight: 800, color: C.ink, sans: true });
    if (l > tSla) M.centang(ctx, 1180, 300, 60, C.gr, ramp(l, tSla, 0.5)); ctx.restore();
    if (l > tNam - 0.2) { const u = eio(ramp(l, tNam - 0.2, 1.2)); M.amplop(ctx, lerp(1900, 1520, u), lerp(860, 640, u), 220, { jahat: true, glow: true });
      if (l > tAwa - 0.3) { const q = L.pop(l, tAwa - 0.3); ctx.save(); ctx.globalAlpha *= q.a; L.t(ctx, "?", 1700, 520, 140, { weight: 800, color: C.re, align: "center" }); ctx.restore(); } }
  };

  M.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
