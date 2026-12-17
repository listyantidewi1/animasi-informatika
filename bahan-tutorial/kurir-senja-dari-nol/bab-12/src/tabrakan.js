import { dinding, tiang } from './kota.js';

// Motor diwakili tiga lingkaran (depan, tengah, belakang) berjari-jari 34 cm
const R = 0.34, PANTUL = 0.18;

// Dorong motor keluar sejauh "dalam", lalu pantulkan kecepatannya
function dorong(M, nx, nz, dalam, ovx, ovz) {
  M.x += nx * dalam;
  M.z += nz * dalam;
  const fx = -Math.sin(M.psi), fz = -Math.cos(M.psi);
  const lx = -Math.cos(M.psi), lz = Math.sin(M.psi);
  const rvx = M.u * fx + M.v * lx - ovx, rvz = M.u * fz + M.v * lz - ovz;
  const vn = rvx * nx + rvz * nz;
  if (vn >= 0) return 0;
  const tx = (rvx - vn * nx) * 0.75, tz = (rvz - vn * nz) * 0.75;
  const bx = ovx + tx - PANTUL * vn * nx, bz = ovz + tz - PANTUL * vn * nz;
  M.u = bx * fx + bz * fz;
  M.v = bx * lx + bz * lz;
  return -vn;
}

// Lingkaran lawan kotak: cari titik kotak yang paling dekat dengan pusat lingkaran
function lawanKotak(M, cx, cz, k, vx = 0, vz = 0) {
  const px = Math.max(k.x0, Math.min(k.x1, cx));
  const pz = Math.max(k.z0, Math.min(k.z1, cz));
  const dx = cx - px, dz = cz - pz, d = Math.hypot(dx, dz);
  if (d >= R) return 0;
  if (d > 1e-5) return dorong(M, dx / d, dz / d, R - d, vx, vz);
  const keluar = [[cx - k.x0, -1, 0], [k.x1 - cx, 1, 0], [cz - k.z0, 0, -1], [k.z1 - cz, 0, 1]];
  const [jarak, nx, nz] = keluar.sort((a, b) => a[0] - b[0])[0];
  return dorong(M, nx, nz, jarak + R, vx, vz);
}

export function tabrakMotor(M, mobil) {
  if (M.jatuh > 0) return 0;
  let terkeras = 0;
  for (const s of [0.62, 0, -0.6]) {
    const cx = M.x - Math.sin(M.psi) * s, cz = M.z - Math.cos(M.psi) * s;
    for (const k of dinding) terkeras = Math.max(terkeras, lawanKotak(M, cx, cz, k));
    for (const c of mobil) terkeras = Math.max(terkeras, lawanKotak(M, cx, cz, c.kotak, c.vx, c.vz));
    for (const t of tiang) {
      const dx = cx - t.x, dz = cz - t.z, d = Math.hypot(dx, dz);
      if (d < R + t.r && d > 1e-5) {
        terkeras = Math.max(terkeras, dorong(M, dx / d, dz / d, R + t.r - d, 0, 0));
      }
    }
  }
  return terkeras;
}
