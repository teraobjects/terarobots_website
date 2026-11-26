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
import { byDepth, extrudeXZ, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 272;

const PLATE: Plan = { x: -64, y: -44, w: 128, d: 88, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -58, y: -36, w: 118, d: 78, r: 0 }, 0, 74),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 2, azimuth: 50, elevation: 28 },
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

// Left Direct-Drive Wheel Stand + Servo Housing
export const STAND_BASE = slabOf({ x: -54, y: -26, w: 38, d: 52, r: 5 }, 0, 10, P, 5, 0.7);
export const STAND_RISER = slabOf({ x: -49, y: -22, w: 28, d: 28, r: 4 }, 10, 32, P, 4, 0.7);
export const SERVO_BODY = extrudeXZ(circleRing(-35, 50, 11.5, 26), -6, 16, P, 2);
export const SERVO_HOUSING_CAP = slabOf({ x: -47, y: -6, w: 24, d: 24, r: 3 }, 54, 7, P, 3, 0.5);
export const SHAFT_COLLAR = extrudeXZ(circleRing(-35, 50, 4.6, 20), 16, 24, P, 3);

// Top RPM Shift Light Bar Positions
export const RPM_DOTS: Flat[] = Array.from({ length: 5 }, (_, i) =>
  at([-42 + i * 3.5, 11, 61.2]),
);

// Dynamic 3D Steering Wheel Geometry centered at (-35, 25..29, 50)
export const WHEEL_RIM_SOLID = extrudeXZ(circleRing(-35, 50, 16.5, 32), 24, 28, P, 3);
export const WHEEL_HUB_SOLID = extrudeXZ(circleRing(-35, 50, 5.2, 20), 28, 30.5, P, 2);

export function wheelSpokesSvg(steerRad: number) {
  const cx = -35;
  const cz = 50;
  const y = 28.2;
  const rInner = 4.6;
  const rOuter = 14.8;
  const angles = [steerRad, steerRad + Math.PI, steerRad - Math.PI / 2];
  const lines = angles.map((a) => {
    const p1 = at([cx + rInner * Math.cos(a), y, cz + rInner * Math.sin(a)]);
    const p2 = at([cx + rOuter * Math.cos(a), y, cz + rOuter * Math.sin(a)]);
    return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  });
  const topMarkAngle = steerRad + Math.PI / 2;
  const m1 = at([cx + 13.8 * Math.cos(topMarkAngle), y, cz + 13.8 * Math.sin(topMarkAngle)]);
  return {
    spokesD: lines.join(""),
    markerAt: m1,
    rimInnerD: pathOf(
      circleRing(0, 0, 13.4, 28).map(([u, v]) => at([cx + u, 28.1, cz + v])),
      true,
    ),
  };
}

export const INITIAL_WHEEL = wheelSpokesSvg(0);

// Right Pedal Deck + Animated Brake & Throttle Plates
export const PEDAL_BOX = slabOf({ x: 4, y: -22, w: 50, d: 52, r: 5 }, 0, 5.5, P, 5, 0.7);
export const BRAKE_ARM = slabOf({ x: 14, y: -12, w: 8, d: 14, r: 2 }, 5.5, 11, P, 2);
export const THROTTLE_ARM = slabOf({ x: 35, y: -14, w: 7, d: 14, r: 2 }, 5.5, 9, P, 2);

export const BRAKE_PAD = slabOf({ x: 10, y: -4, w: 16, d: 24, r: 3 }, 15.5, 3.4, P, 4, 0.6);
export const THROTTLE_PAD = slabOf({ x: 32, y: -6, w: 14, d: 28, r: 3 }, 13.5, 3.2, P, 4, 0.6);
export const PEDAL_GROOVE_L = planOutline(insetPlan({ x: 10, y: -4, w: 16, d: 24, r: 3 }, 3), 18.9, P, 3);
export const PEDAL_GROOVE_R = planOutline(insetPlan({ x: 32, y: -6, w: 14, d: 28, r: 3 }, 3), 16.7, P, 3);

export const RACING_SIM_LABEL =
  `Isometric direct-drive racing simulator rig on a plum floor plate at ${tenth(P.azimuth ?? 50)} degrees azimuth: violet servo stand, mustard 3-spoke force-feedback steering wheel, LED shift indicator bar, and articulated brake and throttle pedals.`;
