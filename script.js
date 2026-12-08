import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ==========================================
// 1. MECHANISM DATA (TRACK 2 + VIDEO ESSAY)
// ==========================================
const MECHANISMS = {
  mezzanine: {
    title: 'Tilting Upper Study (Mezzanine)',
    subtitle: 'Forward-pitching pneumatic hinge & damper deck',
    specs: [
      { label: 'Actuation', value: 'Rear-Hinged Pneumatic' },
      { label: 'Drop Vector', value: '22° Downstage Toward Crowd' },
      { label: 'Safety Lock', value: '2x Steel Shear Pins' },
      { label: 'Reset Time', value: '~4 min (Crew x2)' }
    ],
    desc: 'Hinged along the upstage back wall, the entire second-story study pitches forward downward toward the audience in Act II while actors slide into the front balustrade. Hydraulic dampers regulate descent speed.',
    reset: 'Reset Protocol: Bleed air lines to 0 PSI, winch front deck edge back to 0° level, insert & visually verify dual steel locking pins before evening house.',
    camFocus: { pos: [5.4, 4.6, 8.4], target: [3.1, 2.7, -1.0] }
  },
  elevator: {
    title: 'Off-Stage "Elevator" Lift',
    subtitle: 'Stage-left shaft, brass dial & cue trap',
    specs: [
      { label: 'Location', value: 'Off-Stage Right (Viewer R)' },
      { label: 'Mechanism', value: 'Scissor Lift + Lattice Gate' },
      { label: 'Cue Sync', value: 'Brass Floor Dial + Bell' },
      { label: 'Reset Time', value: '~45 sec' }
    ],
    desc: 'Haversham Manor has no interior staircase—characters reach the upper study via an off-stage elevator on the right side of the stage, complete with a working brass floor-indicator dial and lattice gate that repeatedly misfire.',
    reset: 'Reset Protocol: Return lift carriage to ground datum, latch brass safety gate, and zero the mechanical dial pointer.',
    camFocus: { pos: [1.5, 3.8, 6.2], target: [5.1, 3.2, -1.6] }
  },
  mantel: {
    title: 'Breakaway Mantelpiece',
    subtitle: 'Electromagnetic mag-lock & foam-core prop',
    specs: [
      { label: 'Actuation', value: '24V Mag-Lock Release' },
      { label: 'Prop Weight', value: '< 6 lbs (High-Density Foam)' },
      { label: 'Cue Trigger', value: 'SM Booth / Actor Touch' },
      { label: 'Reset Time', value: '~90 sec (Pre-Show Ready)' }
    ],
    desc: 'Featured even during the pre-show gag where "stagehands" ask audience members to help hold it up. A 24V electromagnetic latch releases on cue, while lightweight foam-core construction ensures zero injury risk.',
    reset: 'Reset Protocol: Inspect mounting brackets for hairline cracks, re-seat onto mag-lock plate, and verify LED armed indicator.',
    camFocus: { pos: [0.5, 3.2, 5.2], target: [0, 2.1, -2.5] }
  },
  portrait: {
    title: 'Swinging Oil Portrait',
    subtitle: 'Dual-pin servo drop & pivot stop',
    specs: [
      { label: 'Actuation', value: 'Solenoid Pin Drop' },
      { label: 'Swing Angle', value: '28° Hard-Stop Pivot' },
      { label: 'Material', value: 'Canvas + Aluminum Frame' },
      { label: 'Reset Time', value: '~45 sec' }
    ],
    desc: 'Mounted above the fireplace, the portrait of Charles Haversham drops onto a single corner pivot on cue, visually signaling the deteriorating integrity of Haversham Manor.',
    reset: 'Reset Protocol: Lift frame to level, re-engage upper-right solenoid catch pin, and test manual tug.',
    camFocus: { pos: [0, 4.4, 4.5], target: [0, 3.8, -2.8] }
  },
  door: {
    title: 'Jammed French Doors',
    subtitle: 'Solenoid deadbolt & breakaway latch',
    specs: [
      { label: 'Actuation', value: 'Concealed Solenoid Bolt' },
      { label: 'Clearance', value: 'Zero-Pinch Gap Trim' },
      { label: 'Cue Sync', value: 'Sound FX + Door Slam' },
      { label: 'Reset Time', value: '~60 sec' }
    ],
    desc: 'Doors refuse to open, swing the wrong way, or trap actors mid-farce. Concealed solenoids let the stage manager lock or release the latch in sync with comedic timing.',
    reset: 'Reset Protocol: Cycle solenoid from booth, lubricate hinge pins, and re-align magnetic catch.',
    camFocus: { pos: [-2.6, 2.8, 4.8], target: [-3.4, 1.8, -2.8] }
  },
  window: {
    title: 'Collapsing Window Ledge',
    subtitle: 'Shear-pin release & padded catch zone',
    specs: [
      { label: 'Actuation', value: 'Calibrated Shear Pin' },
      { label: 'Drop Angle', value: '16° Downward Pivot' },
      { label: 'Safety Zone', value: 'Offstage Crash Mat' },
      { label: 'Reset Time', value: '~2 min' }
    ],
    desc: 'The practical window sill gives way under actor weight during Act I/II transitions, using a calibrated release pin and concealed hinge stop.',
    reset: 'Reset Protocol: Replace/re-seat shear pin, verify sill level, and check offstage landing mat placement.',
    camFocus: { pos: [2.2, 3.3, 4.2], target: [-5.1, 2.2, -0.5] }
  },
  house: {
    title: 'Stage 4 (350-Seat) Sightlines',
    subtitle: 'Intimate Off-Broadway proximity & pre-show',
    specs: [
      { label: 'Venue', value: 'New World Stages (Stage 4)' },
      { label: 'Capacity', value: '350 Seats (Rows A–P)' },
      { label: 'Broadway Ref', value: 'Lyceum (922 Seats)' },
      { label: 'Engagement', value: 'High Pre-Show Proximity' }
    ],
    desc: 'Subterranean Stage 4 at 340 W 50th St puts every row much closer to the proscenium than a traditional Broadway house. Falling props, actor eye-contact, and pre-show audience recruitment feel immediate.',
    reset: 'Venue Note: On 10/17 (2–5 PM matinee), tight subterranean wings require modular, tool-free resets between the matinee and evening performances.',
    camFocus: { pos: [0, 4.8, 14.2], target: [0, 2.2, 0.5] }
  }
};

