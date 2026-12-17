import * as THREE from 'three';
import { renderer, scene, camera } from './dunia.js';
import { bangunKota, P } from './kota.js';
import { buatMotor, langkahMotor } from './motor.js';
import { input } from './input.js';

bangunKota();
const motor = buatMotor(30, 2 * P - 1.75, -Math.PI / 2);
const datar = () => 0;

// Sementara: motor digambar sebagai kotak oranye
const kotak = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 1.9), new THREE.MeshStandardMaterial({ color: 0xff9a2a }));
scene.add(kotak);

// Langkah fisika tetap: 120 kali per detik, berapa pun FPS layarnya
const DT = 1 / 120;
let sisa = 0, lalu = performance.now();

function loop() {
  const sekarang = performance.now();
  const dt = Math.min(0.1, (sekarang - lalu) / 1000);
  lalu = sekarang;
  sisa += dt;
  while (sisa >= DT) {
    langkahMotor(motor, input, DT, datar);
    sisa -= DT;
  }
  kotak.position.set(motor.x, 0.6, motor.z);
  kotak.rotation.y = motor.psi;
  camera.position.set(motor.x + Math.sin(motor.psi) * 8, 4, motor.z + Math.cos(motor.psi) * 8);
  camera.lookAt(motor.x, 1, motor.z);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
