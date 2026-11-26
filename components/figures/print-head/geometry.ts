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
  lineOnTop,
  pathOf,
  planOutline,
  ring,
  roundedPlan,
  slabOf,
  type Flat,
  type Plan,
  type Plane,
  type Point3,
} from "../../iso/iso-kit";
import { byDepth, extrudeXZ, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 278;

const PLATE: Plan = { x: -64, y: -46, w: 128, d: 92, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

const BED: Plan = { x: -36, y: -18, w: 72, d: 58, r: 4 };
const BED_Z = 5;
const BED_H = 3.5;
const BED_TOP = BED_Z + BED_H;

const LEFT_PILLAR: Plan = { x: -54, y: -34, w: 11, d: 14, r: 2.5 };
const RIGHT_PILLAR: Plan = { x: 43, y: -34, w: 11, d: 14, r: 2.5 };
const GANTRY_TOP: Plan = { x: -56, y: -35, w: 112, d: 16, r: 3 };
const RAIL_BAR: Plan = { x: -43, y: -21, w: 86, d: 5, r: 1 };

const CARRIAGE_BASE: Plan = { x: -12, y: -15, w: 24, d: 19, r: 3 };

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -58, y: -36, w: 116, d: 82, r: 0 }, 0, 88),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 2, azimuth: 48, elevation: 28 },
);

export const at = (p: Point3): Flat => iso(p, P);
export const AXIS_X = axisVector(P, [1, 0, 0]);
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

export const BED_WHEELS = byDepth(corners(BED, 9), P).map(([x, y]) =>
  cylinder(x, y, 4.4, 0, BED_Z, P, 20),
);
export const BED_SOLID = slabOf(BED, BED_Z, BED_H, P, 5, 0.7);
const BED_INNER = insetPlan(BED, 4.5);
export const BED_GRID_FRAME = planOutline(BED_INNER, BED_TOP, P, 4);
export const BED_GRID_LINES = [
  ...Array.from({ length: 5 }, (_, i) => {
    const gx = BED_INNER.x + ((i + 1) * BED_INNER.w) / 6;
    return lineOnTop([gx, BED_INNER.y], [gx, BED_INNER.y + BED_INNER.d], BED_TOP, P);
  }),
  ...Array.from({ length: 4 }, (_, i) => {
    const gy = BED_INNER.y + ((i + 1) * BED_INNER.d) / 5;
    return lineOnTop([BED_INNER.x, gy], [BED_INNER.x + BED_INNER.w, gy], BED_TOP, P);
  }),
].join("");

// Printed Multi-Layer Stepping Part on Heated Bed
export const PRINT_BASE = cylinder(0, 11, 14, BED_TOP, 4.2, P, 24, 0.5);
export const PRINT_MID = cylinder(0, 11, 10, BED_TOP + 4.2, 4.2, P, 24, 0.4);
export const PRINT_TOP = cylinder(0, 11, 6.2, BED_TOP + 8.4, 3.8, P, 24, 0.4);
export const PRINT_BORE = ring(0, 11, 2.8, BED_TOP + 12.2, P, 18);

// Gantry Columns & Rail
export const LEFT_COL = slabOf(LEFT_PILLAR, 0, 74, P, 3, 0.6);
export const RIGHT_COL = slabOf(RIGHT_PILLAR, 0, 74, P, 3, 0.6);
export const TOP_BEAM = slabOf(GANTRY_TOP, 74, 9, P, 4, 0.8);
export const X_RAIL = slabOf(RAIL_BAR, 60, 5.5, P, 2, 0.4);

export const PULLEY_L = cylinder(-48.5, -27, 4.5, 83, 4, P, 20);
export const PULLEY_R = cylinder(48.5, -27, 4.5, 83, 4, P, 20);
export const SPOOL_SIDE = extrudeXZ(
  roundedPlan({ x: -64, y: 42, w: 12, d: 28, r: 6 }, 10),
  -36,
  -26,
  P,
  2,
);

// Animated Extruder Carriage (around x = 0, translates ±21 along X rail)
export const CARRIAGE_BODY = slabOf(CARRIAGE_BASE, 51, 20, P, 3, 0.7);
export const EXTRUDER_MOTOR = cylinder(-3, -6, 6.2, 71, 8, P, 24, 0.5);
export const FAN_DUCT = extrudeXZ(circleRing(0, 59, 6.8, 22), 3, 6.5, P, 3);
export const FAN_RING = pathOf(circleRing(0, 59, 4.2, 20).map(([x, z]) => at([x, 6.6, z])), true);
export const HEATER_BLOCK = slabOf({ x: -6, y: -8, w: 12, d: 11, r: 1.5 }, 42, 9, P, 2, 0.4);
export const NOZZLE_CONE = cylinder(0, -2.5, 2.4, 36, 6, P, 16);
export const NOZZLE_TIP = cylinder(0, -2.5, 1.0, 32, 4, P, 14);
export const NOZZLE_GLOW_AT = at([0, -2.5, 31.5]);

// Smooth Parabolic Filament Tube from Left Spool Arch into Extruder Motor
export const TUBE_FROM = at([-58, -31, 70]);
export const TUBE_TO = at([-3, -6, 79]);
export const TUBE_VIA: Flat[] = Array.from({ length: 7 }, (_, i) => {
  const t = (i + 1) / 8;
  const x = -58 + t * 55;
  const y = -31 + t * 25;
  const z = 70 + t * 9 + Math.sin(t * Math.PI) * 22;
  return at([x, y, z]);
});

export const PRINT_HEAD_LABEL =
  `Isometric interactive FDM 3D printer stage at ${tenth(P.azimuth ?? 48)} degrees azimuth: plum chassis, violet gantry frame, heated apricot print bed building a stepped layered component beneath a moving mustard brass extruder carriage.`;
