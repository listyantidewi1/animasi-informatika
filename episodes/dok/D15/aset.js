/* D15 — pemuat tangkapan layar asli (esai Andrew Wilkinson dan halaman sumber) yang disiapkan siapkan_aset.sh ke aset/
   (tidak di-commit). window.__ready baru true setelah semua gambar termuat. Penggunaan diminta Bu Dewi 4 Des 2026. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 };
  if (typeof Image === "undefined" || !g.document) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  const F = ["x_tweet", "esai_awal", "esai_inti", "esai_tangga", "esai_aluminium", "esai_kursi", "esai_prompt", "esai_ahli",
    "batch_judul", "batch_285", "cai", "ff_excel", "quasa_psd", "sig_judul", "d14"];
  F.forEach(f => { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; });
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
