/* D39 bab 2 — Apa saja yang diperiksa: modul dijalankan dalam "sangkar" proses uji (data tiruan), 153 pertanyaan / 136 kolom,
   enam kartu kategori yang terbuka satu per satu, salah tebak Clash di port 7890, ketegangan soal ketukan keyboard. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d39, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp, at = L.at, t = L.t;
  const S = {};
  const KAT = [["Perangkat keras", ["prosesor, kartu grafis", "memori, penyimpanan", "BIOS, layar"]],
               ["Tanda pengenal", ["MachineGuid (Windows)", "kunci publik TPM"]],
               ["Keamanan", ["Defender", "Secure Boot", "BitLocker"]],
               ["Jaringan", ["IP lokal, port TCP", "DNS, proxy", "perubahan file hosts"]],
               ["Mesin virtual & alat", ["tanda mesin virtual", "Frida, Sandboxie", "Proxifier"]],
               ["Lingkungan pengguna", ["nama pengguna, bahasa", "zona waktu, lama diam", "jumlah klik & ketukan"]]];
  // kisi enam kartu; k = jumlah terbuka, aktif = indeks sorot, t0s = waktu muncul per kartu
  function kisi(ctx, l, tt, aktif, t0s) {
    KAT.forEach(([j, isi], i) => { const t0 = t0s[i]; if (t0 == null) return; const x = 170 + (i % 3) * 540, y = 230 + Math.floor(i / 3) * 300, on = i === aktif;
      L.catatan(ctx, x, y, 500, 260, l, t0, (x0, y0, w) => { t(ctx, "CATATAN " + (i + 1), 30, 56, 24, { mono: true, weight: 800, color: on ? C.ungu : C.pensil2, ls: 2 });
        t(ctx, j, 30, 108, 40, { weight: 900, color: on ? C.pensil : C.pensil2, fit: w - 60 }); isi.forEach((s, k) => t(ctx, "· " + s, 30, 160 + k * 36, 28, { weight: 600, color: on ? C.pensil : C.pensil2, fit: w - 60 })); },
        { rot: ((i * 37) % 7 - 3) * 0.006, a: on || aktif == null ? 1 : 0.55, aksen: on ? C.ungu : null, selotip: on }); });
  }
  const T0 = b => [-1, -1, -1, -1, -1, -1];
  function sampai(n, tN) { return KAT.map((_, i) => i < n ? -1 : i === n ? tN : null); }
  S.b2_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tU = at(b, "proses uji", 4.5);
    // sangkar burung berisi modul
    const cx = 760, cy = 520; ctx.save(); ctx.strokeStyle = C.pensil; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(cx, cy - 210, 260, 70, 0, Math.PI, 0); ctx.stroke(); for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(cx + k * 42, cy - 210 + (Math.abs(k) > 5 ? 30 : 0)); ctx.lineTo(cx + k * 42, cy + 170); ctx.stroke(); }
    ctx.fillStyle = C.umber2; ctx.fillRect(cx - 280, cy + 160, 560, 26); ctx.beginPath(); ctx.arc(cx, cy - 290, 22, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = "#1F2328"; ctx.fillRect(-150, -90, 300, 180); for (let i = 0; i < 5; i++) { ctx.fillStyle = ["#7BD389", "#E3B341", "#8FB8DE"][i % 3]; ctx.fillRect(-130, -70 + i * 30, 90 + (i * 47) % 130, 12); }
    t(ctx, "modul", 0, 120, 30, { weight: 800, align: "center", color: C.pensil }); ctx.restore();
    L.label(ctx, 1420, 380, 1.1, ["DIJALANKAN DI", "proses uji terpisah", "dengan data tiruan"], { a: ramp(l, tU - 0.4, 0.5), w: 480, h: 200, size: 36 });
    L.finch(ctx, 1450, 700, 0.85, tt, { a: ramp(l, tU, 0.5), kaca: true, arah: -1 });
  };
  S.b2_2 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const t153 = at(b, "seratus lima puluh tiga", 2.5), t136 = at(b, "seratus tiga puluh enam", 6.5);
    L.hitung(ctx, 153, 560, 520, 220, l, t153 - 0.2, 1.4, { ket: "pertanyaan ke sistem operasi", fit: 600 });
    L.hitung(ctx, 136, 1380, 520, 220, l, t136 - 0.2, 1.2, { ket: "kolom data dalam laporan", fit: 600 });
    if (l > t136) L.panah(ctx, 840, 440, 1100, 440, C.umber2, clamp((l - t136) / 0.5), { lw: 7 });
    L.sumber(ctx, "LiteLoaderCC, uji di luar aplikasi dengan data tiruan", ramp(l, t153, 0.5));
  };
  S.b2_3 = (ctx, b, l, tt) => { L.latar(ctx, tt); kisi(ctx, l, tt, 0, sampai(0, 0.2)); };
  S.b2_4 = (ctx, b, l, tt) => { L.latar(ctx, tt); kisi(ctx, l, tt, 1, sampai(1, 0.2)); L.label(ctx, 1500, 760, 0.85, ["CONTOH", "XXXX-XXXX-…"], { a: ramp(l, at(b, "membedakan", 5), 0.5), w: 340, h: 120, size: 32, tali: false, rot: -0.04 }); };
  S.b2_5 = (ctx, b, l, tt) => { L.latar(ctx, tt); kisi(ctx, l, tt, 2, sampai(2, 0.2)); };
  S.b2_6 = (ctx, b, l, tt) => { L.latar(ctx, tt); kisi(ctx, l, tt, 3, sampai(3, 0.2)); };
  S.b2_7 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tC = at(b, "proxy Clash", 3), tP = at(b, "port 7890", 4.5), tL = at(b, "aplikasi yang lain.", 9);
    L.kepala(ctx, "Salah tebak di port 7890", l, 0.1);
    // deretan pintu port
    [443, 5432, 7890, 8080].forEach((p, i) => { const x = 300 + i * 360, y = 330, on = p === 7890;
      ctx.fillStyle = on ? "#C9A15A" : "#B9A27A"; ctx.fillRect(x, y, 200, 330); ctx.strokeStyle = C.pensil; ctx.lineWidth = 5; ctx.strokeRect(x, y, 200, 330);
      ctx.fillStyle = C.pensil; ctx.beginPath(); ctx.arc(x + 165, y + 180, 9, 0, Math.PI * 2); ctx.fill(); t(ctx, String(p), x + 100, y + 70, 44, { mono: true, weight: 900, align: "center" }); });
    // penghuni sebenarnya vs papan nama tebakan
    if (l > tC) L.label(ctx, 1080, 215, 0.9, ["TEBAKAN MODUL", "Clash"], { a: ramp(l, tC, 0.4), w: 300, h: 120, size: 42, warna: "#E6D9F2", tali: false, rot: -0.08 });
    if (l > tL) { L.catatan(ctx, 920, 700, 500, 100, l, tL, (x, y, w) => t(ctx, "isinya: aplikasi lain", w / 2, 64, 36, { weight: 800, align: "center", color: C.umber2 }), { selotip: false });
      L.stempel(ctx, "KELIRU", 1600, 760, l, tL + 0.5, { size: 60 }); }
    if (l > tP) { ctx.save(); ctx.globalAlpha *= ramp(l, tP, 0.4); ctx.strokeStyle = C.ungu; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(1120, 495, 150, 200, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  };
  S.b2_8 = (ctx, b, l, tt) => { L.latar(ctx, tt); kisi(ctx, l, tt, 4, sampai(4, 0.2)); };
  S.b2_9 = function (ctx, b, l, tt) {
    L.latar(ctx, tt); kisi(ctx, l, tt, 5, sampai(5, 0.2));
  };
  S.b2_10 = function (ctx, b, l, tt) {
    L.latar(ctx, tt);
    const tK = at(b, "menghitung ketukan", 4), tR = at(b, "apakah ia juga merekam", 6);
    // jendela chat generik yang buram
    L.jendela(ctx, 260, 230, 900, 560, "Aplikasi chat AI");
    [[0, 520], [1, 380], [0, 460], [1, 300]].forEach(([k, w], i) => { ctx.fillStyle = k ? "#DCEBFF" : "#EDE8DF"; ctx.beginPath(); ctx.roundRect(k ? 1130 - w : 300, 320 + i * 110, w, 76, 18); ctx.fill();
      ctx.fillStyle = "rgba(120,110,100,0.35)"; for (let j = 0; j < 3; j++) ctx.fillRect((k ? 1130 - w : 300) + 24, 340 + i * 110 + j * 16, w - 60 - j * 40, 8); });
    // keyboard + penghitung
    const u = ramp(l, tK - 0.3, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(1480, 420); ctx.fillStyle = "#4A4F57"; ctx.beginPath(); ctx.roundRect(-220, -70, 440, 150, 16); ctx.fill();
      for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const on = Math.floor(tt * 6) % 27 === r * 9 + c; ctx.fillStyle = on ? "#E3B341" : "#C9CED4"; ctx.fillRect(-200 + c * 45, -54 + r * 44, 36, 34); } ctx.restore(); }
    if (l > tR) [0, 1, 2].forEach(i => L.stempel(ctx, "?", 1340 + i * 150, 680, l, tR + i * 0.3, { size: 70, rot: (i - 1) * 0.12 }));
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
