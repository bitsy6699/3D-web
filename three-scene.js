// three-scene.js
// Three.js scene untuk hero section — model 3D dari ./asset/mascot.glb
// Menggunakan CDN full URL agar tidak ada bare module specifier error.

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/controls/OrbitControls.js';
// import { RGBELoader } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/RGBELoader.js';

/**
 * Initializes the Three.js scene inside #hero-3d-container.
 * Called by script.js on DOMContentLoaded.
 */
export function initThreeScene() {
  const container = document.getElementById('hero-3d-container');
  if (!container) {
    console.warn('[Three.js] Container #hero-3d-container tidak ditemukan.');
    return;
  }

  // ── Scene ─────────────────────────────────────────────
  const scene = new THREE.Scene();
  scene.background = null; // Transparent background agar hanya objek terlihat

  // ── Camera ────────────────────────────────────────────
  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    500
  );
  camera.position.set(0, 1.5, 5);

  // ── Renderer ──────────────────────────────────────────
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const initialWidth = container.clientWidth || Math.max(container.offsetWidth, 480);
  const initialHeight = container.clientHeight || Math.max(container.offsetHeight, 600);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(initialWidth, initialHeight, false);
  renderer.setClearColor(0x000000, 0);
  renderer.setClearAlpha(0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.domElement.style.background = 'transparent';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  // ── Lighting ──────────────────────────────────────────
  // Ambient: Terang merata agar model selalu terlihat
  const ambient = new THREE.AmbientLight(0xffffff, 2.0);
  scene.add(ambient);

  // Key light
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
  keyLight.position.set(5, 10, 7);
  scene.add(keyLight);

  // Fill light (biru lembut dari kiri bawah)
  const fillLight = new THREE.DirectionalLight(0x8899ff, 1.0);
  fillLight.position.set(-5, -2, -5);
  scene.add(fillLight);

  // Rim light (dari belakang atas)
  const rimLight = new THREE.DirectionalLight(0xffd0ff, 0.8);
  rimLight.position.set(0, 10, -10);
  scene.add(rimLight);

  // HDRI loader dimatikan untuk menghindari masalah shader / WebGL context loss.

  // ── OrbitControls ─────────────────────────────────────
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enableZoom = false;
  controls.minDistance = 5;
  controls.maxDistance = 6;
  controls.enablePan = false;
  controls.autoRotate = true;       // Rotasi otomatis agar model terlihat dinamis
  controls.autoRotateSpeed = 1.5;
  controls.target.set(0, 1, 0);
  controls.update();

  // ── GLTF Loader ───────────────────────────────────────
  const gltfLoader = new GLTFLoader();

  console.log('[Three.js] Mulai memuat model: ./asset/mascot.glb');

  gltfLoader.load(
    new URL('./asset/mascot.glb', import.meta.url).toString(),
    (gltf) => {
      const model = gltf.scene;

      // Hitung bounding box sebelum scaling
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);

      // Scale model lebih besar agar tampil lebih impresif
      const targetSize = 2.8;
      model.scale.setScalar(targetSize / maxDim);

      // Hitung ulang bounding box SETELAH scaling
      box.setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());

      // Tempatkan model: tengah di X/Z, alas di Y=0
      model.position.set(-center.x, -box.min.y, -center.z);

      scene.add(model);

      // Arahkan kamera ke tengah model
      const modelHeight = box.getSize(new THREE.Vector3()).y;
      controls.target.set(0, modelHeight / 2, 0);
      controls.update();

      console.log(
        '[Three.js] Model berhasil dimuat! Ukuran asli:',
        size.x.toFixed(2), 'x', size.y.toFixed(2), 'x', size.z.toFixed(2)
      );
    },
    (progress) => {
      if (progress.total > 0) {
        const pct = Math.round((progress.loaded / progress.total) * 100);
        console.log(`[Three.js] Loading... ${pct}%`);
      }
    },
    (error) => {
      console.error('[Three.js] Gagal memuat model GLB:', error);
      const msg = document.createElement('div');
      msg.style.position = 'absolute';
      msg.style.inset = '0';
      msg.style.display = 'flex';
      msg.style.alignItems = 'center';
      msg.style.justifyContent = 'center';
      msg.style.padding = '16px';
      msg.style.textAlign = 'center';
      msg.style.color = '#f8fafc';
      msg.style.background = 'rgba(5, 7, 15, 0.75)';
      msg.style.backdropFilter = 'blur(8px)';
      msg.style.border = '1px solid rgba(255,255,255,0.1)';
      msg.style.borderRadius = '32px';
      msg.style.margin = 'auto';
      msg.innerHTML = `Gagal memuat model 3D.\n(Asset: ./asset/mascot.glb)\nCek Console untuk detail.`;
      container.appendChild(msg);
    }
  );

  // ── Resize Handler ────────────────────────────────────
  function onWindowResize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onWindowResize);

  // Update rendering after layout stabilizes, if initial container size was not ready yet.
  requestAnimationFrame(onWindowResize);

  // ── Render Loop ───────────────────────────────────────
  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}
