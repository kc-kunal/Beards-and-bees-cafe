import * as THREE from 'three';
import { assetUrl } from '../../data/cafeData';
import {
  createPosScreenTexture,
  createScooter,
  createSportBike,
  populateBillingCounter,
  createPerson,
} from './CafeSceneProps';

/**
 * Generates Birds & Bees Cafeto's signature cream speckled terrazzo floor texture.
 */
function createTerrazzoTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ddd7cb';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tile grout grid (2x2 tiles per repeat)
  ctx.strokeStyle = 'rgba(135,126,112,0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 0, 256, 256);
  ctx.strokeRect(0, 256, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);

  // Terrazzo stone chips (charcoal, warm ochre, terracotta, sage)
  const chips = ['#3d3a34', '#6d6253', '#8c694a', '#55584f', '#9c9281'];
  for (let i = 0; i < 1900; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 1.4 + Math.random() * 4.5;
    const ry = 1.2 + Math.random() * 3.8;
    ctx.fillStyle = chips[i % chips.length];
    ctx.globalAlpha = 0.55 + Math.random() * 0.35;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates warm natural wood-plank tabletop texture seen on the cafe's tables and counter.
 */
function createWoodTexture(baseHex = '#a87645', grainHex = '#6e4722') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 130; i += 1) {
    const y = (i / 130) * 512;
    ctx.fillStyle = grainHex;
    ctx.globalAlpha = 0.08 + (i % 6) * 0.02;
    ctx.fillRect(0, y, 512, 1 + (i % 3));
  }
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#3b2410';
  for (let p = 1; p < 4; p += 1) {
    ctx.fillRect(0, p * 128 - 1, 512, 2);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates reddish-brown exposed brick texture for the main counter wall.
 */
function createBrickTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#40332b';
  ctx.fillRect(0, 0, 512, 256);

  const brickColors = ['#7c3c29', '#6b3222', '#89442e', '#5d2b1d', '#733827'];
  const rows = 8;
  const cols = 6;
  const bw = 512 / cols;
  const bh = 256 / rows;

  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (bw * 0.5);
    for (let c = -1; c <= cols; c += 1) {
      ctx.fillStyle = brickColors[(r * 5 + c + 10) % brickColors.length];
      ctx.fillRect(c * bw + offset + 3, r * bh + 3, bw - 6, bh - 6);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 1.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates horizontal bamboo/timber slat texture for the side privacy screens.
 */
function createBambooSlatTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 14) {
    ctx.fillStyle = y % 28 === 0 ? '#7c5d3c' : '#65492d';
    ctx.fillRect(0, y, 256, 8);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates Birds & Bees Cafeto's circular logo signboard texture matching the video footage.
 */
function createRoundLogoTexture(darkBackground = true) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = darkBackground ? '#261e16' : '#f4eee2';
  ctx.beginPath();
  ctx.arc(256, 256, 252, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = darkBackground ? '#d9c38e' : '#3a3026';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 256, 236, 0, Math.PI * 2);
  ctx.stroke();

  // Intertwined "BB" crest inspired by the cafe's actual round sign
  ctx.strokeStyle = darkBackground ? '#f7eed5' : '#2d251d';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  [-42, 42].forEach((ox) => {
    ctx.beginPath();
    ctx.arc(256 + ox, 148, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256 + ox, 196, 34, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Cafe Name
  ctx.fillStyle = darkBackground ? '#7de29c' : '#2f5d3a';
  ctx.font = '700 48px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Birds & Bees', 256, 302);

  ctx.fillStyle = darkBackground ? '#f5d47a' : '#795c43';
  ctx.font = 'italic 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Cafeto', 256, 372);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates the rustic wood hanging "Nature's Nest" plaque seen right inside the cafe entrance.
 */
function createNaturesNestTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#d4b58b';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#5c4128';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 144);

  ctx.fillStyle = '#3c2a1b';
  ctx.font = 'italic 54px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("Nature's Nest", 256, 98);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates feathered areca palm fronds as seen in the white pots along the cafe entrance & perimeter.
 */
function createPalmFrondTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);

  ctx.strokeStyle = '#476e37';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 505);
  ctx.quadraticCurveTo(125, 255, 128, 18);
  ctx.stroke();

  for (let i = 0; i < 18; i += 1) {
    const t = i / 17;
    const y = 470 - t * 430;
    const span = Math.sin(Math.pow(t, 0.7) * Math.PI) * 110 + 14;
    const g = 92 + Math.floor(t * 46);
    [-1, 1].forEach((side) => {
      ctx.fillStyle = `rgb(${44 + Math.floor(t * 24)}, ${g}, ${36 + Math.floor(t * 16)})`;
      ctx.beginPath();
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 + side * span * 0.55, y - 13, 128 + side * span, y - 28 - t * 12);
      ctx.quadraticCurveTo(128 + side * span * 0.48, y + 7, 128, y + 4);
      ctx.closePath();
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates hanging pothos/ivy vine curtains that climb the cafe's white steel lattice.
 */
function createVineCurtainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  [48, 118, 190, 266, 344, 418, 476].forEach((sx, idx) => {
    const len = 240 + ((idx * 91) % 240);
    ctx.strokeStyle = '#33592c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.bezierCurveTo(sx - 16, len * 0.35, sx + 16, len * 0.7, sx, len);
    ctx.stroke();

    const count = Math.floor(len / 24);
    for (let l = 0; l < count; l += 1) {
      const ly = 14 + l * 23;
      const side = l % 2 === 0 ? 1 : -1;
      ctx.fillStyle = (l + idx) % 3 === 0 ? '#416f37' : (l + idx) % 3 === 1 ? '#528742' : '#2f5629';
      ctx.save();
      ctx.translate(sx + side * (10 + (l % 3) * 4), ly);
      ctx.rotate(side * 0.55);
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates soft radial glow sprite for Edison bulbs, fairy lights, and purple blossom accents.
 */
function createGlowSpriteTexture(inner = 'rgba(255,232,185,1)', mid = 'rgba(235,172,92,0.45)') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.32, mid);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an artisan latte crema surface texture.
 */
function createLatteArtTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
  grad.addColorStop(0, '#b57b47');
  grad.addColorStop(0.75, '#915c31');
  grad.addColorStop(1, '#5a3518');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#f5ead8';
  for (let i = 0; i < 6; i += 1) {
    const y = 76 + i * 20;
    const w = 52 - Math.abs(2.5 - i) * 10;
    ctx.beginPath();
    ctx.ellipse(128, y, w, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(128, 64, 15, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a white-potted areca palm as seen lined outside and inside Birds & Bees Cafeto.
 */
function createWhitePotPalm(scale = 1, frondMat, frondCount = 8) {
  const group = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24 * scale, 0.18 * scale, 0.42 * scale, 14),
    new THREE.MeshStandardMaterial({ color: '#ede9e0', roughness: 0.45 })
  );
  pot.position.y = 0.21 * scale;
  pot.castShadow = true;
  pot.receiveShadow = true;
  group.add(pot);

  const frondGeo = new THREE.PlaneGeometry(0.54 * scale, 1.08 * scale, 1, 4);
  const pos = frondGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const vy = pos.getY(i);
    const norm = (vy + 0.54 * scale) / (1.08 * scale);
    pos.setZ(i, Math.pow(norm, 2) * 0.25 * scale);
  }
  frondGeo.computeVertexNormals();
  frondGeo.translate(0, 0.52 * scale, 0);

  for (let i = 0; i < frondCount; i += 1) {
    const f = new THREE.Mesh(frondGeo, frondMat);
    f.position.y = 0.39 * scale;
    f.rotation.y = (i / frondCount) * Math.PI * 2 + (i % 2) * 0.15;
    f.rotation.x = 0.32 + (i % 3) * 0.2;
    f.scale.set(1, 0.85 + (i % 3) * 0.18, 1);
    f.castShadow = true;
    group.add(f);
  }
  return group;
}

/**
 * Builds the cafe's signature white powder-coated Tolix-style bistro chair.
 */
function createWhiteTolixChair(whiteMetalMat) {
  const chair = new THREE.Group();

  const legGeo = new THREE.CylinderGeometry(0.017, 0.013, 0.45, 6);
  [
    [-0.18, -0.18],
    [0.18, -0.18],
    [-0.18, 0.18],
    [0.18, 0.18],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, whiteMetalMat);
    leg.position.set(lx, 0.225, lz);
    leg.castShadow = true;
    chair.add(leg);
  });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.032, 0.41), whiteMetalMat);
  seat.position.y = 0.455;
  seat.castShadow = true;
  seat.receiveShadow = true;
  chair.add(seat);

  // Curved backrest posts & industrial top rail
  [-0.17, 0.17].forEach((bx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.44, 6), whiteMetalMat);
    post.position.set(bx, 0.67, -0.18);
    post.rotation.x = -0.1;
    post.castShadow = true;
    chair.add(post);
  });

  const centerSlat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.018), whiteMetalMat);
  centerSlat.position.set(0, 0.66, -0.19);
  centerSlat.rotation.x = -0.1;
  chair.add(centerSlat);

  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.03), whiteMetalMat);
  topRail.position.set(0, 0.86, -0.21);
  topRail.rotation.x = -0.1;
  topRail.castShadow = true;
  chair.add(topRail);

  return chair;
}

