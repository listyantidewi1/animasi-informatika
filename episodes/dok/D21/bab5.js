/* D21 bab 5 — biaya yang tidak terlihat: Rp0 tambahan tapi butuh paket berbayar, struk Pro, satu tangki kuota dibagi tiga,
   pekerjaan latar menetes vs tugas besar mengucur, kuota habis = morning brief berhenti. */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C, M = K.d21;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {};

  S.b5_1 = function (ctx, b, l, t) {
    const tBia = L.at(b, "soal biaya"), tTam = L.at(b, "langganan tambahan"), tBer = L.at(b, "paket berbayar");
    L.latar(ctx, t);
    L.judul(ctx, "Berapa biaya Duet?", l, tBia - 0.3, { y: 240, size: 64 });
    const p = L.pop(l, tTam - 0.3); if (p.a > 0) { ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(960, 520); ctx.rotate(-0.05); ctx.scale(lerp(0.9, 1, p.sp), lerp(0.9, 1, p.sp));
      ctx.fillStyle = C.paper; ctx.beginPath(); ctx.moveTo(-380, -140); ctx.lineTo(300, -140); ctx.lineTo(400, 0); ctx.lineTo(300, 140); ctx.lineTo(-380, 140); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(300, 0, 22, 0, Math.PI * 2); ctx.fill();
      L.t(ctx, "Duet", -340, -60, 40, { weight: 800, color: "#55534E", sans: true }); L.t(ctx, "Rp0 tambahan", -340, 50, 84, { weight: 800, color: C.bg, sans: true });
      const ub = ramp(l, tBer - 0.3, 0.6); if (ub > 0) L.t(ctx, "*", 240, -30, lerp(40, 90, ub), { weight: 800, color: C.re, align: "center" });
      ctx.restore(); }
    const pb = L.pop(l, tBer - 0.1); if (pb.a > 0) L.pil(ctx, "* tetap butuh paket berbayar", 960, 780, 40, C.re, { a: pb.a, align: "center", isi: true });
  };

  S.b5_2 = function (ctx, b, l, t) {
    const tPro = L.at(b, "yaitu Pro"), tDol = L.at(b, "dua puluh dolar"), tKur = L.at(b, "kurs dan pajak"), tRup = L.at(b, "tiga ratus lima puluh");
    L.latar(ctx, t);
    const p = L.pop(l, 0.1); const hh = lerp(80, 640, eout(ramp(l, 0.1, 1.4)));
    ctx.save(); ctx.globalAlpha *= p.a; ctx.fillStyle = C.paper; ctx.fillRect(660, 180, 600, hh);
    for (let x = 660; x < 1260; x += 30) { ctx.beginPath(); ctx.moveTo(x, 180 + hh); ctx.lineTo(x + 15, 180 + hh + 16); ctx.lineTo(x + 30, 180 + hh); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.rect(660, 180, 600, hh); ctx.clip();
    L.t(ctx, "STRUK LANGGANAN", 960, 250, 34, { weight: 800, color: C.bg, align: "center" }); ctx.fillStyle = "#CFCDC4"; ctx.fillRect(700, 280, 520, 3);
    const baris = [[tPro, "Paket", "Claude Pro"], [tDol, "Harga", "US$20 / bulan"], [tKur, "Kurs + PPN", "berubah-ubah"]];
    baris.forEach(([t0, k, v], i) => { const a = ramp(l, t0 - 0.1, 0.4); if (a <= 0) return; L.t(ctx, k, 700, 350 + i * 70, 32, { weight: 600, color: "#55534E", a }); L.t(ctx, v, 1220, 350 + i * 70, 34, { weight: 800, color: C.bg, align: "right", a, sans: true }); });
    const ar = ramp(l, tRup - 0.2, 0.5); if (ar > 0) { ctx.fillStyle = "#CFCDC4"; ctx.fillRect(700, 580, 520, 3); L.t(ctx, "kira-kira", 700, 625, 28, { weight: 600, color: "#55534E", a: ar });
      L.t(ctx, "Rp350–400 ribu", 1220, 680, 50, { weight: 800, color: C.re, align: "right", a: ar, sans: true }); L.t(ctx, "per bulan", 1220, 722, 28, { weight: 600, color: "#55534E", align: "right", a: ar }); }
    ctx.restore(); ctx.restore();
    L.sumber(ctx, "harga Pro di claude.com; rupiah = perkiraan termasuk PPN", ramp(l, tRup, 0.4));
  };

  // tangki kuota + selang ke pemakai
  const PEM = [["Claude", C.or, 360], ["Claude Code", C.pu, 960], ["Duet", C.cy, 1560]];
  function selang(ctx, l, ts, aliran, t) {
    PEM.forEach(([s, col, x], i) => { const u = ramp(l, ts[i], 0.6); if (u <= 0) return; const x0 = 960 + (i - 1) * 60, y0 = 520, y1 = 700;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, 620, x, 600, lerp(x0, x, u), lerp(y0, y1, u)); ctx.stroke();
      if (u >= 1) { L.panel(ctx, x - 170, 720, 340, 110, { col, a: 1 }); L.t(ctx, s, x, 790, 38, { weight: 800, color: col, align: "center", sans: true });
        const f = aliran ? aliran[i] : 0; if (f > 0) { for (let k = 0; k < Math.ceil(f * 6); k++) { const yy = 600 + ((t * (80 + f * 300) + k * 40) % 110); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + (k % 2 ? 6 : -6), yy, 6 + f * 6, 0, Math.PI * 2); ctx.fill(); } } }
      ctx.restore(); });
  }

  S.b5_3 = function (ctx, b, l, t) {
    const tSam = L.at(b, "kuota yang sama"), tCl = L.at(b, "dengan Claude"), tCC = L.at(b, "Claude Code"), tLim = L.at(b, "lima jam"), tMin = L.at(b, "batas mingguan");
    L.latar(ctx, t);
    M.tangki(ctx, 840, 170, 240, 350, 0.85, C.cy, { a: L.pop(l, tSam - 0.5).a, label: "kuota" });
    selang(ctx, l, [tCl - 0.2, tCC - 0.2, tCC + 0.8], null, t);
    const p5 = L.pop(l, tLim - 0.1); if (p5.a > 0) L.pil(ctx, "batas 5 jam", 380, 300, 36, C.ye, { a: p5.a, align: "center" });
    const pm = L.pop(l, tMin - 0.1); if (pm.a > 0) L.pil(ctx, "batas mingguan", 1540, 300, 36, C.ye, { a: pm.a, align: "center" });
  };

  S.b5_4 = function (ctx, b, l, t) {
    const tLat = L.at(b, "Pekerjaan latar"), tMing = L.at(b, "kuota mingguan"), tBes = L.at(b, "tugas besar"), tMod = L.at(b, "model keuangan"), tCep = L.at(b, "jauh lebih cepat");
    L.latar(ctx, t);
    const deras = ramp(l, tMod - 0.2, 0.5), isi = lerp(0.85, 0.7, ramp(l, tLat, 3)) - 0.45 * ramp(l, tMod, 2.5);
    M.tangki(ctx, 840, 170, 240, 350, isi, C.cy, { label: "kuota" });
    selang(ctx, l, [-5, -5, -5], [0.05, 0.05, l < tMod - 0.2 ? 0.15 * ramp(l, tLat - 0.2, 0.4) : lerp(0.15, 1, deras)], t);
    const pa = L.pop(l, tLat - 0.1); if (pa.a > 0) L.pil(ctx, "morning brief: menetes pelan", 1160, 250, 32, C.cy, { a: pa.a * (1 - ramp(l, tMod - 0.3, 0.3)) });
    const pm = L.pop(l, tMing - 0.1); if (pm.a > 0) L.pil(ctx, "hanya kuota mingguan", 1160, 330, 32, C.cy, { a: pm.a * (1 - ramp(l, tMod - 0.3, 0.3)) });
    const pb = L.pop(l, tMod - 0.2); if (pb.a > 0) L.pil(ctx, "model keuangan: mengucur deras", 1160, 250, 32, C.re, { a: pb.a, isi: true });
    if (l > tCep) L.stempel(ctx, "CEPAT HABIS", 1450, 420, C.re, clamp((l - tCep) / 0.4), { size: 44 });
  };

  S.b5_5 = function (ctx, b, l, t) {
    const tHab = L.at(b, "kuotamu habis"), tBer = L.at(b, "akan berhenti"), tPro = L.at(b, "programmer"), tPek = L.at(b, "satu pekerja lagi");
    L.latar(ctx, t);
    M.tangki(ctx, 200, 230, 220, 330, lerp(0.25, 0.02, ramp(l, tHab - 0.2, 1.2)), C.cy, { label: "kuota" });
    // morning brief dijeda
    const pm = L.pop(l, tHab + 0.4); if (pm.a > 0) { L.panel(ctx, 520, 200, 560, 330, { num: "MB", title: "morning brief", col: C.ink3, a: pm.a, sp: pm.sp });
      ctx.save(); ctx.globalAlpha *= pm.a; const u = ramp(l, tBer - 0.2, 0.5); ctx.fillStyle = u > 0.5 ? C.re : C.ink3;
      ctx.fillRect(740, 300, 40, 140 * lerp(0.6, 1, u)); ctx.fillRect(820, 300, 40, 140 * lerp(0.6, 1, u)); L.t(ctx, u > 0.5 ? "dijeda sampai kuota pulih" : "pemeriksaan rutin", 800, 500, 30, { weight: 800, color: u > 0.5 ? C.re : C.ink3, align: "center" }); ctx.restore(); }
    // programmer dan terminal
    const pt = L.pop(l, tPro - 0.2); if (pt.a > 0) { L.terminal(ctx, 1140, 200, 670, 330, { num: ">_", title: "Claude Code", col: C.pu, a: pt.a, sp: pt.sp });
      ctx.save(); ctx.globalAlpha *= pt.a; L.t(ctx, "$ claude", 1180, 320, 34, { weight: 700, color: C.ink2 }); L.ketik(ctx, "usage limit reached", 1180, 390, 38, ramp(l, tPro + 0.3, 1.0), t, { color: C.re }); ctx.restore(); }
    // tiga pekerja berbagi satu jatah
    const pk = L.pop(l, tPek - 0.3); if (pk.a > 0) { L.panel(ctx, 110, 600, 1700, 240, { title: "satu jatah, tiga pekerja", col: C.ye, a: pk.a, sp: pk.sp });
      ctx.save(); ctx.globalAlpha *= pk.a; [["Claude", C.or], ["Claude Code", C.pu], ["Duet", C.cy]].forEach(([s, col], i) => { const x = 420 + i * 540;
        M.tokoh(ctx, x, 820, 150, col, { a: i === 2 ? ramp(l, tPek, 0.5) : 1 }); L.t(ctx, s, x + 110, 760, 36, { weight: 800, color: col, sans: true }); }); ctx.restore(); }
  };

  M.reg(5, S);
})(typeof window !== "undefined" ? window : globalThis);
