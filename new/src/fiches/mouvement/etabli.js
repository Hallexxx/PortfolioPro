// L'établi de Démontoir : la lampe Pivert en 3D, déduite de ses cotes, devant un mur qui garde son contour.
import * as T from './three.min.js';

const MATTER = [[0.35, 0.1], [0.7, 0.5], [0.3, 0.9], [0.3, 0.9], [0.25, 0], [0.2, 0], [0.35, 0.1], [0.3, 0.9], [0.2, 0]];
const WALL = { w: 2.6, h: 1.95, z: -0.2 };

export default function start(root, calm) {
  const stage = root.querySelector('.etabli-scene');
  const { pieces, large, cotes, isoler, tout } = JSON.parse(root.dataset.etabli);
  const all = (selector) => [...root.querySelectorAll(selector)];
  const [range, isolate, enter] = ['input[type=range]', '[data-isoler]', '[data-casque]'].map((selector) => root.querySelector(selector));
  const [buttons, versions, modes] = ['[data-piece]', '[data-version]', '[data-mode]'].map(all);
  const press = (group, test) => group.forEach((button) => button.setAttribute('aria-pressed', String(test(button))));

  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setClearColor('#c3d0e4');
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.xr.enabled = true;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.05, 20);
  const world = new T.Group();
  const lamp = new T.Group();
  scene.add(world);
  world.add(lamp);
  world.add(new T.HemisphereLight('#ffffff', '#8fa2c4', 0.72));
  const sun = new T.DirectionalLight('#fff6ea', 1.75);
  sun.position.set(-0.8, 1.9, 1.8);
  sun.target.position.set(0, 0.45, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -0.9, right: 0.9, top: 0.9, bottom: -0.9, near: 0.5, far: 5 });
  world.add(sun, sun.target);

  // Un petit studio lumineux, pour que le laiton ait quelque chose à refléter.
  const studio = new T.Scene();
  studio.add(new T.Mesh(new T.SphereGeometry(5, 24, 12), new T.MeshBasicMaterial({ color: '#b9c6da', side: T.DoubleSide })));
  [[-2.4, 1.5, 2, 2.4], [2.6, 0.5, 1.4, 0.9], [0, 3, 0, 2]].forEach(([x, y, z, size]) => {
    const panel = new T.Mesh(new T.PlaneGeometry(size, 2.4), new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide }));
    panel.material.color.multiplyScalar(3.4);
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  });
  const pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.03).texture;
  scene.environmentIntensity = 0.42;

  // Le mur : trous du panneau à outils, contour de l'objet monté.
  const board = document.createElement('canvas');
  board.width = 2048;
  board.height = 1536;
  const ink = board.getContext('2d');
  const texture = new T.CanvasTexture(board);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  const wall = new T.Mesh(new T.PlaneGeometry(WALL.w, WALL.h), new T.MeshStandardMaterial({ map: texture, roughness: 0.95, envMapIntensity: 0.3 }));
  wall.position.set(0, WALL.h / 2 - 0.42, WALL.z);
  wall.receiveShadow = true;
  world.add(wall);
  // Le même mur, sans les trous, au-delà du panneau.
  const beyond = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshStandardMaterial({ color: '#cbd7e8', roughness: 0.95, envMapIntensity: 0.3 }));
  beyond.position.set(0, 0.5, WALL.z - 0.002);
  world.add(beyond);

  const state = { version: 1, apart: 0, aim: 0.55, piece: null, alone: false, yaw: calm ? 0 : -0.5, yawAim: 0.22, pitch: 0.09, spin: 0, lens: 0, lensAim: 0 };
  const width = (i) => (state.version === 2 && large[i]) || pieces[i][1];
  const inside = (i) => i !== (state.version === 1 ? 8 : 3);

  const paint = () => {
    const k = board.width / (WALL.w * 1000);
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.fillStyle = '#cbd7e8';
    ink.fillRect(0, 0, board.width, board.height);
    ink.fillStyle = '#a3b4cd';
    for (let y = 20; y < board.height; y += 39.4) for (let x = 20; x < board.width; x += 39.4) { ink.beginPath(); ink.arc(x, y, 3.6, 0, 7); ink.fill(); }
    ink.setTransform(k, 0, 0, k, board.width / 2 - 190 * k, board.height - 420 * k);
    ink.lineWidth = 5;
    ink.lineJoin = 'round';
    ink.strokeStyle = '#1b3fab';
    pieces.forEach(([shape, , h, y], i) => {
      if (!inside(i)) return;
      const r = width(i) / 2;
      ink.beginPath();
      if (shape === 'bulbe') ink.arc(0, -y, r, 0, 7);
      else {
        const top = shape === 'cone' ? r * 0.3 : r;
        ink.moveTo(-top, -y - h / 2); ink.lineTo(top, -y - h / 2); ink.lineTo(r, -y + h / 2); ink.lineTo(-r, -y + h / 2); ink.closePath();
      }
      if (state.alone && state.piece === i) { ink.fillStyle = 'rgba(255,107,44,.35)'; ink.fill(); }
      ink.stroke();
    });
    texture.needsUpdate = true;
  };

  const shape = ([kind, , h], d) => {
    const [r, height] = [d / 2000, h / 1000];
    if (kind === 'bulbe') return new T.SphereGeometry(r, 48, 32);
    if (kind === 'tube') return new T.CylinderGeometry(r, r, height, 64);
    const curve = new T.SplineCurve([[0.02, 0.5], [r * 0.3, 0.48], [r * 0.62, 0.2], [r * 0.9, -0.25], [r, -0.5]].map(([x, y], i) => new T.Vector2(i ? x : 0.02 * r, y * height)));
    return new T.LatheGeometry(curve.getPoints(40), 72);
  };
  const badge = (n) => {
    const c = document.createElement('canvas');
    c.width = c.height = 96;
    const x = c.getContext('2d');
    x.beginPath(); x.arc(48, 48, 42, 0, 7); x.fillStyle = '#eef2f8'; x.fill();
    x.lineWidth = 6; x.strokeStyle = '#1b3fab'; x.stroke();
    x.fillStyle = '#1b3fab'; x.font = '600 58px "Barlow Condensed",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 48, 52);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    const sprite = new T.Sprite(new T.SpriteMaterial({ map, depthTest: false }));
    sprite.scale.setScalar(0.034);
    return sprite;
  };
  const meshes = pieces.map((piece, i) => {
    const [roughness, metalness] = MATTER[i];
    const mesh = new T.Mesh(shape(piece, piece[1]), new T.MeshStandardMaterial({ color: piece[5], roughness, metalness, side: piece[0] === 'cone' ? T.DoubleSide : 0 }));
    mesh.castShadow = true;
    mesh.receiveShadow = i !== 6;
    mesh.userData.i = i;
    mesh.userData.wide = 1;
    lamp.add(mesh);
    mesh.badge = badge(String(i + 1));
    world.add(mesh.badge);
    return mesh;
  });

  const showPart = (i) => {
    state.piece = state.piece === i && !state.alone ? null : i;
    if (state.piece === null) state.alone = false;
    else if (state.apart < 0.2 && !state.alone) { state.aim = 0.55; }
    sync();
  };
  const sync = () => {
    press(buttons, (button) => Number(button.dataset.piece) === state.piece);
    press(versions, (button) => Number(button.dataset.version) === state.version);
    press(modes, (button) => (button.dataset.mode === 'casque') === state.lensAim > 0.5);
    buttons.forEach((button) => {
      const i = Number(button.dataset.piece);
      button.parentElement.hidden = !inside(i);
      if (cotes[i]) button.querySelector('small').textContent = cotes[i][state.version - 1];
    });
    isolate.disabled = state.piece === null;
    isolate.textContent = state.alone ? tout : isoler;
    paint();
    wake();
  };

  const place = () => {
    meshes.forEach((mesh, i) => {
      const [, d, , y, gap] = pieces[i];
      mesh.position.y = (y + gap * state.apart) / 1000;
      mesh.userData.wide += (width(i) / d - mesh.userData.wide) * (calm ? 1 : 0.14);
      mesh.scale.set(mesh.userData.wide, 1, mesh.userData.wide);
      mesh.visible = inside(i) && (!state.alone || state.piece === i);
      mesh.material.color.set(state.piece === i ? '#ff6b2c' : pieces[i][5]);
      mesh.badge.visible = mesh.visible && state.apart > 0.3 && !renderer.xr.isPresenting;
      mesh.badge.position.set((d / 2000) * mesh.userData.wide * Math.cos(state.yaw) + 0.045, mesh.position.y, 0.06 - (d / 2000) * Math.sin(state.yaw));
    });
  };
  const eyes = new T.StereoCamera();
  const target = new T.Vector3();
  const size = { w: 0, h: 0 };
  const render = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (size.w !== w || size.h !== h) {
      size.w = w; size.h = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);
    }
    // Toute la lampe démontée doit tenir, en largeur comme en hauteur.
    const lens = state.lens > 0.5;
    const ratio = lens ? 1 : w / h;
    const far = Math.max(1.02 / Math.tan((18 * Math.PI) / 180) / 2, 0.86 / ratio / Math.tan((18 * Math.PI) / 180) / 2) * (lens ? 0.98 : 1);
    target.set(-0.04, 0.45, 0);
    camera.position.set(target.x + Math.sin(state.yaw) * Math.cos(state.pitch) * far, target.y + Math.sin(state.pitch) * far, Math.cos(state.yaw) * Math.cos(state.pitch) * far);
    camera.lookAt(target);
    camera.aspect = ratio;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    renderer.setScissorTest(lens);
    if (!lens) { renderer.setViewport(0, 0, w, h); renderer.render(scene, camera); return; }
    // Deux yeux, deux images légèrement décalées. Les lentilles sont découpées par le CSS.
    eyes.aspect = 1;
    camera.focus = far;
    eyes.update(camera);
    const side = Math.min(w / 2, h);
    [eyes.cameraL, eyes.cameraR].forEach((eye, i) => {
      const x = w / 2 + (i ? 0 : -side);
      renderer.setViewport(x, (h - side) / 2, side, side);
      renderer.setScissor(x, (h - side) / 2, side, side);
      renderer.render(scene, eye);
    });
  };

  let running = false;
  let held = null;
  let seen = true;
  const tick = () => {
    const ease = calm ? 1 : 0.085;
    state.apart += (state.aim - state.apart) * ease;
    if (!held) { state.yawAim += state.spin; state.spin *= 0.94; }
    state.yaw += (state.yawAim - state.yaw) * (held || calm ? 1 : 0.1);
    if (state.lens !== state.lensAim) { state.lens = state.lensAim; root.classList.toggle('au-casque', state.lens === 1); }
    place();
    render();
    running = seen && (held || Math.abs(state.aim - state.apart) > 0.0005 || Math.abs(state.yawAim - state.yaw) > 0.0005 || Math.abs(state.spin) > 0.0001 || meshes.some((mesh, i) => Math.abs(width(i) / pieces[i][1] - mesh.userData.wide) > 0.001));
    if (running) requestAnimationFrame(tick);
  };
  function wake() { if (!running && !renderer.xr.isPresenting) { running = true; requestAnimationFrame(tick); } }

  range.addEventListener('input', () => { state.aim = range.value / 100; wake(); });
  buttons.forEach((button) => button.addEventListener('click', () => showPart(Number(button.dataset.piece))));
  isolate.addEventListener('click', () => { state.alone = !state.alone; sync(); });
  versions.forEach((button) => button.addEventListener('click', () => {
    state.version = Number(button.dataset.version);
    if (state.piece !== null && !inside(state.piece)) { state.piece = null; state.alone = false; }
    sync();
  }));
  modes.forEach((button) => button.addEventListener('click', () => { state.lensAim = button.dataset.mode === 'casque' ? 1 : 0; sync(); }));

  const ray = new T.Raycaster();
  let moved = 0;
  stage.addEventListener('pointerdown', (event) => {
    if (event.button) return;
    held = event.clientX;
    moved = 0;
    stage.setPointerCapture(event.pointerId);
    wake();
  });
  const limit = (value) => Math.min(Math.max(value, -1.15), 1.15); // le mur reste derrière l'objet
  stage.addEventListener('pointermove', (event) => {
    if (held === null) return;
    const move = (held - event.clientX) * 0.006;
    held = event.clientX;
    moved += Math.abs(move);
    state.yawAim = limit(state.yawAim + move);
  });
  stage.addEventListener('pointerup', (event) => {
    if (held === null) return;
    held = null;
    if (moved > 0.03 || state.lens) return;
    const box = stage.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2(((event.clientX - box.x) / box.width) * 2 - 1, 1 - ((event.clientY - box.y) / box.height) * 2), camera);
    const hit = ray.intersectObjects(meshes.filter((mesh) => mesh.visible), false)[0];
    if (hit) showPart(hit.object.userData.i);
  });
  stage.addEventListener('pointercancel', () => { held = null; });
  stage.addEventListener('keydown', (event) => {
    const move = { ArrowLeft: -0.18, ArrowRight: 0.18 }[event.key];
    if (!move) return;
    event.preventDefault();
    state.yawAim = limit(state.yawAim + move);
    wake();
  });

  // Dans un vrai casque : la lampe à sa taille, à portée de main. Les commandes restent à l'écran.
  navigator.xr?.isSessionSupported('immersive-vr').then((yes) => { enter.hidden = !yes; }, () => {});
  enter.addEventListener('click', async () => {
    const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] }).catch(() => null);
    if (!session) return;
    renderer.setScissorTest(false);
    world.position.set(0, 0.9, -0.75);
    renderer.setAnimationLoop(() => { state.apart += (state.aim - state.apart) * 0.05; place(); renderer.render(scene, camera); });
    await renderer.xr.setSession(session);
    session.addEventListener('end', () => { renderer.setAnimationLoop(null); world.position.set(0, 0, 0); size.w = 0; running = false; wake(); });
  });

  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); }).observe(stage);
  new ResizeObserver(() => { if (size.w) wake(); }).observe(stage);
  if (calm) state.apart = state.aim;
  stage.append(renderer.domElement);
  root.classList.add('pret');
  document.fonts.load('600 58px "Barlow Condensed"').then(() => meshes.forEach((mesh, i) => { const fresh = badge(String(i + 1)); mesh.badge.material.map = fresh.material.map; mesh.badge.material.needsUpdate = true; wake(); }), () => {});
  sync();
}
