import { describe, it, expect } from 'vitest';
import { buatMotor, langkahMotor, lingkaranGesek } from '../src/motor.js';

const datar = () => 0;

// Simulasi pengereman penuh dari kecepatan tertentu, hasilnya jarak berhenti (meter)
function jarakRem(kmj, mu) {
  const M = buatMotor(0, 0, 0);
  M.u = kmj / 3.6;
  M.mu = mu;
  for (let i = 0; i < 2400 && M.u > 0; i++) {
    langkahMotor(M, { gas: false, rem: true, setir: 0 }, 1 / 120, datar);
  }
  return Math.hypot(M.x, M.z);
}

describe('lingkaran gesek', () => {
  it('gaya total tidak melebihi μ · Fz', () => {
    const [fx, fy] = lingkaranGesek(3000, 4000, 1000, 0.85);
    expect(Math.hypot(fx, fy)).toBeCloseTo(850, 5);
  });
  it('gaya kecil tidak diubah', () => {
    expect(lingkaranGesek(100, 200, 1000, 0.85).slice(0, 2)).toEqual([100, 200]);
  });
});

describe('pengereman', () => {
  it('dari 40 km/j di aspal kering berhenti kurang dari 10 meter', () => {
    const s = jarakRem(40, 0.85);
    console.log('jarak rem kering', s.toFixed(2), 'm');
    expect(s).toBeLessThan(10);
  });
  it('aspal basah membuat jarak rem lebih panjang', () => {
    const basah = jarakRem(40, 0.55);
    console.log('jarak rem basah', basah.toFixed(2), 'm');
    expect(basah).toBeGreaterThan(jarakRem(40, 0.85));
  });
});
