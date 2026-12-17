import { renderer, scene, camera } from './dunia.js';
import { bangunKota, LUAS } from './kota.js';

bangunKota();

// Sementara: kamera terbang mengelilingi kota
let sudut = 0;
function loop() {
  sudut += 0.002;
  camera.position.set(LUAS / 2 + Math.cos(sudut) * 200, 70, LUAS / 2 + Math.sin(sudut) * 200);
  camera.lookAt(LUAS / 2, 0, LUAS / 2);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
