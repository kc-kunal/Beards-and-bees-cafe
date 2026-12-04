import * as THREE from 'three';

/**
 * Generates a crisp cafe POS billing touchscreen texture.
 */
export function createPosScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18211e';
  ctx.fillRect(0, 0, 256, 192);

  // Header bar
  ctx.fillStyle = '#263b2b';
  ctx.fillRect(0, 0, 256, 28);
  ctx.fillStyle = '#d9b68c';
  ctx.font = '600 11px sans-serif';
  ctx.fillText('B&B CAFETO • POS', 12, 18);

  // Left order items
  ctx.fillStyle = '#232c28';
  ctx.fillRect(10, 38, 128, 114);
  ctx.fillStyle = '#f5f0e7';
  ctx.font = '10px sans-serif';
  ctx.fillText('1x B&B Special Pizza', 18, 58);
  ctx.fillText('2x Cold Coffee', 18, 78);
  ctx.fillText('1x Pink Sauce Penne', 18, 98);
  ctx.fillStyle = '#8ee3a8';
  ctx.fillRect(18, 118, 112, 24);
  ctx.fillStyle = '#16241a';
  ctx.font = 'bold 10px sans-serif';
  ctx.fillText('SETTLE BILL', 42, 134);

  // Right quick menu tiles
  const tileColors = ['#394735', '#795c43', '#2e524a', '#594a3c'];
  for (let i = 0; i < 6; i += 1) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    ctx.fillStyle = tileColors[i % tileColors.length];
    ctx.fillRect(148 + col * 48, 38 + row * 38, 42, 32);
  }

  // Footer status
  ctx.fillStyle = '#d9b68c';
  ctx.font = '9px sans-serif';
  ctx.fillText('LIVE • PURE VEG KITCHEN', 12, 176);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a sleek modern compact SUV/crossover parked cleanly outside the cafe.
 * Length ~4.05m along X, width ~1.74m along Z, height ~1.48m along Y.
 */
export function createParkedCar(bodyHex = '#dde1e4') {
  const car = new THREE.Group();

  const paintMat = new THREE.MeshStandardMaterial({
    color: bodyHex,
    roughness: 0.24,
    metalness: 0.55,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#172024',
    roughness: 0.1,
    metalness: 0.82,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: '#202224',
    roughness: 0.55,
    metalness: 0.25,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: '#cfd5da',
    roughness: 0.25,
    metalness: 0.85,
  });

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.35, 2.05),
    new THREE.MeshBasicMaterial({ color: '#0b0d0c', transparent: true, opacity: 0.55 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  car.add(shadow);

  // Lower sculpted body chassis
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.58, 1.72), paintMat);
  lowerBody.position.set(0, 0.52, 0);
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  car.add(lowerBody);

  // Tapered front hood slope
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 1.66), paintMat);
  hood.position.set(1.38, 0.74, 0);
  hood.rotation.z = -0.14;
  hood.castShadow = true;
  car.add(hood);

  // Front & rear dark bumper trim
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 1.68), trimMat);
  frontBumper.position.set(1.96, 0.38, 0);
  car.add(frontBumper);

  const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 1.68), trimMat);
  rearBumper.position.set(-1.95, 0.38, 0);
  car.add(rearBumper);

  // Cabin glasshouse + painted roof cap
  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.52, 1.48), glassMat);
  cabinGlass.position.set(-0.22, 1.04, 0);
  cabinGlass.castShadow = true;
  car.add(cabinGlass);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.48, 1.46), glassMat);
  windshield.position.set(0.84, 0.98, 0);
  windshield.rotation.z = -0.58;
  car.add(windshield);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.07, 1.46), paintMat);
  roof.position.set(-0.26, 1.32, 0);
  roof.castShadow = true;
  car.add(roof);

  // Side mirrors
  [-0.92, 0.92].forEach((mz) => {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.14), paintMat);
    mirror.position.set(0.62, 0.88, mz);
    car.add(mirror);
  });

  // Slim LED headlights & ruby taillights
  const headlightMat = new THREE.MeshBasicMaterial({ color: '#fff3d6' });
  const taillightMat = new THREE.MeshBasicMaterial({ color: '#d9362b' });
  [-0.64, 0.64].forEach((lz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.28), headlightMat);
    hl.position.set(1.98, 0.64, lz);
    car.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.3), taillightMat);
    tl.position.set(-1.98, 0.68, lz);
    car.add(tl);
  });

  // 4 detailed wheels with tires & alloy rims
  const tireGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 20);
  const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.25, 14);
  [
    [1.24, -0.84],
    [1.24, 0.84],
    [-1.24, -0.84],
    [-1.24, 0.84],
  ].forEach(([wx, wz]) => {
    const tire = new THREE.Mesh(tireGeo, trimMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(wx, 0.32, wz);
    tire.castShadow = true;
    car.add(tire);

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(wx, 0.32, wz);
    car.add(rim);
  });

  return car;
}

