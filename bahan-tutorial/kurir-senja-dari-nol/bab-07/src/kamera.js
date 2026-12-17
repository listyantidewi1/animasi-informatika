import * as THREE from 'three';

// Kamera pengejar: menyusul posisi di belakang motor dengan halus
const tujuan = new THREE.Vector3(), lihat = new THREE.Vector3();

export function ikutiMotor(camera, M, dt) {
  const fx = -Math.sin(M.psi), fz = -Math.cos(M.psi);
  const laju = Math.hypot(M.u, M.v);
  const jarak = 5.5 + laju * 0.12;
  tujuan.set(M.x - fx * jarak, M.y + 2.4 + laju * 0.03, M.z - fz * jarak);
  camera.position.lerp(tujuan, 1 - Math.exp(-5 * dt));
  lihat.set(M.x + fx * 4, M.y + 1.1, M.z + fz * 4);
  camera.lookAt(lihat);
  camera.fov = 60 + laju * 0.45;
  camera.updateProjectionMatrix();
}
