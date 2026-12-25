// Thumbnail D35 varian A: skill nomor 1 di trending + "AMAN DIPASANG?". Tidak membocorkan apa yang terjadi saat dipasang.
(function () {
  const K = Kiko, L = K.d35, C = L.C, tt = 4.2, B = (typeof window !== "undefined" && window.__varian === "B");
  L.latar(ctx, tt);
  L.etalase(ctx, 1000, 120, 860, [{ nama: "react-best-practices", sumber: "skill #1 trending", n: 216379, laju: 0 }, { nama: "mcp-builder", sumber: "", n: 58812, laju: 0 }, { nama: "shadcn-tokens-ui", sumber: "", n: 41007, laju: 0 }], 9, 0, { sorot: 0, rh: 120 });
  L.paket(ctx, 1430, 940, 1.25, tt, { label: "react-best-practices", ket: "SKILL.md", glow: C.magenta, bintang: true });
  const g = ctx.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, "rgba(8,5,16,0.97)"); g.addColorStop(0.5, "rgba(8,5,16,0.85)"); g.addColorStop(0.62, "rgba(8,5,16,0.0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  const T = B ? [["SKILL PALSU", C.ink, 140], ["MENCURI", C.kuning, 150], ["PASSWORD?", C.magenta, 150]]
              : [["216.379", C.kuning, 170], ["INSTALL.", C.ink, 130], ["AMAN DIPASANG?", C.magenta, 112]];
  let y = 300; T.forEach(([s, col, sz]) => { ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.85)"; ctx.shadowBlur = 26; L.t(ctx, s, 80, y, sz, { weight: 900, color: col, fit: 900 }); ctx.restore(); y += sz * 1.16; });
  ctx.fillStyle = C.ungu; ctx.fillRect(80, 860, 760, 84); L.t(ctx, "SKILL AGEN CODING", 460, 920, 52, { weight: 900, color: "#0A0714", align: "center" });
})();
