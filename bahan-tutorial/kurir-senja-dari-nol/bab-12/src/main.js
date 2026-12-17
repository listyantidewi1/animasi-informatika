import { renderer, scene, camera } from './dunia.js';
import { bangunKota, tinggiTanah, P } from './kota.js';
import { buatMotor, langkahMotor } from './motor.js';
import { buatModelMotor, perbaruiModel } from './model.js';
import { input } from './input.js';
import { ikutiMotor } from './kamera.js';
import { tabrakMotor } from './tabrakan.js';
import { buatLaluLintas, langkahLaluLintas, terobosMerah, mobil } from './lalulintas.js';
import { misi, pesananBaru, langkahMisi, benturan, denda } from './misi.js';
import { perbaruiHud } from './hud.js';
import { cuaca, pasangCuaca, langkahCuaca } from './cuaca.js';

bangunKota();
buatLaluLintas();
pasangCuaca();
const motor = buatMotor(30, 2 * P - 1.75, -Math.PI / 2);
const model = buatModelMotor();

// Langkah fisika tetap: 120 kali per detik, berapa pun FPS layarnya
const DT = 1 / 120;
let sisa = 0, lalu = performance.now(), waktu = 0, mulai = false;

function loop() {
  const sekarang = performance.now();
  const dt = Math.min(0.1, (sekarang - lalu) / 1000);
  lalu = sekarang;
  sisa += dt;
  while (sisa >= DT) {
    motor.mu = cuaca.mu;
    langkahMotor(motor, input, DT, tinggiTanah);
    const dv = tabrakMotor(motor, mobil);
    if (dv > 0.6) benturan(motor, dv);
    langkahLaluLintas(DT, waktu, motor);
    if (terobosMerah(motor, waktu)) denda(5000);
    langkahMisi(motor, DT);
    waktu += DT;
    sisa -= DT;
  }
  if (!mulai && input.gas) {
    mulai = true;
    pesananBaru();
  }
  perbaruiModel(model, motor, dt);
  ikutiMotor(camera, motor, dt);
  langkahCuaca(dt, model.lampu);
  perbaruiHud(motor, misi, dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