/**
 * Builds a parked retro-modern city scooter (~1.7m long).
 */
export function createScooter(bodyHex = '#62735f') {
  const scooter = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.35, metalness: 0.25 });
  const seatMat = new THREE.MeshStandardMaterial({ color: '#5e3d24', roughness: 0.82 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#222220', roughness: 0.6, metalness: 0.4 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd4d8', roughness: 0.25, metalness: 0.85 });

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.11, 16);
  const rimGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.12, 12);
  [-0.58, 0.58].forEach((wx) => {
    const w = new THREE.Mesh(wheelGeo, darkMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.21, 0);
    w.castShadow = true;
    scooter.add(w);

    const r = new THREE.Mesh(rimGeo, chromeMat);
    r.rotation.x = Math.PI / 2;
    r.position.set(wx, 0.21, 0);
    scooter.add(r);
  });

  // Floorboard & rear cowl
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.32), darkMat);
  deck.position.set(0.02, 0.28, 0);
  scooter.add(deck);

  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.34, 0.36), bodyMat);
  rearBody.position.set(-0.4, 0.48, 0);
  rearBody.castShadow = true;
  scooter.add(rearBody);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.11, 0.28), seatMat);
  seat.position.set(-0.34, 0.7, 0);
  seat.castShadow = true;
  scooter.add(seat);

  // Curved front leg shield + handlebar column
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.66, 0.34), bodyMat);
  shield.position.set(0.46, 0.56, 0);
  shield.rotation.z = 0.22;
  shield.castShadow = true;
  scooter.add(shield);

  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 8), chromeMat);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.36, 0.96, 0);
  scooter.add(handlebar);

  const headLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 10, 10),
    new THREE.MeshBasicMaterial({ color: '#fff3d6' })
  );
  headLamp.position.set(0.44, 0.96, 0);
  scooter.add(headLamp);

  // Natural parked kickstand lean
  scooter.rotation.x = 0.08;
  return scooter;
}

/**
 * Builds a parked sleek sport bike (~1.85m long) with front cowl facing +X.
 */
