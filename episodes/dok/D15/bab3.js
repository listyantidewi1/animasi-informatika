/* D15 bab 3 — Mengapa bisnis software dulu seperti jalan tol: SaaS, harga per kursi, pelindung = malas pindah,
   ancaman 1 (29 kursi batal, Salesforce 9.000 -> 5.000), ancaman 2 (raksasa masuk pasar kecil, kotak hotel, kotak chat). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d15, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, TAU = Math.PI * 2;
  const S = {};

  function awan(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.p2; ctx.beginPath();
    ctx.arc(-80, 20, 60, 0, TAU); ctx.arc(0, -10, 85, 0, TAU); ctx.arc(90, 20, 60, 0, TAU); ctx.rect(-140, 20, 290, 60); ctx.fill(); ctx.restore(); }
  // kisi 30 kursi (6 x 5); mati = berapa kursi yang padam (dari belakang)
  function kursi30(ctx, x0, y0, s, nyala, mati, t, o = {}) { for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6), a = o.a == null ? 1 : o.a;
    const on = i < nyala && !(30 - i <= mati); L.kursi(ctx, x0 + c * s * 1.25, y0 + r * s * 1.25, s, on, { a: a * (30 - i <= mati ? 0.45 : 1) }); } }

  S.b3_1 = function (ctx, b, l, t) {
    const tBer = L.at(b, "berlangganan"), tSaa = L.at(b, "software as a service");
    L.latar(ctx, t);
    const p = L.pop(l, 0.2); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; awan(ctx, 960, 380, lerp(0.7, 1.2, p.sp));
      L.t(ctx, "software", 960, 420, 46, { weight: 800, color: C.g0, align: "center" }); ctx.restore(); }
    // tagihan bulanan berulang
    const ub = ramp(l, tBer - 0.3, 0.5); if (ub > 0) { ctx.save(); ctx.globalAlpha *= ub;
      for (let i = 0; i < 4; i++) { const ti = tBer + i * 0.5, a = clamp((l - ti) / 0.3); if (a <= 0) continue; const x = 420 + i * 360;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#F4F1EA"; ctx.fillRect(x - 130, 560, 260, 170); L.t(ctx, "TAGIHAN", x, 610, 28, { mono: true, weight: 800, color: "#222", align: "center" });
        L.t(ctx, ["Januari", "Februari", "Maret", "April"][i], x, 660, 30, { weight: 600, color: "#444", align: "center" }); L.t(ctx, "per bulan", x, 705, 26, { weight: 700, color: C.merah2, align: "center" }); ctx.restore(); }
      ctx.restore(); }
    const ps = L.pop(l, tSaa - 0.2); if (ps.a > 0) { ctx.save(); ctx.globalAlpha *= ps.a; L.t(ctx, "SaaS = Software as a Service", 960, 210, 64, { weight: 900, color: C.kuning, align: "center" }); ctx.restore(); }
  };

  S.b3_2 = function (ctx, b, l, t) {
    const tKur = L.at(b, "per kursi"), tLog = L.at(b, "login"), tFit = L.at(b, "tempat fitnes");
    L.latar(ctx, t);
    L.judul(ctx, "Harga dihitung per kursi", l, 0.1, { y: 210, size: 60 });
    const n = Math.floor(30 * eio(ramp(l, tLog - 0.3, 2.2)));
    kursi30(ctx, 230, 400, 78, n, 0, t, { a: ramp(l, tKur - 0.2, 0.5) });
    const pi = L.pop(l, tLog + 1.6); if (pi.a > 0) { ctx.save(); ctx.globalAlpha *= pi.a; L.panel(ctx, 1000, 300, 760, 260, { isi: C.g1 });
      L.t(ctx, "30 karyawan × US$100 / bulan", 1040, 380, 40, { mono: true, weight: 700, color: C.ink, fit: 690 });
      L.t(ctx, "= US$3.000 / bulan", 1040, 470, 56, { mono: true, weight: 800, color: C.kuning }); L.t(ctx, "contoh harga dari esai", 1040, 530, 26, { weight: 600, color: C.ink3 }); ctx.restore(); }
    const pf = L.pop(l, tFit - 0.2); if (pf.a > 0) { ctx.save(); ctx.globalAlpha *= pf.a; L.panel(ctx, 1000, 610, 760, 180, { isi: C.g2, aksen: C.biru });
      // dumbel
      ctx.fillStyle = C.p2; ctx.fillRect(1050, 690, 120, 14); ctx.fillRect(1040, 670, 20, 54); ctx.fillRect(1160, 670, 20, 54);
      L.t(ctx, "seperti tempat fitnes:", 1220, 690, 32, { weight: 700, color: C.ink2 }); L.t(ctx, "bayar per anggota", 1220, 740, 40, { weight: 800, color: C.ink }); ctx.restore(); }
  };

  S.b3_3 = function (ctx, b, l, t) {
    const tPel = L.at(b, "Pelindung utama"), tKod = L.at(b, "kode program"), tMal = L.at(b, "rasa malas"), tDat = L.at(b, "Data sudah"), tHaf = L.at(b, "hafal menunya"), tMel = L.at(b, "melelahkan");
    L.latar(ctx, t);
    // benteng + parit
    const cx = 620, cy = 560, up = ramp(l, 0.1, 0.6); ctx.save(); ctx.globalAlpha *= up;
    ctx.fillStyle = D.hexA(C.biru, 0.35); ctx.beginPath(); ctx.ellipse(cx, cy + 120, 430, 120, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = C.g4; ctx.fillRect(cx - 220, cy - 160, 440, 280); for (let i = 0; i < 6; i++) ctx.fillRect(cx - 220 + i * 80, cy - 200, 50, 40);
    ctx.fillStyle = C.g1; ctx.fillRect(cx - 50, cy + 20, 100, 100);
    L.t(ctx, "SOFTWARE", cx, cy - 50, 46, { weight: 900, color: C.p3, align: "center" }); ctx.restore();
    const pk = L.pop(l, tKod - 0.2); if (pk.a > 0) { ctx.save(); ctx.globalAlpha *= pk.a; L.label(ctx, "bukan kodenya", cx, 260, 36, C.p3); ctx.restore();
      const ux = clamp((l - tKod - 0.4) / 0.4); if (ux > 0) { ctx.strokeStyle = C.merah; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx - 170, 260); ctx.lineTo(cx - 170 + 320 * ux, 260); ctx.stroke(); } }
    const pm = L.pop(l, tMal - 0.1); if (pm.a > 0) { ctx.save(); ctx.globalAlpha *= pm.a; L.t(ctx, "PARIT = rasa malas pindah", cx, 790, 40, { weight: 800, color: C.biru, align: "center" }); ctx.restore(); }
    [["Data sudah tersimpan di sana", tDat], ["Karyawan sudah hafal menunya", tHaf], ["Pindah terasa melelahkan", tMel]].forEach(([s, ti], i) => { const p = L.pop(l, ti - 0.2); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.translate((1 - p.sp) * 60, 0); L.panel(ctx, 1150, 300 + i * 160, 640, 120, { isi: C.g1, aksen: C.biru });
      L.t(ctx, s, 1180, 378 + i * 160, 36, { weight: 700, color: C.ink, fit: 580 }); ctx.restore(); });
  };

  S.b3_4 = function (ctx, b, l, t) {
    const tAnc = L.at(b, "ancaman pertama"), tMan = L.at(b, "satu manajer"), tTig = L.at(b, "tiga puluh orang"), tTet = L.at(b, "tetap berlangganan"), tDua = L.at(b, "dua puluh sembilan");
    L.latar(ctx, t);
    L.judul(ctx, "Ancaman pertama", l, Math.max(0.1, tAnc - 0.3), { kecil: "MENURUT WILKINSON", y: 230, size: 60 });
    L.foto(ctx, "esai_kursi", 1100, 170, 700, { a: ramp(l, 0.3, 0.5), sumber: L.ESAI, sumberA: ramp(l, 0.3, 0.5), sorot: [{ x: 110, y: 560, w: 1950, h: 140, col: C.merah, a: ramp(l, tDua - 0.2, 0.4) }] });
    // 30 orang -> 1 manajer + 5 agen
    const ut = ramp(l, tTig - 0.6, 0.5); const nMati = Math.round(29 * eio(ramp(l, tDua - 0.1, 1.4)));
    kursi30(ctx, 220, 440, 80, 30, nMati, t, { a: ut });
    const pm = L.pop(l, tMan - 0.1); if (pm.a > 0) { ctx.save(); ctx.globalAlpha *= pm.a; L.panel(ctx, 1100, 470, 700, 330, { isi: C.g1 });
      L.orang(ctx, 1220, 740, 190, C.kuning); L.t(ctx, "1 manajer", 1220, 790, 28, { weight: 700, color: C.ink, align: "center" });
      for (let i = 0; i < 5; i++) { const p = L.pop(l, tMan + 0.6 + i * 0.15); L.agen(ctx, 1380 + (i % 3) * 140, 650 + Math.floor(i / 3) * 140, 105, t, { a: p.a }); }
      L.t(ctx, "5 agen AI", 1560, 520, 30, { weight: 700, color: C.ink2, align: "center" }); ctx.restore(); }
    const pt = L.pop(l, tTet - 0.1); if (pt.a > 0) L.label(ctx, "tetap berlangganan", 420, 305, 30, C.hijau, { a: pt.a });
    if (l > tDua) L.t(ctx, "−29 kursi", 860, 325, 56, { mono: true, weight: 800, color: C.merah, align: "center", a: ramp(l, tDua + 0.6, 0.4) });
  };

  S.b3_5 = function (ctx, b, l, t) {
    const tKha = L.at(b, "bukan khayalan"), tSem = L.at(b, "sembilan ribu"), tLim = L.at(b, "lima ribu"), tSep = L.at(b, "separuh");
    L.latar(ctx, t);
    L.judul(ctx, "Staf layanan pelanggan Salesforce", l, 0.2, { kecil: "2025 · MENURUT PIMPINANNYA", y: 230, size: 56 });
    const ub = ramp(l, tSem - 0.4, 0.4); if (ub > 0) { ctx.save(); ctx.globalAlpha *= ub;
      const H = 400, by = 740, h1 = H * eout(ramp(l, tSem - 0.3, 0.8)), h2 = H * 5 / 9 * eout(ramp(l, tLim - 0.3, 0.8));
      ctx.fillStyle = C.p2; ctx.fillRect(260, by - h1, 260, h1); L.t(ctx, "±9.000", 390, by - h1 - 20, 52, { mono: true, weight: 800, color: C.ink, align: "center" }); L.t(ctx, "sebelum", 390, by + 44, 32, { weight: 700, color: C.ink2, align: "center" });
      if (h2 > 1) { ctx.fillStyle = C.kuning; ctx.fillRect(620, by - h2, 260, h2); L.t(ctx, "±5.000", 750, by - h2 - 20, 52, { mono: true, weight: 800, color: C.kuning, align: "center" }); L.t(ctx, "sesudah", 750, by + 44, 32, { weight: 700, color: C.ink2, align: "center" }); }
      ctx.restore(); }
    // percakapan: separuh oleh agen
    const up = ramp(l, tSep - 0.8, 0.5); if (up > 0) { ctx.save(); ctx.globalAlpha *= up; const cx = 1400, cy = 540, r = 220, u = eout(ramp(l, tSep - 0.3, 1));
      ctx.fillStyle = C.g4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.fillStyle = C.biru; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * u); ctx.fill();
      L.agen(ctx, cx + 100, cy + 40, 100, t); L.orang(ctx, cx - 100, cy + 90, 130, C.p2);
      L.t(ctx, "± separuh percakapan", cx, cy + r + 60, 36, { weight: 800, color: C.biru, align: "center" }); L.t(ctx, "ditangani agen AI", cx, cy + r + 104, 32, { weight: 600, color: C.ink2, align: "center" }); ctx.restore(); }
    L.sumber(ctx, "pernyataan CEO Salesforce, September 2025", ramp(l, tSem - 0.4, 0.4));
  };

  S.b3_6 = function (ctx, b, l, t) {
    const tPer = L.at(b, "perusahaan kecil"), tRak = L.at(b, "raksasa"), tEng = L.at(b, "cukup engineer"), tKli = L.at(b, "klinik hewan"), tBin = L.at(b, "binatu.");
    L.latar(ctx, t);
    L.judul(ctx, "Ancaman kedua", l, 0.1, { kecil: "LEBIH HALUS", y: 230, size: 60 });
    // raksasa: gedung besar di kiri
    const pr = L.pop(l, tRak - 0.3); if (pr.a > 0) { ctx.save(); ctx.globalAlpha *= pr.a; L.gedung(ctx, 420, 800, 360, 460 * lerp(0.6, 1, pr.sp), C.p1);
      L.t(ctx, "RAKSASA TEKNOLOGI", 420, 300, 34, { weight: 900, color: C.ink, align: "center" }); ctx.restore(); }
    // engineer terbatas: antrean orang yang sibuk
    const pe = L.pop(l, tEng - 0.3); if (pe.a > 0) { ctx.save(); ctx.globalAlpha *= pe.a; for (let i = 0; i < 4; i++) L.orang(ctx, 300 + i * 80, 870, 90, C.p3);
      L.label(ctx, "engineer terbatas", 860, 600, 30, C.kuning, { rot: -0.05 }); ctx.restore(); }
    // pasar kecil di kanan, aman di seberang jurang
    [["Klinik hewan", tKli, C.hijau], ["Binatu", tBin, C.biru], ["Bengkel", tBin + 0.3, C.kuning], ["Toko bangunan", tBin + 0.5, C.p2]].forEach(([s, ti], i) => { const p = L.pop(l, (i ? ti : ti) - 0.2); if (p.a <= 0) return;
      ctx.save(); ctx.globalAlpha *= p.a; const x = 1180 + (i % 2) * 320, y = 380 + Math.floor(i / 2) * 230; L.panel(ctx, x, y, 280, 180, { isi: C.g1, aksen: [C.hijau, C.biru, C.kuning, C.p2][i] });
      L.t(ctx, s, x + 140, y + 110, 32, { weight: 800, color: C.ink, align: "center", fit: 250 }); L.t(ctx, "software kecil", x + 140, y + 150, 22, { weight: 600, color: C.ink3, align: "center" }); ctx.restore(); });
    const ua = ramp(l, tPer, 0.6); if (ua > 0 && l > tKli) L.t(ctx, "aman, karena terlalu kecil", 1460, 860, 34, { weight: 700, color: C.hijau, align: "center", a: ramp(l, tBin + 0.8, 0.5) });
  };

  // halaman pencarian generik
  function cari(ctx, x, y, w, h, mode, u, t) {
    ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x + 12, y + 14, w, h); ctx.fillStyle = "#FAFAF8"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#E9ECEF"; ctx.fillRect(x, y, w, 40); ctx.fillStyle = "#fff"; ctx.strokeStyle = "#BBB"; ctx.lineWidth = 2; ctx.fillRect(x + 30, y + 64, w - 60, 54); ctx.strokeRect(x + 30, y + 64, w - 60, 54);
    L.t(ctx, "hotel di Yogyakarta", x + 50, y + 101, 26, { weight: 500, color: "#333" });
    let yy = y + 150;
    if (mode === 2 && u > 0) { const hh = 220 * eout(u); ctx.fillStyle = "#EAF2FB"; ctx.fillRect(x + 30, yy, w - 60, hh); ctx.strokeStyle = C.biru; ctx.strokeRect(x + 30, yy, w - 60, hh);
      if (u > 0.6) { L.t(ctx, "Pesan hotel di sini", x + 50, yy + 40, 26, { weight: 800, color: "#1F4E79" }); for (let i = 0; i < 3; i++) { ctx.fillStyle = "#C9D8EA"; ctx.fillRect(x + 50 + i * ((w - 100) / 3), yy + 60, (w - 100) / 3 - 16, 90); }
        ctx.fillStyle = "#1F4E79"; ctx.fillRect(x + w - 220, yy + 164, 170, 40); L.t(ctx, "Pesan", x + w - 135, yy + 192, 22, { weight: 800, color: "#fff", align: "center" }); }
      yy += hh + 20; }
    for (let i = 0; i < 4 && yy < y + h - 40; i++) { ctx.fillStyle = "#1A4FB3"; ctx.fillRect(x + 30, yy, 260 + (i * 53) % 140, 14); ctx.fillStyle = "#888"; ctx.fillRect(x + 30, yy + 26, w - 160, 9); ctx.fillRect(x + 30, yy + 42, w - 260, 9); yy += 76; }
    ctx.restore(); }

  S.b3_7 = function (ctx, b, l, t) {
    const tMes = L.at(b, "mesin pencari"), tSit = L.at(b, "situs ulasan"), tSek = L.at(b, "Sekarang"), tKot = L.at(b, "kotak pemesanan");
    L.latar(ctx, t);
    const p1 = L.pop(l, tMes - 0.2); if (p1.a > 0) { ctx.save(); ctx.globalAlpha *= p1.a; L.t(ctx, "DULU", 520, 220, 40, { mono: true, weight: 800, color: C.ink2, align: "center", ls: 3 });
      cari(ctx, 160, 260, 720, 520, 1, 0, t);
      const ua = ramp(l, tSit - 0.3, 0.6); if (ua > 0) { ctx.strokeStyle = C.kuning; ctx.lineWidth = 6; ctx.strokeRect(186, 404, 320, 56); L.label(ctx, "→ situs ulasan hotel", 560, 840, 30, C.kuning, { a: ua }); }
      ctx.restore(); }
    const p2 = L.pop(l, tSek - 0.2); if (p2.a > 0) { ctx.save(); ctx.globalAlpha *= p2.a; L.t(ctx, "SEKARANG", 1400, 220, 40, { mono: true, weight: 800, color: C.kuning, align: "center", ls: 3 });
      cari(ctx, 1040, 260, 720, 520, 2, ramp(l, tKot - 0.2, 0.9), t); ctx.restore(); }
  };

  S.b3_8 = function (ctx, b, l, t) {
    const tHil = L.at(b, "batas itu hilang"), tJam = L.at(b, "beberapa jam"), tPas = L.at(b, "memilih pasar"), tKet = L.at(b, "mengetik"), tDib = L.at(b, "dibuat di sana");
    L.latar(ctx, t);
    const f1 = 1 - ramp(l, tKet - 0.6, 0.5);
    if (f1 > 0) { ctx.save(); ctx.globalAlpha *= f1;
      // jurang di antara raksasa dan pasar kecil menutup
      const uh = eio(ramp(l, tHil - 0.2, 1.2)); L.gedung(ctx, 420, 760, 300, 380, C.p1); L.t(ctx, "LAB AI", 420, 340, 40, { weight: 900, color: C.ink, align: "center" });
      for (let i = 0; i < 6; i++) { const x = lerp(1500, 760 + (i % 3) * 120, uh) + (i % 3) * 100 * (1 - uh), y = 520 + Math.floor(i / 3) * 140; ctx.fillStyle = [C.hijau, C.biru, C.kuning][i % 3]; ctx.fillRect(x, y, 100, 100); }
      const pj = L.pop(l, tJam - 0.2); if (pj.a > 0) L.label(ctx, "membuat aplikasi = beberapa jam komputasi", 1200, 300, 32, C.p3, { a: pj.a });
      const pp = L.pop(l, tPas - 0.2); if (pp.a > 0) L.t(ctx, "tidak perlu memilih pasar", 1200, 820, 44, { weight: 800, color: C.kuning, align: "center", a: pp.a });
      ctx.restore(); }
    const f2 = ramp(l, tKet - 0.5, 0.5); if (f2 > 0) { ctx.save(); ctx.globalAlpha *= f2;
      L.foto(ctx, "esai_prompt", 160, 170, 900, { sumber: L.ESAI, sumberA: f2 });
      // kotak chat generik
      const x = 260, y = 380, w = 1400, h = 440; L.panel(ctx, x, y, w, h, { isi: C.g1 });
      const s = "Buatkan aplikasi kasir untuk binatu saya, lengkap dengan laporan bulanan.", n = Math.floor(s.length * clamp((l - tKet) / 2.2));
      ctx.fillStyle = C.g3; ctx.fillRect(x + 30, y + h - 100, w - 60, 70); L.t(ctx, s.slice(0, n) + (Math.sin(t * 8) > 0 ? "|" : ""), x + 54, y + h - 54, 30, { weight: 500, color: C.ink, fit: w - 120 });
      const ua = ramp(l, tDib - 0.2, 1); if (ua > 0) { L.jendela(ctx, x + 60, y + 30, 520 * eout(ua) + 40, 280 * eout(ua) + 20, "kasir-binatu", "tata", t, { a: ua });
        for (let i = 0; i < 3; i++) { const p = L.pop(l, tDib + 0.4 + i * 0.3); L.jendela(ctx, x + 680 + i * 230, y + 60, 200, 220, ["laporan", "pelanggan", "stok"][i], ["pdf", "lensa", "tata"][i], t, { a: p.a, sp: p.sp }); } }
      ctx.restore(); }
  };

  L.reg(3, S);
})(typeof window !== "undefined" ? window : globalThis);
