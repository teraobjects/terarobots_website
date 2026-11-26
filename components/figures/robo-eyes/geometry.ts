import {
  boxCorners,
  circleRing,
  corners,
  cylinder,
  haloOf,
  insetPlan,
  knurl,
  lineOnTop,
  pathOf,
  planOutline,
  ring,
  roundedPlan,
  sideArc,
  slabOf,
  topTicks,
  type Flat,
  type Plane,
} from "../../iso/iso-kit";
import {
  buildRecess,
  byDepth,
  extrudeXZ,
  extrudeYZ,
  seamXZ,
  tenth,
  xzRingOf,
} from "../iso-extra";
import {
  BASE_PORT,
  BEZEL,
  CALIB_STRIP,
  FOOT_H,
  HEAD_CENTER_Y,
  HEAD_CENTER_Z,
  HEAD_FRONT_LIP_XZ,
  HEAD_REAR_CAP_XZ,
  HEAD_XZ,
  HEAD_Y_BACK,
  HEAD_Y_BODY_FRONT,
  HEAD_Y_CAP_BACK,
  HEAD_Y_FRONT,
  HEAD_Y_SEAM,
  LABEL,
  P,
  PLATE,
  PLATE_H,
  PEDESTAL_CENTER,
  at,
  planeOfX,
  planeOfY,
} from "./view";
import { SCREEN, bothEyePaths } from "./model";

export const PLATE_HALO = haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P);

export const FEET_SOLIDS = byDepth(corners(PLATE, 12), P).map(([x, y]) => ({
  pad: cylinder(x, y, 5.4, -PLATE_H - FOOT_H, 1.4, P, 24),
  spacer: cylinder(x, y, 4.2, -PLATE_H - FOOT_H + 1.4, FOOT_H - 1.4, P, 24),
}));

export const PLATE_SOLID = slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.4);
export const PLATE_GROOVE = planOutline(insetPlan(PLATE, 4.5), 0, P, 8);

const PLATE_SCREWS = corners(PLATE, 9.5);
export const PLATE_SCREW_RINGS = PLATE_SCREWS.map(([x, y]) => ring(x, y, 2.0, 0, P, 14)).join("");
export const PLATE_SCREW_DOTS = PLATE_SCREWS.map(([x, y]) => at([x, y, 0]));

export const LABEL_SOLID = slabOf(LABEL, 0, 0.8, P, 3);
export const LABEL_LINES = [24, 17]
  .map((w, i) => lineOnTop([LABEL.x + 3.5, LABEL.y + 2.8 + i * 2.8], [LABEL.x + 3.5 + w, LABEL.y + 2.8 + i * 2.8], 0.8, P))
  .join("");
export const LABEL_RIVET: Flat[] = [at([LABEL.x + LABEL.w - 3.2, LABEL.y + LABEL.d / 2, 0.8])];

export const CALIB_SOLID = slabOf(CALIB_STRIP, 0, 0.5, P, 3);
export const CALIB_TICKS = topTicks(
  CALIB_STRIP.x + 3,
  CALIB_STRIP.x + CALIB_STRIP.w - 3,
  2.5,
  5,
  CALIB_STRIP.y,
  0.5,
  [1.8, 3.2],
  P,
  "x",
);

export const BASE_PORT_SOLID = slabOf(BASE_PORT, 0, 3.2, P, 4);
export const BASE_PORT_RING = ring(BASE_PORT.x + BASE_PORT.w / 2, BASE_PORT.y + BASE_PORT.d / 2, 2.6, 3.2, P, 16);

export const CABLE_FROM = at([PEDESTAL_CENTER[0] + 10.5, PEDESTAL_CENTER[1] - 8.5, 5.5]);
export const CABLE_VIA: Flat[] = [
  at([15, -18.5, 6.0]),
  at([22, -23.5, 4.6]),
  at([27.5, -25, 3.6]),
];
export const CABLE_TO = at([BASE_PORT.x + BASE_PORT.w / 2, BASE_PORT.y + BASE_PORT.d / 2, 3.2]);

const [PX, PY] = PEDESTAL_CENTER;
export const FLANGE_SOLID = cylinder(PX, PY, 18, 0, 3, P, 36, 0.5);
export const FLANGE_BOLTS = Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2 + 0.35;
  return at([PX + 14.5 * Math.cos(angle), PY + 14.5 * Math.sin(angle), 3]);
});

