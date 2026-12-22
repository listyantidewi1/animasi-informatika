/* D31 — pemuat tangkapan layar uji asli (aset/*.jpg: VS Code 1.151.1 dan halaman tes tiruan, direkam 21 Des 2026).
   Dimuat SEBELUM ../D19/kit19.js karena kit19 membaca Kiko.aset saat dimuat. window.__ready baru true setelah semua gambar termuat. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 };
  const DAFTAR = ["vsc_1-A-pertama", "vsc_2-A-trust", "vsc_3-A-allow", "vsc_4-A-ulang", "vsc_5-B-pertama", "vsc_6-B-trust", "tempel_1", "tempel_2"];
  if (typeof Image === "undefined" || !g.document) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  DAFTAR.forEach(f => { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; });
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