export function createSportBike(fairingHex = '#1f2624', accentHex = '#c93a32') {
  const bike = new THREE.Group();
  const fairingMat = new THREE.MeshStandardMaterial({ color: fairingHex, roughness: 0.24, metalness: 0.55 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.28, metalness: 0.45 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: 0.58, metalness: 0.35 });
  const goldForkMat = new THREE.MeshStandardMaterial({ color: '#caa252', roughness: 0.25, metalness: 0.82 });
  const alloyMat = new THREE.MeshStandardMaterial({ color: '#cfd4d8', roughness: 0.25, metalness: 0.85 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: '#111618',
    transparent: true,
    opacity: 0.82,
    roughness: 0.08,
    metalness: 0.85,
  });

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.85),
    new THREE.MeshBasicMaterial({ color: '#0b0d0c', transparent: true, opacity: 0.48 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  bike.add(shadow);

  // Sport wheels (wider rear tire + front tire)
  const frontTire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 20), darkMat);
  frontTire.rotation.x = Math.PI / 2;
  frontTire.position.set(0.68, 0.28, 0);
  frontTire.castShadow = true;
  bike.add(frontTire);

  const rearTire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.17, 20), darkMat);
  rearTire.rotation.x = Math.PI / 2;
  rearTire.position.set(-0.68, 0.28, 0);
  rearTire.castShadow = true;
  bike.add(rearTire);

  [0.68, -0.68].forEach((wx) => {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 14), alloyMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(wx, 0.28, 0);
    bike.add(rim);
  });

  // Engine block & aerodynamic lower belly pan
  const engine = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.34, 0.28), darkMat);
  engine.position.set(-0.02, 0.38, 0);
  engine.castShadow = true;
  bike.add(engine);

  const bellyPan = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.32), fairingMat);
  bellyPan.position.set(0.06, 0.3, 0);
  bellyPan.rotation.z = 0.08;
  bellyPan.castShadow = true;
  bike.add(bellyPan);

  // Muscular sport fuel tank & side fairing shrouds
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.24, 0.34), accentMat);
  tank.position.set(0.14, 0.78, 0);
  tank.rotation.z = -0.14;
  tank.castShadow = true;
  bike.add(tank);

  // Aggressive angled front fairing cowl (+X) + smoked windscreen + twin LED headlights
  const frontCowl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.34), fairingMat);
  frontCowl.position.set(0.52, 0.76, 0);
  frontCowl.rotation.z = -0.34;
  frontCowl.castShadow = true;
  bike.add(frontCowl);

  const windscreen = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.28), visorMat);
  windscreen.position.set(0.45, 0.96, 0);
  windscreen.rotation.z = -0.56;
  bike.add(windscreen);

  [-0.085, 0.085].forEach((lz) => {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.05, 0.09),
      new THREE.MeshBasicMaterial({ color: '#eef6ff' })
    );
    led.position.set(0.72, 0.72, lz);
    bike.add(led);
  });

  // Upside-down gold anodized front forks
  [-0.095, 0.095].forEach((fz) => {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.74, 8), goldForkMat);
    fork.position.set(0.54, 0.54, fz);
    fork.rotation.z = 0.38;
    bike.add(fork);
  });

  // Low clip-on handlebars + mirrors
  const clipOn = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.62, 8), darkMat);
  clipOn.rotation.x = Math.PI / 2;
  clipOn.position.set(0.38, 0.89, 0);
  bike.add(clipOn);

  // Stepped rider seat & sharp upswept pillion tail (-X) + ruby LED tail lamp
  const riderSeat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.09, 0.24), darkMat);
  riderSeat.position.set(-0.26, 0.72, 0);
  bike.add(riderSeat);

  const tailCowl = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.24), accentMat);
  tailCowl.position.set(-0.6, 0.86, 0);
  tailCowl.rotation.z = -0.28;
  tailCowl.castShadow = true;
  bike.add(tailCowl);

  const tailLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.05, 0.16),
    new THREE.MeshBasicMaterial({ color: '#e62e25' })
  );
  tailLight.position.set(-0.85, 0.92, 0);
  bike.add(tailLight);

  // Upswept sport exhaust muffler
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.036, 0.48, 10), alloyMat);
  exhaust.rotation.z = Math.PI / 2 - 0.32;
  exhaust.position.set(-0.48, 0.42, 0.15);
  bike.add(exhaust);

  // Natural kickstand lean
  bike.rotation.x = 0.09;
  return bike;
}

/**
 * Builds a parked sleek cafe commuter/cruiser motorcycle.
 */
export function createCruiserBike(tankHex = '#3b2e26') {
  const bike = new THREE.Group();
  const tankMat = new THREE.MeshStandardMaterial({ color: tankHex, roughness: 0.3, metalness: 0.45 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1e1f21', roughness: 0.58, metalness: 0.4 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#c8cdd1', roughness: 0.25, metalness: 0.85 });

  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.11, 18);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 12);
  [-0.68, 0.68].forEach((wx) => {
    const w = new THREE.Mesh(wheelGeo, darkMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.28, 0);
    w.castShadow = true;
    bike.add(w);

    const r = new THREE.Mesh(rimGeo, chromeMat);
    r.rotation.x = Math.PI / 2;
    r.position.set(wx, 0.28, 0);
    bike.add(r);
  });

  // Engine block & frame
  const engine = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.26), darkMat);
  engine.position.set(-0.04, 0.42, 0);
  engine.castShadow = true;
  bike.add(engine);

  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.28), tankMat);
  tank.position.set(0.14, 0.74, 0);
  tank.rotation.z = -0.14;
  tank.castShadow = true;
  bike.add(tank);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.24), darkMat);
  seat.position.set(-0.34, 0.68, 0);
  bike.add(seat);

  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.76, 8), chromeMat);
  fork.position.set(0.52, 0.62, 0);
  fork.rotation.z = 0.38;
  bike.add(fork);

  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.68, 8), darkMat);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.36, 0.96, 0);
  bike.add(handlebar);

  const lamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.065, 0.09, 12),
    new THREE.MeshBasicMaterial({ color: '#ffefc9' })
  );
  lamp.rotation.z = Math.PI / 2;
  lamp.position.set(0.52, 0.84, 0);
  bike.add(lamp);

  bike.rotation.x = -0.07;
  return bike;
}

