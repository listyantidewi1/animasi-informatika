// Keadaan tombol: keyboard di laptop, tombol sentuh di HP
export const input = { gas: false, rem: false, setir: 0, mundur: false };
const tekan = {};

function hitung() {
  input.gas = !!(tekan.KeyW || tekan.ArrowUp || tekan.gas);
  input.rem = !!(tekan.KeyS || tekan.ArrowDown || tekan.rem);
  input.mundur = !!tekan.KeyR;
  const kiri = tekan.KeyA || tekan.ArrowLeft || tekan.kiri;
  const kanan = tekan.KeyD || tekan.ArrowRight || tekan.kanan;
  input.setir = (kiri ? 1 : 0) - (kanan ? 1 : 0);
}

addEventListener('keydown', (e) => { tekan[e.code] = true; hitung(); });
addEventListener('keyup', (e) => { tekan[e.code] = false; hitung(); });

for (const tombol of document.querySelectorAll('#sentuh button')) {
  const k = tombol.dataset.k;
  tombol.addEventListener('pointerdown', () => { tekan[k] = true; hitung(); });
  tombol.addEventListener('pointerup', () => { tekan[k] = false; hitung(); });
  tombol.addEventListener('pointerleave', () => { tekan[k] = false; hitung(); });
}
