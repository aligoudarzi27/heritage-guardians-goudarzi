import * as THREE from 'three';

export interface ArticulatedCharacterRig {
  root: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  headGroup: THREE.Group;
  heldItemMesh: THREE.Mesh;
}

export function createCharacterModel(options: {
  shirtColor: number;
  hatColor: number;
  accentColor: number;
  skinColor?: number;
  pantsColor?: number;
  isPlayer?: boolean;
}): ArticulatedCharacterRig {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: options.skinColor ?? 0xd8a882,
    roughness: 0.72,
    metalness: 0.02,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: options.shirtColor,
    roughness: 0.85,
    metalness: 0.05,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: options.pantsColor ?? 0x3b332b,
    roughness: 0.88,
    metalness: 0.04,
  });
  const hatMat = new THREE.MeshStandardMaterial({
    color: options.hatColor,
    roughness: 0.75,
    metalness: 0.05,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: options.accentColor,
    roughness: 0.35,
    metalness: 0.45,
  });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1915, roughness: 0.3 });

  // Legs (pivot at hip y = 0.72)
  const makeLeg = (xOff: number): THREE.Group => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOff, 0.72, 0);
    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.6, 0.24), pantsMat);
    thigh.position.y = -0.3;
    thigh.castShadow = true;
    const boot = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.14, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x261d15, roughness: 0.6 }),
    );
    boot.position.set(0, -0.65, 0.02);
    boot.castShadow = true;
    legPivot.add(thigh, boot);
    return legPivot;
  };
  const leftLeg = makeLeg(-0.14);
  const rightLeg = makeLeg(0.14);
  root.add(leftLeg, rightLeg);

  // Torso tunic + belt + sash
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.3), shirtMat);
  torso.position.y = 1.06;
  torso.castShadow = true;
  root.add(torso);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.32), accentMat);
  belt.position.y = 0.82;
  root.add(belt);

  const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 0.33), accentMat);
  scarf.position.y = 1.35;
  root.add(scarf);

  // Arms (pivot at shoulder y = 1.32)
  const makeArm = (xOff: number): THREE.Group => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOff, 1.32, 0);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.2), shirtMat);
    sleeve.position.y = -0.22;
    sleeve.castShadow = true;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), skinMat);
    hand.position.y = -0.5;
    armPivot.add(sleeve, hand);
    return armPivot;
  };
  const leftArm = makeArm(-0.37);
  const rightArm = makeArm(0.37);

  // Held item / tool box on right hand
  const heldItemMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.2, 0.2),
    accentMat,
  );
  heldItemMesh.position.set(0, -0.55, 0.14);
  heldItemMesh.visible = Boolean(options.isPlayer);
  rightArm.add(heldItemMesh);
  root.add(leftArm, rightArm);

  // Head + Iranian traditional hat/turban + eyes
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.42, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skinMat);
  head.position.y = 0.21;
  head.castShadow = true;
  headGroup.add(head);

  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.04), eyeMat);
  eyeL.position.set(-0.09, 0.24, 0.21);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.09;
  headGroup.add(eyeL, eyeR);

  // Crowned cap / turban rim
  const hatBase = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.15, 0.47), hatMat);
  hatBase.position.y = 0.44;
  hatBase.castShadow = true;
  const hatCrown = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.38), hatMat);
  hatCrown.position.y = 0.56;
  const hatBadge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.06), accentMat);
  hatBadge.position.set(0, 0.45, 0.24);
  headGroup.add(hatBase, hatCrown, hatBadge);
  root.add(headGroup);

  return {
    root,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    headGroup,
    heldItemMesh,
  };
}

// Composite Achaemenid Winged Bull (Lamassu) guardian for Gate of All Nations
export function createLamassuStatue(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xc5bba8,
    roughness: 0.78,
    metalness: 0.05,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xa48d63,
    roughness: 0.48,
    metalness: 0.25,
  });

  // Pedestal plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 2.2), stoneMat);
  plinth.position.y = 0.175;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  g.add(plinth);

  // Bull body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 1.7), stoneMat);
  body.position.set(0, 1.15, -0.05);
  body.castShadow = true;
  g.add(body);

  // 4 carved legs
  for (const lx of [-0.32, 0.32]) {
    for (const lz of [-0.65, 0.55]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.28), stoneMat);
      leg.position.set(lx, 0.65, lz);
      leg.castShadow = true;
      g.add(leg);
    }
  }

  // Swept carved wings on sides
  for (const sx of [-0.52, 0.52]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 1.25), trimMat);
    wing.position.set(sx, 1.45, -0.25);
    wing.rotation.x = 0.18;
    wing.castShadow = true;
    g.add(wing);
  }

  // Humanoid bearded head & horned crown
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), stoneMat);
  head.position.set(0, 1.85, 0.68);
  head.castShadow = true;
  const beard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.24), trimMat);
  beard.position.set(0, 1.48, 0.82);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.35, 8), trimMat);
  crown.position.set(0, 2.25, 0.68);
  g.add(head, beard, crown);

  return g;
}

