import {
  axisVector,
  boxCorners,
  circleRing,
  corners,
  cylinder,
  fitProjection,
  haloOf,
  insetPlan,
  iso,
  pathOf,
  planOutline,
  ring,
  roundedPlan,
  slabOf,
  type Flat,
  type Plan,
  type Point3,
} from "../../iso/iso-kit";
import { buildRecess, byDepth, extrudeXZ, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 272;

const PLATE: Plan = { x: -66, y: -44, w: 132, d: 88, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

const UNIT_BODY: Plan = { x: -56, y: -32, w: 46, d: 40, r: 4 };
const UNIT_BEZEL = { x0: -48, x1: -18, z0: 15, z1: 28, r: 2.2, depth: 1.5 };

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -58, y: -34, w: 118, d: 72, r: 0 }, 0, 56),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 50, elevation: 28 },
);

export const at = (p: Point3): Flat => iso(p, P);
export const AXIS_Z = axisVector(P, [0, 0, 1]);

export const PLATE_HALO = haloOf(PLATE, -(PLATE_H + FOOT_H), PLATE_H, P);
export const FEET = byDepth(corners(PLATE, 12), P).map(([x, y]) => ({
  pad: cylinder(x, y, 5.2, -(PLATE_H + FOOT_H), 1.4, P, 22),
  spacer: cylinder(x, y, 4.0, -(PLATE_H + FOOT_H) + 1.4, FOOT_H - 1.4, P, 22),
}));

export const PLATE_SOLID = slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.2);
export const PLATE_GROOVE = planOutline(insetPlan(PLATE, 4.5), 0, P, 8);
const SCREWS = corners(PLATE, 9.5);
export const PLATE_SCREW_RINGS = SCREWS.map(([x, y]) => ring(x, y, 2.0, 0, P, 14)).join("");
export const PLATE_SCREW_DOTS = SCREWS.map(([x, y]) => at([x, y, 0]));

// ESD Tray Part Pockets on Front Left
export const TRAY_POCKET = planOutline({ x: -52, y: 16, w: 38, d: 18, r: 2.5 }, 0, P, 4);

// Digital Temperature Control Unit (Rear-Left)
export const UNIT_SOLID = slabOf(UNIT_BODY, 0, 34, P, 5, 0.7);
export const UNIT_RECESS = buildRecess(UNIT_BEZEL, 8, P);
export const UNIT_KNOB = extrudeXZ(circleRing(-42, 7.5, 4.2, 20), 8, 12, P, 3);
export const UNIT_PORT = extrudeXZ(circleRing(-24, 7.5, 2.8, 18), 8, 11, P, 2);

// Brass Sponge Tip Cleaner Cup (Center) + Solder Wire Reel (Rear-Right)
export const SPONGE_CUP = cylinder(4, 18, 9.5, 0, 9.5, P, 24, 0.5);
export const SPONGE_MESH = ring(4, 18, 6.8, 9.5, P, 20);

export const REEL_STAND = slabOf({ x: 30, y: -30, w: 24, d: 24, r: 3 }, 0, 3.5, P, 3);
export const REEL_SPOOL = cylinder(42, -18, 9.5, 3.5, 16, P, 24, 0.5);
export const REEL_CORE = ring(42, -18, 3.5, 19.5, P, 18);

// Spring Iron Holder Cradle Sleeve
export const HOLDER_BASE = slabOf({ x: 24, y: 4, w: 28, d: 28, r: 4 }, 0, 5.5, P, 4, 0.5);
export const SPRING_SLEEVE = cylinder(38, 18, 6.2, 5.5, 18, P, 22, 0.4);

// Animated Precision Soldering Iron Wand (hovers / lifts vertically above cradle)
export const IRON_HANDLE = cylinder(38, 18, 4.0, 22, 18, P, 20, 0.5);
export const IRON_TIP_SHAFT = cylinder(38, 18, 1.5, 40, 10, P, 14);
export const IRON_HOT_TIP = at([38, 18, 50.5]);

// Curved Cord from Power Unit Front Jack to Iron Dock
export const CORD_FROM = at([-24, 11, 7.5]);
export const CORD_TO = at([24, 18, 3.5]);
export const CORD_VIA: Flat[] = [at([-12, 24, 5]), at([6, 32, 3.5])];

// Meter Bar inside Display Bezel
export function meterBarPath(heatFraction: number): string {
  const x1 = UNIT_BEZEL.x0 + 3 + heatFraction * (UNIT_BEZEL.x1 - UNIT_BEZEL.x0 - 6);
  const pts = roundedPlan(
    { x: UNIT_BEZEL.x0 + 3, y: UNIT_BEZEL.z0 + 4.5, w: Math.max(4, x1 - UNIT_BEZEL.x0 - 3), d: 4, r: 1.5 },
    4,
  ).map(([x, z]) => at([x, 8 - UNIT_BEZEL.depth, z]));
  return pathOf(pts, true);
}

export const INITIAL_METER = meterBarPath(0.65);

export const SOLDER_STATION_LABEL =
  `Isometric ESD soldering and electronics rework station at ${tenth(P.azimuth ?? 50)} degrees azimuth: plum anti-static mat, royal violet digital temperature controller with mustard bar meter, brass tip cleaner cup, mustard solder reel, and lifting apricot precision soldering wand.`;
