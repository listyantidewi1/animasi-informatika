/* D17 — pemuat bingkai rekaman OBS Bu Dewi (prompt interaktif laravel new) yang disiapkan siapkan_aset.sh ke aset/ (tidak di-commit).
   window.__ready baru true setelah semua gambar termuat. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 }, O = K.d17obs;
  if (typeof Image === "undefined" || !g.document || !O) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  ["php", "rust", "go"].forEach(k => { const n = Math.max(...O[k]); for (let i = 1; i <= n; i++) { const f = `obs_${k}_${String(i).padStart(3, "0")}`;
    A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; } });
  // gambar mini video sebelumnya (D14) untuk bab 7
  { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:d14"); }; im.src = base.replace("aset/", "") + "../D14/thumbnail.jpg"; A.img.d14 = im; }
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