// Double-headed Achaemenid bull capital for Apadana columns
export function createBullCapital(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xd0c6b4,
    roughness: 0.7,
    metalness: 0.08,
  });
  const goldTrim = new THREE.MeshStandardMaterial({
    color: 0xb99450,
    roughness: 0.42,
    metalness: 0.45,
  });

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 0.45, 8), stoneMat);
  neck.position.y = 0.22;
  g.add(neck);

  const saddle = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 0.56), stoneMat);
  saddle.position.y = 0.62;
  saddle.castShadow = true;
  g.add(saddle);

  for (const dir of [-1, 1]) {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.48, 0.48), stoneMat);
    head.position.set(dir * 0.88, 0.72, 0);
    const horns = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.44), goldTrim);
    horns.position.set(dir * 0.92, 1.0, 0);
    g.add(head, horns);
  }

  return g;
}

// Archaeological Discovery Marker
export function createDiscoveryBeacon(): THREE.Group {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.85 });
  const clayMat = new THREE.MeshStandardMaterial({ color: 0xc27a4e, roughness: 0.65 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x20d4c8,
    emissive: 0x129490,
    emissiveIntensity: 0.8,
    roughness: 0.25,
    metalness: 0.3,
  });

  // Base stone ring
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.12, 12), woodMat);
  ring.position.y = 0.06;
  g.add(ring);

  // Ancient vessel / tablet relic
  const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.42, 10), clayMat);
  vessel.position.y = 0.33;
  vessel.castShadow = true;
  g.add(vessel);

  // Floating survey prism
  const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), glowMat);
  prism.position.y = 1.05;
  prism.name = 'beaconPrism';
  g.add(prism);

  return g;
}

// Heritage Information Plaque Stand
export function createInfoPlaqueModel(): THREE.Group {
  const g = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: 0x5c4732, roughness: 0.8 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc99c4a,
    roughness: 0.32,
    metalness: 0.7,
  });
  const tileMat = new THREE.MeshStandardMaterial({
    color: 0x129490,
    roughness: 0.3,
    metalness: 0.15,
  });

  const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.16), postMat);
  post.position.y = 0.5;
  post.castShadow = true;
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.1), brassMat);
  board.position.set(0, 1.05, 0);
  board.rotation.x = -0.35;
  const inset = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 0.11), tileMat);
  inset.position.set(0, 1.05, 0.01);
  inset.rotation.x = -0.35;

  g.add(post, board, inset);
  return g;
}

// Direct In-World Settlement Building Stations (Supply Depot, Kiln Bench, Conservation Post)
export function createBuildingStationModel(
  kind: 'storage' | 'workshop' | 'restoration_workshop',
): THREE.Group {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6f4b2c, roughness: 0.84 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xb9aa92, roughness: 0.78 });
  const clayMat = new THREE.MeshStandardMaterial({ color: 0xc27a4e, roughness: 0.65 });
  const accentColor =
    kind === 'storage' ? 0xd99b43 : kind === 'workshop' ? 0xe07a38 : 0x22d3ee;
  const markerMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.65,
    roughness: 0.28,
    metalness: 0.25,
  });

  if (kind === 'storage') {
    // Wooden Supply Crate + Ceramic Amphora + Canopy Posts
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.62, 0.78), woodMat);
    crate.position.set(-0.18, 0.31, 0);
    crate.castShadow = true;
    crate.receiveShadow = true;
    const sack = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.5, 10), stoneMat);
    sack.position.set(0.45, 0.25, 0.12);
    sack.castShadow = true;
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.45, 10), clayMat);
    jar.position.set(-0.2, 0.84, 0);
    jar.castShadow = true;
    g.add(crate, sack, jar);
  } else if (kind === 'workshop') {
    // Brick Kiln Dome + Craft Anvil Bench
    const kilnBase = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.72, 10), clayMat);
    kilnBase.position.set(-0.22, 0.36, 0);
    kilnBase.castShadow = true;
    const kilnDome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), clayMat);
    kilnDome.position.set(-0.22, 0.72, 0);
    const ember = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.14), markerMat);
    ember.position.set(-0.22, 0.22, 0.46);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.52), woodMat);
    bench.position.set(0.48, 0.28, 0.08);
    bench.castShadow = true;
    g.add(kilnBase, kilnDome, ember, bench);
  } else {
    // Conservation & Upkeep Workbench + Scroll Tablet
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.72), woodMat);
    table.position.set(0, 0.36, 0);
    table.castShadow = true;
    table.receiveShadow = true;
    const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.42), stoneMat);
    tablet.position.set(-0.18, 0.76, 0);
    const toolTray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.34), clayMat);
    toolTray.position.set(0.32, 0.78, 0.05);
    g.add(table, tablet, toolTray);
  }

  const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), markerMat);
  marker.position.y = 1.48;
  marker.name = 'stationMarker';
  g.add(marker);

  return g;
}

