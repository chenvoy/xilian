import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const container = document.getElementById('scene-container');
const card = document.getElementById('planet-card');
const planetName = document.getElementById('planet-name');
const planetFact = document.getElementById('planet-fact');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 100);
camera.position.set(0, 1, 4);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 2.2;
controls.maxDistance = 8;

const light = new THREE.DirectionalLight(0xffffff, 1.15);
light.position.set(4, 3, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0x7a8db8, 0.4));

const planet = new THREE.Mesh(
  new THREE.SphereGeometry(1, 64, 64),
  new THREE.MeshStandardMaterial({ color: 0x3e7bcf, roughness: 0.8, metalness: 0.05 })
);
planet.userData = {
  name: 'Oceanic-4',
  fact: 'Oceanic-4 is a water-rich world with glowing plankton storms visible from orbit.'
};
scene.add(planet);

const stars = new THREE.Points(
  new THREE.BufferGeometry().setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      Array.from({ length: 900 }, () => (Math.random() - 0.5) * 60),
      3
    )
  ),
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, sizeAttenuation: true })
);
scene.add(stars);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener('click', (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const [hit] = raycaster.intersectObject(planet, false);

  if (!hit) {
    card.classList.add('hidden');
    card.setAttribute('aria-hidden', 'true');
    return;
  }

  planetName.textContent = planet.userData.name;
  planetFact.textContent = planet.userData.fact;
  card.classList.remove('hidden');
  card.setAttribute('aria-hidden', 'false');
});

function onResize() {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}
window.addEventListener('resize', onResize);

function animate() {
  planet.rotation.y += 0.002;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
