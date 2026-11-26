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
  knurl,
  lineOnTop,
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

// Align turret, cantilever boom, wrist, and target pad along Y = -4 centerline
const LINE_Y = -4;
const WAIST_X = -32;
const WRIST_X = 32;

const TARGET_PAD: Plan = { x: WRIST_X - 19, y: LINE_Y - 19, w: 38, d: 38, r: 4 };

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -56, y: -34, w: 112, d: 68, r: 0 }, 0, 74),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 50, elevation: 28 },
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

// Target Calibration Pad & Payload Cube aligned strictly under Wrist at (WRIST_X, LINE_Y)
export const TARGET_SOLID = slabOf(TARGET_PAD, 0, 0.8, P, 3);
export const TARGET_CROSS =
  lineOnTop([TARGET_PAD.x, LINE_Y], [TARGET_PAD.x + TARGET_PAD.w, LINE_Y], 0.8, P) +
  lineOnTop([WRIST_X, TARGET_PAD.y], [WRIST_X, TARGET_PAD.y + TARGET_PAD.d], 0.8, P);

export const PAYLOAD_CUBE = slabOf(
  { x: WRIST_X - 7, y: LINE_Y - 7, w: 14, d: 14, r: 2 },
  0.8,
  11,
  P,
  3,
  0.6,
);

// Left Waist Turret + Vertical Mast Column at (WAIST_X, LINE_Y)
export const WAIST_FLANGE = cylinder(WAIST_X, LINE_Y, 18, 0, 3.5, P, 32, 0.5);
export const WAIST_COLLAR = cylinder(WAIST_X, LINE_Y, 13.5, 3.5, 6.0, P, 28, 0.4);
export const WAIST_KNURL = knurl(WAIST_X, LINE_Y, 13.5, 3.5, 9.5, 24, P, 0);
export const SHOULDER_POST = slabOf(
  { x: WAIST_X - 9, y: LINE_Y - 8, w: 18, d: 16, r: 3 },
  9.5,
  40,
  P,
  4,
  0.6,
);

// Side Servo Housing mounted at Shoulder
export const SHOULDER_SERVO = extrudeXZ(circleRing(WAIST_X, 51, 9.2, 22), LINE_Y - 12, LINE_Y - 8, P, 2);

// Apricot Cable Loop between Rear Shoulder Socket & Cantilever Boom Underside
export const ARM_CABLE_FROM = at([WAIST_X, LINE_Y - 8, 22]);
export const ARM_CABLE_TO = at([2, LINE_Y, 49]);
export const ARM_CABLE_VIA: Flat[] = [
  at([-18, LINE_Y - 16, 30]),
  at([-6, LINE_Y - 12, 42]),
];

// Articulated Wrist Barrel + Jaw Assembly (tucked underneath Upper Boom z = 49..60 at (WRIST_X, LINE_Y))
export const WRIST_COLLAR = cylinder(WRIST_X, LINE_Y, 6.8, 39, 10, P, 24, 0.4);
export const WRIST_FLANGE = cylinder(WRIST_X, LINE_Y, 9.8, 34, 5.0, P, 26, 0.5);
export const GRIPPER_RAIL = slabOf({ x: WRIST_X - 11, y: LINE_Y - 4, w: 22, d: 8, r: 2 }, 29.5, 4.5, P, 3);
export const JAW_LEFT = slabOf({ x: WRIST_X - 10.5, y: LINE_Y - 3, w: 4.2, d: 6, r: 1 }, 19.5, 10, P, 2, 0.4);
export const JAW_RIGHT = slabOf({ x: WRIST_X + 6.3, y: LINE_Y - 3, w: 4.2, d: 6, r: 1 }, 19.5, 10, P, 2, 0.4);

// Horizontal Cantilever Boom (drawn OVER wrist shaft so wrist emerges cleanly beneath!)
export const UPPER_BOOM = slabOf(
  { x: WAIST_X - 9, y: LINE_Y - 9, w: WRIST_X - WAIST_X + 18, d: 18, r: 6 },
  49,
  11,
  P,
  5,
  0.7,
);
export const SHOULDER_CAP = cylinder(WAIST_X, LINE_Y, 9.5, 60, 4.2, P, 24, 0.5);
export const WRIST_CAP = cylinder(WRIST_X, LINE_Y, 7.6, 60, 3.6, P, 24, 0.5);

export const SERVO_ARM_LABEL =
  `Isometric 4-axis robotic manipulator bench at ${tenth(P.azimuth ?? 50)} degrees azimuth: plum deck, violet and mustard waist turret, ivory cantilever boom reaching cleanly over a calibration pad with animated parallel gripper jaws and apricot payload block.`;