// Persepolis Terrace Stone Sluice Gate & Hydraulic Inspection Bench
export function createEngineeringBenchModel(): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xc2b8a3,
    roughness: 0.72,
    metalness: 0.08,
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x6f685c,
    roughness: 0.78,
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xb98a3b,
    roughness: 0.35,
    metalness: 0.72,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x2694ab,
    roughness: 0.18,
    metalness: 0.15,
  });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.7,
    roughness: 0.25,
    metalness: 0.2,
  });

  // Carved Achaemenid stone pedestal base
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.92), darkStoneMat);
  plinth.position.y = 0.12;
  plinth.castShadow = true;
  plinth.receiveShadow = true;

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.72), stoneMat);
  pedestal.position.y = 0.52;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;

  // Recessed miniature stone conduit cross-section on top of bench
  const channelRimL = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.12), darkStoneMat);
  channelRimL.position.set(0, 0.86, -0.2);
  const channelRimR = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.12), darkStoneMat);
  channelRimR.position.set(0, 0.86, 0.2);
  const waterAccent = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.05, 0.26), waterMat);
  waterAccent.position.set(0, 0.83, 0);

  // Bronze sluice axle & rotating gate wheel
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.52, 8), bronzeMat);
  axle.position.set(0.42, 0.96, 0);
  axle.rotation.x = Math.PI / 2;

  const sluiceWheelGroup = new THREE.Group();
  sluiceWheelGroup.name = 'sluiceWheel';
  sluiceWheelGroup.position.set(0.48, 0.96, 0);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 8, 16), bronzeMat);
  rim.rotation.y = Math.PI / 2;
  const spokeA = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.04), bronzeMat);
  const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.44), bronzeMat);
  sluiceWheelGroup.add(rim, spokeA, spokeB);

  // Floating status indicator crystal
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), crystalMat);
  crystal.position.set(0, 1.48, 0);
  crystal.name = 'engineeringCrystal';

  g.add(plinth, pedestal, channelRimL, channelRimR, waterAccent, axle, sluiceWheelGroup, crystal);
  return g;
}

