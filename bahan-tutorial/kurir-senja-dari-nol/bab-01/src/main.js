import * as THREE from 'three';
import { renderer, scene, camera } from './dunia.js';

const kotak = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshNormalMaterial());
scene.add(kotak);
camera.lookAt(kotak.position);

function loop() {
  kotak.rotation.y += 0.01;
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
