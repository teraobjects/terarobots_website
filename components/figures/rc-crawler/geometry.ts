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
  planOutline,
  ring,
  slabOf,
  type Flat,
  type Plan,
  type Point3,
} from "../../iso/iso-kit";
import { byDepth, extrudeXZ, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 278;

const PLATE: Plan = { x: -64, y: -44, w: 128, d: 88, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -58, y: -34, w: 116, d: 72, r: 0 }, 0, 56),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 48, elevation: 26 },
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

// Obstacles / Stepping Rock Bridge on Course
export const RAMP_BASE = slabOf({ x: -46, y: -24, w: 92, d: 48, r: 5 }, 0, 5.5, P, 4, 0.7);
export const ROCK_CREST = slabOf({ x: -24, y: -22, w: 48, d: 44, r: 4 }, 5.5, 6.5, P, 4, 0.7);

// Track Checkpoint Pylons
export const PYLON_L = cylinder(-48, -28, 3.6, 0, 18, P, 18, 0.4);
export const PYLON_R = cylinder(48, 28, 3.6, 0, 18, P, 18, 0.4);

// 1:12 4x4 RC Rock Crawler atop Crest (zBase = 12)
// Rear Wheels (-Y side) drawn first
export const TIRE_RL = extrudeXZ(circleRing(-19, 20, 8.8, 22), -20, -14, P, 2);
export const HUB_RL = extrudeXZ(circleRing(-19, 20, 4.2, 18), -14, -12, P, 3);
export const TIRE_RR = extrudeXZ(circleRing(19, 20, 8.8, 22), -20, -14, P, 2);
export const HUB_RR = extrudeXZ(circleRing(19, 20, 4.2, 18), -14, -12, P, 3);

// Center Ladder Frame & Chassis
export const CHASSIS_FRAME = slabOf({ x: -26, y: -12, w: 52, d: 24, r: 3 }, 18, 6.5, P, 4, 0.5);
export const CAB_BODY = slabOf({ x: -22, y: -11, w: 38, d: 22, r: 4 }, 24.5, 11, P, 4, 0.7);
export const CAB_ROOF = slabOf({ x: -12, y: -10, w: 22, d: 20, r: 3 }, 35.5, 7, P, 4, 0.6);
export const LIGHT_BAR = slabOf({ x: 6, y: -9, w: 4.5, d: 18, r: 1.5 }, 42.5, 3.2, P, 2);
export const SPOTLIGHTS: Flat[] = [-6, -2, 2, 6].map((y) => at([10.5, y, 44.2]));

// Foreground Wheels (+Y side) drawn last
export const TIRE_FL = extrudeXZ(circleRing(-19, 20, 8.8, 22), 14, 20, P, 2);
export const HUB_FL = extrudeXZ(circleRing(-19, 20, 4.2, 18), 20, 21.5, P, 3);
export const TIRE_FR = extrudeXZ(circleRing(19, 20, 8.8, 22), 14, 20, P, 2);
export const HUB_FR = extrudeXZ(circleRing(19, 20, 4.2, 18), 20, 21.5, P, 3);

export const RC_CRAWLER_LABEL =
  `Isometric 1:12 scale RC rock crawler on an indoor obstacle bridge at ${tenth(P.azimuth ?? 48)} degrees azimuth: plum deck, tiered apricot obstacle crest with mustard pylons, and violet/ivory 4x4 rock buggy with oversized tires and roof LED bar.`;
