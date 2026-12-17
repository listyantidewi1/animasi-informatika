/* D23 — pemuat bingkai rekaman gameplay (Kiko.d23rem: daftar nomor bingkai per game) dan foto uji main (Kiko.d23foto), disiapkan
   siapkan_aset.sh ke aset/ (tidak di-commit). window.__ready baru true setelah semua gambar termuat. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 }, R = K.d23rem || {}, F = K.d23foto || [];
  if (typeof Image === "undefined" || !g.document) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  const muat = f => { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; };
  Object.keys(R).forEach(k => R[k].forEach(i => muat(`rem_${k}_${String(i).padStart(5, "0")}`)));
  F.forEach(muat);
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
