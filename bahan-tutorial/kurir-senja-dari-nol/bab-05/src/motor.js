// Fisika motor bebek: model sepeda (bicycle model), dihitung 120 kali per detik.
// File ini sengaja tidak memakai Three.js supaya bisa diuji dengan Vitest.
export const BK = {
  m: 205, Iz: 42, a: 0.62, b: 0.66, h: 0.62,
  P: 5600, Fmax: 950, Fbf: 1750, Fbr: 950, Ceb: 12,
  CdA: 0.62, Crr: 0.016, Cf: 15, Cr: 17,
  ks: 7, vGyro: 12, bantuSetir: 0.75, k: 24000, c: 2100,
};
const g = 9.81;
const dekati = (a, b, d) => (a < b ? Math.min(b, a + d) : Math.max(b, a - d));
const batasi = (x, a, b) => Math.max(a, Math.min(b, x));

export function buatMotor(x, z, psi) {
  return {
    x, z, psi, u: 0, v: 0, r: 0, delta: 0, phi: 0, phiV: 0,
    gas: 0, rem: 0, setir: 0, mu: 0.85, ax: 0,
    y: 0, vy: 0, hLalu: 0, glong: 0, glat: 0, gvert: 0, uLalu: 0, jatuh: 0,
  };
}

// Lingkaran gesek: gaya ban total tidak boleh melebihi μ · Fz
export function lingkaranGesek(Fx, Fy, Fz, mu) {
  const maks = mu * Fz, total = Math.hypot(Fx, Fy);
  if (total > maks && total > 1e-6) {
    const k = maks / total;
    return [Fx * k, Fy * k, 1];
  }
  return [Fx, Fy, maks > 0 ? total / maks : 1];
}

export function langkahMotor(M, inp, dt, tinggiTanah) {
  const L = BK.a + BK.b, m = BK.m;
  const fx = -Math.sin(M.psi), fz = -Math.cos(M.psi);
  const lx = -Math.cos(M.psi), lz = Math.sin(M.psi);

  // Tangan pengendara: gas, rem, dan setir berubah bertahap
  M.gas = dekati(M.gas, inp.gas ? 1 : 0, (inp.gas ? 3 : 6) * dt);
  M.rem = dekati(M.rem, inp.rem ? 1 : 0, (inp.rem ? 4 : 8) * dt);
  M.setir = dekati(M.setir, inp.setir, (inp.setir ? 2.6 : 4) * dt);

  // Makin cepat, setir makin sedikit diputar
  const dMaks = 0.5 / (1 + (M.u / 6.5) ** 2) + 0.025;
  M.delta = dekati(M.delta, M.setir * dMaks, 1.8 * dt);

  // Beban roda: berat motor dibagi ke roda depan dan belakang
  const Fzf = (m * g * BK.b) / L;
  const Fzr = (m * g * BK.a) / L;

  // Gaya dorong roda belakang, rem mesin, dan rem depan-belakang
  const arah = M.u >= 0 ? 1 : -1;
  let Fxr = M.gas * Math.min(BK.Fmax, BK.P / Math.max(1.5, Math.abs(M.u)));
  if (M.u > 0) Fxr -= (1 - M.gas) * BK.Ceb * M.u;
  let Fxf = 0;
  if (M.u !== 0) {
    Fxf -= arah * Math.min(M.rem * BK.Fbf, 0.85 * M.mu * Fzf);
    Fxr -= arah * Math.min(M.rem * BK.Fbr, 0.7 * M.mu * Fzr);
  } else if (M.rem > 0.05) Fxr = 0;

  // Sudut slip ban menghasilkan gaya samping
  const us = Math.max(Math.abs(M.u), 3);
  const af = Math.atan2(M.v + BK.a * M.r, us) - M.delta * arah;
  const ar = Math.atan2(M.v - BK.b * M.r, us);
  let Fyf = -BK.Cf * Fzf * af, Fyr = -BK.Cr * Fzr * ar, sf, sr;
  [Fxf, Fyf, sf] = lingkaranGesek(Fxf, Fyf, Fzf, M.mu);
  [Fxr, Fyr, sr] = lingkaranGesek(Fxr, Fyr, Fzr, M.mu);

  // Hambatan udara ½ρ·CdA·v² dan hambatan gulir Crr·m·g
  const hambat = 0.5 * 1.2 * BK.CdA * M.u * Math.abs(M.u) + (M.u !== 0 ? BK.Crr * m * g * arah : 0);
  const cd = Math.cos(M.delta), sd = Math.sin(M.delta);
  const rKin = (M.u * Math.tan(M.delta)) / L;
  const FX = Fxf * cd - Fyf * sd + Fxr - hambat;
  const FY = Fxf * sd + Fyf * cd + Fyr;
  const MZ = BK.a * (Fxf * sd + Fyf * cd) - BK.b * Fyr
    - BK.Iz * BK.ks * (1 + Math.abs(M.u) / BK.vGyro) * (M.r - rKin);

  // Integrasi: hukum Newton untuk maju, samping, dan putar
  const u0 = M.u;
  M.ax = FX / m;
  M.u += (M.ax + M.v * M.r) * dt;
  M.v += (FY / m - M.u * M.r) * dt;
  M.r += (MZ / BK.Iz) * dt;
  if (Math.abs(M.u) < 3) {
    const k = batasi((Math.abs(M.u) - 0.4) / 2.6, 0, 1);
    M.r = rKin + (M.r - rKin) * k;
    M.v *= k;
  }
  if ((u0 > 0 && M.u < 0) || (u0 < 0 && M.u > 0)) M.u = 0;
  M.psi += M.r * dt;
  M.x += (M.u * fx + M.v * lx) * dt;
  M.z += (M.u * fz + M.v * lz) * dt;
}
