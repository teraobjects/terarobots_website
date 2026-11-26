import {
  boxCorners,
  cylinder,
  fitProjection,
  haloOf,
  iso,
  pathOf,
  radialTicks,
  ring,
  roundedPlan,
  sideArc,
  slabOf,
  type Flat,
  type Plane,
  type Point3,
} from "../../iso/iso-kit";
import { extrudeXZ, tenth, xzRingOf } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 296;

export const P = fitProjection(
  [
    ...boxCorners({ x: -48, y: -46, w: 96, d: 102, r: 0 }, -5, 96),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 52, elevation: 26 },
);

export const at = (p: Point3): Flat => iso(p, P);

// Calibration Turntable Pad
export const TABLE_HALO = haloOf({ x: -46, y: -46, w: 92, d: 92, r: 46 }, -5, 4, P);
export const TABLE_DISK = cylinder(0, 0, 46, -4, 4, P, 40, 0.9);
export const TABLE_TICKS = radialTicks(0, 0, 43, 24, 3, 0, [2.2, 3.8], P);
export const TABLE_OUTER_RING = ring(0, 0, 43, 0, P, 40);

// Mobile Chassis Skirt + Body
export const SKIRT_SOLID = slabOf({ x: -24, y: -26, w: 48, d: 52, r: 21 }, 0, 6.5, P, 10, 0.5);
export const CHASSIS_SOLID = slabOf({ x: -22, y: -24, w: 44, d: 48, r: 19 }, 6.5, 9.5, P, 10, 0.8);

// Front Mustard LiDAR Turret Puck in Front Bumper Bay
export const LIDAR_WELL = slabOf({ x: -12, y: 12, w: 24, d: 14, r: 6 }, 16, 1.5, P, 6);
export const LIDAR_PUCK = cylinder(0, 19, 6.6, 17.5, 4.5, P, 24, 0.4);
export const LIDAR_RING = sideArc(0, 19, 6.6, 19.8, P);

// Rear Structural Spine Mast (rear violet cowl + ivory core)
export const SPINE_REAR = slabOf({ x: -13, y: -22, w: 26, d: 14, r: 6 }, 16, 61, P, 8, 0.7);
export const SPINE_FRONT = slabOf({ x: -11, y: -14, w: 22, d: 10, r: 4 }, 16, 61, P, 6, 0.5);

// 3 Tiered Delivery Trays (bottom -> mid -> top)
const TRAY_PLAN = { x: -21, y: -12, w: 42, d: 34, r: 9 };
export const TRAYS = [26, 43, 60].map((z) => ({
  solid: slabOf(TRAY_PLAN, z, 3.2, P, 8, 0.4),
  rim: ring(0, 5, 1, 0, P, 4) ? pathOf(
    roundedPlan({ x: TRAY_PLAN.x + 2, y: TRAY_PLAN.y + 2, w: TRAY_PLAN.w - 4, d: TRAY_PLAN.d - 4, r: 7 }, 8).map(
      ([x, y]) => at([x, y, z + 3.2]),
    ),
    true,
  ) : "",
}));

// Payload Pods on Mid Tray (z = 46.2)
export const PAYLOAD_A = cylinder(-7, 7, 5.2, 46.2, 8, P, 22, 0.4);
export const PAYLOAD_B = cylinder(8, 3, 4.4, 46.2, 6.5, P, 22, 0.4);

// Pill Robot Head Pod at Crown (z = 77..94)
const HEAD_RING = xzRingOf({ x0: -20, z0: 76, w: 40, h: 19, r: 9 }, 10);
export const BOT_HEAD_SHELL = extrudeXZ(HEAD_RING, -12, 8, P, 3);
export const BOT_VISOR_BG = pathOf(
  roundedPlan({ x: -15, y: 79.5, w: 30, d: 12, r: 5.5 }, 8).map(([x, z]) => at([x, 8.2, z])),
  true,
);

export const BOT_EYE_CENTER_L = [-5.5, 85.5] as const;
export const BOT_EYE_CENTER_R = [5.5, 85.5] as const;

export function botEyesProjected(lookX: number): { left: string; right: string } {
  const gx = Math.max(-3.6, Math.min(3.6, lookX));
  const pill = (cx: number) =>
    pathOf(
      roundedPlan({ x: cx - 2.1, y: 82.8, w: 4.2, d: 5.4, r: 2.1 }, 6).map(([x, z]) => at([x, 8.3, z])),
      true,
    );
  return {
    left: pill(BOT_EYE_CENTER_L[0] + gx),
    right: pill(BOT_EYE_CENTER_R[0] + gx),
  };
}

export const INITIAL_BOT_EYES = botEyesProjected(0);

// Dynamic LiDAR Scan Wedge Polygon on Deck Surface (z = 0.8) centered from front turret [0, 19]
export function lidarSectorPath(steerAngleRad: number, spreadFactor: number): string {
  const radius = 19 + spreadFactor * 16;
  const halfAngle = 0.52;
  const centerAngle = Math.PI / 2 + steerAngleRad;
  const origin: Plane = [0, 21];
  const pts: Flat[] = [at([origin[0], origin[1], 0.8])];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const a = centerAngle - halfAngle + (i / steps) * (halfAngle * 2);
    pts.push(at([origin[0] + radius * Math.cos(a), origin[1] + radius * Math.sin(a), 0.8]));
  }
  return pathOf(pts, true);
}

export const INITIAL_SCAN_PATH = lidarSectorPath(0, 0.35);

export const DELIVERY_BOT_LABEL =
  `Isometric autonomous delivery robot on a plum calibration turntable at ${tenth(P.azimuth ?? 52)} degrees azimuth: ivory and violet dual-spine chassis with 3 mustard-rimmed trays, front LiDAR sensor puck projecting a sweeping radar beam, and a friendly top display pod.`;