/**
 * Builds a woven rattan gourd / frayed-palm pendant lamp as seen hanging across the cafe ceiling.
 */
function createWovenPendant(glowTex, variant = 'gourd') {
  const group = new THREE.Group();

  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.007, 0.007, 0.55, 5),
    new THREE.MeshBasicMaterial({ color: '#1e1b18' })
  );
  cord.position.y = 0.275;
  group.add(cord);

  const rattanMat = new THREE.MeshStandardMaterial({
    color: '#c99358',
    roughness: 0.85,
    side: THREE.DoubleSide,
  });

  if (variant === 'gourd') {
    const shade = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 12, 10, 0, Math.PI * 2, 0.25, Math.PI * 0.72),
      rattanMat
    );
    shade.scale.set(1, 1.32, 1);
    group.add(shade);
  } else {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 12, 1, true), rattanMat);
    group.add(cone);
  }

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#ffe1a6' })
  );
  bulb.position.y = -0.04;
  group.add(bulb);

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: '#ffca7a',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.position.y = -0.04;
  halo.scale.set(0.82, 0.82, 1);
  group.add(halo);

  return group;
}

/**
 * Builds a hanging fern basket suspended from the white steel ceiling trusses.
 */
function createHangingFern(frondMat, scale = 0.72) {
  const group = new THREE.Group();
  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.42, 4),
    new THREE.MeshBasicMaterial({ color: '#33302b' })
  );
  wire.position.y = 0.21;
  group.add(wire);

  const basket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16 * scale, 0.1 * scale, 0.16 * scale, 10),
    new THREE.MeshStandardMaterial({ color: '#5c4432', roughness: 0.9 })
  );
  group.add(basket);

  const frondGeo = new THREE.PlaneGeometry(0.36 * scale, 0.65 * scale);
  frondGeo.translate(0, 0.25 * scale, 0);
  for (let i = 0; i < 6; i += 1) {
    const f = new THREE.Mesh(frondGeo, frondMat);
    f.rotation.y = (i / 6) * Math.PI * 2;
    f.rotation.x = 1.15;
    group.add(f);
  }
  return group;
}

/**
 * Builds a white wooden picket fence segment with glowing warm LED uplight strip along the base.
 */
function createPicketFenceSegment(length, whitePaintMat) {
  const group = new THREE.Group();

  // Horizontal stringer rails
  [0.24, 0.72].forEach((ry) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.06, 0.04), whitePaintMat);
    rail.position.y = ry;
    group.add(rail);
  });

  // Vertical pointed pickets
  const spacing = 0.18;
  const count = Math.floor(length / spacing);
  const picketGeo = new THREE.BoxGeometry(0.095, 0.96, 0.028);
  for (let i = 0; i < count; i += 1) {
    const px = -length / 2 + spacing * (i + 0.5);
    const picket = new THREE.Mesh(picketGeo, whitePaintMat);
    picket.position.set(px, 0.5, 0);
    picket.castShadow = true;
    group.add(picket);
  }

  // Warm linear LED uplight bar glowing along the fence base as seen in videos 1, 2, 3
  const ledStrip = new THREE.Mesh(
    new THREE.BoxGeometry(length - 0.1, 0.035, 0.05),
    new THREE.MeshBasicMaterial({ color: '#ffe6b0' })
  );
  ledStrip.position.set(0, 0.05, 0.03);
  group.add(ledStrip);

  return group;
}

/**
 * Initializes the Birds & Bees Cafeto 3D walkthrough grounded in the 4 reference videos.
 */