// Non-Invasive Tactile Scale Model & Audio Guide Station
export function createTactileAudioStationModel(): THREE.Group {
  const g = new THREE.Group();
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.9 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x8c5c34, roughness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a44a,
    roughness: 0.34,
    metalness: 0.72,
  });
  const tactileStoneMat = new THREE.MeshStandardMaterial({
    color: 0xd6cab4,
    roughness: 0.62,
    metalness: 0.08,
  });
  const tealGlowMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0f9a95,
    emissiveIntensity: 0.72,
    roughness: 0.24,
    metalness: 0.3,
  });

  // Protective non-anchoring rubber isolation pads (no drilling into historic stone!)
  for (const px of [-0.36, 0.36]) {
    for (const pz of [-0.26, 0.26]) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.05, 8), rubberMat);
      pad.position.set(px, 0.025, pz);
      g.add(pad);
    }
  }

  // Timber frame stand
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.7), timberMat);
  basePlate.position.y = 0.08;
  basePlate.castShadow = true;
  basePlate.receiveShadow = true;
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.74, 0.24), timberMat);
  pillar.position.y = 0.49;
  pillar.castShadow = true;
  g.add(basePlate, pillar);

  // Angled interpretive table top
  const deckGroup = new THREE.Group();
  deckGroup.position.set(0, 0.9, 0.02);
  deckGroup.rotation.x = 0.24;

  const deckBoard = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.08, 0.68), timberMat);
  deckBoard.castShadow = true;
  deckGroup.add(deckBoard);

  // Miniature 3D tactile scale model of Persepolis Terrace + Gate + Apadana Columns
  const miniTerrace = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.38), tactileStoneMat);
  miniTerrace.position.set(-0.08, 0.07, -0.08);
  deckGroup.add(miniTerrace);

  for (let i = 0; i < 4; i++) {
    const miniCol = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.14, 6), tactileStoneMat);
    miniCol.position.set(-0.26 + i * 0.12, 0.17, -0.14);
    deckGroup.add(miniCol);
  }
  const miniGateL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.13, 0.08), tactileStoneMat);
  miniGateL.position.set(-0.22, 0.16, 0.02);
  const miniGateR = miniGateL.clone();
  miniGateR.position.x = -0.1;
  deckGroup.add(miniGateL, miniGateR);

  // Brass Braille strip with tactile raised dots
  const brailleStrip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.14), brassMat);
  brailleStrip.position.set(0, 0.055, 0.22);
  deckGroup.add(brailleStrip);

  for (let d = 0; d < 6; d++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), brassMat);
    dot.position.set(-0.28 + d * 0.11, 0.076, 0.22);
    deckGroup.add(dot);
  }

  // Acoustic Audio Guide Speaker Cone & Tactile Push-Button
  const speakerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.11, 10), brassMat);
  speakerBody.position.set(0.32, 0.095, -0.1);
  const audioBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), tealGlowMat);
  audioBtn.position.set(0.32, 0.065, 0.06);
  deckGroup.add(speakerBody, audioBtn);

  g.add(deckGroup);

  // Floating acoustic beacon prism
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), tealGlowMat);
  beacon.position.set(0, 1.48, 0);
  beacon.name = 'tactileBeacon';
  g.add(beacon);

  return g;
}

export interface WheelchairVisitorRig {
  root: THREE.Group;
  headGroup: THREE.Group;
  leftWheel: THREE.Group;
  rightWheel: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
}

// 3D Seated Visitor Using a Manual Wheelchair
export function createWheelchairVisitorModel(): WheelchairVisitorRig {
  const root = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.4, metalness: 0.7 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.85 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.78 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0x178280, roughness: 0.8 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: 0xe3b15b, roughness: 0.55 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd8a882, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x2c221b, roughness: 0.8 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1915, roughness: 0.3 });

  // Wheelchair chassis & seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.52), seatMat);
  seat.position.set(0, 0.5, 0);
  seat.castShadow = true;
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.08), seatMat);
  backrest.position.set(0, 0.78, -0.24);
  backrest.castShadow = true;

  // Armrests & push handles
  for (const sx of [-0.29, 0.29]) {
    const armrest = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.44), metalMat);
    armrest.position.set(sx, 0.72, 0.02);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.05), metalMat);
    handle.position.set(sx * 0.88, 1.06, -0.28);
    root.add(armrest, handle);
  }

  // Footrest + front caster wheels
  const footrest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.2), metalMat);
  footrest.position.set(0, 0.18, 0.38);
  root.add(seat, backrest, footrest);

  for (const cx of [-0.24, 0.24]) {
    const caster = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 10), tireMat);
    caster.rotation.z = Math.PI / 2;
    caster.position.set(cx, 0.11, 0.3);
    root.add(caster);
  }

  // Rear big wheels with rotating spoke hubs
  const makeWheel = (wx: number): THREE.Group => {
    const wg = new THREE.Group();
    wg.position.set(wx, 0.36, -0.1);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 8, 18), tireMat);
    tire.rotation.y = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.02, 6, 16), metalMat);
    rim.rotation.y = Math.PI / 2;
    const spokeA = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.56, 0.03), metalMat);
    const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.56), metalMat);
    wg.add(tire, rim, spokeA, spokeB);
    return wg;
  };
  const leftWheel = makeWheel(-0.36);
  const rightWheel = makeWheel(0.36);
  root.add(leftWheel, rightWheel);

  // Seated visitor body
  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.44), seatMat);
  legs.position.set(0, 0.62, 0.12);
  const lowerLegs = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.36, 0.18), seatMat);
  lowerLegs.position.set(0, 0.38, 0.32);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.56, 0.26), shirtMat);
  torso.position.set(0, 0.88, -0.04);
  torso.castShadow = true;
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.28), scarfMat);
  sash.position.set(0, 1.12, -0.04);
  root.add(legs, lowerLegs, torso, sash);

  const makeArm = (ax: number): THREE.Group => {
    const ag = new THREE.Group();
    ag.position.set(ax, 1.08, -0.02);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.38, 0.16), shirtMat);
    sleeve.position.set(0, -0.18, 0.08);
    sleeve.rotation.x = -0.55;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), skinMat);
    hand.position.set(0, -0.34, 0.2);
    ag.add(sleeve, hand);
    return ag;
  };
  const leftArm = makeArm(-0.31);
  const rightArm = makeArm(0.31);
  root.add(leftArm, rightArm);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.18, -0.02);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), skinMat);
  head.position.y = 0.19;
  head.castShadow = true;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), hairMat);
  cap.position.y = 0.38;
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.04), eyeMat);
  eyeL.position.set(-0.08, 0.22, 0.19);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.08;
  headGroup.add(head, cap, eyeL, eyeR);
  root.add(headGroup);

  return { root, headGroup, leftWheel, rightWheel, leftArm, rightArm };
}

