/* D14 — pemuat tangkapan layar asli (halaman Laravel, GitHub, Hacker News, DEV, Rapira) yang disiapkan siapkan_aset.sh ke aset/
   (tidak di-commit). window.__ready baru true setelah semua gambar termuat. Penggunaan disetujui Bu Dewi 3 Des 2026. */
(function (g) {
  const K = g.Kiko, A = K.aset = { img: {}, n: 0, ok: 0 };
  if (typeof Image === "undefined" || !g.document) return;
  const base = (g.location && g.location.pathname.indexOf("/short/") >= 0 ? "../" : "") + "aset/";
  const F = ["bench_200", "bench_angka", "bench_build", "bench_judul", "bench_kesalahan", "bench_tabel", "blog_go_agentskills", "blog_go_alasan",
    "blog_go_judul", "blog_go_kode_route", "blog_rust_judul", "blog_rust_kode_route", "blog_rust_kode_storepost", "blog_rust_otorisasi",
    "dev_dosen_equalizer", "dev_dosen_judul", "dev_dosen_memori", "dev_hetzner", "dev_hetzner_judul", "dev_hetzner_oom", "gh_go", "gh_rust",
    "hn_ask", "hn_go", "rapira_judul", "rapira_orm", "rapira_tabel", "surat_dua_bulan", "surat_judul", "surat_kurasi", "surat_mingguan",
    "surat_pertanyaan", "surat_php", "web_go_hero", "web_rust_hero"];
  F.forEach(f => { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:" + f); }; im.src = base + f + ".jpg"; A.img[f] = im; });
  // gambar mini video sebelumnya (D09) untuk kartu penutup
  { A.n++; const im = new Image(); im.onload = () => { A.ok++; }; im.onerror = () => { A.ok++; (g.__missing = g.__missing || []).push("ASET:d09"); }; im.src = base.replace("aset/", "") + "../D09/thumbnail.jpg"; A.img.d09 = im; }
  let r = false;
  Object.defineProperty(g, "__ready", { configurable: true, get() { return r && A.ok >= A.n && (!g.document.fonts || g.document.fonts.status === "loaded"); }, set(v) { r = v; } });
})(typeof window !== "undefined" ? window : globalThis);
