import {
  boxCorners,
  cameraOf,
  fitProjection,
  iso,
  pathOf,
  roundedPlan,
  sideMatrix,
  type Flat,
  type Plan,
  type Plane,
  type Point3,
  type Projection,
} from "../../iso/iso-kit";
import { HEIGHT, SCREEN, WIDTH } from "./model";

export interface XZPlan {
  x0: number;
  z0: number;
  w: number;
  h: number;
  r: number;
}

export const PLATE: Plan = { x: -64, y: -42, w: 128, d: 84, r: 8 };
export const PLATE_H = 4;
export const FOOT_H = 3.5;

export const LABEL: Plan = { x: -53, y: 26.5, w: 34, d: 8.5, r: 1.2 };
export const CALIB_STRIP: Plan = { x: 14, y: 27, w: 36, d: 7, r: 1.2 };

export const PEDESTAL_CENTER: Plane = [0, -5];
export const BASE_PORT: Plan = { x: 24, y: -30, w: 10, d: 10, r: 2 };

export const HEAD_XZ: XZPlan = { x0: -49, z0: 31, w: 98, h: 56, r: 27 };
export const HEAD_REAR_CAP_XZ: XZPlan = { x0: -43, z0: 36.5, w: 86, h: 45, r: 21.5 };
export const HEAD_FRONT_LIP_XZ: XZPlan = { x0: -46.5, z0: 33.5, w: 93, h: 51, r: 24.5 };

export const HEAD_Y_CAP_BACK = -28;
export const HEAD_Y_BACK = -21;
export const HEAD_Y_SEAM = -1;
export const HEAD_Y_BODY_FRONT = 20;
export const HEAD_Y_FRONT = 22.5;

export const HEAD_CENTER_Y = 0;
export const HEAD_CENTER_Z = HEAD_XZ.z0 + HEAD_XZ.h / 2;

export const BEZEL = {
  x0: -41,
  x1: 41,
  z0: 39,
  z1: 79,
  r: 19,
  depth: 2.0,
} as const;

export const SCREEN_PLANE_Y = HEAD_Y_FRONT - BEZEL.depth - SCREEN.depth;

export const P: Projection = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -57, y: HEAD_Y_CAP_BACK, w: 114, d: HEAD_Y_FRONT - HEAD_Y_CAP_BACK + 4, r: 0 }, 0, HEAD_XZ.z0 + HEAD_XZ.h + 4),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 2, azimuth: 52, elevation: 28 },
);

export const CAM = cameraOf(P);

export const at = (point: Point3): Flat => iso(point, P);

export const planeOfY = (y: number) => sideMatrix([0, y], 0, P, "left");
export const planeOfX = (x: number) => sideMatrix([x, 0], 0, P, "right");

export function flatRectPath(x0: number, z0: number, x1: number, z1: number, r: number, steps = 8) {
  return pathOf(
    roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([x, z]): Plane => [x, -z]),
    true,
  );
}
