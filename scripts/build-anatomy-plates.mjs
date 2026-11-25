import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import * as k from "../components/iso/iso-kit.mjs";

const OUT_DIR = ".impeccable/build/plates-html";
mkdirSync(OUT_DIR, { recursive: true });

const isoCss = readFileSync("components/iso/iso.css", "utf8");
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);

function wrapHtml(width, height, bodySvg, weight = "1.4px") {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
${isoCss}
html, body {
  margin: 0;
  padding: 0;
  width: ${width}px;
  height: ${height}px;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.iso[data-theme="light"] {
  --anatomy-paper: #ffffff;
  --anatomy-face: #ffffff;
  --anatomy-top: #ffffff;
  --anatomy-shade-0: #c8cdd6;
  --anatomy-shade-1: #d6dbe3;
  --anatomy-shade-2: #e4e8ee;
  --anatomy-shade-3: #f1f3f6;
  --anatomy-lit-top: #ffffff;
  --anatomy-lit-shade: #e8ecf2;
  --anatomy-hi: #0d0f14;
  --anatomy-mid: #404652;
  --anatomy-lo: #111318;
  --anatomy-faint: #9aa2b0;
  --anatomy-lit: #0a0b0e;
  --anatomy-halo: #9ba3b0;
  --anatomy-halo-opacity: 0.22;
  --anatomy-dot: #111318;
  --anatomy-weight: ${weight};
}
.iso-svg {
  width: ${width}px;
  height: ${height}px;
  display: block;
}
</style>
</head>
<body class="iso" data-theme="light">
${bodySvg}
</body>
</html>`;
}

// 1. Delivery Robot (reusable geometry in world coordinates centered at origin + offset)
function drawDeliveryRobot(ox, oy, P) {
  const out = [];
  const at = (pt) => k.iso([pt[0] + ox, pt[1] + oy, pt[2]], P);
  const shiftPlan = (pl) => ({ ...pl, x: pl.x + ox, y: pl.y + oy });

  // Shadow halo
  const basePlan = shiftPlan({ x: -34, y: -32, w: 68, d: 64, r: 18 });
  out.push(`<path class="iso-halo" d="${k.haloOf(basePlan, 0, 4, P)}"/>`);

  // Drive wheels (left/right recessed)
  out.push(S(k.cylinder(ox - 24, oy + 20, 10, 0, 7, P, 24), { tone: "lo" }));
  out.push(S(k.cylinder(ox + 24, oy - 20, 10, 0, 7, P, 24), { tone: "lo" }));

  // Lower lidar/sensor chassis
  out.push(S(k.slabOf(basePlan, 4, 24, P, 14, 1.5), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(basePlan, 4), 28, P), { tone: "faint" }));
  // Front lidar bumper slot
  const lidarSlot = shiftPlan({ x: -24, y: 24, w: 48, d: 8, r: 3 });
  out.push(S(k.slabOf(lidarSlot, 10, 10, P, 4, 0.8), { tone: "hi", lit: true }));

  // Rear structural spine column (supports the 3 trays + head)
  const spine = shiftPlan({ x: -28, y: -28, w: 56, d: 24, r: 10 });
  out.push(S(k.slabOf(spine, 28, 128, P, 10, 1.4), { tone: "mid" }));

  // 3 Serving Trays (bottom, middle, top)
  for (const tz of [48, 84, 120]) {
    const tray = shiftPlan({ x: -26, y: -12, w: 52, d: 42, r: 8 });
    out.push(S(k.slabOf(tray, tz, 6, P, 8, 1.0), { tone: "hi" }));
    out.push(L(k.planOutline(k.insetPlan(tray, 4), tz + 6, P), { tone: "mid" }));
    // Corner tray pins
    const pins = k.corners(tray, 5);
    out.push(D(pins.map(([px, py]) => k.iso([px, py, tz + 6], P)), { size: 0.65, tone: "hi" }));
  }

  // Head / Display Crown
  const head = shiftPlan({ x: -30, y: -24, w: 60, d: 52, r: 14 });
  out.push(S(k.slabOf(head, 156, 26, P, 12, 1.6), { tone: "hi", lit: true }));
  // Display screen face on front
  const screen = shiftPlan({ x: -20, y: 21, w: 40, d: 8, r: 4 });
  out.push(S(k.slabOf(screen, 160, 16, P, 4, 0.8), { tone: "hi", lit: true }));
  // Top status indicator puck
  out.push(S(k.cylinder(ox, oy, 7, 182, 4, P, 24), { tone: "mid" }));
  out.push(D([at([0, 0, 186])], { size: 1.0, tone: "hi" }));

  return out.join("");
}

// 2. KAT VR Omnidirectional Treadmill Rig
function drawKatVr(ox, oy, P) {
  const out = [];
  const at = (pt) => k.iso([pt[0] + ox, pt[1] + oy, pt[2]], P);

  // Circular walking dish base
  const dishPlan = { x: ox - 56, y: oy - 56, w: 112, d: 112, r: 56 };
  out.push(`<path class="iso-halo" d="${k.haloOf(dishPlan, 0, 4, P)}"/>`);
  out.push(S(k.cylinder(ox, oy, 58, 0, 10, P, 48), { tone: "mid" }));
  out.push(S(k.cylinder(ox, oy, 50, 10, 4, P, 48), { tone: "hi" }));
  // Radial dish segments & center hub
  out.push(L(k.ring(ox, oy, 22, 14, P, 32), { tone: "mid" }));
  out.push(L(k.ring(ox, oy, 48, 14, P, 40), { tone: "lo" }));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    out.push(L(k.lineOnTop([ox + Math.cos(a) * 22, oy + Math.sin(a) * 22], [ox + Math.cos(a) * 48, oy + Math.sin(a) * 48], 14, P), { tone: "faint" }));
  }

  // Front sensor step pad
  out.push(S(k.slabOf({ x: ox - 18, y: oy + 46, w: 36, d: 18, r: 4 }, 0, 8, P, 4, 0.8), { tone: "mid" }));

  // Rear support pillar
  out.push(S(k.slabOf({ x: ox - 14, y: oy - 62, w: 28, d: 22, r: 5 }, 0, 18, P, 5, 1.0), { tone: "mid" }));
  out.push(S(k.slabOf({ x: ox - 8, y: oy - 58, w: 16, d: 14, r: 3 }, 18, 118, P, 4, 1.0), { tone: "hi" }));

  // Cantilever top arm
  out.push(S(k.slabOf({ x: ox - 10, y: oy - 58, w: 20, d: 52, r: 4 }, 136, 12, P, 4, 1.0), { tone: "hi" }));
  out.push(D([at([0, -50, 148]), at([0, -14, 148])], { size: 0.75, tone: "hi" }));

  // Waist harness ring
  out.push(S(k.cylinder(ox, oy - 2, 24, 116, 10, P, 36), { tone: "hi", lit: true }));
  out.push(L(k.ring(ox, oy - 2, 18, 126, P, 32), { tone: "lo" }));
  // Side harness clasps
  out.push(S(k.slabOf({ x: ox - 28, y: oy - 6, w: 8, d: 12, r: 2 }, 114, 12, P, 2), { tone: "mid" }));
  out.push(S(k.slabOf({ x: ox + 20, y: oy - 6, w: 8, d: 12, r: 2 }, 114, 12, P, 2), { tone: "mid" }));

  return out.join("");
}

// 3. Racing Simulator Cockpit
function drawRacingRig(ox, oy, P) {
  const out = [];
  const base = { x: ox - 58, y: oy - 34, w: 116, d: 68, r: 8 };
  out.push(`<path class="iso-halo" d="${k.haloOf(base, 0, 4, P)}"/>`);
  // Frame chassis
  out.push(S(k.slabOf(base, 2, 10, P, 6, 1.0), { tone: "mid" }));
  // Pedal deck
  out.push(S(k.slabOf({ x: ox + 28, y: oy - 22, w: 24, d: 44, r: 3 }, 12, 14, P, 4, 0.8), { tone: "mid" }));
  // Bucket seat base & backrest
  out.push(S(k.slabOf({ x: ox - 48, y: oy - 20, w: 40, d: 40, r: 6 }, 12, 14, P, 5, 1.0), { tone: "hi" }));
  out.push(S(k.slabOf({ x: ox - 52, y: oy - 18, w: 14, d: 36, r: 5 }, 26, 62, P, 5, 1.2), { tone: "hi", lit: true }));
  // Steering column + Logitech G29 wheel
  out.push(S(k.slabOf({ x: ox + 6, y: oy - 12, w: 14, d: 24, r: 3 }, 12, 46, P, 4, 0.8), { tone: "mid" }));
  out.push(S(k.cylinder(ox + 2, oy, 14, 52, 6, P, 28), { tone: "hi", lit: true }));
  // Triple monitor stand & screens (angled wings)
  out.push(S(k.slabOf({ x: ox + 36, y: oy - 4, w: 10, d: 8, r: 2 }, 12, 68, P, 2), { tone: "mid" }));
  out.push(S(k.slabOf({ x: ox + 30, y: oy - 18, w: 6, d: 36, r: 2 }, 50, 34, P, 2, 0.8), { tone: "hi", lit: true }));
  out.push(S(k.slabOf({ x: ox + 22, y: oy - 38, w: 8, d: 20, r: 2 }, 50, 34, P, 2, 0.8), { tone: "mid" }));
  out.push(S(k.slabOf({ x: ox + 22, y: oy + 18, w: 8, d: 20, r: 2 }, 50, 34, P, 2, 0.8), { tone: "mid" }));
  // Seat bolster & headrest lines
  out.push(L(k.planOutline(k.insetPlan({ x: ox - 52, y: oy - 18, w: 14, d: 36, r: 5 }, 3), 88, P), { tone: "lo" }));
  return out.join("");
}

// 4. Enclosed CoreXY 3D Printer
function draw3dPrinter(ox, oy, P) {
  const out = [];
  const box = { x: ox - 42, y: oy - 42, w: 84, d: 84, r: 6 };
  out.push(`<path class="iso-halo" d="${k.haloOf(box, 0, 4, P)}"/>`);
  // Outer cabinet base & pillars
  out.push(S(k.slabOf(box, 2, 14, P, 5, 1.0), { tone: "mid" }));
  // 4 corner vertical frame posts
  for (const [cx, cy] of [[-36, -36], [28, -36], [-36, 28], [28, 28]]) {
    out.push(S(k.slabOf({ x: ox + cx, y: oy + cy, w: 8, d: 8, r: 1.5 }, 16, 76, P, 2), { tone: "mid" }));
  }
  // Heated build plate inside
  out.push(S(k.slabOf({ x: ox - 24, y: oy - 24, w: 48, d: 48, r: 2 }, 26, 5, P, 2, 0.6), { tone: "hi" }));
  // Printed test cube on plate
  out.push(S(k.slabOf({ x: ox - 8, y: oy - 8, w: 16, d: 16, r: 1 }, 31, 16, P, 2, 0.6), { tone: "hi", lit: true }));
  // Gantry rail & print head
  out.push(S(k.slabOf({ x: ox - 32, y: oy - 4, w: 64, d: 8, r: 1.5 }, 76, 6, P, 2), { tone: "mid" }));
  out.push(S(k.slabOf({ x: ox - 7, y: oy - 7, w: 14, d: 14, r: 2 }, 70, 14, P, 2, 0.6), { tone: "hi", lit: true }));
  // Top enclosure bezel
  out.push(S(k.slabOf(box, 92, 10, P, 5, 1.0), { tone: "hi" }));
  out.push(L(k.planOutline(k.insetPlan(box, 10), 102, P), { tone: "lo" }));
  return out.join("");
}

// 5. Two-person Ride-on Electric Car
function drawRideOnEv(ox, oy, P) {
  const out = [];
  const chassis = { x: ox - 52, y: oy - 28, w: 104, d: 56, r: 10 };
  out.push(`<path class="iso-halo" d="${k.haloOf(chassis, 0, 4, P)}"/>`);
  // 4 wheels
  for (const [wx, wy] of [[-34, -30], [34, -30], [-34, 30], [34, 30]]) {
    out.push(S(k.cylinder(ox + wx, oy + wy, 11, 0, 8, P, 24), { tone: "lo" }));
  }
  // Lower body tub
  out.push(S(k.slabOf(chassis, 8, 22, P, 8, 1.2), { tone: "mid" }));
  // Front hood & bumper
  out.push(S(k.slabOf({ x: ox + 22, y: oy - 24, w: 30, d: 48, r: 6 }, 30, 10, P, 5, 0.8), { tone: "hi" }));
  // Seat bench & backrest
  out.push(S(k.slabOf({ x: ox - 36, y: oy - 22, w: 28, d: 44, r: 4 }, 30, 12, P, 4, 0.8), { tone: "hi" }));
  out.push(S(k.slabOf({ x: ox - 44, y: oy - 20, w: 10, d: 40, r: 3 }, 42, 22, P, 3, 0.8), { tone: "mid" }));
  // Steering wheel
  out.push(S(k.cylinder(ox + 10, oy - 10, 8, 44, 4, P, 20), { tone: "hi", lit: true }));
  // Roof pillars & canopy
  for (const [px, py] of [[-46, -24], [-46, 20], [18, -24], [18, 20]]) {
    out.push(S(k.slabOf({ x: ox + px, y: oy + py, w: 4, d: 4, r: 1 }, 30, 46, P, 1), { tone: "mid" }));
  }
  out.push(S(k.slabOf({ x: ox - 50, y: oy - 26, w: 74, d: 52, r: 8 }, 76, 6, P, 6, 1.0), { tone: "hi", lit: true }));
  return out.join("");
}

// Build hardware-plate (1142x792): Delivery Robot on left + KAT VR on right + dashed assembly connectors
{
  const W = 1142, H = 792;
  const pts = [
    ...k.boxCorners({ x: -132, y: -68, w: 264, d: 136 }, 0, 186),
  ];
  const P = k.fitProjection(pts, W, H, { pad: 8, azimuth: 42 });
  const parts = [];
  parts.push(drawDeliveryRobot(-78, 8, P));
  parts.push(drawKatVr(74, -6, P));
  // Dashed connector lines between robot and KAT VR rig (stepped isometric routing)
  const c1 = k.iso([-46, 8, 128], P);
  const c2 = k.iso([38, -6, 128], P);
  const m1 = [(c1[0] + c2[0]) / 2, c1[1]];
  const m2 = [(c1[0] + c2[0]) / 2, c2[1]];
  const c3 = k.iso([-46, 8, 18], P);
  const c4 = k.iso([38, -6, 14], P);
  const m3 = [c3[0], c4[1]];
  parts.push(L(`M${c1[0]} ${c1[1]} L${m1[0]} ${m1[1]} L${m2[0]} ${m2[1]} L${c2[0]} ${c2[1]}`, { tone: "hi", dashed: true }));
  parts.push(L(`M${c3[0]} ${c3[1]} L${m3[0]} ${m3[1]} L${c4[0]} ${c4[1]}`, { tone: "hi", dashed: true }));
  parts.push(D([c1, c2, c3, c4], { size: 2.2, tone: "hi" }));

  const svg = k.figureSvg({ width: W, height: H, label: "Delivery robot and KAT VR rig", body: parts.join("") });
  writeFileSync(join(OUT_DIR, "hardware-plate.html"), wrapHtml(W, H, svg, "3.0px"));
}

// Build 4 equipment icons (512x512)
const iconSpecs = [
  { id: "equip-1-icon", fn: drawKatVr, box: { x: -62, y: -62, w: 124, d: 124 }, zMax: 150, azimuth: 42 },
  { id: "equip-2-icon", fn: drawRacingRig, box: { x: -60, y: -38, w: 120, d: 76 }, zMax: 88, azimuth: 132 },
  { id: "equip-3-icon", fn: draw3dPrinter, box: { x: -44, y: -44, w: 88, d: 88 }, zMax: 104, azimuth: 42 },
  { id: "equip-4-icon", fn: drawRideOnEv, box: { x: -56, y: -34, w: 112, d: 68 }, zMax: 84, azimuth: 42 },
];

for (const spec of iconSpecs) {
  const W = 512, H = 512;
  const pts = k.boxCorners(spec.box, 0, spec.zMax);
  const P = k.fitProjection(pts, W, H, { pad: 14, azimuth: spec.azimuth });
  const svg = k.figureSvg({ width: W, height: H, label: spec.id, body: spec.fn(0, 0, P) });
  writeFileSync(join(OUT_DIR, `${spec.id}.html`), wrapHtml(W, H, svg, "2.5px"));
}

console.log("Built 5 anatomy HTML plates in", OUT_DIR);
