import {
  boxCorners,
  cylinder,
  fitProjection,
  haloOf,
  iso,
  lineOnTop,
  pathOf,
  radialTicks,
  ring,
  roundedPlan,
  slabOf,
  type Flat,
  type Plane,
  type Point3,
} from "../../iso/iso-kit";
import { tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 278;

export const P = fitProjection(
  [
    ...boxCorners({ x: -50, y: -50, w: 100, d: 100, r: 0 }, -5, 48),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 50, elevation: 28 },
);

export const at = (p: Point3): Flat => iso(p, P);

// Octagonal Landing Helipad Base
export const PAD_HALO = haloOf({ x: -46, y: -46, w: 92, d: 92, r: 46 }, -5, 4, P);
export const PAD_DISK = cylinder(0, 0, 46, -4, 4, P, 40, 0.8);
export const PAD_RING = ring(0, 0, 43.2, 0, P, 40);
export const PAD_TICKS = radialTicks(0, 0, 46, 16, 2, 0, [1.8, 2.8], P);

// Enclosed H landing pad border (on circle or box at z = 0.05)
const H_BOX = { x: -12, y: -12, w: 24, d: 24, r: 3 };
export const PAD_H_BOX = pathOf(roundedPlan(H_BOX, 4).map(([x, y]) => at([x, y, 0.1])), true);
export const PAD_H_CROSS = lineOnTop([H_BOX.x, 0], [H_BOX.x + H_BOX.w, 0], 0.1, P);

// Landing Skids (z = 0..15)
export const SKID_L = slabOf({ x: -18, y: -20, w: 4, d: 40, r: 1.5 }, 0, 3.2, P, 2);
export const SKID_R = slabOf({ x: 14, y: -20, w: 4, d: 40, r: 1.5 }, 0, 3.2, P, 2);
export const STRUT_L = slabOf({ x: -17, y: -2, w: 3.2, d: 4, r: 1 }, 3.2, 13, P, 2);
export const STRUT_R = slabOf({ x: 13.8, y: -2, w: 3.2, d: 4, r: 1 }, 3.2, 13, P, 2);

// Center Fuselage & Downward Apricot Gimbal Camera Pod
export const GIMBAL_POD = cylinder(0, 8, 6.2, 9, 7, P, 20, 0.4);
export const BODY_CORE = slabOf({ x: -18, y: -16, w: 36, d: 32, r: 9 }, 16, 11, P, 6, 0.8);
export const BATTERY_PACK = slabOf({ x: -12, y: -11, w: 24, d: 22, r: 6 }, 27, 5.5, P, 5, 0.5);

// Diagonal Arms + 4 Rotor Hubs (ordered strictly back-to-front by depthOf!)
export const ROTOR_POSITIONS: ReadonlyArray<{ x: number; y: number; key: string }> = [
  { x: -31, y: -31, key: "rl" },
  { x: 31, y: -31, key: "rr" },
  { x: -31, y: 31, key: "fl" },
  { x: 31, y: 31, key: "fr" },
];

// Diagonal Cross Arm Struts connecting body corners cleanly out to each Motor Pod
export const ARM_STRUTS = ROTOR_POSITIONS.map(({ x, y }) => {
  const sx = x * 0.42;
  const sy = y * 0.42;
  const len = Math.hypot(x, y) || 1;
  const nx = (-y / len) * 2.2;
  const ny = (x / len) * 2.2;
  const ringPts: Plane[] = [
    [sx + nx, sy + ny],
    [x + nx, y + ny],
    [x - nx, y - ny],
    [sx - nx, sy - ny],
  ];
  return {
    top: pathOf(ringPts.map(([px, py]) => at([px, py, 24.5])), true),
    side: pathOf(
      [
        at([sx + nx, sy + ny, 21]),
        at([x + nx, y + ny, 21]),
        at([x + nx, y + ny, 24.5]),
        at([sx + nx, sy + ny, 24.5]),
      ],
      true,
    ),
  };
});

export const MOTOR_PODS = ROTOR_POSITIONS.map(({ x, y }) => cylinder(x, y, 5.2, 23, 6, P, 20, 0.4));
export const ROTOR_SHROUDS = ROTOR_POSITIONS.map(({ x, y }) => ring(x, y, 14.5, 29.5, P, 28));

export function rotorBladesPath(angleRad: number): string {
  return ROTOR_POSITIONS.map(({ x, y }, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1;
    const a = angleRad * dir + idx * 0.4;
    const dx = 13.5 * Math.cos(a);
    const dy = 13.5 * Math.sin(a);
    const nx = -dy * 0.14;
    const ny = dx * 0.14;
    return pathOf(
      [
        at([x - dx + nx, y - dy + ny, 29.8]),
        at([x + dx + nx, y + dy + ny, 29.8]),
        at([x + dx - nx, y + dy - ny, 29.8]),
        at([x - dx - nx, y - dy - ny, 29.8]),
      ],
      true,
    );
  }).join("");
}

export const INITIAL_BLADES = rotorBladesPath(0.35);

export const DRONE_QUAD_LABEL =
  `Isometric quadcopter drone test rig at ${tenth(P.azimuth ?? 50)} degrees azimuth: plum helipad with mustard H marker, ivory landing skids and flight core, apricot camera pod, violet X-frame arms, and spinning mustard rotor blades.`;
