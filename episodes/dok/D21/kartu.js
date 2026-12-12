/* D21 — kartu bab dan kepala dasbor (gaya D16). Kartu bab: lencana oranye "BAB n DARI 7", judul bab diketik, ruas kemajuan.
   Kepala dasbor: lencana bab + judul di kiri, penghitung di kanan (NEGARA 153, KONEKTOR 15.000+, LAPISAN 4 terkunci -> dibuka
   sejak b4_6 saat lapisan pertama dijelaskan). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d16, C = L.C;
  const { clamp, eout } = D;
  const beats = () => g.__beats || [];
  function cardStart(seg) { const bs = beats(); const i = bs.findIndex(x => x.seg === seg); if (i <= 0) return 0; const pb = bs[i - 1]; return pb.start + D.speechEnd(pb) + (pb.cardDelay != null ? pb.cardDelay : 0.3); }
  D.cardFn = function (ctx, seg, title, a, t) {
    if (seg < 1 || a <= 0) return; const ct = t - cardStart(seg);
    ctx.save(); ctx.globalAlpha = a; L.latar(ctx, t);
    const u = eout(clamp((ct - 0.05) / 0.6));
    L.panel(ctx, 260, 300, 1400, 460, { col: C.or, act: true, a: u, sp: u });
    ctx.save(); ctx.globalAlpha *= u;
    ctx.fillStyle = C.or; L.rr(ctx, 310, 350, 420, 76, 6); ctx.fill();
    L.t(ctx, `BAB ${seg} DARI 7`, 520, 403, 40, { weight: 800, color: C.bg, align: "center", ls: 2 });
    const s2 = clamp((ct - 0.45) / 0.9);
    const ls = L.wrap(ctx, title, 84, 1280, { weight: 800 }); let n = Math.floor(title.length * s2), k = 0;
    ls.forEach((ln, i) => { const m = clamp(n - k, 0, ln.length); k += ln.length + 1; const w = L.t(ctx, ln.slice(0, m), 310, 530 + i * 100, 84, { weight: 800, color: C.ink });
      if (m > 0 && m < ln.length || (i === ls.length - 1 && m === ln.length && Math.floor(t * 2.4) % 2 === 0)) { ctx.fillStyle = C.or; ctx.fillRect(310 + w + 8, 530 + i * 100 - 68, 40, 80); } });
    for (let i = 1; i <= 7; i++) { const x = 310 + (i - 1) * 190; ctx.fillStyle = i === seg ? C.or : i < seg ? C.ink3 : C.ln; ctx.fillRect(x, 720, 172, 10); }
    ctx.restore(); ctx.restore();
  };
  const BUKA = ["b4_6", "b4_7", "b4_8", "b4_9", "b4_10", "b4_11"];
  function hud(ctx, b, l, TL) { if (b.id === "b7_99") return; const bs = beats(), i = bs.findIndex(x => x.id === b.id), pv = bs[i - 1]; if (i < 0) return; let a = 1;
    if (pv && pv.seg !== b.seg) a = clamp((l - (b.cardOut || 0.9) - 0.2) / 0.4); if (i === 0) a = clamp((l - 0.2) / 0.5); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    const lab = b.seg === 0 ? "D21" : "BAB " + b.seg, judul = b.seg === 0 ? "AI YANG CHAT DULUAN" : (TL.segments[b.seg] || "");
    ctx.font = `800 30px ${L.MONO}`; const w = ctx.measureText(lab).width + 40;
    ctx.fillStyle = C.or; L.rr(ctx, 110, 34, w, 60, 5); ctx.fill(); L.t(ctx, lab, 110 + w / 2, 75, 30, { weight: 800, color: C.bg, align: "center" });
    L.t(ctx, judul.toUpperCase(), 130 + w, 75, 30, { weight: 700, color: C.ink, fit: 860 });
    const buka = BUKA.includes(b.id) || b.seg > 4;
    const st = [["NEGARA", "153", C.gr], ["KONEKTOR", "15.000+", C.cy], ["PENGAMAN", buka ? "4 lapis" : "terkunci", buka ? C.gr : C.re]];
    let x = 1810; for (let k = st.length - 1; k >= 0; k--) { const s = st[k]; ctx.font = `800 34px ${L.MONO}`; const vw = Math.max(ctx.measureText(s[1]).width, 90) + (k === 2 ? 44 : 0); x -= vw;
      L.t(ctx, s[0], x, 52, 20, { weight: 600, color: C.ink3, ls: 1 }); L.t(ctx, s[1], x + (k === 2 ? 44 : 0), 92, 34, { weight: 800, color: s[2] });
      if (k === 2) L.gembok(ctx, x + 16, 70, 32, buka ? 1 : 0, s[2]); x -= 44; }
    ctx.strokeStyle = C.ln; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(110, 116); ctx.lineTo(1810, 116); ctx.stroke();
    ctx.restore(); }
  for (let seg = 0; seg <= 7; seg++) { const f = K.SCENES["d21_b" + seg]; if (!f) continue;
    K.SCENES["d21_b" + seg] = function (ctx, b, l, t, TL) { f(ctx, b, l, t, TL); D.post(c => hud(c, b, l, TL)); }; }
})(typeof window !== "undefined" ? window : globalThis);