// Blind / Low-Vision Visitor With White Mobility Cane & Tactile Visor
export function createTactileVisitorModel(): ArticulatedCharacterRig {
  const rig = createCharacterModel({
    shirtColor: 0x3b6998,
    hatColor: 0xe6dac3,
    accentColor: 0xd97706,
    pantsColor: 0x2e3440,
  });

  // Dark sunglasses visor
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.09, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.2, metalness: 0.4 }),
  );
  visor.position.set(0, 0.24, 0.21);
  rig.headGroup.add(visor);

  // White mobility cane with red reflective tip attached to right arm
  const caneWhite = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 1.08, 6),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }),
  );
  caneWhite.position.set(0, -0.82, 0.42);
  caneWhite.rotation.x = 0.62;
  const caneTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.18, 6),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 }),
  );
  caneTip.position.set(0, -1.24, 0.72);
  caneTip.rotation.x = 0.62;
  rig.rightArm.add(caneWhite, caneTip);

  return rig;
}

// Lightweight Reversible Timber Handrail & Stilt Trim for Timber Ramps
export function createRampHandrailProp(slopeX: number, slopeZ: number): THREE.Group {
  const g = new THREE.Group();
  const railMat = new THREE.MeshStandardMaterial({ color: 0x9c6635, roughness: 0.78 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xb98a3b, roughness: 0.4, metalness: 0.6 });

  // Place posts & side safety rails along the edges parallel to slope direction
  const alongZ = Math.abs(slopeZ) >= Math.abs(slopeX);
  const railOffsets = alongZ ? [-0.45, 0.45] : [-0.45, 0.45];

  for (const offset of railOffsets) {
    const lowPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.07), railMat);
    const highPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.07), railMat);
    const bar = new THREE.Mesh(
      alongZ ? new THREE.BoxGeometry(0.06, 0.06, 1.36) : new THREE.BoxGeometry(1.36, 0.06, 0.06),
      bronzeMat,
    );

    if (alongZ) {
      const zLow = slopeZ < 0 ? 0.42 : -0.42;
      const zHigh = -zLow;
      lowPost.position.set(offset, 0.44, zLow);
      highPost.position.set(offset, 1.32, zHigh);
      bar.position.set(offset, 1.24, 0);
      bar.rotation.x = slopeZ < 0 ? 0.75 : -0.75;
    } else {
      const xLow = slopeX < 0 ? 0.42 : -0.42;
      const xHigh = -xLow;
      lowPost.position.set(xLow, 0.44, offset);
      highPost.position.set(xHigh, 1.32, offset);
      bar.position.set(0, 1.24, offset);
      bar.rotation.z = slopeX < 0 ? -0.75 : 0.75;
    }
    g.add(lowPost, highPost, bar);
  }

  return g;
}

export function createAccessibilityGuideFrame(kind: 'ramp' | 'station'): THREE.Group {
  const g = new THREE.Group();
  const color = kind === 'ramp' ? 0x2dd4bf : 0xf59e0b;
  const mat = new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  });
  const box = new THREE.Mesh(
    kind === 'ramp' ? new THREE.BoxGeometry(0.96, 0.96, 0.96) : new THREE.BoxGeometry(0.98, 1.15, 0.74),
    mat,
  );
  box.position.y = kind === 'ramp' ? 0.5 : 0.58;
  g.add(box);
  return g;
}