// ==========================================
// 2. TAB NAVIGATION & PRESENTER TOOLS
// ==========================================
const navBtns = document.querySelectorAll('.nav-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

navBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    navBtns.forEach((b) => b.classList.remove('active'));
    tabPanels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    if (btn.dataset.tab === 'stage3d') {
      handleResize();
    }
  });
});

// Notes Drawer
const notesDrawer = document.getElementById('notesDrawer');
const notesToggle = document.getElementById('notesToggle');
const notesClose = document.getElementById('notesClose');

function toggleNotes(force) {
  const open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('open');
  notesDrawer.classList.toggle('open', open);
  notesDrawer.setAttribute('aria-hidden', String(!open));
}

notesToggle.addEventListener('click', () => toggleNotes());
notesClose.addEventListener('click', () => toggleNotes(false));
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'n' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    toggleNotes();
  }
});

// 5-Minute Presentation Timer
let timerSeconds = 0;
let timerInterval = null;
const timerDisplay = document.getElementById('timerDisplay');
const timerDot = document.getElementById('timerDot');
const timerToggle = document.getElementById('timerToggle');
const timerReset = document.getElementById('timerReset');

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function updateTimerUI() {
  timerDisplay.textContent = formatTime(timerSeconds);
  timerDot.classList.toggle('warning', timerSeconds >= 270);
}

timerToggle.addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerDot.classList.remove('running');
    timerToggle.textContent = '▶';
  } else {
    timerDot.classList.add('running');
    timerToggle.textContent = '❚❚';
    timerInterval = setInterval(() => {
      timerSeconds += 1;
      updateTimerUI();
    }, 1000);
  }
});

timerReset.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  timerDot.classList.remove('running', 'warning');
  timerToggle.textContent = '▶';
  updateTimerUI();
});

