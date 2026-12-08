import * as THREE from 'three';

export type GeometricalToolKind =
  | 'protractor'
  | 'compass'
  | 'setSquare45'
  | 'setSquare30'
  | 'ruler'
  | 'vernierCaliper'
  | 'tSquare'
  | 'goniometer';

export interface ToolMaterialPalette {
  primaryHex: number;
  accentHex: number;
  metalHex: number;
}

/**
 * Procedural high-DPI graduated ruler/scale texture (zero external image assets).
 */
function createScaleCanvasTexture(
  baseHex: string,
  inkHex: string,
  maxAnisotropy: number,
  ticks = 40,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle brushed drafting grain
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < canvas.height; y += 4) {
      ctx.fillRect(0, y, canvas.width, 1);
    }

    ctx.strokeStyle = inkHex;
    ctx.fillStyle = inkHex;
    ctx.lineWidth = 2;

    const padX = 20;
    const span = canvas.width - padX * 2;
    for (let i = 0; i <= ticks; i++) {
      const x = padX + (i / ticks) * span;
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0 && !isMajor;
      const len = isMajor ? 44 : isMid ? 30 : 18;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, len);
      ctx.stroke();

      if (isMajor) {
        ctx.font = '600 18px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(i / 10), x, 66);
      }
    }

    // Precision baseline
    ctx.beginPath();
    ctx.moveTo(padX, 86);
    ctx.lineTo(canvas.width - padX, 86);
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural 180-degree protractor dial texture.
 */
function createProtractorArcTexture(
  baseHex: string,
  inkHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cx = 256;
    const cy = 248;
    const rOuter = 232;

    ctx.strokeStyle = inkHex;
    ctx.fillStyle = inkHex;

    for (let deg = 0; deg <= 180; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0 && !isMajor;
      const rIn = isMajor ? rOuter - 36 : isMid ? rOuter - 24 : rOuter - 14;

      ctx.lineWidth = isMajor ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * rOuter, cy - Math.sin(rad) * rOuter);
      ctx.lineTo(cx + Math.cos(rad) * rIn, cy - Math.sin(rad) * rIn);
      ctx.stroke();
    }

    // Inner guide arc
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter - 46, Math.PI, 0, false);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function makeBodyMaterial(hex: number, map?: THREE.CanvasTexture) {
  return new THREE.MeshStandardMaterial({
    color: map ? 0xffffff : hex,
    map: map ?? null,
    roughness: 0.42,
    metalness: 0.22,
  });
}

function makeBrushedMetalMaterial(hex: number) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.16,
    metalness: 0.88,
  });
}

function makeMatteTrimMaterial(hex: number) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness: 0.72,
    metalness: 0.08,
  });
}

function addCrispEdges(mesh: THREE.Mesh, edgeHex: number): THREE.LineSegments {
  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 26);
  const edgesMat = new THREE.LineBasicMaterial({ color: edgeHex });
  const line = new THREE.LineSegments(edgesGeo, edgesMat);
  mesh.add(line);
  return line;
}

/**
 * 1. Architectural 180° Protractor (कोनमापक) — 5 composite parts
 */
function buildProtractor(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const arcTex = createProtractorArcTexture(baseStr, '#1B1C20', maxAnisotropy);

  // Outer semicircular arch with inner semicircular window cutout
  const outerR = 1.15;
  const innerR = 0.64;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI, false);
  shape.lineTo(-outerR, -0.14);
  shape.lineTo(outerR, -0.14);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0.08, innerR, 0, Math.PI, false);
  hole.lineTo(-innerR, 0.08);
  hole.closePath();
  shape.holes.push(hole);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 36,
  });
  bodyGeo.center();

  const bodyMat = makeBodyMaterial(palette.primaryHex);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  addCrispEdges(bodyMesh, palette.accentHex);
  group.add(bodyMesh);

  // Printed degree dial overlay on front face (offset to prevent Z-fighting)
  const dialGeo = new THREE.RingGeometry(innerR + 0.06, outerR - 0.04, 48, 1, 0, Math.PI);
  const dialMat = new THREE.MeshStandardMaterial({
    map: arcTex,
    roughness: 0.45,
    metalness: 0.15,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const dialMesh = new THREE.Mesh(dialGeo, dialMat);
  dialMesh.position.set(0, -0.5, 0.056);
  group.add(dialMesh);

  // Brass center origin ring
  const hubMat = makeBrushedMetalMaterial(palette.metalHex);
  const hubRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 12, 28), hubMat);
  hubRing.position.set(0, -0.44, 0.045);
  group.add(hubRing);

  // Crosshair bar at baseline origin
  const trimMat = makeMatteTrimMaterial(palette.accentHex);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.025), trimMat);
  crossH.position.set(0, -0.44, 0.055);
  group.add(crossH);

  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.24, 0.025), trimMat);
  crossV.position.set(0, -0.44, 0.055);
  group.add(crossV);

  return group;
}