/**
 * Populates the brick billing counter with POS monitor, espresso machine, grinder, pastry jar, and UPI QR.
 */
export function populateBillingCounter(counterGroup, posTex) {
  const metalMat = new THREE.MeshStandardMaterial({ color: '#cfd4d8', roughness: 0.26, metalness: 0.82 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1e1f1e', roughness: 0.42, metalness: 0.35 });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: '#f3ede2', roughness: 0.25 });

  // 1) POS Touchscreen Monitor & Billing Terminal (center-right of counter)
  const posGroup = new THREE.Group();
  posGroup.position.set(-0.15, 1.135, 0.12);
  counterGroup.add(posGroup);

  const posBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.16), darkMat);
  posBase.position.y = 0.01;
  posGroup.add(posBase);

  const posNeck = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.05), darkMat);
  posNeck.position.set(0, 0.1, -0.02);
  posNeck.rotation.x = -0.25;
  posGroup.add(posNeck);

  const posChassis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.03), darkMat);
  posChassis.position.set(0, 0.24, 0.01);
  posChassis.rotation.x = -0.18;
  posChassis.castShadow = true;
  posGroup.add(posChassis);

  const posScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.24),
    new THREE.MeshStandardMaterial({
      map: posTex,
      emissiveMap: posTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.55,
      roughness: 0.25,
    })
  );
  // Facing staff (-Z) + slight customer-facing secondary display (+Z)
  posScreen.rotation.y = Math.PI;
  posScreen.rotation.x = 0.18;
  posScreen.position.set(0, 0.24, -0.008);
  posGroup.add(posScreen);

  // Thermal receipt printer + UPI QR payment standee beside POS
  const printer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.17), darkMat);
  printer.position.set(0.31, 0.055, 0.02);
  posGroup.add(printer);

  const qrStand = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.17, 0.02), ceramicMat);
  qrStand.position.set(-0.32, 0.085, 0.16);
  qrStand.rotation.x = -0.18;
  posGroup.add(qrStand);

  // 2) 2-Group Commercial Espresso Machine & Grinder (left side of counter)
  const espressoGroup = new THREE.Group();
  espressoGroup.position.set(-1.75, 1.135, -0.06);
  counterGroup.add(espressoGroup);

  const machineBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.46), metalMat);
  machineBody.position.y = 0.22;
  machineBody.castShadow = true;
  espressoGroup.add(machineBody);

  const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.79, 0.36, 0.38), darkMat);
  sideTrim.position.y = 0.22;
  espressoGroup.add(sideTrim);

  // Twin group heads & portafilters facing staff (-Z)
  [-0.18, 0.18].forEach((gx) => {
    const groupHead = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.08, 12), metalMat);
    groupHead.position.set(gx, 0.25, -0.25);
    espressoGroup.add(groupHead);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.14, 8), darkMat);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(gx, 0.22, -0.34);
    espressoGroup.add(handle);
  });

  // Ceramic espresso cups stacked on machine top warmer
  [-0.2, -0.06, 0.08, 0.22].forEach((cx) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.055, 12), ceramicMat);
    c.position.set(cx, 0.47, 0.05);
    espressoGroup.add(c);
  });

  // Tall Coffee Bean Grinder next to espresso machine
  const grinderBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.22), darkMat);
  grinderBase.position.set(0.55, 0.14, 0);
  espressoGroup.add(grinderBase);

  const beanHopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.045, 0.22, 14),
    new THREE.MeshStandardMaterial({ color: '#3b2414', transparent: true, opacity: 0.78, roughness: 0.2 })
  );
  beanHopper.position.set(0.55, 0.39, 0);
  espressoGroup.add(beanHopper);

  // 3) Glass Pastry Dome & Stacked Red Trays (right end of counter)
  const glassDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.16, 0.18, 18),
    new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.32, roughness: 0.1 })
  );
  glassDome.position.set(1.38, 1.24, 0.08);
  counterGroup.add(glassDome);

  const pastry = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#c48342', roughness: 0.72 })
  );
  pastry.scale.set(1.2, 0.65, 1.0);
  pastry.position.set(1.38, 1.18, 0.08);
  counterGroup.add(pastry);
}

