/* D20 — pemuat bingkai video hasil tugas Remotion para peserta (disiapkan siapkan_aset.sh ke aset/, tidak di-commit).
   window.__ready baru true setelah semua gambar termuat. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 }, R = K.d19rem;
  if (typeof Image === "undefined" || !g.document || !R) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  Object.keys(R).filter(k => typeof R[k] === "number" && k !== "fps").forEach(k => { for (let i = 1; i <= R[k]; i++) { const f = `rem_${k}_${String(i).padStart(3, "0")}`;
    A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; } });
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
