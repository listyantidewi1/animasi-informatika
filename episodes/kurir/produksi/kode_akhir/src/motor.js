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
  if (M.jatuh > 0) {
    M.jatuh -= dt;
    const redam = Math.max(0, 1 - 2.5 * dt);
    M.u *= redam; M.v *= redam; M.r *= redam;
    M.psi += M.r * dt;
    M.x += (M.u * fx + M.v * lx) * dt;
    M.z += (M.u * fz + M.v * lz) * dt;
    M.phi = dekati(M.phi, 1.35 * (M.phi < 0 ? -1 : 1), 4 * dt);
    if (M.jatuh <= 0) M.u = M.v = M.r = M.phi = M.phiV = 0;
    return;
  }

  // Tangan pengendara: gas, rem, dan setir berubah bertahap
  M.gas = dekati(M.gas, inp.gas ? 1 : 0, (inp.gas ? 3 : 6) * dt);
  M.rem = dekati(M.rem, inp.rem ? 1 : 0, (inp.rem ? 4 : 8) * dt);
  M.setir = dekati(M.setir, inp.setir, (inp.setir ? 2.6 : 4) * dt);

  // Bantuan setir: v² / R tidak boleh melebihi grip ban
  const dGrip = Math.atan((BK.bantuSetir * M.mu * g * L) / Math.max(1, M.u * M.u));
  const dMaks = Math.min(0.5 / (1 + (M.u / 6.5) ** 2) + 0.025, dGrip);
  M.delta = dekati(M.delta, M.setir * dMaks, 1.8 * dt);

  // Mundur: motor bebek didorong kaki, pelan dan tanpa selip
  if (inp.mundur && !inp.gas && M.u < 0.3) {
    M.u = Math.max(-1.3, M.u - 1.6 * dt);
    M.v = 0;
    M.r = (M.u * Math.tan(M.delta)) / L;
    M.psi += M.r * dt;
    M.x += M.u * fx * dt;
    M.z += M.u * fz * dt;
    M.glong = M.glat = M.gvert = 0;
    return;
  }

  // Suspensi: pegas dan peredam merasakan tonjolan di bawah kedua roda
  const hDepan = tinggiTanah(M.x + fx * BK.a, M.z + fz * BK.a);
  const hBelakang = tinggiTanah(M.x - fx * BK.b, M.z - fz * BK.b);
  const h = (hDepan + hBelakang) / 2, dh = (h - M.hLalu) / dt;
  M.hLalu = h;
  const Fpegas = Math.max(0, m * g + 2 * BK.k * (h - M.y) + 2 * BK.c * (dh - M.vy));
  const aVert = (Fpegas - m * g) / m;
  M.vy += aVert * dt;
  M.y += M.vy * dt;

  // Beban roda berpindah saat mengerem atau menarik gas: ΔFz = m · a · h / L
  const beban = Fpegas / (m * g), pindah = (m * M.ax * BK.h) / L;
  const Fzf = Math.max(0, (m * g * BK.b) / L * beban - pindah);
  const Fzr = Math.max(0, (m * g * BK.a) / L * beban + pindah);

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
  M.gripDepan = sf; M.gripBelakang = sr;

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
  if (!inp.mundur && M.u < 0) M.u = Math.min(0, M.u + 1.5 * dt);
  M.psi += M.r * dt;
  M.x += (M.u * fx + M.v * lx) * dt;
  M.z += (M.u * fz + M.v * lz) * dt;

  // Sudut miring: tan θ = v² / (g · R) = u · r / g
  const phiTarget = batasi(Math.atan((M.u * M.r) / g), -1, 1);
  M.phiV += ((phiTarget - M.phi) * 60 - M.phiV * 14) * dt;
  M.phi += M.phiV * dt;

  // Percepatan yang dirasakan paket di boks, dalam satuan g
  const maju = (M.u - M.uLalu) / dt;
  M.uLalu = M.u;
  M.glong += (maju / g - M.glong) * 0.2;
  M.glat += ((M.u * M.r) / g - M.glat) * 0.2;
  M.gvert += (aVert / g - M.gvert) * 0.25;

  // Tergelincir: ban belakang kehilangan grip saat melaju
  const beta = Math.atan2(M.v, Math.max(0.5, Math.abs(M.u)));
  if (M.u > 5 && (Math.abs(beta) > 0.42 || (sf >= 1 && sr >= 1 && Math.abs(ar) > 0.3))) {
    M.jatuh = 1.8;
    M.phi = beta > 0 ? -0.1 : 0.1;
  }
}