/**
 * Creates a clean, well-proportioned seated customer or standing cafe staff figure.
 * Smooth sculptural silhouette avoids uncanny faces or distorted proportions.
 */
export function createPerson({
  skinHex = '#c7936c',
  shirtHex = '#394735',
  pantsHex = '#282d33',
  hairHex = '#1f1b18',
  apronHex = null,
  pose = 'seated',
  hasLaptop = false,
}) {
  const person = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.68 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.82 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#222120', roughness: 0.72 });

  const torsoGroup = new THREE.Group();
  person.add(torsoGroup);

  const torsoY = pose === 'standing' ? 1.05 : 0.69;

  // Torso & shoulders
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.13, 0.44, 14), shirtMat);
  torso.scale.set(1.25, 1, 0.78);
  torso.position.y = torsoY;
  torso.castShadow = true;
  torsoGroup.add(torso);

  if (apronHex) {
    const apron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.17, 0.56, 14, 1, false, -Math.PI * 0.42, Math.PI * 0.84),
      new THREE.MeshStandardMaterial({ color: apronHex, roughness: 0.82 })
    );
    apron.scale.set(1.28, 1, 0.82);
    apron.position.set(0, torsoY - 0.1, 0.01);
    torsoGroup.add(apron);
  }

  // Head & hair cap
  const headGroup = new THREE.Group();
  headGroup.position.set(0, torsoY + 0.34, 0.01);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.1, 10), skinMat);
  neck.position.y = -0.09;
  headGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 14), skinMat);
  head.scale.set(0.92, 1.08, 0.96);
  head.castShadow = true;
  headGroup.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hair.position.set(0, 0.018, -0.012);
  hair.rotation.x = -0.22;
  headGroup.add(hair);

  // Relaxed arms reaching naturally toward table/counter
  const armGeo = new THREE.CylinderGeometry(0.04, 0.034, 0.28, 10);
  const forearmGeo = new THREE.CylinderGeometry(0.032, 0.026, 0.25, 10);

  [-1, 1].forEach((side) => {
    const upperArm = new THREE.Mesh(armGeo, shirtMat);
    upperArm.position.set(side * 0.21, torsoY + 0.06, 0.06);
    upperArm.rotation.z = side * 0.22;
    upperArm.rotation.x = -0.45;
    upperArm.castShadow = true;
    torsoGroup.add(upperArm);

    const forearm = new THREE.Mesh(forearmGeo, skinMat);
    forearm.position.set(side * (hasLaptop ? 0.15 : 0.16), torsoY - 0.04, 0.24);
    forearm.rotation.x = Math.PI / 2 - 0.28;
    forearm.rotation.z = -side * 0.24;
    forearm.castShadow = true;
    torsoGroup.add(forearm);
  });

  // Legs (standing vs seated)
  const legGeo = new THREE.CylinderGeometry(0.058, 0.044, 0.42, 10);
  [-0.085, 0.085].forEach((lx) => {
    if (pose === 'standing') {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.046, 0.84, 10), pantsMat);
      leg.position.set(lx, 0.42, 0);
      leg.castShadow = true;
      person.add(leg);
    } else {
      // Seated thigh horizontal at chair height
      const thigh = new THREE.Mesh(legGeo, pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(lx, 0.49, 0.18);
      thigh.castShadow = true;
      person.add(thigh);

      // Seated shin vertical to floor
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.035, 0.45, 10), pantsMat);
      shin.position.set(lx, 0.24, 0.36);
      shin.castShadow = true;
      person.add(shin);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.16), shoeMat);
      shoe.position.set(lx, 0.025, 0.4);
      person.add(shoe);
    }
  });

  return { group: person, head: headGroup, torso: torsoGroup };
}