// ==========================================
// 3. PROCEDURAL HD TEXTURES (CANVAS 2D)
// ==========================================
function makeStageWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1b1410';
  ctx.fillRect(0, 0, 1024, 1024);

  const plankH = 32;
  for (let y = 0; y < 1024; y += plankH) {
    const shade = 20 + ((y * 7) % 14);
    ctx.fillStyle = `rgb(${shade + 8}, ${shade}, ${shade - 5})`;
    ctx.fillRect(0, y, 1024, plankH - 2);
    ctx.fillStyle = '#0c0907';
    ctx.fillRect(0, y + plankH - 2, 1024, 2);

    // Plank seams & wood grain streaks
    const offset = ((y / plankH) % 3) * 210;
    for (let x = offset; x < 1024; x += 340) {
      ctx.fillRect(x, y, 2, plankH);
    }
    ctx.fillStyle = 'rgba(255,220,180,0.03)';
    for (let g = 0; g < 6; g++) {
      ctx.fillRect((g * 173 + y) % 900, y + 6 + (g % 4) * 5, 110, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeManorWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Upper damask olive/charcoal Victorian wallpaper
  ctx.fillStyle = '#252a22';
  ctx.fillRect(0, 0, 1024, 640);
  for (let x = 0; x < 1024; x += 64) {
    ctx.fillStyle = x % 128 === 0 ? 'rgba(0,0,0,0.16)' : 'rgba(229,169,60,0.04)';
    ctx.fillRect(x, 0, 32, 640);
  }
  // Subtle diamond motif
  ctx.strokeStyle = 'rgba(229,169,60,0.07)';
  ctx.lineWidth = 1.5;
  for (let y = 40; y < 600; y += 80) {
    for (let x = 32; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y - 16);
      ctx.lineTo(x + 12, y);
      ctx.lineTo(x, y + 16);
      ctx.lineTo(x - 12, y);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Dado Chair Rail
  ctx.fillStyle = '#4e2f1c';
  ctx.fillRect(0, 620, 1024, 28);
  ctx.fillStyle = '#73482c';
  ctx.fillRect(0, 624, 1024, 6);

  // Lower Mahogany Wainscoting Panels
  ctx.fillStyle = '#2b190f';
  ctx.fillRect(0, 648, 1024, 376);
  for (let x = 24; x < 1000; x += 124) {
    ctx.fillStyle = '#3b2214';
    ctx.fillRect(x, 676, 98, 290);
    ctx.strokeStyle = '#5c3822';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 8, 684, 82, 274);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRugTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#5b171b';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, 416, 416);
  // Central medallion
  ctx.fillStyle = '#1d2d44';
  ctx.beginPath();
  ctx.arc(256, 256, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e5a93c';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#8b2635';
  ctx.beginPath();
  ctx.arc(256, 256, 46, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePortraitTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 120, 20, 128, 160, 180);
  grad.addColorStop(0, '#4a3222');
  grad.addColorStop(1, '#160d08');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 320);

  // 1920s Lord Haversham silhouette & monocle/suit
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.ellipse(128, 285, 85, 70, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  // Cravat
  ctx.fillStyle = '#e5e7eb';
  ctx.beginPath();
  ctx.moveTo(114, 210);
  ctx.lineTo(142, 210);
  ctx.lineTo(128, 265);
  ctx.closePath();
  ctx.fill();
  // Face
  ctx.fillStyle = '#d6a884';
  ctx.beginPath();
  ctx.ellipse(128, 145, 36, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hair & Mustache
  ctx.fillStyle = '#9ca3af';
  ctx.beginPath();
  ctx.arc(128, 118, 37, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(108, 160, 40, 8);
  // Gold Monocle
  ctx.strokeStyle = '#e5a93c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(140, 142, 9, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#2d2d32';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 48) {
    const offset = ((y / 48) % 2) * 44;
    for (let x = -44 + offset; x < 512; x += 88) {
      const v = 42 + ((x * 3 + y * 5) % 22);
      ctx.fillStyle = `rgb(${v},${v},${v + 4})`;
      ctx.fillRect(x + 2, y + 2, 84, 44);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ==========================================
// 4. THREE.JS HIGH-DEF SCENE SETUP
// ==========================================
const container = document.getElementById('threeContainer');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090a0e);
scene.fog = new THREE.FogExp2(0x090a0e, 0.016);

const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 120);
camera.position.set(0, 4.8, 14.2);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
container.prepend(renderer.domElement);

// Environment PBR Reflections
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 2.2, -0.4);
controls.maxPolarAngle = Math.PI / 2 - 0.02;
controls.minDistance = 4.5;
controls.maxDistance = 26;

// Lights
const ambientLight = new THREE.AmbientLight(0xffe6c7, 0.35);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(0xffeedd, 0x1e293b, 0.45);
scene.add(hemiLight);

const spotCenter = new THREE.SpotLight(0xffbe6b, 130, 38, Math.PI / 4.4, 0.45, 1.3);
spotCenter.position.set(0, 9.8, 5.8);
spotCenter.target.position.set(0, 1.5, -1.5);
spotCenter.castShadow = true;
spotCenter.shadow.mapSize.set(2048, 2048);
spotCenter.shadow.bias = -0.0005;
scene.add(spotCenter, spotCenter.target);

const spotLeft = new THREE.SpotLight(0xffd9a0, 75, 32, Math.PI / 4.5, 0.5, 1.3);
spotLeft.position.set(-5.2, 9.2, 4.8);
spotLeft.target.position.set(-2.5, 1.6, -1.5);
spotLeft.castShadow = true;
scene.add(spotLeft, spotLeft.target);

const spotRight = new THREE.SpotLight(0xffd9a0, 80, 32, Math.PI / 4.5, 0.5, 1.3);
spotRight.position.set(5.2, 9.2, 4.8);
spotRight.target.position.set(2.8, 3.0, -1.2);
spotRight.castShadow = true;
scene.add(spotRight, spotRight.target);

const rimBlue = new THREE.DirectionalLight(0x38bdf8, 0.85);
rimBlue.position.set(7, 8, -8);
scene.add(rimBlue);

const fireLight = new THREE.PointLight(0xff6b1a, 8, 7.5, 1.8);
fireLight.position.set(0, 0.8, -2.2);
scene.add(fireLight);

const workLight = new THREE.DirectionalLight(0xf8fafc, 0);
workLight.position.set(0, 14, 10);
scene.add(workLight);

// Materials
const stageFloorTex = makeStageWoodTexture();
const wallTex = makeManorWallTexture();
const rugTex = makeRugTexture();
const portraitTex = makePortraitTexture();
const stoneTex = makeStoneTexture();

const stageFloorMat = new THREE.MeshStandardMaterial({ map: stageFloorTex, roughness: 0.55, metalness: 0.05 });
const manorWallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.72 });
const woodDark = new THREE.MeshStandardMaterial({ color: 0x331e12, roughness: 0.52, metalness: 0.08 });
const woodMid = new THREE.MeshStandardMaterial({ color: 0x5c3721, roughness: 0.48, metalness: 0.06 });
const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.88 });
const brassMat = new THREE.MeshStandardMaterial({ color: 0xe5a93c, metalness: 0.85, roughness: 0.25 });
const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.35 });
const velvetRed = new THREE.MeshStandardMaterial({ color: 0x6b111b, roughness: 0.9 });
const leatherMat = new THREE.MeshStandardMaterial({ color: 0x451a14, roughness: 0.42, metalness: 0.08 });
const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0x1e3a5f,
  roughness: 0.12,
  metalness: 0.1,
  transparent: true,
  opacity: 0.55
});

// Subtle CAD Datum Floor Grid below stage house
const gridHelper = new THREE.GridHelper(32, 32, 0x1e3a5f, 0x111827);
gridHelper.position.y = -0.62;
scene.add(gridHelper);

// Stage Deck + Apron Trim
const stageDeck = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.65, 8.6), stageFloorMat);
stageDeck.position.set(0, -0.325, 0.2);
stageDeck.receiveShadow = true;
scene.add(stageDeck);

const apronBrass = new THREE.Mesh(new THREE.BoxGeometry(13.65, 0.1, 0.12), brassMat);
apronBrass.position.set(0, -0.02, 4.48);
scene.add(apronBrass);