/**
 * 2. Brass Drafting Compass (कंपास) — 8 composite parts
 */
function buildCompass(palette: ToolMaterialPalette): THREE.Group {
  const group = new THREE.Group();
  const metalMat = makeBrushedMetalMaterial(palette.metalHex);
  const bodyMat = makeBodyMaterial(palette.primaryHex);
  const trimMat = makeMatteTrimMaterial(palette.accentHex);

  // Lathe-turned knurled grip handle at crown
  const handlePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.055, 0.0),
    new THREE.Vector2(0.055, 0.18),
    new THREE.Vector2(0.075, 0.22),
    new THREE.Vector2(0.075, 0.42),
    new THREE.Vector2(0.038, 0.48),
    new THREE.Vector2(0.0, 0.48),
  ];
  const handle = new THREE.Mesh(new THREE.LatheGeometry(handlePts, 20), metalMat);
  handle.position.set(0, 0.72, 0);
  group.add(handle);

  // Friction hinge disc + center pin
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.11, 24), bodyMat);
  hinge.rotation.x = Math.PI / 2;
  hinge.position.set(0, 0.62, 0);
  group.add(hinge);

  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.15, 16), trimMat);
  pin.rotation.x = Math.PI / 2;
  pin.position.set(0, 0.62, 0);
  group.add(pin);

  // Left tapered drafting leg + steel needle tip
  const leftLegGroup = new THREE.Group();
  leftLegGroup.position.set(-0.07, 0.56, 0);
  leftLegGroup.rotation.z = -0.26;

  const legGeo = new THREE.BoxGeometry(0.085, 1.48, 0.07);
  const leftLeg = new THREE.Mesh(legGeo, bodyMat);
  leftLeg.position.set(0, -0.74, 0);
  addCrispEdges(leftLeg, palette.accentHex);
  leftLegGroup.add(leftLeg);

  const needle = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.28, 12), metalMat);
  needle.rotation.x = Math.PI;
  needle.position.set(0, -1.61, 0);
  leftLegGroup.add(needle);
  group.add(leftLegGroup);

  // Right leg + pencil clamp collar + drafting graphite lead
  const rightLegGroup = new THREE.Group();
  rightLegGroup.position.set(0.07, 0.56, 0);
  rightLegGroup.rotation.z = 0.26;

  const rightLeg = new THREE.Mesh(legGeo.clone(), bodyMat);
  rightLeg.position.set(0, -0.74, 0);
  addCrispEdges(rightLeg, palette.accentHex);
  rightLegGroup.add(rightLeg);

  const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.22, 16), metalMat);
  clamp.position.set(0.04, -1.34, 0);
  clamp.rotation.z = -0.18;
  rightLegGroup.add(clamp);

  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.24, 12), trimMat);
  lead.rotation.x = Math.PI;
  lead.position.set(0.06, -1.56, 0);
  rightLegGroup.add(lead);
  group.add(rightLegGroup);

  // Curved locking adjustment wing arc across legs
  const arcGeo = new THREE.TorusGeometry(0.68, 0.026, 10, 28, Math.PI * 0.34);
  const arc = new THREE.Mesh(arcGeo, metalMat);
  arc.position.set(0, 0.45, 0);
  arc.rotation.z = -Math.PI * 0.67;
  group.add(arc);

  // Center thumbwheel nut on adjustment rod
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 18), trimMat);
  wheel.position.set(0, -0.22, 0);
  group.add(wheel);

  return group;
}

/**
 * 3. 45°–45°–90° Isosceles Drafting Set Square (गुण्या ४५°) — 4 composite parts
 */