export function createCafeWalkthrough({ container, isMobile, reducedMotion, onReady }) {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#181d1c');
  scene.fog = new THREE.FogExp2('#1b2220', 0.028);

  const camera = new THREE.PerspectiveCamera(width < 768 ? 58 : 45, width / height, 0.1, 65);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  // Textures
  const terrazzoTex = createTerrazzoTexture();
  const woodTex = createWoodTexture('#ab7745', '#704721');
  const darkWoodTex = createWoodTexture('#5e3e22', '#3a2411');
  const brickTex = createBrickTexture();
  const bambooTex = createBambooSlatTexture();
  const logoDarkTex = createRoundLogoTexture(true);
  const logoLightTex = createRoundLogoTexture(false);
  const nestTex = createNaturesNestTexture();
  const palmTex = createPalmFrondTexture();
  const vineTex = createVineCurtainTexture();
  const warmGlowTex = createGlowSpriteTexture('rgba(255,232,185,1)', 'rgba(235,172,92,0.45)');
  const purpleGlowTex = createGlowSpriteTexture('rgba(225,180,255,1)', 'rgba(165,92,255,0.45)');
  const latteTex = createLatteArtTexture();
  const posTex = createPosScreenTexture();

  // Materials matching actual cafe surfaces
  const whiteSteelMat = new THREE.MeshStandardMaterial({
    color: '#eceae4',
    roughness: 0.42,
    metalness: 0.25,
  });
  const whitePicketMat = new THREE.MeshStandardMaterial({
    color: '#f2efe8',
    roughness: 0.65,
  });
  const terrazzoMat = new THREE.MeshStandardMaterial({
    map: terrazzoTex,
    roughness: 0.46,
    metalness: 0.04,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.6,
    metalness: 0.04,
  });
  const darkWoodMat = new THREE.MeshStandardMaterial({
    map: darkWoodTex,
    roughness: 0.68,
    metalness: 0.05,
  });
  const brickMat = new THREE.MeshStandardMaterial({
    map: brickTex,
    roughness: 0.86,
  });
  const blackMetalMat = new THREE.MeshStandardMaterial({
    color: '#20201e',
    roughness: 0.45,
    metalness: 0.6,
  });
  const frondMat = new THREE.MeshStandardMaterial({
    map: palmTex,
    alphaTest: 0.35,
    roughness: 0.68,
    side: THREE.DoubleSide,
  });
  const vineMat = new THREE.MeshStandardMaterial({
    map: vineTex,
    alphaTest: 0.35,
    roughness: 0.75,
    side: THREE.DoubleSide,
  });
  const bambooMat = new THREE.MeshStandardMaterial({
    map: bambooTex,
    transparent: true,
    alphaTest: 0.25,
    roughness: 0.78,
    side: THREE.DoubleSide,
  });
  const tealMeshMat = new THREE.MeshStandardMaterial({
    color: '#1998a3',
    transparent: true,
    opacity: 0.46,
    roughness: 0.6,
    side: THREE.DoubleSide,
  });

  // ============================================================================
  // LIGHTING RIG: Warm golden interior glow + cool teal perimeter rim
  // ============================================================================
  const hemiLight = new THREE.HemisphereLight('#fff0d4', '#1f2b29', 0.92);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#ffd7a1', 1.85);
  sunLight.position.set(7, 13, 12);
  if (!isMobile) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 42;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    sunLight.shadow.bias = -0.0008;
  }
  scene.add(sunLight);

  const entranceSignLight = new THREE.PointLight('#ffcb82', 4.8, 10, 1.7);
  entranceSignLight.position.set(0, 3.2, 11.4);
  scene.add(entranceSignLight);

  const centerTreeLight = new THREE.PointLight('#ffd28c', 5.8, 14, 1.5);
  centerTreeLight.position.set(-0.2, 3.0, 2.2);
  scene.add(centerTreeLight);

  const purpleTreeLight = new THREE.PointLight('#b47aff', 2.4, 7.5, 1.8);
  purpleTreeLight.position.set(0.6, 1.9, 1.8);
  scene.add(purpleTreeLight);

  const counterLight = new THREE.PointLight('#ffca82', 5.2, 11, 1.5);
  counterLight.position.set(-1.2, 2.5, -5.8);
  scene.add(counterLight);

  // ============================================================================
  // FLOORING: Exterior Street Pavement -> Green Entry Mat -> Terrazzo Interior
  // ============================================================================
  const streetGround = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 20),
    new THREE.MeshStandardMaterial({ color: '#2b2b29', roughness: 0.92 })
  );
  streetGround.rotation.x = -Math.PI / 2;
  streetGround.position.set(0, -0.02, 17);
  streetGround.receiveShadow = true;
  scene.add(streetGround);

  // Interior speckled terrazzo floor (z = 11.2 down to -9.5)
  const interiorFloor = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.08, 21.0), terrazzoMat);
  interiorFloor.position.set(0, 0.04, 0.8);
  interiorFloor.receiveShadow = true;
  scene.add(interiorFloor);

  // Green artificial-turf doormat at the entrance & small turf strip near the tree
  const turfMat = new THREE.MeshStandardMaterial({ color: '#2d5c2b', roughness: 0.95 });
  const entryTurf = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.02, 1.1), turfMat);
  entryTurf.position.set(0, 0.09, 10.65);
  scene.add(entryTurf);

  const centerTurf = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.02, 18), turfMat);
  centerTurf.position.set(0.45, 0.09, 1.8);
  scene.add(centerTurf);

  // ============================================================================
  // SCENE 1 & 2: ACTUAL STREETFRONT ENTRANCE & WHITE STEEL GRID FACADE (z = 11.2)
  // ============================================================================
  const facadeGroup = new THREE.Group();
  facadeGroup.position.set(0, 0, 11.2);
  scene.add(facadeGroup);

  // White square entrance column on the left of the entryway + black slatted steel gate
  const entryPillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.3, 0.42), whitePicketMat);
  entryPillar.position.set(-1.6, 1.65, 0);
  entryPillar.castShadow = true;
  facadeGroup.add(entryPillar);

  // Black horizontal-slatted steel gate beside the left column (seen in videoplayback.mp4)
  const gateFrame = new THREE.Group();
  gateFrame.position.set(-2.35, 0, 0.15);
  for (let s = 0; s < 9; s += 1) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.085, 0.05), blackMetalMat);
    slat.position.y = 0.2 + s * 0.14;
    gateFrame.add(slat);
  }
  facadeGroup.add(gateFrame);

  // Illuminated round side blade sign on the white pillar ("BB Birds & Bees Cafeto")
  const sideSignDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.09, 28),
    new THREE.MeshStandardMaterial({ map: logoLightTex, emissive: '#fff1cc', emissiveIntensity: 0.45, roughness: 0.3 })
  );
  sideSignDisk.rotation.x = Math.PI / 2;
  sideSignDisk.rotation.y = Math.PI / 2;
  sideSignDisk.position.set(-2.05, 2.75, 0.2);
  facadeGroup.add(sideSignDisk);

  // Main overhead circular backlit "Birds & Bees Cafeto" entrance sign (videos 2 & 3)
  const mainSignGroup = new THREE.Group();
  mainSignGroup.position.set(0, 3.28, 0.12);
  facadeGroup.add(mainSignGroup);

  const mainSignBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.76, 0.1, 32),
    darkWoodMat
  );
  mainSignBody.rotation.x = Math.PI / 2;
  mainSignGroup.add(mainSignBody);

  const mainSignFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 32),
    new THREE.MeshStandardMaterial({
      map: logoDarkTex,
      emissiveMap: logoDarkTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.42,
      roughness: 0.35,
    })
  );
  mainSignFace.position.z = 0.055;
  mainSignGroup.add(mainSignFace);

  // Rustic wooden "Nature's Nest" plaque hanging directly under the main sign inside the entrance
  const nestSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.38, 0.05),
    new THREE.MeshStandardMaterial({ map: nestTex, roughness: 0.72 })
  );
  nestSign.position.set(0, 2.38, -0.25);
  facadeGroup.add(nestSign);

  // White steel lattice frame across the streetfront wings (leaving central entrance open up to y = 2.9)
  for (let x = -5.4; x <= 5.4; x += 1.35) {
    if (Math.abs(x) < 1.2) continue;
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.85, 0.06), whiteSteelMat);
    vBar.position.set(x, 1.92, 0);
    facadeGroup.add(vBar);
  }
  [1.2, 2.05].forEach((hy) => {
    const leftBar = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.06, 0.06), whiteSteelMat);
    leftBar.position.set(-3.55, hy, 0);
    facadeGroup.add(leftBar);
    const rightBar = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.06, 0.06), whiteSteelMat);
    rightBar.position.set(3.55, hy, 0);
    facadeGroup.add(rightBar);
  });
  [2.9, 3.8].forEach((hy) => {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.06, 0.06), whiteSteelMat);
    hBar.position.set(0, hy, 0);
    facadeGroup.add(hBar);
  });

  // Green upper sun-shade mesh strip along facade top (videos 1, 3)
  const shadeStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(11.4, 0.72),
    new THREE.MeshStandardMaterial({ color: '#1a6650', transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  shadeStrip.position.set(0, 3.5, 0.04);
  facadeGroup.add(shadeStrip);

  // White picket fence wings flanking the entrance opening
  const leftPicket = createPicketFenceSegment(3.6, whitePicketMat);
  leftPicket.position.set(-3.7, 0.08, 0.06);
  facadeGroup.add(leftPicket);

  const rightPicket = createPicketFenceSegment(4.0, whitePicketMat);
  rightPicket.position.set(3.4, 0.08, 0.06);
  facadeGroup.add(rightPicket);

  // Row of white-potted areca palms along the exterior right ledge & flanking entrance (videoplayback.mp4)
  const exteriorShelf = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 0.55), darkWoodMat);
  exteriorShelf.position.set(3.45, 0.55, 0.42);
  facadeGroup.add(exteriorShelf);

  [1.7, 2.55, 3.4, 4.25].forEach((px) => {
    const palm = createWhitePotPalm(0.88, frondMat, isMobile ? 6 : 8);
    palm.position.set(px, 0.59, 0.42);
    facadeGroup.add(palm);
  });

  // Ground palms flanking the entrance doorway
  [
    [-1.4, 0.42, 0.85],
    [1.3, 0.42, 0.85],
    [-3.1, 0.55, 0.92],
  ].forEach(([px, pz, sc]) => {
    const p = createWhitePotPalm(sc, frondMat, isMobile ? 6 : 8);
    p.position.set(px, 0, pz);
    facadeGroup.add(p);
  });

  // Hanging ivy vines draping down the front lattice & entrance top
  [-3.8, -1.3, 1.3, 3.8].forEach((vx) => {
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.3), vineMat);
    curtain.position.set(vx, 3.25, 0.08);
    facadeGroup.add(curtain);
  });

  // Exterior parked two-wheelers facing toward the cafe without blocking entrance
  const parkedSportBike = createSportBike('#1e2422', '#c43b33');
  parkedSportBike.position.set(2.85, 0, 13.05);
  parkedSportBike.rotation.y = Math.PI / 2 + 0.28; // Front nose faces straight toward the cafe
  scene.add(parkedSportBike);

  const parkedScooter = createScooter('#5f735c');
  parkedScooter.position.set(-3.25, 0, 12.75);
  parkedScooter.rotation.y = Math.PI / 2 - 0.32;
  scene.add(parkedScooter);

  if (!isMobile) {
    const leftSportBike = createSportBike('#24272b', '#d9b68c');
    leftSportBike.position.set(-4.15, 0, 13.35);
    leftSportBike.rotation.y = Math.PI / 2 - 0.22;
    scene.add(leftSportBike);
  }

  // ============================================================================
  // SCENE 3: WHITE STEEL GRID PERIMETER, BAMBOO SLATS & TEAL UPPER SHEETING
  // ============================================================================
  // Side perimeter white picket fence + white steel lattice + bamboo slats + teal upper band
  [-5.6, 5.6].forEach((sx, sideIdx) => {
    // Low white picket wall running along left and right sides
    const sideFence = createPicketFenceSegment(20.5, whitePicketMat);
    sideFence.rotation.y = Math.PI / 2;
    sideFence.position.set(sx, 0.08, 0.8);
    scene.add(sideFence);

    // White steel grid posts along perimeter
    for (let pz = 9.5; pz >= -8.5; pz -= 2.2) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.85, 0.08), whiteSteelMat);
      post.position.set(sx, 1.92, pz);
      scene.add(post);
    }

    // Horizontal white bars
    [1.35, 2.2, 3.05, 3.85].forEach((hy) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 20.6), whiteSteelMat);
      rail.position.set(sx, hy, 0.8);
      scene.add(rail);
    });

    // Teal translucent perimeter strip along upper sides (videoplayback (1) & (3))
    const tealSide = new THREE.Mesh(new THREE.PlaneGeometry(20.5, 1.1), tealMeshMat);
    tealSide.rotation.y = sideIdx === 0 ? Math.PI / 2 : -Math.PI / 2;
    tealSide.position.set(sx + (sideIdx === 0 ? -0.05 : 0.05), 3.3, 0.8);
    scene.add(tealSide);

    // Climbing pothos vines & bamboo screens along the lattice
    for (let vz = 8.4; vz >= -6.4; vz -= 3.6) {
      const vPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), vineMat);
      vPlane.rotation.y = Math.PI / 2;
      vPlane.position.set(sx + (sideIdx === 0 ? 0.08 : -0.08), 2.55, vz);
      scene.add(vPlane);

      if (sideIdx === 1 && vz > 0) {
        const bam = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), bambooMat);
        bam.rotation.y = -Math.PI / 2;
        bam.position.set(sx - 0.06, 2.3, vz);
        scene.add(bam);
      }
    }
  });

  // Overhead white steel roof trusses & corrugated roof ceiling
  const roofDeck = new THREE.Mesh(
    new THREE.PlaneGeometry(12.2, 21.8),
    new THREE.MeshStandardMaterial({ color: '#8f9291', roughness: 0.72, side: THREE.DoubleSide })
  );
  roofDeck.rotation.x = Math.PI / 2;
  roofDeck.position.set(0, 4.05, 0.8);
  scene.add(roofDeck);

  for (let tz = 9.6; tz >= -8.4; tz -= 3.0) {
    const truss = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.14, 0.1), whiteSteelMat);
    truss.position.set(0, 3.88, tz);
    scene.add(truss);

    // Woven rattan gourd & palm-frond pendant lamps hanging at varied drops
    const xOffsets = tz % 6 === 0 ? [-3.1, 0.3, 3.1] : [-1.9, 2.0];
    xOffsets.forEach((px, pIdx) => {
      const p = createWovenPendant(warmGlowTex, (pIdx + Math.abs(tz)) % 2 === 0 ? 'gourd' : 'cone');
      p.position.set(px, 3.18 - (pIdx % 2) * 0.25, tz);
      scene.add(p);
    });

    // Hanging green fern baskets
    if (!isMobile || Math.abs(tz) % 6 === 0) {
      const fern = createHangingFern(frondMat, 0.78);
      fern.position.set(tz % 6 === 0 ? -4.1 : 3.9, 3.22, tz + 0.6);
      scene.add(fern);
    }
  }

  // ============================================================================
  // BACK WALL & EXPOSED RED BRICK COUNTER + BACKLIT "BB" LOGO (z = -7.6 to -9.4)
  // ============================================================================
  // Cream/white upper back wall & teal glass transom accent
  const backUpperWall = new THREE.Mesh(
    new THREE.PlaneGeometry(11.6, 4.2),
    new THREE.MeshStandardMaterial({ color: '#d8d4ca', roughness: 0.78 })
  );
  backUpperWall.position.set(0, 2.1, -9.4);
  scene.add(backUpperWall);

  // Right-side teal frosted lattice window behind the counter area
  const backTealPanel = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.6), tealMeshMat);
  backTealPanel.position.set(2.9, 2.35, -9.32);
  scene.add(backTealPanel);

  // Back brick bar counter (left-to-center, matching videoplayback (1) & (3))
  const counterGroup = new THREE.Group();
  counterGroup.position.set(-1.35, 0.08, -7.2);
  scene.add(counterGroup);

  const brickBase = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.05, 0.85), brickMat);
  brickBase.position.y = 0.525;
  brickBase.castShadow = true;
  brickBase.receiveShadow = true;
  counterGroup.add(brickBase);

  // Natural wood counter top overhang + warm LED under-counter strip (seen clearly in video 3)
  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.09, 1.02), woodMat);
  counterTop.position.y = 1.09;
  counterTop.castShadow = true;
  counterGroup.add(counterTop);

  const counterLed = new THREE.Mesh(
    new THREE.BoxGeometry(5.85, 0.035, 0.05),
    new THREE.MeshBasicMaterial({ color: '#ffdf9e' })
  );
  counterLed.position.set(0, 1.03, 0.47);
  counterGroup.add(counterLed);

  // Glowing white bar lamp + red serving tray on counter (as seen in videoplayback (1))
  const barLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12),
    new THREE.MeshBasicMaterial({ color: '#fff3d6' })
  );
  barLamp.position.set(-1.6, 1.25, 0.22);
  counterGroup.add(barLamp);

  const redTray = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.025, 0.34),
    new THREE.MeshStandardMaterial({ color: '#b52f29', roughness: 0.45 })
  );
  redTray.position.set(0.6, 1.15, 0.16);
  counterGroup.add(redTray);

  // Working cafe equipment (POS monitor, espresso machine, grinder, pastry dome) & billing staff
  populateBillingCounter(counterGroup, posTex);

  const animatedPeople = [];
  const staffMember = createPerson({
    skinHex: '#c48d67',
    shirtHex: '#e7dfd1',
    pantsHex: '#25292e',
    hairHex: '#1b1815',
    apronHex: '#2e4434',
    pose: 'standing',
  });
  staffMember.group.position.set(0.48, 0, -0.68);
  staffMember.group.rotation.y = -0.22;
  counterGroup.add(staffMember.group);
  animatedPeople.push({ head: staffMember.head, torso: staffMember.torso, phase: 0.4, baseHeadY: 0 });

  // Circular backlit "BB Birds & Bees Cafeto" wall logo behind the brick counter (video 3)
  const wallLogoHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      color: '#ffdfaa',
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  wallLogoHalo.position.set(-1.35, 2.38, -9.28);
  wallLogoHalo.scale.set(2.4, 2.4, 1);
  scene.add(wallLogoHalo);

  const wallLogoDisk = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 32),
    new THREE.MeshStandardMaterial({
      map: logoLightTex,
      emissiveMap: logoLightTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.35,
      roughness: 0.35,
    })
  );
  wallLogoDisk.position.set(-1.35, 2.38, -9.22);
  scene.add(wallLogoDisk);

  // Framed photos + stepped staircase to the right of the brick counter (videoplayback (3))
  const stairGroup = new THREE.Group();
  stairGroup.position.set(3.2, 0.08, -7.8);
  for (let st = 0; st < 6; st += 1) {
    const tread = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.28), woodMat);
    tread.position.set(0, 0.24 + st * 0.24, 1.1 - st * 0.26);
    tread.castShadow = true;
    stairGroup.add(tread);
  }
  const stairFrame = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.2, 0.14), woodMat);
  stairFrame.position.set(0, 2.2, -1.2);
  stairGroup.add(stairFrame);
  scene.add(stairGroup);

  // ============================================================================
  // CENTRAL SCULPTURAL TREE WITH FAIRY LIGHTS & PURPLE BLOSSOMS (x = 0.5, z = 1.8)
  // ============================================================================
  const treeGroup = new THREE.Group();
  treeGroup.position.set(0.55, 0.08, 1.8);
  scene.add(treeGroup);

  const trunkMat = new THREE.MeshStandardMaterial({ color: '#4d3726', roughness: 0.92 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 2.7, 10), trunkMat);
  trunk.position.y = 1.35;
  trunk.rotation.z = 0.06;
  trunk.castShadow = true;
  treeGroup.add(trunk);

  // Spreading gnarled overhead branches with warm fairy lights + purple blossom clusters
  [
    [0.55, 2.4, 0.35, -0.5],
    [-0.65, 2.5, -0.25, 0.55],
    [0.15, 2.6, -0.65, -0.35],
    [-0.35, 2.3, 0.55, 0.45],
  ].forEach(([bx, by, bz, rz]) => {
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.075, 1.35, 7), trunkMat);
    branch.position.set(bx * 0.65, by, bz * 0.65);
    branch.rotation.z = rz;
    branch.rotation.x = bz * 0.6;
    treeGroup.add(branch);
  });

  // Wide spreading palm & vine foliage draped across the tree branches (staying below ceiling)
  const treeCanopy = createWhitePotPalm(0.95, frondMat, isMobile ? 6 : 9);
  treeCanopy.position.set(0, 1.95, 0);
  treeCanopy.scale.set(1.35, 0.72, 1.35);
  treeCanopy.children[0].visible = false;
  treeGroup.add(treeCanopy);

  // Warm fairy-light & purple-blossom glow clusters on the central tree (videoplayback (1) & (3))
  const blossomCount = isMobile ? 16 : 32;
  for (let b = 0; b < blossomCount; b += 1) {
    const angle = (b / blossomCount) * Math.PI * 2;
    const rad = 0.45 + (b % 4) * 0.28;
    const isPurple = b % 2 === 0;
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: isPurple ? purpleGlowTex : warmGlowTex,
        color: isPurple ? '#d494ff' : '#ffd898',
        transparent: true,
        opacity: isPurple ? 0.72 : 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sp.position.set(
      Math.cos(angle) * rad,
      1.65 + (b % 5) * 0.32,
      Math.sin(angle) * rad
    );
    sp.scale.set(0.28, 0.28, 1);
    treeGroup.add(sp);
  }

  // ============================================================================
  // ACTUAL SEATING LAYOUT: WOOD TABLES + WHITE TOLIX CHAIRS + HIGH BAR STOOLS
  // ============================================================================
  // Left-side & back bistro tables with white Tolix chairs
  const bistroTables = [
    { x: -3.2, z: 7.4, w: 1.15, d: 0.75, chairs: 2 },
    { x: -3.2, z: 4.4, w: 1.15, d: 0.75, chairs: 2 },
    { x: -3.2, z: 1.3, w: 1.15, d: 0.75, chairs: 2 },
    { x: -3.2, z: -2.0, w: 1.15, d: 0.75, chairs: 2 },
    { x: 3.1, z: 7.0, w: 1.15, d: 0.75, chairs: 2 },
    // Long communal wooden table on right side as seen in videoplayback (1)
    { x: 2.85, z: -2.6, w: 0.95, d: 2.3, chairs: 4 },
  ];

  bistroTables.forEach(({ x, z, w, d, chairs }) => {
    const g = new THREE.Group();
    g.position.set(x, 0.08, z);

    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), woodMat);
    top.position.y = 0.74;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);

    [
      [-w * 0.42, -d * 0.4],
      [w * 0.42, -d * 0.4],
      [-w * 0.42, d * 0.4],
      [w * 0.42, d * 0.4],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.74, 0.045), blackMetalMat);
      leg.position.set(lx, 0.37, lz);
      g.add(leg);
    });

    if (chairs === 2) {
      const c1 = createWhiteTolixChair(whitePicketMat);
      c1.position.set(-w * 0.56, 0, 0);
      c1.rotation.y = Math.PI / 2;
      g.add(c1);
      const c2 = createWhiteTolixChair(whitePicketMat);
      c2.position.set(w * 0.56, 0, 0);
      c2.rotation.y = -Math.PI / 2;
      g.add(c2);
    } else {
      [-0.65, 0.65].forEach((cz) => {
        const cl = createWhiteTolixChair(whitePicketMat);
        cl.position.set(-w * 0.65, 0, cz);
        cl.rotation.y = Math.PI / 2;
        g.add(cl);
        const cr = createWhiteTolixChair(whitePicketMat);
        cr.position.set(w * 0.65, 0, cz);
        cr.rotation.y = -Math.PI / 2;
        g.add(cr);
      });
    }
    scene.add(g);
  });

  // ============================================================================
  // RELAXED CUSTOMERS ENJOYING COFFEE & MEALS AT DISTRIBUTED TABLES
  // ============================================================================
  const addTableDiningProps = (tx, tz, items = 'couple') => {
    const propGroup = new THREE.Group();
    propGroup.position.set(tx, 0.85, tz);
    const cupMat = new THREE.MeshStandardMaterial({ color: '#f3ede2', roughness: 0.28 });
    const plateMat = new THREE.MeshStandardMaterial({ color: '#ebe4d8', roughness: 0.35 });
    const trayMat = new THREE.MeshStandardMaterial({ color: '#b52f29', roughness: 0.45 });

    if (items === 'couple') {
      [-0.24, 0.24].forEach((cx) => {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.032, 0.068, 12), cupMat);
        cup.position.set(cx, 0.034, cx * 0.2);
        propGroup.add(cup);
      });
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.015, 16), plateMat);
      plate.position.set(0, 0.008, -0.14);
      propGroup.add(plate);
    } else if (items === 'laptop') {
      const laptopBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.014, 0.22),
        new THREE.MeshStandardMaterial({ color: '#9ba1a6', metalness: 0.7, roughness: 0.3 })
      );
      laptopBase.position.set(-0.08, 0.007, 0);
      propGroup.add(laptopBase);

      const laptopScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.21, 0.012),
        new THREE.MeshStandardMaterial({ color: '#2b3438', emissive: '#9cc4bd', emissiveIntensity: 0.22 })
      );
      laptopScreen.position.set(-0.22, 0.105, 0);
      laptopScreen.rotation.z = 0.28;
      laptopScreen.rotation.y = Math.PI / 2;
      propGroup.add(laptopScreen);

      const iced = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.03, 0.14, 12),
        new THREE.MeshStandardMaterial({ color: '#5c3b23', roughness: 0.25 })
      );
      iced.position.set(0.18, 0.07, 0.14);
      propGroup.add(iced);
    } else if (items === 'communal') {
      [-0.55, 0.45].forEach((cz, idx) => {
        const tray = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.26), trayMat);
        tray.position.set(idx === 0 ? -0.12 : 0.1, 0.009, cz);
        propGroup.add(tray);

        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.014, 14), plateMat);
        plate.position.set(idx === 0 ? -0.12 : 0.1, 0.025, cz);
        propGroup.add(plate);
      });
      [-0.2, 0.15, 0.72].forEach((gz, gIdx) => {
        const glass = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.028, 0.13, 12),
          new THREE.MeshStandardMaterial({ color: gIdx === 1 ? '#5c3b23' : '#d6787e', roughness: 0.3 })
        );
        glass.position.set(gIdx === 1 ? 0.18 : -0.18, 0.065, gz);
        propGroup.add(glass);
      });
    }
    scene.add(propGroup);
  };

  // Left Table 1 (z = 7.4): Couple conversing over coffee & snacks
  const guest1 = createPerson({ skinHex: '#c68f68', shirtHex: '#795c43', pantsHex: '#25292e', hairHex: '#1b1815' });
  guest1.group.position.set(-3.84, 0.08, 7.4);
  guest1.group.rotation.y = Math.PI / 2;
  scene.add(guest1.group);
  animatedPeople.push({ head: guest1.head, torso: guest1.torso, phase: 1.1, baseHeadY: 0 });

  const guest2 = createPerson({ skinHex: '#d4a17c', shirtHex: '#dfd5c3', pantsHex: '#353e47', hairHex: '#2b1e16' });
  guest2.group.position.set(-2.56, 0.08, 7.4);
  guest2.group.rotation.y = -Math.PI / 2;
  scene.add(guest2.group);
  animatedPeople.push({ head: guest2.head, torso: guest2.torso, phase: 2.3, baseHeadY: 0 });
  addTableDiningProps(-3.2, 7.4, 'couple');

  // Left Table 3 (z = 1.3): Guest with laptop & iced coffee
  const guest3 = createPerson({
    skinHex: '#be8762',
    shirtHex: '#394735',
    pantsHex: '#22262b',
    hairHex: '#1a1715',
    hasLaptop: true,
  });
  guest3.group.position.set(-3.84, 0.08, 1.3);
  guest3.group.rotation.y = Math.PI / 2;
  scene.add(guest3.group);
  animatedPeople.push({ head: guest3.head, torso: guest3.torso, phase: 3.1, baseHeadY: 0 });
  addTableDiningProps(-3.2, 1.3, 'laptop');

  // Right Communal Table (x = 2.85, z = -2.6): Three friends dining
  const communalGuests = [
    { x: 2.24, z: -3.25, rot: Math.PI / 2, skin: '#c9936d', shirt: '#a86446', hair: '#1d1815', ph: 0.7 },
    { x: 3.46, z: -3.25, rot: -Math.PI / 2, skin: '#d6a481', shirt: '#394735', hair: '#2a1f19', ph: 1.9 },
    { x: 3.46, z: -1.95, rot: -Math.PI / 2, skin: '#b9825d', shirt: '#d8ceb8', hair: '#181512', ph: 2.8 },
  ];
  communalGuests.forEach(({ x, z, rot, skin, shirt, hair, ph }) => {
    const cg = createPerson({ skinHex: skin, shirtHex: shirt, pantsHex: '#262b31', hairHex: hair });
    cg.group.position.set(x, 0.08, z);
    cg.group.rotation.y = rot;
    scene.add(cg.group);
    animatedPeople.push({ head: cg.head, torso: cg.torso, phase: ph, baseHeadY: 0 });
  });
  addTableDiningProps(2.85, -2.6, 'communal');

  // Perimeter white-potted palms inside the cafe
  [
    [-4.65, 8.8, 1.05],
    [4.65, 8.2, 1.1],
    [-4.65, 3.2, 1.15],
    [4.65, 2.8, 1.05],
    [-4.65, -3.8, 1.1],
    [4.65, -4.6, 1.15],
  ].forEach(([px, pz, sc]) => {
    const p = createWhitePotPalm(sc, frondMat, isMobile ? 6 : 8);
    p.position.set(px, 0.08, pz);
    scene.add(p);
  });

  // ============================================================================
  // SCENE 4 FOCUS: ROUND WOOD TABLE BY CENTRAL TREE & TOLIX CHAIRS (x = -0.7, z = -1.2)
  // ============================================================================
  const heroTableGroup = new THREE.Group();
  heroTableGroup.position.set(-0.65, 0.08, -1.25);
  scene.add(heroTableGroup);

  const heroRoundTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.055, 28), woodMat);
  heroRoundTop.position.y = 0.74;
  heroRoundTop.castShadow = true;
  heroRoundTop.receiveShadow = true;
  heroTableGroup.add(heroRoundTop);

  const heroPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.74, 12), blackMetalMat);
  heroPedestal.position.y = 0.37;
  heroTableGroup.add(heroPedestal);

  const heroBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.03, 16), blackMetalMat);
  heroBase.position.y = 0.015;
  heroTableGroup.add(heroBase);

  // Three white Tolix chairs arranged naturally around the round table
  [
    { a: 2.35, d: 0.78 },
    { a: 3.9, d: 0.78 },
    { a: 0.3, d: 0.8 },
  ].forEach(({ a, d }) => {
    const ch = createWhiteTolixChair(whitePicketMat);
    ch.position.set(Math.sin(a) * d, 0, Math.cos(a) * d);
    ch.rotation.y = a + Math.PI;
    heroTableGroup.add(ch);
  });

  // Subtle secondary coffee & food setup on the hero table
  const cupGroup = new THREE.Group();
  cupGroup.position.set(-0.22, 0.77, 0.22);
  heroTableGroup.add(cupGroup);

  const ceramicMat = new THREE.MeshStandardMaterial({ color: '#f3ede2', roughness: 0.24 });
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.07, 0.016, 20), ceramicMat);
  saucer.position.y = 0.008;
  cupGroup.add(saucer);

  const cupBody = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.046, 0.08, 20), ceramicMat);
  cupBody.position.y = 0.05;
  cupBody.castShadow = true;
  cupGroup.add(cupBody);

  const latteDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.056, 18),
    new THREE.MeshStandardMaterial({ map: latteTex, roughness: 0.28 })
  );
  latteDisc.rotation.x = -Math.PI / 2;
  latteDisc.position.y = 0.091;
  cupGroup.add(latteDisc);

  // Tall Iced Cold Coffee Glass
  const icedGroup = new THREE.Group();
  icedGroup.position.set(0.04, 0.77, 0.24);
  heroTableGroup.add(icedGroup);

  const icedFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.034, 0.165, 16),
    new THREE.MeshStandardMaterial({ color: '#5c3b23', roughness: 0.26 })
  );
  icedFill.position.y = 0.085;
  icedGroup.add(icedFill);

  const icedGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.047, 0.038, 0.195, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.28, roughness: 0.08, side: THREE.DoubleSide })
  );
  icedGlass.position.y = 0.098;
  icedGroup.add(icedGlass);

  // Red cafe serving tray with pizza/snack plate (matching the red trays seen in videoplayback (1))
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0.18, 0.77, -0.14);
  heroTableGroup.add(trayGroup);

  const tableRedTray = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.02, 0.3),
    new THREE.MeshStandardMaterial({ color: '#b52f29', roughness: 0.45 })
  );
  tableRedTray.position.y = 0.01;
  trayGroup.add(tableRedTray);

  const pizzaTopMat = new THREE.MeshStandardMaterial({ color: '#d87e42', roughness: 0.52 });
  const pizzaDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.014, 22), pizzaTopMat);
  pizzaDisc.position.y = 0.027;
  trayGroup.add(pizzaDisc);

  // Warm tabletop lamp cylinder (matching the glowing white desk lamps in videoplayback (1))
  const deskLamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12),
    new THREE.MeshBasicMaterial({ color: '#fff0cc' })
  );
  deskLamp.position.set(-0.24, 0.85, -0.2);
  heroTableGroup.add(deskLamp);

  const texLoader = new THREE.TextureLoader();
  const loadedTextures = [];
  window.setTimeout(() => {
    texLoader.load(assetUrl('images/birds-and-bees/food/special-pizza-feast.jpg'), (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      loadedTextures.push(tex);
      pizzaTopMat.map = tex;
      pizzaTopMat.color.set('#ffffff');
      pizzaTopMat.needsUpdate = true;
    });
  }, 180);

  // Subtle warm atmospheric motes
  const moteCount = isMobile ? 35 : 85;
  const motePos = new Float32Array(moteCount * 3);
  for (let m = 0; m < moteCount; m += 1) {
    motePos[m * 3] = (Math.random() - 0.5) * 9.5;
    motePos[m * 3 + 1] = 0.5 + Math.random() * 3.1;
    motePos[m * 3 + 2] = -7.0 + Math.random() * 22.0;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      map: warmGlowTex,
      color: '#ffe5b8',
      size: isMobile ? 0.14 : 0.11,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(motes);

  // ============================================================================
  // CONTINUOUS 5-SCENE SCROLL CAMERA & LOOKAT SPLINES
  // ============================================================================
  const cameraPath = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.45, 2.12, 20.6), // 0.00 Scene 1: Wide establishing shot framing facade + parked vehicles
      new THREE.Vector3(-0.1, 1.88, 14.2),  // 0.18 Scene 2: Approaching circular signboard & entrance
      new THREE.Vector3(0.05, 1.72, 9.4),   // 0.36 Scene 2->3: Entering under "Nature's Nest"
      new THREE.Vector3(-1.35, 2.15, 3.8),  // 0.56 Scene 3: Interior exploration (terrazzo, palms, guests, tree)
      new THREE.Vector3(-0.15, 1.38, 0.25), // 0.76 Scene 4: Move toward round wood table & Tolix chairs
      new THREE.Vector3(-1.25, 1.82, 2.3),  // 0.88 Scene 4->5: Pulling back left of tree
      new THREE.Vector3(-2.35, 2.28, 5.1),  // 1.00 Scene 5: Final wide interior view (counter, staff, guests)
    ],
    false,
    'catmullrom',
    0.45
  );

  const lookAtPath = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.0, 2.05, 11.2),   // Scene 1: Full facade & backlit circular sign
      new THREE.Vector3(0.0, 1.92, 8.2),    // Scene 2: Through entrance into illuminated cafe
      new THREE.Vector3(0.0, 1.65, 1.5),    // Scene 2->3: Central tree & rattan pendants
      new THREE.Vector3(-0.2, 1.48, -3.8),  // Scene 3: Interior tables, white chairs & red brick counter
      new THREE.Vector3(-0.62, 0.92, -1.2), // Scene 4: Hero table & coffee/tray setup
      new THREE.Vector3(-0.35, 1.35, -3.2), // Scene 4->5
      new THREE.Vector3(0.05, 1.55, -4.4),  // Scene 5: Full wide interior showing tree, tables & brick counter
    ],
    false,
    'catmullrom',
    0.45
  );

  let targetScroll = reducedMotion ? 0.44 : 0;
  let currentScroll = targetScroll;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let currentPointerX = 0;
  let currentPointerY = 0;
  let rafId = null;
  let isDisposed = false;
  let hasSignaledReady = false;
  let isVisible = true;
  const clock = new THREE.Clock();

  const tempCamPos = new THREE.Vector3();
  const tempLookPos = new THREE.Vector3();

  const renderFrame = () => {
    if (isDisposed) return;

    if (!isVisible && hasSignaledReady) {
      rafId = requestAnimationFrame(renderFrame);
      return;
    }

    const elapsed = clock.getElapsedTime();
    const damp = reducedMotion ? 1 : 0.11;
    currentScroll += (targetScroll - currentScroll) * damp;
    currentPointerX += (targetPointerX - currentPointerX) * 0.06;
    currentPointerY += (targetPointerY - currentPointerY) * 0.06;

    const clamped = Math.max(0, Math.min(1, currentScroll));
    cameraPath.getPointAt(clamped, tempCamPos);
    lookAtPath.getPointAt(clamped, tempLookPos);

    const breatheY = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.02;
    const pointerStrength = isMobile || reducedMotion ? 0 : 0.18;
    camera.position.set(
      tempCamPos.x + currentPointerX * pointerStrength,
      tempCamPos.y + breatheY - currentPointerY * (pointerStrength * 0.5),
      tempCamPos.z
    );
    camera.lookAt(tempLookPos);

    if (!reducedMotion) {
      motes.rotation.y = Math.sin(elapsed * 0.08) * 0.04;
      motes.position.y = Math.sin(elapsed * 0.35) * 0.07;
      purpleTreeLight.intensity = 2.3 + Math.sin(elapsed * 1.9) * 0.35;
      animatedPeople.forEach(({ head, torso, phase }) => {
        head.rotation.y = Math.sin(elapsed * 0.65 + phase) * 0.07;
        head.rotation.x = Math.sin(elapsed * 0.48 + phase) * 0.03;
        torso.position.y = Math.sin(elapsed * 1.1 + phase) * 0.004;
      });
    }

    renderer.render(scene, camera);

    if (!hasSignaledReady) {
      hasSignaledReady = true;
      onReady?.();
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  rafId = requestAnimationFrame(renderFrame);

  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
    },
    { threshold: 0.01 }
  );
  observer.observe(container);

  const handleResize = () => {
    if (isDisposed || !container) return;
    const nextW = container.clientWidth || window.innerWidth;
    const nextH = container.clientHeight || window.innerHeight;
    camera.fov = nextW < 768 ? 58 : 45;
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nextW < 768 ? 1.5 : 2));
  };

  const setProgress = (p) => {
    targetScroll = Math.max(0, Math.min(1, p));
  };

  const setPointer = (nx, ny) => {
    targetPointerX = nx;
    targetPointerY = ny;
  };

  const dispose = () => {
    isDisposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    observer.disconnect();
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    [
      terrazzoTex,
      woodTex,
      darkWoodTex,
      brickTex,
      bambooTex,
      logoDarkTex,
      logoLightTex,
      nestTex,
      palmTex,
      vineTex,
      warmGlowTex,
      purpleGlowTex,
      latteTex,
      posTex,
      ...loadedTextures,
    ].forEach((t) => t.dispose());
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    setProgress,
    setPointer,
    handleResize,
    dispose,
  };
}
