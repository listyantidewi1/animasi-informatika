/* D40 bab 1 — Malam Natal di Dukcapil: tanggal 24 Des + 13 dinas menyala merah; apa itu ransomware (file dikunci, surat tebusan);
   514 kotak daerah padam; akhiran .sorry; server lama daerah + pusat data; pemulihan 423 -> 514; data terkunci, backup, forensik; pertanyaan. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d40, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  function fileIkon(ctx, x, y, s, nama, kunci, tt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = kunci > 0.5 ? "#3A1620" : C.kertas; ctx.strokeStyle = kunci > 0.5 ? C.merah : C.garis2; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-50, -65); ctx.lineTo(25, -65); ctx.lineTo(50, -40); ctx.lineTo(50, 65); ctx.lineTo(-50, 65); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (kunci < 0.5) for (let i = 0; i < 4; i++) { ctx.fillStyle = "#9AB0CC"; ctx.fillRect(-32, -30 + i * 20, 64 - (i % 2) * 18, 7); }
    if (kunci > 0) { ctx.save(); ctx.globalAlpha *= kunci; L.gembok(ctx, 0, -12, 0.9, C.merah, { lubang: "#3A1620" }); ctx.restore(); }
    t(ctx, nama, 0, 110, 28, { mono: true, weight: 700, align: "center", color: kunci > 0.5 ? C.merah : C.garis, fit: 220 }); ctx.restore(); }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "Kamis", 1.5), t13 = at(b, "tiga belas", 6);
    L.tanggal(ctx, 180, 280, "24", "DES 2026", l, tK - 0.3, { col: C.merah2, ket: "Kamis" });
    L.kepala(ctx, "Tim tanggap insiden Ditjen Dukcapil", l, 0.2, { x: 460, y: 250, size: 46 });
    for (let i = 0; i < 13; i++) { const x = 470 + (i % 7) * 185, y = 350 + Math.floor(i / 7) * 220, u = ramp(l, t13 - 0.2 + i * 0.09, 0.3);
      L.ruang(ctx, x, y, 160, 170, "DINAS " + (i + 1), { merah: u, col: u > 0.5 ? C.merah : C.garis, tebal: 5, size: 30, lampu: 0.2 }); }
    if (l > t13) L.angka(ctx, "13 Dinas", 1690, 650, 52, C.merah, l, t13 + 1.1, { sub: "Dukcapil" });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tM = at(b, "mengunci file", 2), tT = at(b, "tebusan", 5);
    L.kepala(ctx, "Apa itu ransomware?", l, 0.1);
    ["foto.jpg", "nilai.xlsx", "data.db"].forEach((f, i) => fileIkon(ctx, 300 + i * 260, 480, 1.3, f, ramp(l, tM + i * 0.3, 0.4), tt));
    L.anot(ctx, 1140, 300, 620, 380, l, tT - 0.3, (w, h) => { t(ctx, "SURAT TEBUSAN", 40, 70, 36, { weight: 900, color: C.merah, ls: 2 });
      L.para(ctx, "File kamu sudah kami kunci. Bayar dulu supaya file bisa dibuka kembali.", 40, 140, 36, w - 80, { weight: 600 }); }, { aksen: C.merah, col: C.merah });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tP = at(b, "memutus koneksi", 2.5), tA = at(b, "Akibatnya", 5), tKTP = at(b, "KTP elektronik", 6.5);
    L.kepala(ctx, "Koneksi ke semua daerah diputus", l, 0.1);
    const u = clamp((l - tP) / 2.5);
    L.kisiDaerah(ctx, 160, 290, 514, 34, 20, 5, i => { const off = ((i * 37) % 514) / 514; return off < u ? "rgba(70,90,120,0.35)" : D.hexA(C.lampu, 0.85); });
    t(ctx, "514 kabupaten dan kota", 160, 750, 34, { weight: 800, color: C.garis2 });
    // kartu KTP generik
    L.anot(ctx, 1140, 330, 620, 360, l, tA - 0.2, (w, h) => { ctx.fillStyle = "#DCE8F8"; ctx.fillRect(40, 50, w - 80, 220); ctx.fillStyle = "#9AB0CC"; ctx.fillRect(70, 90, 120, 150);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = "#7E93B0"; ctx.fillRect(220, 95 + i * 30, 260 - (i % 3) * 50, 12); }
      t(ctx, "KTP elektronik", w / 2, 320, 36, { weight: 800, align: "center" }); });
    L.stempel(ctx, "BERHENTI", 1450, 500, l, tKTP, { size: 60 });
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "BSSN", 0.3), tS = at(b, "Sorry,", 4), tA = at(b, "titik sorry", 6.5);
    L.kepala(ctx, "BSSN mengenali pelakunya", l, tB);
    L.angka(ctx, "Sorry", 500, 470, 150, C.merah, l, tS - 0.2, { sub: "nama ransomware" });
    const F = ["penduduk_2026.db", "cetak_ktp.log", "layanan.config", "backup_harian.bak"];
    F.forEach((f, i) => { const u = ramp(l, tA - 0.6 + i * 0.3, 0.4);
      L.anot(ctx, 980, 280 + i * 125, 780, 100, l, tS + i * 0.15, (w, h) => { const x2 = 38 + t(ctx, f, 30, 64, 36, { mono: true, weight: 700 });
        t(ctx, ".sorry", x2, 64, 36, { mono: true, weight: 900, color: C.merah, a: u }); }, { aksen: u > 0.5 ? C.merah : C.lampu }); });
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tL = at(b, "server lama", 2), tP = at(b, "pusat data", 7);
    L.ruang(ctx, 1080, 290, 680, 470, "", { lampu: 0.8, a: ramp(l, tP - 1, 0.5) });
    t(ctx, "PUSAT DATA DUKCAPIL", 1420, 350, 36, { weight: 900, align: "center", ls: 2, a: ramp(l, tP - 1, 0.5) });
    for (let i = 0; i < 3; i++) L.server(ctx, 1240 + i * 180, 560, 0.9, tt, { a: ramp(l, tP - 0.8, 0.5), kunci: i === 2 ? ramp(l, tP, 0.4) : 0, label: i === 2 ? "pendukung" : "" });
    for (let i = 0; i < 3; i++) { const x = 180 + i * 290; L.ruang(ctx, x, 360, 250, 330, ["Dinas kab/kota", ""], { debu: 1, lampu: 0.2, size: 26, labelY: 40, a: ramp(l, tL - 0.6 + i * 0.2, 0.4) });
      L.server(ctx, x + 125, 560, 0.75, tt, { a: ramp(l, tL - 0.4 + i * 0.2, 0.4), debu: 1, kunci: ramp(l, tL + 0.6 + i * 0.3, 0.4) }); }
    t(ctx, "server lama", 580, 760, 40, { weight: 900, align: "center", color: C.debu, a: ramp(l, tL, 0.5) });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t28 = at(b, "dua puluh delapan", 2.5), t423 = at(b, "empat ratus", 5), t30 = at(b, "tiga puluh Desember", 9), tP = at(b, "dinyatakan pulih", 11);
    L.kepala(ctx, "Pemulihan bertahap", l, 0.1);
    let n = 0; if (l > t423) n = Math.round(423 * clamp((l - t423) / 1.2)); if (l > t30) n = Math.round(lerp(423, 514, clamp((l - t30) / 1.5)));
    L.kisiDaerah(ctx, 160, 290, 514, 34, 20, 5, i => { const ord = (i * 211) % 514; return ord < n ? D.hexA(C.lampu, 0.9) : "rgba(70,90,120,0.35)"; });
    L.anot(ctx, 1140, 280, 620, 200, l, t28 - 0.2, (w, h) => { t(ctx, l < t30 ? "28 Des, 23.50 WIB" : "30 Des, 18.18 WIB", 36, 60, 32, { mono: true, weight: 700, color: C.garis2 });
      t(ctx, `${n} / 514`, 36, 150, 80, { weight: 900, color: n === 514 ? C.hijau : C.lampu }); });
    if (l > tP) L.stempel(ctx, "PULIH 100%", 1450, 640, l, tP, { size: 56, col: C.hijau });
  };
  S.b1_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Menurut BSSN", 2.5), tT = at(b, "masih terkunci", 6.5), tBk = at(b, "backup", 9), tF = at(b, "forensiknya", 12);
    L.kepala(ctx, "Lalu bagaimana dengan data kita?", l, 0.1);
    // brankas terkunci
    L.anot(ctx, 170, 290, 520, 440, l, tB - 0.2, (w, h) => { ctx.strokeStyle = C.garis; ctx.lineWidth = 6; ctx.strokeRect(80, 50, w - 160, 260);
      ctx.beginPath(); ctx.arc(w / 2, 180, 70, 0, Math.PI * 2); ctx.stroke(); for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3 + tt * 0.3; ctx.beginPath(); ctx.moveTo(w / 2, 180); ctx.lineTo(w / 2 + Math.cos(an) * 60, 180 + Math.sin(an) * 60); ctx.stroke(); }
      L.gembok(ctx, w - 110, 110, 0.9, C.merah); t(ctx, "tidak dibocorkan", w / 2, 380, 36, { weight: 800, align: "center" }); t(ctx, "karena masih terkunci", w / 2, 420, 30, { weight: 600, align: "center", color: C.garis2 }); });
    L.anot(ctx, 760, 290, 480, 200, l, tBk - 0.2, (w, h) => { L.centang(ctx, 70, 100, 34, ramp(l, tBk, 0.5)); L.para(ctx, "database disebut punya backup lengkap", 130, 80, 34, w - 160, { weight: 700 }); });
    L.anot(ctx, 760, 530, 480, 200, l, tF - 0.2, (w, h) => { // jam pasir
      ctx.save(); ctx.translate(70, 100); ctx.strokeStyle = C.lampu; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-28, -50); ctx.lineTo(28, -50); ctx.lineTo(-28, 50); ctx.lineTo(28, 50); ctx.closePath(); ctx.stroke(); ctx.restore();
      L.para(ctx, "pemeriksaan forensik masih berjalan", 130, 80, 34, w - 160, { weight: 700 }); }, { aksen: C.jingga });
    L.sumber(ctx, "Katadata, 31 Des 2026 (BSSN, Ditjen Dukcapil)", ramp(l, tB, 0.5));
  };
  S.b1_8 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tB = at(b, "Bagaimana caranya", 4);
    L.gedung(ctx, 700, 560, 1.05, "SERVER PEMERINTAH", tt, { samping: ["?", ""], sorot: 0.5 + 0.5 * Math.sin(tt * 3) * ramp(l, tB, 0.5) });
    L.anot(ctx, 1200, 330, 580, 300, l, tB - 0.2, (w, h) => { L.para(ctx, "Bagaimana ransomware ini bisa masuk?", 40, 100, 50, w - 80, { weight: 900, color: C.lampu }); });
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