export const COLLAR_SOLID = cylinder(PX, PY, 13.5, 3, 5.5, P, 32, 0.4);
export const COLLAR_KNURL = knurl(PX, PY, 13.5, 3, 8.5, 28, P, 0);

export const NECK_SOLID = cylinder(PX, PY, 8.8, 8.5, 16.5, P, 28);
export const NECK_SEAMS = sideArc(PX, PY, 8.8, 14, P) + sideArc(PX, PY, 8.8, 19.5, P);

export const YOKE_SOLID = slabOf({ x: PX - 15, y: PY - 7.5, w: 30, d: 15, r: 3 }, 23.5, 8.5, P, 4, 0.6);

const LEFT_POD_RING = circleRing(HEAD_CENTER_Y, HEAD_CENTER_Z, 12.5, 28);
export const LEFT_POD_SOLID = extrudeYZ(LEFT_POD_RING, -53.5, -47, P, false);

const HEAD_REAR_RING = xzRingOf(HEAD_REAR_CAP_XZ, 10);
const HEAD_MAIN_RING = xzRingOf(HEAD_XZ, 12);
const HEAD_LIP_RING = xzRingOf(HEAD_FRONT_LIP_XZ, 12);

export const HEAD_REAR_SOLID = extrudeXZ(HEAD_REAR_RING, HEAD_Y_CAP_BACK, HEAD_Y_BACK, P, 2);
export const HEAD_BODY_SOLID = extrudeXZ(HEAD_MAIN_RING, HEAD_Y_BACK, HEAD_Y_BODY_FRONT, P, 3);
export const HEAD_BODY_SEAM = seamXZ(HEAD_MAIN_RING, HEAD_Y_SEAM, P);
export const HEAD_LIP_SOLID = extrudeXZ(HEAD_LIP_RING, HEAD_Y_BODY_FRONT, HEAD_Y_FRONT, P, 3);

const TOP_CROWN_Z = HEAD_XZ.z0 + HEAD_XZ.h;
const MIC_STRIP = { x: -16, y: 2.5, w: 32, d: 6.5, r: 3.25 };
export const TOP_MIC_OUTLINE = planOutline(MIC_STRIP, TOP_CROWN_Z, P, 6);
export const TOP_MIC_HOLES: Flat[] = [at([-9.5, 5.75, TOP_CROWN_Z]), at([9.5, 5.75, TOP_CROWN_Z])];

export const BEZEL_RECESS = buildRecess(BEZEL, HEAD_Y_FRONT, P);
export const SCREEN_RECESS = buildRecess(SCREEN, HEAD_Y_FRONT - BEZEL.depth, P);

const RIGHT_POD_MOUNT_RING = circleRing(HEAD_CENTER_Y, HEAD_CENTER_Z, 13.5, 30);
const RIGHT_POD_CAP_RING = circleRing(HEAD_CENTER_Y, HEAD_CENTER_Z, 10.5, 30);
export const RIGHT_POD_MOUNT = extrudeYZ(RIGHT_POD_MOUNT_RING, 48, 51.5, P, true);
export const RIGHT_POD_CAP = extrudeYZ(RIGHT_POD_CAP_RING, 51.5, 55, P, true);
export const RIGHT_POD_PLANE = planeOfX(55);

const podCirclePts = circleRing(0, HEAD_CENTER_Z, 7.6, 24).map(([y, z]): Plane => [-y, -z]);
export const RIGHT_POD_RING_D = pathOf(podCirclePts, true);
export const RIGHT_POD_SLOT_D = pathOf(
  roundedPlan({ x: -1.6, y: HEAD_CENTER_Z - 4.2, w: 3.2, d: 8.4, r: 1.6 }, 6).map(([y, z]): Plane => [-y, -z]),
  true,
);

export const INITIAL_EYES = bothEyePaths(0, 0, 0);
export const SCREEN_PLANE_TRANSFORM = planeOfY(HEAD_Y_FRONT - BEZEL.depth - SCREEN.depth);

export const ROBO_HEAD_LABEL =
  `Isometric interactive robot vision head on a plum and gold bench plate at ${tenth(P.azimuth ?? 52)} degrees azimuth: white pill visor housing with mustard ear rings on a violet gimbal pedestal, framing a bright display with two dark pill-shaped eyes that track gaze left, right, and center.`;

export const SENSOR_PINHOLE_X = 0;
export const SENSOR_PINHOLE_Z = -(SCREEN.z1 - 2.6);