// Persian Rug Center Stage
const rug = new THREE.Mesh(
  new THREE.BoxGeometry(5.2, 0.025, 3.4),
  new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.9 })
);
rug.position.set(-0.2, 0.015, 0.2);
rug.receiveShadow = true;
scene.add(rug);

// Ornate Proscenium Arch + Crimson Velvet Valance & Legs
function buildProscenium() {
  const group = new THREE.Group();
  [-6.25, 6.25].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 7.2, 1.0), woodDark);
    pillar.position.set(x, 3.6, 3.85);
    pillar.castShadow = true;
    group.add(pillar);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 7.2, 1.06), brassMat);
    trim.position.set(x > 0 ? x - 0.45 : x + 0.45, 3.6, 3.85);
    group.add(trim);

    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 6.9, 12), velvetRed);
    drape.position.set(x > 0 ? x - 0.6 : x + 0.6, 3.45, 3.35);
    group.add(drape);
  });

  const header = new THREE.Mesh(new THREE.BoxGeometry(13.45, 1.05, 1.05), woodDark);
  header.position.set(0, 7.1, 3.85);
  group.add(header);

  const goldArch = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.16, 1.1), brassMat);
  goldArch.position.set(0, 6.56, 3.85);
  group.add(goldArch);

  const valance = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.65, 0.25), velvetRed);
  valance.position.set(0, 6.25, 3.35);
  group.add(valance);

  // Overhead Lighting Truss & Lekos
  const truss = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.18, 0.28), steelMat);
  truss.position.set(0, 7.8, 5.4);
  group.add(truss);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffcf7d,
    transparent: true,
    opacity: 0.045,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  [-3.8, 0, 3.8].forEach((lx) => {
    const leko = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.55, 12), steelMat);
    leko.position.set(lx, 7.5, 5.3);
    leko.rotation.x = Math.PI / 4;
    group.add(leko);

    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.3, 8.2, 24, 1, true), beamMat);
    beam.position.set(lx * 0.7, 4.2, 2.2);
    beam.rotation.x = -Math.PI / 5.2;
    group.add(beam);
  });

  scene.add(group);
}
buildProscenium();

// Back & Side Walls (Manor Architecture + Crown Molding)
const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.4, 6.4, 0.32), manorWallMat);
backWall.position.set(0, 3.2, -3.3);
backWall.receiveShadow = true;
scene.add(backWall);

const crownBack = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.24, 0.45), woodDark);
crownBack.position.set(0, 6.3, -3.22);
scene.add(crownBack);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.4, 6.8), manorWallMat);
leftWall.position.set(-5.6, 3.2, 0);
leftWall.receiveShadow = true;
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.4, 6.8), manorWallMat);
rightWall.position.set(5.6, 3.2, 0);
rightWall.receiveShadow = true;
scene.add(rightWall);

// Fireplace & Breakaway Mantelpiece + Trophies
const fireplaceGroup = new THREE.Group();
const fpSurround = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.35, 0.72), stoneMat);
fpSurround.position.set(0, 1.175, -2.85);
fpSurround.castShadow = true;
fpSurround.receiveShadow = true;
fireplaceGroup.add(fpSurround);

const fpOpening = new THREE.Mesh(
  new THREE.BoxGeometry(1.35, 1.28, 0.35),
  new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.95 })
);
fpOpening.position.set(0, 0.65, -2.62);
fireplaceGroup.add(fpOpening);

const emberLog = new THREE.Mesh(
  new THREE.CylinderGeometry(0.14, 0.16, 0.95, 10),
  new THREE.MeshStandardMaterial({ color: 0x2b1208, emissive: 0xff4d00, emissiveIntensity: 1.6 })
);
emberLog.rotation.z = Math.PI / 2;
emberLog.position.set(0, 0.28, -2.55);
fireplaceGroup.add(emberLog);
scene.add(fireplaceGroup);

const mantelPivot = new THREE.Group();
mantelPivot.position.set(0, 2.4, -2.42);
const mantelBeam = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.22, 0.54), woodMid);
mantelBeam.castShadow = true;
const mantelTrim = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.07, 0.58), brassMat);
mantelTrim.position.y = 0.1;
// Mantel props (candlesticks + trophy cup)
const trophy = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.08, 0.38, 12), brassMat);
trophy.position.set(0, 0.32, 0);
const candleL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.3, 10), brassMat);
candleL.position.set(-1.05, 0.27, 0);
const candleR = candleL.clone();
candleR.position.x = 1.05;
mantelPivot.add(mantelBeam, mantelTrim, trophy, candleL, candleR);
scene.add(mantelPivot);

// Swinging Oil Portrait (with ornate stepped gilt frame)
const portraitPivot = new THREE.Group();
portraitPivot.position.set(-0.75, 4.65, -3.08);
const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.85, 0.12), brassMat);
outerFrame.position.set(0.75, -0.92, 0);
outerFrame.castShadow = true;
const paintingMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(1.22, 1.54),
  new THREE.MeshStandardMaterial({ map: portraitTex, roughness: 0.5 })
);
paintingMesh.position.set(0.75, -0.92, 0.07);
portraitPivot.add(outerFrame, paintingMesh);
scene.add(portraitPivot);

// Brass Wall Sconces Flanking Fireplace
[-1.9, 1.9].forEach((sx) => {
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.35, 0.06), brassMat);
  plate.position.set(sx, 3.2, -3.1);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffd27d })
  );
  bulb.position.set(sx, 3.32, -2.96);
  scene.add(plate, bulb);
});

