// Hero visual: semaglutide (GLP-1 analogue) as an iridescent glass ribbon, with its fatty acid side chain.
// Idealised geometry (α-helix radius 2.3 Å, 1.5 Å rise, 100°/residue), not crystallographic coordinates.
import * as THREE from './vendor/three-0.170.0.module.min.js';

const smooth = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function mountMolecule(container) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let needsRender = true;
  motion.addEventListener('change', () => { needsRender = true; });

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  // Coloured dome: reflections (PMREM) and what is seen through the glass (refraction cube map).
  // Two Trajectify palettes: light glass on the light page, deep blue glass on the dark page.
  const PALETTES = {
    light: { left: '#214c83', right: '#5fa0e6', top: '#8fb0d8', bottom: '#d9ebfa', front: '#f6f9fd', back: '#c4d2e3',
             tint: '#ffffff', reflectivity: 0.9, shine: 2.0, exposure: 1.0 },
    dark:  { left: '#2a62b0', right: '#5a9be0', top: '#7fa6d6', bottom: '#3a5578', front: '#6d86a8', back: '#2c3d55',
             tint: '#303234', reflectivity: 0.9, shine: 1.6, exposure: 1.15 },
  };
  const pmrem = new THREE.PMREMGenerator(renderer);
  const refractRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType });
  refractRT.texture.mapping = THREE.CubeRefractionMapping;
  const cubeCamera = new THREE.CubeCamera(0.1, 100, refractRT);

  const core = new THREE.MeshBasicMaterial({
    envMap: refractRT.texture, refractionRatio: 0.72, combine: THREE.MixOperation,
  });
  const shell = new THREE.MeshPhysicalMaterial({
    color: '#000000', metalness: 0, roughness: 0.06,
    iridescence: 0.55, iridescenceIOR: 1.3, iridescenceThicknessRange: [250, 1000],
    clearcoat: 1, clearcoatRoughness: 0.03,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  });

  let environment;
  function applyPalette(p) {
    needsRender = true;
    const envScene = new THREE.Scene();
    const dome = new THREE.SphereGeometry(20, 96, 48);
    const C = k => new THREE.Color(p[k]);
    const [left, right, top, bottom, front, back] = ['left', 'right', 'top', 'bottom', 'front', 'back'].map(C);
    const cols = [];
    const n = new THREE.Vector3();
    for (let i = 0; i < dome.attributes.position.count; i++) {
      n.fromBufferAttribute(dome.attributes.position, i).normalize();
      const c = back.clone();
      c.lerp(front, smooth(-0.2, 0.9, n.z));
      c.lerp(left, smooth(0.0, 0.6, -n.x));
      c.lerp(right, smooth(0.0, 0.6, n.x));
      c.lerp(top, smooth(0.35, 0.95, n.y) * 0.8);
      c.lerp(bottom, smooth(0.4, 0.95, -n.y) * 0.5);
      cols.push(c.r, c.g, c.b);
    }
    dome.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
    envScene.add(new THREE.Mesh(dome, material));

    // A toggle replaces the whole render target, including its framebuffer.
    environment?.dispose();
    environment = pmrem.fromScene(envScene, 0.015);
    scene.environment = environment.texture;
    cubeCamera.update(renderer, envScene);
    material.dispose();
    dome.dispose();
    core.color.set(p.tint);
    core.reflectivity = p.reflectivity;
    shell.envMapIntensity = p.shine;
    renderer.toneMappingExposure = p.exposure;
  }
  const syncPalette = () => applyPalette(PALETTES[document.documentElement.dataset.theme]);
  syncPalette();
  window.addEventListener('trajectify:theme', syncPalette);

  // ---- Backbone: N-terminal coil, one long helix (Thr13-Val35), short C-terminal coil
  const N = 31, R = 2.3, RISE = 1.5, TURN = THREE.MathUtils.degToRad(100), STEP = 3.6;
  const ACYL = 19;   // Lys26 carries the fatty side chain
  const P = new Array(N);
  const helix = (() => {
    const first = V(-14, -2, 0), axis = V(1, 0.25, 0).normalize();
    const u = V(0, 0, 1).projectOnPlane(axis).normalize();
    const v = new THREE.Vector3().crossVectors(axis, u);
    const origin = first.clone().addScaledVector(u, -R);
    for (let k = 0; k <= 22; k++) {
      const a = k * TURN;
      P[6 + k] = origin.clone().addScaledVector(axis, k * RISE)
        .addScaledVector(u, R * Math.cos(a)).addScaledVector(v, R * Math.sin(a));
    }
    return { origin, axis, from: 6, to: 28 };
  })();
  const walk = (start, dir, indices, bendAxis, bend) => {
    let p = start.clone();
    const d = dir.clone().normalize(), ax = bendAxis.clone().normalize();
    for (const i of indices) {
      d.applyAxisAngle(ax, bend);
      p = p.clone().addScaledVector(d, STEP);
      P[i] = p;
    }
  };
  walk(P[6], V(-1, -0.6, 0.7), [5, 4, 3, 2, 1, 0], V(0.3, 1, 0.2), 0.75);
  walk(P[28], V(1, -0.2, 0.5), [29, 30], V(0, 0, 1), -0.5);

  // ---- Ribbon: wide flat band in the helix, rounded tube in coils
  const ribbon = (() => {
    const curve = new THREE.CatmullRomCurve3(P, false, 'centripetal');
    const SAMPLES = (N - 1) * 18, RING = 28;
    const positions = [], indices = [];
    let prevN = null;
    for (let s = 0; s <= SAMPLES; s++) {
      const t = s / SAMPLES, f = t * (N - 1);
      const p = curve.getPoint(t);
      const T = curve.getTangent(t).normalize();
      const Nrm = (prevN ? prevN.clone() : V(0, 0, 1)).projectOnPlane(T).normalize();
      const w = smooth(helix.from - 0.8, helix.from + 0.6, f) * (1 - smooth(helix.to - 0.6, helix.to + 0.8, f));
      if (w > 0) {
        const rel = p.clone().sub(helix.origin);
        const radial = rel.sub(helix.axis.clone().multiplyScalar(rel.dot(helix.axis))).projectOnPlane(T).normalize();
        if (radial.dot(Nrm) < 0) radial.negate();
        Nrm.lerp(radial, w).normalize();
      }
      prevN = Nrm;
      const B = new THREE.Vector3().crossVectors(T, Nrm).normalize();
      const taper = Math.max(smooth(0, 0.6, f) * smooth(0, 0.6, (N - 1) - f), 0.02);
      const width = THREE.MathUtils.lerp(1.4, 3.0, w) * taper;
      const thick = THREE.MathUtils.lerp(1.3, 0.8, w) * taper;
      for (let j = 0; j < RING; j++) {
        const th = (j / RING) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th);
        const x = Math.sign(c) * Math.pow(Math.abs(c), 0.5) * width / 2;
        const y = Math.sign(sn) * Math.pow(Math.abs(sn), 0.5) * thick / 2;
        const v = p.clone().addScaledVector(B, x).addScaledVector(Nrm, y);
        positions.push(v.x, v.y, v.z);
      }
      if (s > 0) {
        const a0 = (s - 1) * RING, b0 = s * RING;
        for (let j = 0; j < RING; j++) {
          const j1 = (j + 1) % RING;
          indices.push(a0 + j, b0 + j, a0 + j1, a0 + j1, b0 + j, b0 + j1);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  })();

  // ---- Fatty side chain: Lys - OEG - OEG - γGlu - C18 diacid, zig-zag ball-and-stick
  const chain = (() => {
    const elements = 'CCCCN' + 'CCOCCOCCN'.repeat(2) + 'CCCCN' + 'C'.repeat(18) + 'O';
    const ca = P[ACYL];
    const rel = ca.clone().sub(helix.origin);
    const out = rel.sub(helix.axis.clone().multiplyScalar(rel.dot(helix.axis))).normalize();
    const ADV = 1.27, ZIG = 0.43;
    const guidePts = [ca.clone()];
    const dir = out.clone(), ax = V(0.2, 0.3, 1).normalize();
    const segs = Math.ceil(elements.length * ADV / 4) + 2;
    for (let i = 0; i < segs; i++) {
      dir.applyAxisAngle(ax, 0.55 * Math.sin(i * 0.6 + 0.8)).normalize();
      guidePts.push(guidePts[i].clone().addScaledVector(dir, 4));
    }
    const guide = new THREE.CatmullRomCurve3(guidePts, false, 'centripetal');
    const total = guide.getLength();
    const pos = [];
    let prevN = null;
    for (let k = 0; k < elements.length; k++) {
      const u = Math.min((1.6 + k * ADV) / total, 1);
      const p = guide.getPointAt(u), T = guide.getTangentAt(u);
      const Nrm = (prevN ? prevN.clone() : helix.axis.clone()).projectOnPlane(T).normalize();
      prevN = Nrm;
      pos.push(p.addScaledVector(Nrm, k % 2 ? ZIG : -ZIG));
    }
    const sphere = new THREE.SphereGeometry(1, 32, 16);
    const stick = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true);
    const group = new THREE.Group();
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0);
    for (const mat of [core, shell]) {
      const balls = new THREE.InstancedMesh(sphere, mat, pos.length);
      pos.forEach((p, i) => {
        const r = elements[i] === 'C' ? 0.78 : 0.9;
        balls.setMatrixAt(i, m.compose(p, q.identity(), V(r, r, r)));
      });
      const bonds = new THREE.InstancedMesh(stick, mat, pos.length);
      const pts = [ca, ...pos];
      for (let i = 0; i < pos.length; i++) {
        const a = pts[i], b = pts[i + 1], d = b.clone().sub(a);
        q.setFromUnitVectors(up, d.clone().normalize());
        bonds.setMatrixAt(i, m.compose(a.clone().add(b).multiplyScalar(0.5), q, V(0.3, d.length(), 0.3)));
      }
      group.add(bonds, balls);
    }
    return group;
  })();

  const inner = new THREE.Group();
  inner.add(new THREE.Mesh(ribbon, core), new THREE.Mesh(ribbon, shell), chain);
  const bounds = new THREE.Box3().setFromObject(inner).getBoundingSphere(new THREE.Sphere());
  inner.position.copy(bounds.center).negate();
  const molecule = new THREE.Group();
  molecule.add(inner);
  molecule.scale.setScalar(3.2 / bounds.radius);
  const pivot = new THREE.Group();
  pivot.rotation.set(0.25, -0.35, 0.08);
  pivot.add(molecule);
  scene.add(pivot);

  // ---- Size, drag to rotate, render only while visible
  function resize() {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // On narrow screens let the molecule run past the sides rather than shrink
    camera.position.z = camera.aspect < 1 ? 8.5 / camera.aspect * 0.5 : innerWidth < 1360 ? 12.6 : 10.4;
    camera.updateProjectionMatrix();
    needsRender = true;
  }
  new ResizeObserver(resize).observe(container);
  resize();

  let dragX = null, spin = 0, spinVelocity = 0;
  container.addEventListener('pointerdown', e => { dragX = e.clientX; container.setPointerCapture(e.pointerId); });
  container.addEventListener('pointermove', e => {
    if (dragX === null) return;
    spinVelocity = (e.clientX - dragX) * 0.004;
    spin += spinVelocity;
    dragX = e.clientX;
  });
  const release = () => { dragX = null; };
  container.addEventListener('pointerup', release);
  container.addEventListener('pointercancel', release);

  let visible = true;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(container);

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = clock.getDelta(), t = clock.elapsedTime;
    if (!visible || document.hidden || (motion.matches && !needsRender)) return;
    if (dragX === null && !motion.matches) {
      spinVelocity *= 0.94;
      spin += spinVelocity + dt * 0.12;
    }
    molecule.rotation.y = spin;
    pivot.position.y = motion.matches ? 0 : Math.sin(t * 0.6) * 0.08;
    renderer.render(scene, camera);
    needsRender = false;
  });
}
