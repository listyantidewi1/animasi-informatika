import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.55;
document.body.appendChild(renderer.domElement);

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1500);
camera.position.set(0, 6, 14);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// Langit senja: Sky menghitung warna langit dari posisi matahari
const sky = new Sky();
sky.scale.setScalar(1000);
scene.add(sky);
const langit = sky.material.uniforms;
langit.turbidity.value = 8;
langit.rayleigh.value = 2.5;
langit.mieCoefficient.value = 0.006;
langit.mieDirectionalG.value = 0.85;

export const matahari = new THREE.DirectionalLight(0xffc89a, 3);
scene.add(matahari, matahari.target);
export const cahayaLangit = new THREE.HemisphereLight(0xa8c0ff, 0x3a2a20, 0.8);
scene.add(cahayaLangit);
scene.fog = new THREE.Fog(0xc89880, 90, 520);

// Pantulan lingkungan: langit dipotret sekali menjadi environment map
const pmrem = new THREE.PMREMGenerator(renderer);
let lingkungan = null;
export function aturMatahari(tinggi, potret = true) {
  const arah = new THREE.Vector3().setFromSphericalCoords(
    1, THREE.MathUtils.degToRad(90 - tinggi), THREE.MathUtils.degToRad(200));
  langit.sunPosition.value.copy(arah);
  matahari.position.copy(arah).multiplyScalar(200);
  if (!potret) return;
  const studio = new THREE.Scene();
  studio.add(sky);
  if (lingkungan) lingkungan.dispose();
  lingkungan = pmrem.fromScene(studio).texture;
  scene.add(sky);
  scene.environment = lingkungan;
}
aturMatahari(6);