// Chesterfield Leather Sofa & Coffee Table (Center Stage)
const sofaGroup = new THREE.Group();
sofaGroup.position.set(-1.15, 0, 0.65);
sofaGroup.rotation.y = 0.25;
const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.45, 0.95), leatherMat);
sofaBase.position.y = 0.28;
sofaBase.castShadow = true;
const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.65, 0.25), leatherMat);
sofaBack.position.set(0, 0.68, -0.35);
sofaBack.castShadow = true;
const armL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.52, 0.95), leatherMat);
armL.position.set(-1.14, 0.52, 0);
const armR = armL.clone();
armR.position.x = 1.14;
sofaGroup.add(sofaBase, sofaBack, armL, armR);
scene.add(sofaGroup);

const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 0.72), woodMid);
coffeeTable.position.set(-0.9, 0.42, 1.75);
coffeeTable.rotation.y = 0.2;
coffeeTable.castShadow = true;
scene.add(coffeeTable);
[[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]].forEach(([lx, lz]) => {
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.42, 8), woodDark);
  leg.position.set(-0.9 + lx, 0.21, 1.75 + lz);
  scene.add(leg);
});

// Tilting Upper Study (Mezzanine) — Hinged at Back Wall, Pitches Downward Toward Audience (+Z)
const mezzaninePivot = new THREE.Group();
mezzaninePivot.position.set(1.25, 2.95, -3.14);

const mezzDeck = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.24, 3.05), woodMid);
mezzDeck.position.set(2.075, 0, 1.525);
mezzDeck.castShadow = true;
mezzDeck.receiveShadow = true;
mezzaninePivot.add(mezzDeck);

// Front handrail + turned spindles facing the crowd
const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.09, 0.12), woodDark);
topRail.position.set(2.075, 0.92, 2.96);
mezzaninePivot.add(topRail);
for (let s = 0.2; s <= 3.95; s += 0.34) {
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.82, 8), brassMat);
  spindle.position.set(s, 0.48, 2.96);
  mezzaninePivot.add(spindle);
}
// Side left balustrade on mezzanine
const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 3.0), woodDark);
sideRail.position.set(0.08, 0.92, 1.5);
mezzaninePivot.add(sideRail);

// Bookcase on Upper Study Back Edge
const bookcase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.85, 0.4), woodDark);
bookcase.position.set(2.85, 1.05, 0.28);
mezzaninePivot.add(bookcase);
const bookColors = [0x991b1b, 0x1e40af, 0x166534, 0xb45309, 0x6b21a8];
for (let shelf = 0; shelf < 3; shelf++) {
  for (let b = 0; b < 7; b++) {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.36, 0.24),
      new THREE.MeshStandardMaterial({ color: bookColors[(shelf + b) % bookColors.length], roughness: 0.7 })
    );
    book.position.set(2.3 + b * 0.17, 0.45 + shelf * 0.52, 0.36);
    mezzaninePivot.add(book);
  }
}

// Study Desk + Brass Banker's Lamp (slides forward as deck pitches toward crowd!)
const studyDeskGroup = new THREE.Group();
studyDeskGroup.position.set(1.35, 0.12, 1.35);
const studyDesk = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.68, 0.72), woodDark);
studyDesk.position.set(0, 0.34, 0);
studyDesk.castShadow = true;
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.3, 10), brassMat);
lampBase.position.set(-0.35, 0.83, -0.1);
const lampShade = new THREE.Mesh(
  new THREE.ConeGeometry(0.18, 0.16, 12),
  new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x16a34a, emissiveIntensity: 0.4 })
);
lampShade.position.set(-0.35, 1.0, -0.1);
studyDeskGroup.add(studyDesk, lampBase, lampShade);
mezzaninePivot.add(studyDeskGroup);
scene.add(mezzaninePivot);

// Under-Mezzanine Hydraulic / Pneumatic Support Struts (Front Edge Damper)
const strutBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.6, 12), steelMat);
strutBase.position.set(4.5, 1.3, -0.45);
const strutPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 12), brassMat);
strutPiston.position.set(4.5, 1.95, -0.45);
scene.add(strutBase, strutPiston);

// Off-Stage "Elevator" Lift Shaft on Right Wall (Upper & Lower Entries + Brass Floor Dial)
const elevatorGroup = new THREE.Group();
// Upper & Lower Lift Doors on Stage-Left / Viewer-Right wall (x = 5.4)
[0.05, 3.05].forEach((elevY) => {
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.35, 1.55), woodDark);
  frame.position.set(5.42, elevY + 1.18, -1.65);
  const shaftVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 2.15, 1.3),
    new THREE.MeshStandardMaterial({ color: 0x090a0f, roughness: 0.9 })
  );
  shaftVoid.position.set(5.36, elevY + 1.1, -1.65);
  elevatorGroup.add(frame, shaftVoid);

  // Brass Lattice Gate Bars
  for (let g = -0.5; g <= 0.5; g += 0.25) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.1, 6), brassMat);
    bar.position.set(5.32, elevY + 1.1, -1.65 + g);
    elevatorGroup.add(bar);
  }
});
// Half-moon Brass Floor Indicator Dial above Upper Lift
const dialPlate = new THREE.Mesh(
  new THREE.CylinderGeometry(0.42, 0.42, 0.08, 16, 1, false, 0, Math.PI),
  brassMat
);
dialPlate.rotation.z = Math.PI / 2;
dialPlate.rotation.x = Math.PI / 2;
dialPlate.position.set(5.34, 5.55, -1.65);
const dialNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.04), velvetRed);
dialNeedle.position.set(5.29, 5.65, -1.65);
elevatorGroup.add(dialPlate, dialNeedle);
scene.add(elevatorGroup);