function buildSetSquare45(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const scaleTex = createScaleCanvasTexture(baseStr, '#1B1C20', maxAnisotropy, 30);

  const s = 1.65;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(s, 0);
  shape.lineTo(0, s);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(0.32, 0.32);
  hole.lineTo(s - 0.54, 0.32);
  hole.lineTo(0.32, s - 0.54);
  hole.closePath();
  shape.holes.push(hole);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.068,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  bodyGeo.center();

  const bodyMesh = new THREE.Mesh(bodyGeo, makeBodyMaterial(palette.primaryHex));
  addCrispEdges(bodyMesh, palette.accentHex);
  group.add(bodyMesh);

  // Calibrated scale strip along bottom leg
  const scaleMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(s * 0.86, 0.16),
    new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.46,
      metalness: 0.12,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  scaleMesh.position.set(-0.04, -s * 0.42, 0.052);
  group.add(scaleMesh);

  // Brass finger-lift grip boss
  const boss = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.105, 0.075, 20),
    makeBrushedMetalMaterial(palette.metalHex),
  );
  boss.rotation.x = Math.PI / 2;
  boss.position.set(-0.56, -0.56, 0.06);
  group.add(boss);

  // Hypotenuse chamfer highlight bar
  const hypBar = new THREE.Mesh(
    new THREE.BoxGeometry(Math.SQRT2 * s * 0.92, 0.036, 0.032),
    makeMatteTrimMaterial(palette.accentHex),
  );
  hypBar.rotation.z = -Math.PI / 4;
  hypBar.position.set(0.05, 0.05, 0.05);
  group.add(hypBar);

  return group;
}

/**
 * 4. 30°–60°–90° Drafting Set Square (गुण्या ३०°-६०°) — 4 composite parts
 */
function buildSetSquare30(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const scaleTex = createScaleCanvasTexture(baseStr, '#1B1C20', maxAnisotropy, 30);

  const w = 1.15;
  const h = 1.98;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(w, 0);
  shape.lineTo(0, h);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(0.24, 0.3);
  hole.lineTo(w - 0.36, 0.3);
  hole.lineTo(0.24, h - 0.66);
  hole.closePath();
  shape.holes.push(hole);

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.068,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  bodyGeo.center();

  const bodyMesh = new THREE.Mesh(bodyGeo, makeBodyMaterial(palette.primaryHex));
  addCrispEdges(bodyMesh, palette.accentHex);
  group.add(bodyMesh);

  // Vertical calibrated scale strip
  const scaleMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(h * 0.84, 0.14),
    new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.45,
      metalness: 0.14,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  scaleMesh.rotation.z = Math.PI / 2;
  scaleMesh.position.set(-w * 0.4, -0.02, 0.052);
  group.add(scaleMesh);

  // Right-angle corner brass square marker
  const cornerMarker = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.03),
    makeBrushedMetalMaterial(palette.metalHex),
  );
  cornerMarker.position.set(-w * 0.35, -h * 0.38, 0.05);
  group.add(cornerMarker);

  // Top 30-degree accent finial pin
  const finial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.09, 16),
    makeMatteTrimMaterial(palette.accentHex),
  );
  finial.rotation.x = Math.PI / 2;
  finial.position.set(-w * 0.38, h * 0.25, 0.04);
  group.add(finial);

  return group;
}

/**
 * 5. Architectural Beveled Scale Ruler (मोजपट्टी) — 5 composite parts
 */
