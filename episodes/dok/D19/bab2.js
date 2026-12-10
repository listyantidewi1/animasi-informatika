/* D19 bab 2 — Menyambungkan Claude Code ke Ollama dan OpenRouter (perintah sama dengan skrip uji di repo). */
(function (g) {
  const K = g.Kiko, D = K.dok, L = K.d19, C = L.C;
  const { clamp, lerp, eio, eout } = D, ramp = L.ramp;
  const S = {}, CWD = "D:\\uji-gratis", BR = "uji-claude-code-gratis";
  S.b2_1 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); L.judul(ctx, "Semua skrip ada di GitHub", l, 0.2, { y: 200, size: 62 });
    L.pohon(ctx, 130, 260, 820, [["uji-gratis/", 0], ["PROMPT.md", 1], ["PROMPT_REMOTION.md", 1], ["RINGKASAN.md", 1], ["skrip/", 1], ["jalankan_peserta.ps1", 2], ["jalankan_remotion.ps1", 2], ["ukur_kecepatan.ps1", 2], ["log/", 1], ["video/", 1]],
      { judul: "laravel-tiga-bahasa", a: ramp(l, 0.4, 0.5), sorot: k => k === "skrip/" ? { a: ramp(l, D.at(b, "skrip yang"), 0.4) } : null });
    L.lencana(ctx, "cabang: " + BR, 1380, 520, C.kuning, l, D.at(b, "sudah ada"), { size: 30 });
    L.salin(BR, "uji-gratis/skrip/jalankan_peserta.ps1", ramp(l, 0.6, 0.4));
  };
  S.b2_2 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tP = D.at(b, "ollama pull");
    L.kotak(ctx, 130, 190, 560, 140, "Ollama", "menjalankan model AI di komputer sendiri", C.lokal, ramp(l, 0.2, 0.4), { size: 46 });
    const it = L.jadwal([{ cmd: "ollama pull qwen3.5:4b", at: tP, cps: 14, tunggu: 0.5 }, { out: ["pulling manifest", "pulling d8b0f5e9760c... 100% 3.3 GB", "success"], per: 0.5 }, { cmd: "ollama list", cps: 14 },
      { out: ["NAME          ID              SIZE", "qwen3.5:4b    d8b0f5e9760c    3.3 GB"], per: 0.3 }]);
    L.term(ctx, 130, 380, 1660, 440, it, l, t, { size: 32, cwd: CWD });
  };
  S.b2_3 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tA = D.at(b, "Artinya");
    L.kotak(ctx, 160, 400, 460, 180, "Claude Code", "bicara 'bahasa' Anthropic", C.merah, ramp(l, 0, 0.4), { size: 44 });
    L.kotak(ctx, 760, 380, 520, 220, "Ollama", "API kompatibel Anthropic", C.lokal, ramp(l, 0.4, 0.4), { size: 48 });
    L.kotak(ctx, 1420, 400, 360, 180, "qwen3.5:9b", "di laptop", C.lokal, ramp(l, tA, 0.4), { size: 38, mono: true });
    L.panah(ctx, 625, 490, 752, 490, C.inkG, ramp(l, 0.6, 0.4)); L.panah(ctx, 1285, 490, 1412, 490, C.inkG, ramp(l, tA + 0.3, 0.4));
    L.t(ctx, "localhost:11434", 1020, 660, 34, { mono: true, weight: 700, color: C.kuning, align: "center", a: ramp(l, 0.8, 0.4) });
  };
  S.b2_4 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const t0 = D.at(b, "ANTHROPIC BASE URL"), t1 = D.at(b, "ANTHROPIC AUTH TOKEN"), t2 = D.at(b, "ANTHROPIC API KEY"), t3 = D.at(b, "Lalu, jalankan");
    const it = L.jadwal([{ cmd: '$env:ANTHROPIC_BASE_URL = "http://localhost:11434"', at: t0, cps: 24 }, { cmd: '$env:ANTHROPIC_AUTH_TOKEN = "ollama"', at: t1, cps: 20 },
      { cmd: '$env:ANTHROPIC_API_KEY = ""', at: t2, cps: 18 }, { cmd: "claude --model qwen3.5:9b", at: t3, cps: 14 }]);
    L.term(ctx, 130, 170, 1660, 560, it, l, t, { size: 34, cwd: CWD, promptAkhir: false });
    L.salin(BR, "uji-gratis/skrip/jalankan_peserta.ps1", ramp(l, 0.3, 0.4));
  };
  S.b2_5 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tK = D.at(b, "Kami memakai"), tJ = D.at(b, "Kalau terlalu");
    L.lencana(ctx, "JEBAKAN", 260, 230, C.merah, l, 0.2, { size: 44, isi: true });
    L.catatan(ctx, "Prompt sistem Claude Code sangat panjang", ["context window Ollama harus besar: kami memakai 64K token"], 420, 170, 1380, l, D.at(b, "Prompt sistem"), { size: 32 });
    const it = L.jadwal([{ cmd: '$env:OLLAMA_CONTEXT_LENGTH = "65536"', at: tK, cps: 18 }, { cmd: "ollama serve", cps: 14 }]);
    L.term(ctx, 130, 420, 1660, 300, it, l, t, { size: 34, cwd: CWD, promptAkhir: false });
    L.t(ctx, "terlalu kecil → sebagian instruksi terpotong", 130, 790, 36, { weight: 700, color: C.kuning, a: ramp(l, tJ, 0.4) });
  };
  S.b2_6 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const t0 = D.at(b, "ANTHROPIC BASE URL"), tV = D.at(b, "tanpa v satu"), t1 = D.at(b, "ANTHROPIC AUTH TOKEN");
    const it = L.jadwal([{ cmd: '$env:ANTHROPIC_BASE_URL = "https://openrouter.ai/api"', at: t0, cps: 22 }, { cmd: '$env:ANTHROPIC_AUTH_TOKEN = $env:OPENROUTER_API_KEY', at: t1, cps: 22 },
      { cmd: '$env:ANTHROPIC_API_KEY = ""', at: t1 + 1.9, cps: 30 }, { cmd: "claude --model z-ai/glm-5.3-flash", at: t1 + 3.0, cps: 30 }]);
    L.term(ctx, 130, 170, 1660, 520, it, l, t, { size: 32, cwd: CWD, promptAkhir: false, judul: "Windows PowerShell — OpenRouter" });
    L.lencana(ctx, "tanpa /v1", 1500, 770, C.kuning, l, tV, { size: 40, rot: -0.03 });
    L.salin(BR, "uji-gratis/skrip/jalankan_peserta.ps1", ramp(l, 0.3, 0.4));
  };
  S.b2_7 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const tS = D.at(b, "Kami juga"), tH = D.at(b, "menghentikan");
    L.catatan(ctx, "API key = kata sandi", ["simpan di variabel lingkungan", "jangan tempel ke kode, chat, atau repository"], 130, 170, 860, l, 0.3, { size: 34, col: C.merah });
    const u = ramp(l, tS, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u;
      L.t(ctx, "pemakaian kredit (diperiksa tiap 20 detik)", 1060, 230, 30, { weight: 700, color: C.inkG });
      const f = clamp((l - tS) / 6) * 0.03; L.meter(ctx, 1060, 300, 720, f / 2, C.cloud, null, null, 1);
      ctx.fillStyle = C.merah; ctx.fillRect(1060 + 720 - 6, 280, 6, 104); L.t(ctx, "batas 2 USD", 1780, 420, 28, { mono: true, weight: 700, color: C.merah, align: "right" });
      L.t(ctx, "+" + f.toFixed(3).replace(".", ",") + " USD", 1060, 420, 32, { mono: true, weight: 700, color: C.cloud }); ctx.restore(); }
    L.lencana(ctx, "lewat 2 USD → uji dihentikan", 1420, 620, C.merah, l, tH, { size: 30 });
  };
  S.b2_8 = function (ctx, b, l, t) {
    L.latar(ctx, "gelap", t); const t50 = D.at(b, "lima puluh"), t1k = D.at(b, "seribu"), tR = D.at(b, "lebih dari seratus");
    L.judul(ctx, "Batas model gratis OpenRouter", l, 0.1, { y: 200, size: 60 });
    L.meter(ctx, 130, 340, 1500, 50 / 1000, C.lokal, "belum pernah membeli kredit", "50 request/hari", ramp(l, t50, 0.6));
    L.meter(ctx, 130, 520, 1500, 1, C.cloud, "pernah membeli kredit ≥ 10 USD", "1.000 request/hari", ramp(l, t1k, 0.8));
    const u = ramp(l, tR, 0.5); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; const x = 130 + 1500 * 112 / 1000; ctx.strokeStyle = C.merah; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x, 320); ctx.lineTo(x, 610); ctx.stroke(); ctx.setLineDash([]);
      L.t(ctx, "1 tugas di uji kami: 112 tool call", x + 20, 680, 34, { weight: 800, color: C.merah }); ctx.restore(); }
    L.sumber(ctx, "openrouter.ai/docs (limits), Des 2026", ramp(l, 0.5, 0.4));
  };
  L.reg(2, S);
})(typeof window !== "undefined" ? window : globalThis);
