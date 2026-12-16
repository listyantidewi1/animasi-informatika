/* D22 bab 1 — Apa yang terjadi di GitHub: nama AI Hulud dari Shai-Hulud, beda pintu masuk (npm install vs membuka folder),
   linimasa Agustus/3 Des/7 Des, peta 345 repo dalam 44 menit (08.41-09.25 WIB), angka akhir, fork claw-code. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d22, C = L.C, L19 = K.d19;
  const { clamp, lerp, eio, eout } = D, ramp = L19.ramp, at = L.at, t = L.t, TAU = Math.PI * 2;
  const S = {};
  // judul berpahat pasir
  function judulPasir(ctx, s, x, y, size, u, tt) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.font = `900 ${size}px ${L19.SANS}`; ctx.textAlign = "center";
    const gr = ctx.createLinearGradient(0, y - size, 0, y); gr.addColorStop(0, "#F2D7A4"); gr.addColorStop(1, C.pasir2);
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillText(s, x + 8, y + 10); ctx.fillStyle = gr; ctx.fillText(s, x, y);
    // butir pasir yang jatuh saat muncul
    const r = D.rng(5); for (let i = 0; i < 60; i++) { const px = x + (r() - 0.5) * size * 4, py = y + (1 - u) * 0 + ((tt * 80 + r() * 300) % 300); ctx.fillStyle = D.hexA(C.pasir, 0.5 * (1 - (py - y) / 300)); ctx.fillRect(px, py, 3, 3); }
    ctx.restore(); }
  S.b1_1 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, {});
    const tN = at(b, "AI Hulud", 2.5), tS = at(b, "Shai-Hulud,", 5.5), tL = at(b, "lima ratus", 9);
    judulPasir(ctx, "AI Hulud", 960, 360, 190, ramp(l, tN - 0.3, 1.0), tt);
    L.t(ctx, "nama dari tim riset AIR Security", 960, 440, 34, { weight: 600, color: C.krem2, align: "center", a: ramp(l, tN + 0.4, 0.5) });
    L.kartu(ctx, 360, 540, 1200, 220, C.merah, l, tS, (x, y) => {
      t(ctx, "Shai-Hulud · 2025", x + 40, y + 66, 46, { weight: 800, color: C.krem });
      t(ctx, "> 500 package npm terinfeksi", x + 40, y + 128, 40, { weight: 700, color: C.merah, a: ramp(l, tL, 0.4) });
      t(ctx, "memakai token GitHub yang dicuri", x + 40, y + 182, 34, { weight: 600, color: C.krem2, a: ramp(l, tL + 1.5, 0.4) });
      L.ikon(ctx, "paket", x + 1090, y + 110, 1.3, C.pasir2); });
    L.worm(ctx, v => [lerp(-100, 2000, v), 900 + Math.sin(v * 12) * 16], clamp(l / 14), 0.25, tt, { r: 16, a: 0.9 });
    L.sumber(ctx, "AIR Security, 10 Des 2026", ramp(l, tN, 0.5));
    // kartu status per tanggal render (tanpa narasi)
    const sa = ramp(l, 0.4, 0.5) * (1 - ramp(l, tS - 0.3, 0.4)); if (sa > 0) D.post(c => { c.save(); c.globalAlpha *= sa; c.fillStyle = "rgba(13,10,20,0.88)"; c.fillRect(1010, 470, 800, 250); c.strokeStyle = C.kuning; c.lineWidth = 3; c.strokeRect(1010, 470, 800, 250);
      t(c, "STATUS PER 16 DES 2026", 1040, 520, 28, { mono: true, weight: 800, color: C.kuning, ls: 2 });
      ["± 385 repo, ± 50 akun GitHub", "kampanye dilaporkan masih aktif", "belum ada pernyataan resmi vendor"].forEach((s, i) => t(c, "• " + s, 1040, 580 + i * 50, 32, { weight: 700, color: C.krem })); c.restore(); });
  };
  S.b1_2 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tP = at(b, "pintu masuknya", 1), tS = at(b, "Shai-Hulud baru", 3.5), tA = at(b, "AI Hulud tidak", 9), tF = at(b, "membuka folder", 14);
    L.judul(ctx, "Beda pintu masuknya", l, tP, { y: 210, size: 64 });
    // kiri: harus install
    L.kartu(ctx, 130, 290, 800, 520, C.pasir2, l, tS, (x, y) => {
      t(ctx, "SHAI-HULUD", x + 40, y + 70, 34, { mono: true, weight: 800, color: C.pasir2, ls: 2 });
      t(ctx, "developer harus meng-install", x + 40, y + 130, 38, { weight: 700, color: C.krem });
      ctx.fillStyle = C.term; ctx.fillRect(x + 40, y + 180, 700, 80);
      t(ctx, "$ npm install paket-tercemar", x + 64, y + 232, 32, { mono: true, weight: 600, color: C.krem });
      t(ctx, "langkah aktif dari developer", x + 40, y + 330, 32, { weight: 600, color: C.krem2 });
      L.ikon(ctx, "paket", x + 400, y + 430, 1.1, C.pasir2); });
    // kanan: cukup membuka folder
    L.kartu(ctx, 990, 290, 800, 520, C.merah, l, tA, (x, y) => {
      t(ctx, "AI HULUD", x + 40, y + 70, 34, { mono: true, weight: 800, color: C.merah, ls: 2 });
      t(ctx, "tidak perlu install apa pun", x + 40, y + 130, 38, { weight: 700, color: C.krem });
      const u = ramp(l, tF, 0.6);
      L.ikon(ctx, "folder", x + 230, y + 300, 1.8, C.pasir); L.agen(ctx, x + 560, y + 290, 0.9, tt, { a: u });
      L.panah(ctx, x + 470, y + 290, x + 330, y + 290, C.toska, u, { lw: 5 });
      t(ctx, "agen AI membuka folder repo", x + 40, y + 470, 36, { weight: 800, color: C.merah, a: u }); });
  };
  S.b1_3 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    L.judul(ctx, "Persiapan pelaku", l, 0.2, { y: 210, size: 64, kecil: "MENURUT LAPORAN AIR" });
    const T = [at(b, "akhir bulan Agustus", 3), at(b, "tiga Desember", 7), at(b, "lapangan uji", 9)];
    const NS = [["akhir Agustus", "domain server didaftarkan", T[0]], ["3 Desember", "lapangan uji di akun GitHub yang dibajak", T[1]], ["7 Desember", "serangan dimulai", T[2] + 2.5]];
    const y = 520, u = ramp(l, 0.6, 1.2); ctx.strokeStyle = D.hexA(C.krem2, 0.5); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(200, y); ctx.lineTo(200 + 1520 * u, y); ctx.stroke();
    NS.forEach(([d, s, t0], i) => { const x = 300 + i * 660, p = L19.pop(l, t0); if (p.a <= 0) return; const col = i === 2 ? C.merah : C.kuning;
      ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 18 + 6 * p.sp, 0, TAU); ctx.fill(); if (i === 2) D.glow(ctx, x, y, 80, C.merah, 0.6);
      t(ctx, d, x, y - 50, 46, { weight: 800, color: col, align: "center" });
      L.para(ctx, s, x - 260, y + 80, 36, 520, { weight: 600, color: C.krem, align: "left" }); ctx.restore(); });
    L.sumber(ctx, "AIR Security, 10 Des 2026", 1);
  };
  S.b1_4 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tP = at(b, "pagi hari", 3.5), tR = at(b, "tiga ratus", 6), tE = at(b, "empat puluh empat", 11.5), tS = at(b, "Satu akun", 13);
    const u = eio(clamp((l - tR) / Math.max(1, tE + 1.5 - tR)));
    L.judul(ctx, "7 Desember, pagi waktu Jakarta", l, 0.2, { y: 200, size: 60 });
    L.peta(ctx, 130, 250, 900, 560, 345, Math.round(345 * u), tt, { a: ramp(l, 0.5, 0.5) });
    L.jam(ctx, 1190, 380, 110, 8, 41 + 44 * u, { a: ramp(l, tP, 0.5), sapu0: 41, sapu: 41 + 44 * u });
    const hh = 41 + Math.round(44 * u), jam = hh >= 60 ? `09.${String(hh - 60).padStart(2, "0")}` : `08.${hh}`;
    L.t(ctx, jam + " WIB", 1340, 400, 54, { mono: true, weight: 800, color: C.krem, a: ramp(l, tP, 0.5) });
    L.t(ctx, "mulai 08.41 WIB", 1340, 450, 28, { mono: true, weight: 600, color: C.krem2, a: ramp(l, tP, 0.5) });
    L.stat(ctx, 1100, 540, 330, 170, String(Math.round(345 * u)), "repo", C.merah, l, tR);
    L.stat(ctx, 1460, 540, 330, 170, "39", "akun", C.kuning, l, at(b, "tiga puluh sembilan", tR + 2));
    L.kartu(ctx, 1100, 740, 690, 110, C.merah, l, tS, (x, y) => { t(ctx, "1 akun = 123 repo tercemar", x + 36, y + 70, 44, { weight: 800, color: C.krem, fit: 620 }); });
    L.sumber(ctx, "AIR Security · 01.41-02.25 UTC", ramp(l, 1, 0.5) * (1 - ramp(l, tS - 0.5, 0.3)));
  };
  S.b1_5 = function (ctx, b, l, tt) {
    L.latarPolos(ctx, tt);
    const tA = at(b, "tiga ratus delapan", 2.5), tB = at(b, "lima puluh akun", 6), tC = at(b, "sepertiga", 8), tK = at(b, "Angka ini", 11.5), tN = at(b, "sesuatu yang baru", 16);
    L.judul(ctx, "Sampai laporan terbit", l, 0.2, { y: 200, size: 60, kecil: "AIR SECURITY · 10 DES 2026" });
    L.stat(ctx, 130, 270, 520, 230, "± 385", "repo tercemar", C.merah, l, tA);
    L.stat(ctx, 700, 270, 520, 230, "± 50", "akun GitHub", C.kuning, l, tB);
    L.stat(ctx, 1270, 270, 520, 230, "± 1/3", "akun dibuat pelaku", C.pasir, l, tC);
    L.t(ctx, "Kecil untuk ukuran serangan siber ...", 960, 640, 48, { weight: 700, color: C.krem2, align: "center", a: ramp(l, tK, 0.5) });
    L.lencana(ctx, "... TETAPI CARANYA BARU", 960, 760, C.merah, l, tN - 0.6, { size: 56 });
  };
  S.b1_6 = function (ctx, b, l, tt) {
    L.latar(ctx, tt, { turun: 120, gelap: 0.15 });
    const tF = at(b, "fork", 2), tA = at(b, "Proyek aslinya", 8), tS = at(b, "fork yang salah", 12);
    L.judul(ctx, "Menumpang nama proyek populer", l, 0.2, { y: 200, size: 60 });
    // proyek asli (kiri, aman) dan anak-anak fork
    L.bukit(ctx, 420, 620, 1.2, tt, { nama: "claw-code (asli)", terang: true, a: ramp(l, 0.5, 0.5) });
    L.lencana(ctx, "✓ TIDAK TERKENA", 420, 720, C.hijau, l, tA, { size: 34, txt: "#0D0A14" });
    const F = [[1040, 520, 0], [1300, 640, 1], [1560, 520, 0]];
    F.forEach(([x, y, sakit], i) => { const u = ramp(l, tF + i * 0.4, 0.5); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = D.hexA(C.krem2, 0.6); ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(560, 520); ctx.quadraticCurveTo(800, 380, x - 80, y - 90); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      L.bukit(ctx, x, y, 0.65, tt, { nama: "fork", sakit: sakit ? ramp(l, tF + 2, 0.8) : 0, a: u }); });
    // orang meng-clone fork yang salah
    const u = ramp(l, tS - 0.5, 0.6); if (u > 0) { L.panah(ctx, 1300, 850, 1300, 690, C.merah, u, { lw: 6 }); L.t(ctx, "git clone fork yang salah", 1300, 890, 34, { mono: true, weight: 700, color: C.merah, align: "center", a: u }); }
  };
  L.reg(1, S);
})(typeof window !== "undefined" ? window : globalThis);