function buildRuler(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const scaleTex = createScaleCanvasTexture(baseStr, '#1B1C20', maxAnisotropy, 50);

  // Trapezoidal beveled cross-section extruded along length
  const cross = new THREE.Shape();
  cross.moveTo(-0.26, -0.04);
  cross.lineTo(0.26, -0.04);
  cross.lineTo(0.18, 0.065);
  cross.lineTo(-0.18, 0.065);
  cross.closePath();

  const length = 2.35;
  const bodyGeo = new THREE.ExtrudeGeometry(cross, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  bodyGeo.center();
  bodyGeo.rotateY(Math.PI / 2);

  const bodyMesh = new THREE.Mesh(bodyGeo, makeBodyMaterial(palette.primaryHex));
  addCrispEdges(bodyMesh, palette.accentHex);
  group.add(bodyMesh);

  // Graduated measurement strip on top face
  const scaleStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(length * 0.94, 0.3),
    new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.44,
      metalness: 0.14,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  scaleStrip.rotation.x = -Math.PI / 2;
  scaleStrip.position.set(0, 0.08, 0);
  group.add(scaleStrip);

  // Brass inlay center spine & end caps
  const metalMat = makeBrushedMetalMaterial(palette.metalHex);
  const inlay = new THREE.Mesh(new THREE.BoxGeometry(length * 0.88, 0.025, 0.055), metalMat);
  inlay.position.set(0, 0.072, 0.12);
  group.add(inlay);

  const capGeo = new THREE.BoxGeometry(0.06, 0.11, 0.48);
  const leftCap = new THREE.Mesh(capGeo, makeMatteTrimMaterial(palette.accentHex));
  leftCap.position.set(-length / 2 - 0.02, 0.01, 0);
  group.add(leftCap);

  const rightCap = new THREE.Mesh(capGeo.clone(), makeMatteTrimMaterial(palette.accentHex));
  rightCap.position.set(length / 2 + 0.02, 0.01, 0);
  group.add(rightCap);

  // Tilt slightly so top graduated face catches camera light nicely
  group.rotation.x = 0.55;
  return group;
}

/**
 * 6. Precision Vernier Caliper (व्हर्नियर कॅलिपर) — 8 composite parts
 */
function buildVernierCaliper(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const scaleTex = createScaleCanvasTexture(baseStr, '#1B1C20', maxAnisotropy, 40);

  const metalMat = makeBrushedMetalMaterial(palette.metalHex);
  const bodyMat = makeBodyMaterial(palette.primaryHex);
  const trimMat = makeMatteTrimMaterial(palette.accentHex);

  // Main graduated beam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, 0.06), metalMat);
  addCrispEdges(beam, palette.accentHex);
  group.add(beam);

  const beamScale = new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 0.17),
    new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.4,
      metalness: 0.2,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  beamScale.position.set(0.14, 0, 0.034);
  group.add(beamScale);

  // Fixed outer jaw (extruded tapered profile)
  const jawShape = new THREE.Shape();
  jawShape.moveTo(0, 0.11);
  jawShape.lineTo(0.24, 0.11);
  jawShape.lineTo(0.24, -0.68);
  jawShape.lineTo(0.06, -0.84);
  jawShape.lineTo(0, -0.84);
  jawShape.closePath();

  const jawGeo = new THREE.ExtrudeGeometry(jawShape, {
    depth: 0.062,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  jawGeo.translate(0, 0, -0.031);

  const fixedJaw = new THREE.Mesh(jawGeo, bodyMat);
  fixedJaw.position.set(-1.12, 0, 0);
  group.add(fixedJaw);

  // Fixed upper inner-measurement jaw
  const topJaw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.055), bodyMat);
  topJaw.position.set(-1.05, 0.26, 0);
  group.add(topJaw);

  // Sliding Vernier carriage
  const sliderGroup = new THREE.Group();
  sliderGroup.position.set(-0.34, 0, 0);

  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.105), bodyMat);
  addCrispEdges(carriage, palette.accentHex);
  sliderGroup.add(carriage);

  const movableJaw = new THREE.Mesh(jawGeo.clone(), bodyMat);
  movableJaw.scale.x = -1;
  movableJaw.position.set(-0.04, 0, 0);
  sliderGroup.add(movableJaw);

  const movableTopJaw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.055), bodyMat);
  movableTopJaw.position.set(-0.11, 0.26, 0);
  sliderGroup.add(movableTopJaw);

  // Knurled thumb wheel + top locking screw
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 18), trimMat);
  roller.rotation.x = Math.PI / 2;
  roller.position.set(0.24, -0.22, 0.02);
  sliderGroup.add(roller);

  const lockScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 16), trimMat);
  lockScrew.position.set(0.04, 0.24, 0);
  sliderGroup.add(lockScrew);

  group.add(sliderGroup);
  return group;
}

/**
 * 7. Architect's Drafting T-Square (टी-स्क्वेअर) — 7 composite parts
 */
function buildTSquare(
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
): THREE.Group {
  const group = new THREE.Group();
  const baseStr = `#${palette.primaryHex.toString(16).padStart(6, '0')}`;
  const scaleTex = createScaleCanvasTexture(baseStr, '#1B1C20', maxAnisotropy, 40);

  const headMat = makeMatteTrimMaterial(palette.accentHex);
  const bladeMat = makeBodyMaterial(palette.primaryHex);
  const metalMat = makeBrushedMetalMaterial(palette.metalHex);

  // Heavy T-head stock
  const headShape = new THREE.Shape();
  headShape.moveTo(-0.18, -0.78);
  headShape.lineTo(0.18, -0.78);
  headShape.lineTo(0.14, 0.78);
  headShape.lineTo(-0.14, 0.78);
  headShape.closePath();

  const headGeo = new THREE.ExtrudeGeometry(headShape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  headGeo.center();

  const headMesh = new THREE.Mesh(headGeo, headMat);
  headMesh.position.set(-0.96, 0, -0.02);
  addCrispEdges(headMesh, palette.metalHex);
  group.add(headMesh);

  // Long drafting blade
  const blade = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.28, 0.048), bladeMat);
  blade.position.set(0.1, 0, 0.045);
  addCrispEdges(blade, palette.accentHex);
  group.add(blade);

  // Graduated blade surface
  const scaleFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.21),
    new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.44,
      metalness: 0.15,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  scaleFace.position.set(0.14, 0, 0.073);
  group.add(scaleFace);

  // 3 brass mounting rivets fastening blade to T-head
  const rivetGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.06, 14);
  for (const offset of [
    [-0.96, 0.075],
    [-0.96, -0.075],
    [-0.86, 0],
  ]) {
    const rivet = new THREE.Mesh(rivetGeo, metalMat);
    rivet.rotation.x = Math.PI / 2;
    rivet.position.set(offset[0], offset[1], 0.06);
    group.add(rivet);
  }

  // Hanging eyelet ring at blade tip
  const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 10, 20), metalMat);
  eyelet.position.set(1.02, 0, 0.06);
  group.add(eyelet);

  return group;
}

