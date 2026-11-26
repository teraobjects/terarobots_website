import {
  axisVector,
  boxCorners,
  circleRing,
  cylinder,
  fitProjection,
  haloOf,
  iso,
  pathOf,
  radialTicks,
  ring,
  roundedPlan,
  slabOf,
  type Flat,
  type Point3,
} from "../../iso/iso-kit";
import { extrudeXZ, tenth, xzRingOf } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 290;

export const P = fitProjection(
  [
    ...boxCorners({ x: -48, y: -48, w: 96, d: 96, r: 0 }, -5, 84),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 2, azimuth: 50, elevation: 28 },
);

export const at = (p: Point3): Flat => iso(p, P);
export const AXIS_Z = axisVector(P, [0, 0, 1]);
export const AXIS_X = axisVector(P, [1, 0, 0]);

// KAT VR Omni-Directional Dish Floor
export const DISH_HALO = haloOf({ x: -46, y: -46, w: 92, d: 92, r: 46 }, -5, 4, P);
export const DISH_BASE = cylinder(0, 0, 46, -4, 4.5, P, 40, 0.8);
export const DISH_INNER = cylinder(0, 0, 39, 0.5, 2.5, P, 36, 0.5);
export const DISH_RING = ring(0, 0, 39, 3.0, P, 36);
export const DISH_TICKS = radialTicks(0, 0, 46, 24, 3, 0.5, [2.0, 3.6], P);

// Rear C-Curved Waist Support Mast + Cantilever Harness Boom
export const MAST_SHOE = slabOf({ x: -16, y: -43, w: 32, d: 14, r: 4 }, 3, 7, P, 4, 0.6);
export const MAST_POST = slabOf({ x: -10, y: -41, w: 20, d: 11, r: 3 }, 10, 62, P, 4, 0.6);
export const OVERHEAD_ARM = slabOf({ x: -7, y: -38, w: 14, d: 42, r: 3 }, 66, 6.5, P, 3, 0.5);
export const CORD_RING = ring(0, 0, 4.2, 66, P, 20);
export const HARNESS_BRACKET = slabOf({ x: -18, y: -32, w: 36, d: 24, r: 7 }, 39, 4.5, P, 5, 0.5);
export const HARNESS_PAD_L = cylinder(-17, -11, 4.8, 37, 8, P, 20, 0.4);
export const HARNESS_PAD_R = cylinder(17, -11, 4.8, 37, 8, P, 20, 0.4);

// Animated Floor Locomotion Ring Ripple at z = 3.2
export function rippleRingPath(radius: number): string {
  return pathOf(
    circleRing(0, 0, radius, 32).map(([x, y]) => at([x, y, 3.2])),
    true,
  );
}

export const INITIAL_RIPPLE = rippleRingPath(22);

// Suspended/Levitating VR Headset + Twin Controllers inside Dish Stage (y = 14, z = 14..32)
const HEADSET_RING = xzRingOf({ x0: -18, z0: 16, w: 36, h: 17, r: 7.5 }, 10);
export const HEADSET_SHELL = extrudeXZ(HEADSET_RING, 2, 16, P, 3);
export const HEADSET_FACE = pathOf(
  roundedPlan({ x: -14, y: 19, w: 28, d: 11, r: 5 }, 8).map(([x, z]) => at([x, 16.2, z])),
  true,
);
export const HEADSET_LENS_L = pathOf(circleRing(-7, 24.5, 3.0, 18).map(([x, z]) => at([x, 16.3, z])), true);
export const HEADSET_LENS_R = pathOf(circleRing(7, 24.5, 3.0, 18).map(([x, z]) => at([x, 16.3, z])), true);

export const CTRL_L = cylinder(-24, 18, 5.2, 12, 3.2, P, 22, 0.4);
export const CTRL_R = cylinder(24, 18, 5.2, 12, 3.2, P, 22, 0.4);
export const CTRL_RING_L = ring(-24, 18, 3.4, 15.2, P, 18);
export const CTRL_RING_R = ring(24, 18, 3.4, 15.2, P, 18);

export const VR_PLATFORM_LABEL =
  `Isometric omni-directional KAT VR locomotion platform at ${tenth(P.azimuth ?? 50)} degrees azimuth: plum textured dish with mustard tread ticks, royal violet back harness mast, apron waist bumper pads, and hovering ivory VR headset with tracking controllers.`;