// Jammed French Doors + Transom (Stage Right / Viewer Left)
const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.25, 0.26), woodDark);
doorFrame.position.set(-3.35, 1.62, -3.12);
scene.add(doorFrame);

const doorPivot = new THREE.Group();
doorPivot.position.set(-4.1, 0, -2.98);
const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.85, 0.14), woodMid);
doorLeaf.position.set(0.725, 1.425, 0);
const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.75, 0.16), glassMat);
doorGlass.position.set(0.725, 1.68, 0);
const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), brassMat);
doorKnob.position.set(1.3, 1.25, 0.11);
doorPivot.add(doorLeaf, doorGlass, doorKnob);
scene.add(doorPivot);

// Collapsing Window Ledge + Curtains + Moonlit Cyclorama (Left Wall)
const windowCyc = new THREE.Mesh(
  new THREE.PlaneGeometry(2.1, 2.45),
  new THREE.MeshBasicMaterial({ color: 0x0f2547 })
);
windowCyc.rotation.y = Math.PI / 2;
windowCyc.position.set(-5.42, 2.65, -0.35);
scene.add(windowCyc);

const windowMuntins = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 1.95), woodDark);
windowMuntins.position.set(-5.36, 2.65, -0.35);
scene.add(windowMuntins);

// Draped velvet window curtains
[-1.4, 0.7].forEach((cz) => {
  const curtain = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 2.75, 10), velvetRed);
  curtain.position.set(-5.25, 2.75, cz);
  scene.add(curtain);
});

const windowLedgePivot = new THREE.Group();
windowLedgePivot.position.set(-5.3, 1.48, -0.35);
const windowLedge = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.16, 2.15), woodMid);
windowLedge.castShadow = true;
windowLedgePivot.add(windowLedge);
scene.add(windowLedgePivot);

// Intimate 350-Seat Stage 4 Orchestra Rows (Individual Sculpted Seats + Glowing Aisle Lights)
const houseGroup = new THREE.Group();
for (let r = 0; r < 4; r++) {
  const rowZ = 5.45 + r * 1.15;
  const rowY = -0.35 + r * 0.14;

  const riser = new THREE.Mesh(
    new THREE.BoxGeometry(11.8, 0.35, 1.05),
    new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.9 })
  );
  riser.position.set(0, rowY - 0.18, rowZ);
  houseGroup.add(riser);

  for (let s = -5; s <= 5; s++) {
    if (s === 0) continue; // Center aisle
    const seatX = s * 0.92;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.56), velvetRed);
    cushion.position.set(seatX, rowY + 0.12, rowZ);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.14), velvetRed);
    back.position.set(seatX, rowY + 0.42, rowZ + 0.24);
    houseGroup.add(cushion, back);
  }

  // Aisle Step Glow Strip
  const aisleLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.04, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xe5a93c })
  );
  aisleLight.position.set(0, rowY + 0.01, rowZ - 0.45);
  houseGroup.add(aisleLight);
}
scene.add(houseGroup);

// ==========================================
// 5. GLOWING HOTSPOT BEACONS & INTERACTION
// ==========================================
const hotspotData = [
  { key: 'mezzanine', pos: [3.0, 3.85, -0.4] },
  { key: 'elevator', pos: [5.05, 4.15, -1.65] },
  { key: 'mantel', pos: [0, 2.55, -2.05] },
  { key: 'portrait', pos: [0, 3.85, -2.8] },
  { key: 'door', pos: [-3.35, 1.75, -2.75] },
  { key: 'window', pos: [-5.0, 1.65, -0.35] },
  { key: 'house', pos: [0, 0.65, 6.2] }
];

const hotspotMeshes = [];
const ringMeshes = [];
const hotspotGeo = new THREE.SphereGeometry(0.18, 20, 20);
const ringGeo = new THREE.RingGeometry(0.24, 0.31, 24);

hotspotData.forEach((h) => {
  const mat = new THREE.MeshBasicMaterial({ color: 0xe5a93c });
  const sphere = new THREE.Mesh(hotspotGeo, mat);
  sphere.position.set(...h.pos);
  sphere.userData = { mechKey: h.key };
  scene.add(sphere);
  hotspotMeshes.push(sphere);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xe5a93c,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.75
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(...h.pos);
  ring.userData = { mechKey: h.key };
  scene.add(ring);
  ringMeshes.push(ring);
});

// Collapse Sequence State
const collapseSlider = document.getElementById('collapseSlider');
const collapsePct = document.getElementById('collapsePct');

function applyCollapse(val) {
  const p = val / 100;
  collapsePct.textContent =
    val === 0 ? '0% — Intact (Pre-Show)' : val < 65 ? `${val}% — Act I Malfunctions` : `${val}% — Act II Collapse`;

  // Mezzanine pitches FORWARD downward toward the crowd (+X rotation)
  mezzaninePivot.rotation.x = p * 0.38;
  studyDeskGroup.position.z = 1.35 + p * 0.85;
  strutPiston.position.y = 1.95 - p * 0.88;
  dialNeedle.rotation.x = p * 1.4;

  mantelPivot.position.y = 2.4 - p * 1.65;
  mantelPivot.rotation.z = p * 0.24;
  portraitPivot.rotation.z = -p * 0.48;
  doorPivot.rotation.y = p * 0.58;
  windowLedgePivot.rotation.z = -p * 0.34;
}