/**
 * 8. Calibrated Geometric Astrolabe / Angle Goniometer (कोनमापक यंत्र) — 7 composite parts
 */
function buildGoniometer(palette: ToolMaterialPalette): THREE.Group {
  const group = new THREE.Group();
  const bodyMat = makeBodyMaterial(palette.primaryHex);
  const metalMat = makeBrushedMetalMaterial(palette.metalHex);
  const trimMat = makeMatteTrimMaterial(palette.accentHex);

  // Outer graduated torus ring
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.075, 16, 48), bodyMat);
  group.add(outerRing);

  // Inner concentric gimbal ring tilted slightly in 3D space
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.048, 14, 40), metalMat);
  innerRing.rotation.x = 0.22;
  innerRing.rotation.y = 0.18;
  group.add(innerRing);

  // Rotating diagonal alidade sight bar
  const alidade = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.085, 0.055), trimMat);
  alidade.rotation.z = Math.PI / 6;
  addCrispEdges(alidade, palette.metalHex);
  group.add(alidade);

  // Secondary perpendicular reference crosshair bar
  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.82, 0.04), metalMat);
  crossBar.rotation.z = -Math.PI / 12;
  group.add(crossBar);

  // Central precision pivot hub
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.13, 24), metalMat);
  hub.rotation.x = Math.PI / 2;
  group.add(hub);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.17, 18), trimMat);
  hubCap.rotation.x = Math.PI / 2;
  group.add(hubCap);

  // 4 cardinal vernier index lugs around outer ring
  const lugGeo = new THREE.BoxGeometry(0.12, 0.16, 0.09);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const lug = new THREE.Mesh(lugGeo, trimMat);
    lug.position.set(Math.cos(angle) * 0.95, Math.sin(angle) * 0.95, 0);
    lug.rotation.z = angle;
    group.add(lug);
  }

  return group;
}

/**
 * Normalizes any built 3D tool so its bounding sphere radius is strictly <= targetRadius
 * centered at local origin (0,0,0), guaranteeing mathematical non-overlap in the layout grid.
 */
function normalizeToolGroup(group: THREE.Group, targetRadius: number): THREE.Group {
  const box = new THREE.Box3().setFromObject(group);
  const center = new THREE.Vector3();
  box.getCenter(center);
  group.position.sub(center);

  const sphere = new THREE.Sphere();
  box.getBoundingSphere(sphere);
  const scaleFactor = sphere.radius > 0 ? targetRadius / sphere.radius : 1;

  const wrapper = new THREE.Group();
  group.scale.setScalar(scaleFactor);
  wrapper.add(group);
  return wrapper;
}

export function createGeometricalTool(
  kind: GeometricalToolKind,
  palette: ToolMaterialPalette,
  maxAnisotropy: number,
  targetRadius = 1.0,
): THREE.Group {
  let raw: THREE.Group;

  switch (kind) {
    case 'protractor':
      raw = buildProtractor(palette, maxAnisotropy);
      break;
    case 'compass':
      raw = buildCompass(palette);
      break;
    case 'setSquare45':
      raw = buildSetSquare45(palette, maxAnisotropy);
      break;
    case 'setSquare30':
      raw = buildSetSquare30(palette, maxAnisotropy);
      break;
    case 'ruler':
      raw = buildRuler(palette, maxAnisotropy);
      break;
    case 'vernierCaliper':
      raw = buildVernierCaliper(palette, maxAnisotropy);
      break;
    case 'tSquare':
      raw = buildTSquare(palette, maxAnisotropy);
      break;
    case 'goniometer':
      raw = buildGoniometer(palette);
      break;
  }

  return normalizeToolGroup(raw, targetRadius);
}

/**
 * Cleanly disposes all geometries, materials, and procedural textures in a THREE.Object3D tree.
 */
export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh | THREE.LineSegments;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        if ('map' in m && m.map instanceof THREE.Texture) {
          m.map.dispose();
        }
        m.dispose();
      });
    } else if (mat) {
      if ('map' in mat && mat.map instanceof THREE.Texture) {
        mat.map.dispose();
      }
      mat.dispose();
    }
  });
}
