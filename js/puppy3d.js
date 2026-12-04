import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js';

const MODEL_URL = './assets/models/puppy.glb';

/** A Three.js puppy viewer. The primitive puppy is explicitly a visual prototype. */
export class Puppy3D {
  constructor(canvas, onStatus = () => {}) {
    this.canvas = canvas;
    this.onStatus = onStatus;
    this.clock = new THREE.Clock();
    this.pointer = new THREE.Vector2();
    this.lookTarget = new THREE.Vector2();
    this.mixer = null;
    this.model = null;
    this.fallback = null;
    this.actions = new Map();
    this.currentAction = null;
    this.disposed = false;
    this.loader = new GLTFLoader();

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    this.camera.position.set(0, 1.15, 4.7);
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene.add(new THREE.HemisphereLight(0xfff4e7, 0x8c7c75, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(-3, 5, 4);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xffc88c, 1.05);
    fill.position.set(3, 2, -2);
    this.scene.add(fill);

    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.addContactShadow();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas.parentElement);
    this.resize();

    this.createFallback();
    this.loadModel();
    this.animate();
  }

  addContactShadow() {
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.7, 48),
      new THREE.MeshBasicMaterial({ color: 0x533b30, transparent: true, opacity: 0.12, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.02, 0);
    shadow.scale.set(1.45, 0.48, 1);
    this.scene.add(shadow);
  }

  material(color, roughness = 0.78) {
    return new THREE.MeshStandardMaterial({ color, roughness });
  }

