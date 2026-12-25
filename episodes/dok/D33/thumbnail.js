// Thumbnail D33 "HACKER SUDAH PEGANG PASSWORD BACKUP-MU. BISA DIHAPUS?". Tidak membocorkan jawaban (403/celengan tidak tampil).
(function () {
  const K = Kiko, L = K.d33, C = L.C, tt = 3.1;
  L.latar(ctx, tt, { merah: 0.8 });
  ctx.fillStyle = "rgba(4,6,11,0.45)"; ctx.fillRect(0, 0, 1920, 1080);
  D.glow(ctx, 1380, 560, 620, C.merah, 0.38);
  // terminal penyerang: perintah hapus semua snapshot, kursor menunggu Enter
  const R = { x: 1010, y: 120, w: 840, h: 330 };
  L.jendela(ctx, R, "toko", "root@toko: ~", {});
  const ln = [["root@toko:~# ", C.toko, "cat /etc/restic/toko.env"], ["", C.ink2, "RESTIC_REST_PASSWORD=eYX8EGg19..."], ["", C.ink2, "RESTIC_PASSWORD_FILE=/etc/restic/kunci-repo"],
              ["root@toko:~# ", C.toko, "restic forget --prune \\"], ["", C.ink, "  $(restic snapshots -q --json | jq ...)"]];
  ln.forEach(([p, cp, s], i) => { const y = R.y + 98 + i * 46; let x = R.x + 30; if (p) { L.t(ctx, p, x, y, 27, { mono: true, weight: 700, color: cp }); x += 228; } L.t(ctx, s, x, y, 27, { mono: true, weight: 600, color: i >= 3 ? "#FFFFFF" : C.ink2, fit: R.w - (x - R.x) - 24 }); });
  ctx.fillStyle = C.ink; ctx.fillRect(R.x + 30, R.y + 98 + 4 * 46 + 18, 16, 30);
  // penyerang di depan, gudang di belakang menunggu
  L.mesin(ctx, 1690, 960, 1.05, "gudang", tt, { glow: true });
  L.penyerang(ctx, 1250, 1080, 1.55, tt, {});
  // tombol Enter yang siap ditekan
  ctx.save(); ctx.translate(1520, 640); ctx.rotate(-0.06);
  ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.beginPath(); ctx.roundRect(-128, -50, 270, 128, 22); ctx.fill();
  ctx.fillStyle = "#E9EEF7"; ctx.beginPath(); ctx.roundRect(-140, -66, 270, 124, 22); ctx.fill();
  ctx.strokeStyle = C.merah; ctx.lineWidth = 6; ctx.stroke();
  L.t(ctx, "Enter ↵", -5, 16, 60, { weight: 800, color: "#141A26", align: "center" }); ctx.restore();
  const T = [["HACKER", C.ink, 150], ["SUDAH PEGANG", C.ink, 104], ["PASSWORD", C.kuning, 150], ["BACKUP-MU.", C.kuning, 150], ["BISA DIHAPUS?", C.merah, 116]];
  let y = 70; T.forEach(([s, col, sz]) => { y += sz * 1.02; ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 26; L.t(ctx, s, 80, y, sz, { weight: 900, color: col, fit: 880 }); ctx.restore(); y += sz * 0.12; });
  ctx.fillStyle = C.gudang; ctx.fillRect(80, 950, 760, 72); L.t(ctx, "TUTORIAL RESTIC · 2 VPS UBUNTU", 460, 1001, 44, { weight: 900, color: "#06121A", align: "center", fit: 720 });
})();