collapseSlider.addEventListener('input', (e) => applyCollapse(Number(e.target.value)));
document.querySelectorAll('[data-collapse]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = Number(btn.dataset.collapse);
    collapseSlider.value = val;
    applyCollapse(val);
  });
});

// Smooth Camera Tweening
let camAnim = null;
function tweenCamera(pos, target) {
  camAnim = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...pos),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(...target),
    t: 0
  };
}

const CAMERA_PRESETS = {
  orchestra: { pos: [0, 4.8, 14.2], target: [0, 2.2, -0.4] },
  catwalk: { pos: [7.0, 7.6, 8.8], target: [0, 2.4, -1.2] },
  side: { pos: [-12.5, 3.8, 1.5], target: [0, 2.4, -1.0] },
  top: { pos: [0, 17.5, 0.6], target: [0, 0, -0.5] }
};

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const p = CAMERA_PRESETS[btn.dataset.cam];
    tweenCamera(p.pos, p.target);
  });
});

// Show LX vs Worklight Toggle
document.querySelectorAll('[data-light]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-light]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const isWork = btn.dataset.light === 'work';
    workLight.intensity = isWork ? 2.2 : 0;
    ambientLight.intensity = isWork ? 0.9 : 0.35;
    spotCenter.intensity = isWork ? 60 : 130;
    renderer.toneMappingExposure = isWork ? 1.35 : 1.15;
  });
});

// High-Res PNG Render Snapshot
document.getElementById('captureRenderBtn').addEventListener('click', () => {
  renderer.render(scene, camera);
  const link = document.createElement('a');
  link.download = `haversham-manor-stage4-render.png`;
  link.href = renderer.domElement.toDataURL('image/png');
  link.click();
});

// Mechanism Selection
function selectMechanism(key, focusCam = false) {
  const data = MECHANISMS[key];
  if (!data) return;

  document.querySelectorAll('.mech-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.mech === key);
  });

  hotspotMeshes.forEach((m, idx) => {
    const isSelected = m.userData.mechKey === key;
    const hex = isSelected ? 0x38bdf8 : 0xe5a93c;
    m.material.color.setHex(hex);
    ringMeshes[idx].material.color.setHex(hex);
  });

  document.getElementById('mechTitle').textContent = data.title;
  document.getElementById('mechSubtitle').textContent = data.subtitle;
  document.getElementById('mechSpecs').innerHTML = data.specs
    .map((s) => `<div class="spec-chip"><span>${s.label}</span><strong>${s.value}</strong></div>`)
    .join('');
  document.getElementById('mechDesc').textContent = data.desc;
  document.getElementById('mechReset').textContent = data.reset;

  if (focusCam && data.camFocus) {
    tweenCamera(data.camFocus.pos, data.camFocus.target);
  }
}

