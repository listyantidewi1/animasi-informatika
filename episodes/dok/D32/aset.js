/* D32 — pemuat bingkai film uji Maling Tempe (Kiko.d32rem: nomor bingkai per peserta, dibuat siapkan_aset.sh) dan empat gambar
   soal ronde baca grafik (grafik_1..4). Disiapkan ke aset/ (tidak di-commit). window.__ready baru true setelah semua gambar termuat. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 }, R = K.d32rem || {};
  if (typeof Image === "undefined" || !g.document) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  const muat = f => { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; };
  Object.keys(R).forEach(k => R[k].forEach(i => muat(`film_${k}_${String(i).padStart(4, "0")}`)));
  [1, 2, 3, 4].forEach(i => muat("grafik_" + i));
  ["boneka_lembar", "boneka_uji_68", "boneka_uji_186"].forEach(muat);
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