  sphere(parent, name, color, position, scale, material = null) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), material || this.material(color));
    mesh.name = name;
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    parent.add(mesh);
    return mesh;
  }

  createFallback() {
    const root = new THREE.Group();
    root.name = 'Puppy placeholder (not a rigged character)';
    const cream = this.material(0xf5dfbd);
    const caramel = this.material(0xb87545);
    const dark = this.material(0x302725, 0.35);
    const pink = this.material(0xd98b82);

    this.sphere(root, 'body', 0xecd1a9, [0, 0.59, 0], [0.58, 0.43, 0.8]);
    this.sphere(root, 'chest', 0xf7e8d2, [0, 0.55, 0.51], [0.4, 0.36, 0.26], cream);
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.02, 0.43);
    root.add(headPivot);
    this.sphere(headPivot, 'head', 0xf3ddbd, [0, 0.18, 0], [0.58, 0.55, 0.52], cream);
    this.sphere(headPivot, 'caramel-cap', 0xb87545, [0, 0.48, -0.07], [0.44, 0.2, 0.43], caramel);

    const ears = [];
    for (const side of [-1, 1]) {
      const ear = this.sphere(headPivot, `ear-${side}`, 0xb87545, [side * 0.48, 0.12, -0.03], [0.2, 0.38, 0.17], caramel);
      ear.rotation.z = side * -0.25;
      ears.push(ear);
      this.sphere(headPivot, `eye-${side}`, 0x302725, [side * 0.22, 0.2, 0.455], [0.065, 0.085, 0.045], dark);
      this.sphere(headPivot, `eye-glint-${side}`, 0xffffff, [side * 0.22 - 0.015, 0.23, 0.49], [0.018, 0.022, 0.012], this.material(0xffffff, 0.2));
      const leg = new THREE.Group();
      leg.position.set(side * 0.37, 0.35, side < 0 ? 0.48 : -0.48);
      root.add(leg);
      this.sphere(leg, `leg-${side}`, 0xf1dfc4, [0, -0.13, 0], [0.14, 0.29, 0.16], cream);
      this.sphere(leg, `paw-${side}`, 0xb87545, [0, -0.33, 0.045], [0.17, 0.1, 0.2], caramel);
    }

    this.sphere(headPivot, 'muzzle', 0xfff4e6, [0, -0.03, 0.43], [0.3, 0.2, 0.23], cream);
    this.sphere(headPivot, 'nose', 0x302725, [0, 0.04, 0.64], [0.09, 0.065, 0.075], dark);
    this.sphere(headPivot, 'mouth', 0x805047, [0, -0.17, 0.59], [0.055, 0.018, 0.025], pink);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.77, -0.68);
    tailPivot.rotation.x = -0.6;
    root.add(tailPivot);
    this.sphere(tailPivot, 'tail', 0xb87545, [0, 0.25, 0], [0.12, 0.34, 0.13], caramel).rotation.x = -0.5;

    this.world.add(root);
    this.fallback = { root, headPivot, tailPivot, ears };
    this.onStatus('prototype', 'Mô hình thử nghiệm 3D — chưa có rig/animation clips');
  }

  async loadModel() {
    try {
      const gltf = await this.loader.loadAsync(MODEL_URL);
      if (this.disposed) return;
      const model = gltf.scene;
      model.name = 'PUPPY rigged GLB';
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.75 / Math.max(size.y, size.x, size.z, 0.001);
      model.scale.setScalar(scale);
      const center = box.getCenter(new THREE.Vector3());
      model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
      this.world.remove(this.fallback.root);
      this.world.add(model);
      this.model = model;
      this.fallback = null;

      const bones = [];
      model.traverse((node) => { if (node.isBone) bones.push(node.name); });
      console.info('[PUPPY AI] GLB clips:', gltf.animations.map((clip) => clip.name));
      console.info('[PUPPY AI] GLB bones:', bones);
      this.mixer = new THREE.AnimationMixer(model);
      for (const clip of gltf.animations) {
        const action = this.mixer.clipAction(clip);
        this.actions.set(clip.name.toLowerCase(), action);
      }
      this.onStatus('model', bones.length ? `Mô hình rigged · ${gltf.animations.length} clips` : 'GLB tải được nhưng không phát hiện xương rig');
      this.play('idle');
    } catch (error) {
      // A missing model is expected on first setup; keep the clearly-labelled prototype.
      this.onStatus('prototype', 'Đang dùng mô hình thử nghiệm · thêm assets/models/puppy.glb');
      console.info(`[PUPPY AI] Chưa tải được ${MODEL_URL}; dùng mô hình thay thế.`, error.message);
    }
  }

  findAction(name) {
    const patterns = {
      idle: /idle|stand|look|rest/i,
      walk: /walk|stroll/i,
      run: /run|jog/i,
      sit: /sit|sitting/i,
      lie: /lie|down|sleep/i,
      jump: /jump|hop/i,
      happy: /happy|wag|joy|greet/i,
      pet: /pet|cuddle|stroke/i
    };
    const pattern = patterns[name];
    if (!pattern) return null;
    const entry = [...this.actions.entries()].find(([clipName]) => pattern.test(clipName));
    return entry ? entry[1] : null;
  }

  canPlay(name) { return Boolean(this.findAction(name)); }

  play(name, fade = 0.35) {
    const next = this.findAction(name);
    if (!next) return false;
    if (this.currentAction !== next) {
      next.reset().fadeIn(fade).play();
      this.currentAction?.fadeOut(fade);
      this.currentAction = next;
    }
    return true;
  }

  lookAt(x, y) {
    this.lookTarget.set(THREE.MathUtils.clamp(x, -0.3, 0.3), THREE.MathUtils.clamp(y, -0.17, 0.17));
  }

  setExpression(expression) { this.expression = expression; }

  tick(delta, elapsed) {
    this.mixer?.update(delta);
    if (this.fallback) {
      const { root, headPivot, tailPivot, ears } = this.fallback;
      root.position.y = Math.sin(elapsed * 1.7) * 0.025;
      headPivot.rotation.y += (this.lookTarget.x - headPivot.rotation.y) * Math.min(delta * 3, 1);
      headPivot.rotation.x += (this.lookTarget.y - headPivot.rotation.x) * Math.min(delta * 3, 1);
      tailPivot.rotation.z = Math.sin(elapsed * 4.2) * 0.42;
      ears.forEach((ear, index) => { ear.rotation.z = (index ? -1 : 1) * (0.25 + Math.sin(elapsed * 1.6) * 0.035); });
      const blink = Math.max(0.18, 1 - Math.pow(Math.max(0, Math.sin(elapsed * 0.73 + 1.8)), 40));
      root.traverse((node) => {
        if (node.name.startsWith('eye-') && !node.name.startsWith('eye-glint')) node.scale.y = 0.085 * blink;
      });
      if (this.expression === 'happy' || this.expression === 'pet') tailPivot.rotation.z *= 1.8;
    } else if (this.model) {
      const head = this.model.getObjectByName('Head') || this.model.getObjectByName('head');
      if (head) {
        head.rotation.y += (this.lookTarget.x - head.rotation.y) * Math.min(delta * 2.5, 1);
        head.rotation.x += (this.lookTarget.y - head.rotation.x) * Math.min(delta * 2.5, 1);
      }
    }
    this.renderer.render(this.scene, this.camera);
  }

  animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this.animate());
    if (document.hidden || !this.canvas.isConnected) return;
    const delta = Math.min(this.clock.getDelta(), 0.05);
    this.tick(delta, this.clock.elapsedTime);
  }

  resize() {
    if (!this.canvas.parentElement) return;
    const { width, height } = this.canvas.parentElement.getBoundingClientRect();
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  dispose() {
    this.disposed = true;
    this.resizeObserver?.disconnect();
    this.renderer.dispose();
  }
}