document.querySelectorAll('.mech-item').forEach((btn) => {
  btn.addEventListener('click', () => selectMechanism(btn.dataset.mech, true));
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener('pointerdown', (e) => {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(hotspotMeshes);
  if (hits.length > 0) {
    selectMechanism(hits[0].object.userData.mechKey, true);
  }
});

function handleResize() {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}
window.addEventListener('resize', handleResize);

let clock = 0;
function animate() {
  requestAnimationFrame(animate);
  clock += 0.04;

  // Flickering fireplace glow
  fireLight.intensity = 7.2 + Math.sin(clock * 2.1) * 1.4 + Math.cos(clock * 3.7) * 0.8;

  // Billboard & pulse hotspot rings
  hotspotMeshes.forEach((m, idx) => {
    const active = m.material.color.getHex() === 0x38bdf8;
    const s = (active ? 1.25 : 0.95) + Math.sin(clock + idx) * 0.08;
    m.scale.setScalar(s);
    ringMeshes[idx].lookAt(camera.position);
    ringMeshes[idx].scale.setScalar(s + 0.15 + Math.sin(clock * 1.3 + idx) * 0.12);
  });

  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + 0.055);
    const ease = 1 - Math.pow(1 - camAnim.t, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (camAnim.t >= 1) camAnim = null;
  }

  controls.update();
  renderer.render(scene, camera);
}

selectMechanism('mezzanine', false);
animate();

// ==========================================
// 6. INTERACTIVE TECHNICAL BLUEPRINTS (SVG)
// ==========================================
const blueprintSvg = document.getElementById('blueprintSvg');

function renderBlueprint(mode) {
  if (mode === 'elevation') {
    blueprintSvg.innerHTML = `
      <defs>
        <pattern id="cadGrid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="900" height="520" fill="#07111c"/>
      <rect width="900" height="520" fill="url(#cadGrid)"/>
      <text x="28" y="34" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">SECTION ELEVATION · HAVERSHAM MANOR RIGGING &amp; SAFETY ENVELOPE</text>
      
      <line x1="60" y1="420" x2="840" y2="420" stroke="#38bdf8" stroke-width="2"/>
      <text x="65" y="440" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">STAGE 4 DECK DATUM (0'-0")</text>

      <rect x="80" y="95" width="32" height="325" fill="none" stroke="#e5a93c" stroke-width="2"/>
      <rect x="788" y="95" width="32" height="325" fill="none" stroke="#e5a93c" stroke-width="2"/>
      <line x1="80" y1="95" x2="820" y2="95" stroke="#e5a93c" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="450" y="82" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="11">PROSCENIUM HEADER (+22'-0")</text>

      <rect x="150" y="160" width="90" height="145" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.5"/>
      <line x1="145" y1="305" x2="245" y2="335" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="150" cy="305" r="5" fill="#ef4444"/>
      <text x="195" y="362" text-anchor="middle" fill="#f87171" font-family="JetBrains Mono, monospace" font-size="10">SHEAR-PIN SILL (16°)</text>

      <rect x="360" y="250" width="140" height="170" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="348" y="236" width="164" height="14" fill="rgba(229,169,60,0.25)" stroke="#e5a93c" stroke-width="1.5"/>
      <circle cx="430" cy="236" r="5" fill="#38bdf8"/>
      <text x="430" y="220" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10">24V MAG-LOCK MANTEL</text>

      <rect x="395" y="120" width="70" height="82" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="395" y="120" width="70" height="82" transform="rotate(24 395 120)" fill="none" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="4 3"/>
      <circle cx="395" cy="120" r="4" fill="#ef4444"/>

      <rect x="540" y="210" width="215" height="14" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
      <polygon points="540,210 755,210 770,295 525,295" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="647" y="196" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">MEZZANINE DECK (0° ARMED)</text>
      <text x="647" y="318" text-anchor="middle" fill="#f87171" font-family="JetBrains Mono, monospace" font-size="11">22° PITCH TOWARD CROWD (+Z)</text>

      <!-- Off-Stage Elevator on Stage Left / Viewer Right -->
      <rect x="735" y="105" width="44" height="315" fill="rgba(229,169,60,0.08)" stroke="#e5a93c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="757" y="160" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="10">LIFT</text>
      <text x="757" y="176" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="9">SHAFT</text>
    `;
  } else {
    blueprintSvg.innerHTML = `
      <defs>
        <pattern id="cadGrid2" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="900" height="520" fill="#07111c"/>
      <rect width="900" height="520" fill="url(#cadGrid2)"/>
      <text x="28" y="34" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">STAGE 4 FLOORPLAN · 350-SEAT ORCHESTRA &amp; BACKSTAGE RESET ZONES</text>

      <rect x="160" y="75" width="580" height="190" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="2"/>
      <text x="450" y="100" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11">HAVERSHAM MANOR SET (PROSCENIUM WIDTH ~36')</text>

      <rect x="65" y="75" width="85" height="190" fill="rgba(229,169,60,0.08)" stroke="#e5a93c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="107" y="170" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="10">SR WING</text>
      <rect x="750" y="75" width="85" height="190" fill="rgba(229,169,60,0.08)" stroke="#e5a93c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="792" y="155" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="10">OFF-STAGE</text>
      <text x="792" y="172" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="10">ELEVATOR</text>
      <text x="792" y="189" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">+ SL WING</text>

      <rect x="390" y="82" width="120" height="28" fill="rgba(239,68,68,0.2)" stroke="#ef4444"/>
      <text x="450" y="100" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="9">MANTEL / PORTRAIT</text>
      <rect x="545" y="82" width="180" height="90" fill="rgba(56,189,248,0.15)" stroke="#38bdf8"/>
      <text x="635" y="124" text-anchor="middle" fill="#bae6fd" font-family="JetBrains Mono, monospace" font-size="10">UPPER STUDY DECK</text>
      <text x="635" y="142" text-anchor="middle" fill="#f87171" font-family="JetBrains Mono, monospace" font-size="9">↓ PITCHES TOWARD CROWD</text>

      <path d="M 150 295 L 750 295 L 790 475 L 110 475 Z" fill="rgba(229,169,60,0.07)" stroke="#e5a93c" stroke-width="1.8"/>
      <text x="450" y="365" text-anchor="middle" fill="#e5a93c" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">ORCHESTRA (ROWS A–P · 350 SEATS)</text>
      <text x="450" y="392" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">LEFT · CENTER · RIGHT — SUBTERRANEAN STAGE 4</text>
      <text x="450" y="425" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10">HIGH PROXIMITY: PRE-SHOW ACTORS ENTER DIRECTLY INTO AISLES</text>
    `;
  }
}

document.querySelectorAll('[data-bp]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bp]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderBlueprint(btn.dataset.bp);
  });
});

renderBlueprint('elevation');

// ==========================================
// 7. PLAYBILL / CURTAIN CALL PHOTO UPLOAD
// ==========================================
const photoUpload = document.getElementById('photoUpload');
const uploadTrigger = document.getElementById('uploadTrigger');
const playbillSlot = document.getElementById('playbillSlot');

uploadTrigger.addEventListener('click', () => photoUpload.click());

function loadPhotoFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    playbillSlot.classList.remove('upload-card');
    playbillSlot.innerHTML = `
      <img src="${ev.target.result}" alt="Uploaded 10/17 Production Photo" />
      <figcaption>
        <strong>10/17 Matinee Documentation</strong>
        <span>${file.name} · Embedded for Video Essay &amp; Final Presentation</span>
      </figcaption>
    `;
  };
  reader.readAsDataURL(file);
}

photoUpload.addEventListener('change', (e) => loadPhotoFile(e.target.files[0]));
playbillSlot.addEventListener('dragover', (e) => e.preventDefault());
playbillSlot.addEventListener('drop', (e) => {
  e.preventDefault();
  loadPhotoFile(e.dataTransfer.files[0]);
});
