import {
  boxCorners,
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
import { buildRecess, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 296;

const BASE: Plan = { x: -38, y: -32, w: 76, d: 64, r: 8 };
const KIOSK_BEZEL = { x0: -18, x1: 18, z0: 46, z1: 72, r: 3, depth: 1.5 };
const KIOSK_SCREEN = { x0: -15.5, x1: 15.5, z0: 48.5, z1: 69.5, r: 2.2, depth: 2.0 };

export const P = fitProjection(
  [
    ...boxCorners(BASE, -5, 92),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 2, azimuth: 52, elevation: 26 },
);

export const at = (p: Point3): Flat => iso(p, P);

// Kiosk Floor Plinth
export const BASE_HALO = haloOf(BASE, -4, 4, P);
export const BASE_SOLID = slabOf(BASE, -4, 4.5, P, 6, 1.0);
export const BASE_RIM = planOutline(insetPlan(BASE, 4), 0.5, P, 6);

// Lower Cabinet + Main Upright Clinical Column
export const CABINET = slabOf({ x: -25, y: -16, w: 50, d: 34, r: 6 }, 0.5, 36, P, 5, 0.7);
export const DISPENSER_SLOT = slabOf({ x: -12, y: 17, w: 24, d: 3, r: 1 }, 24, 5, P, 2);

export const TOWER_BACK = slabOf({ x: -21, y: -14, w: 42, d: 28, r: 6 }, 36.5, 44, P, 5, 0.8);
export const TOP_SENSOR_BROW = slabOf({ x: -16, y: 2, w: 32, d: 22, r: 5 }, 76, 6, P, 4, 0.6);
export const BROW_LENS_L = cylinder(-7, 16, 2.2, 74.5, 1.5, P, 14);
export const BROW_LENS_R = cylinder(7, 16, 2.2, 74.5, 1.5, P, 14);

export const BEZEL_RECESS = buildRecess(KIOSK_BEZEL, 14, P);
export const SCREEN_RECESS = buildRecess(KIOSK_SCREEN, 14 - KIOSK_BEZEL.depth, P);
export const SCREEN_Y = 14 - KIOSK_BEZEL.depth - KIOSK_SCREEN.depth;
export const SCREEN_BORDER_FRONT = pathOf(
  roundedPlan({ x: KIOSK_SCREEN.x0, y: KIOSK_SCREEN.z0, w: KIOSK_SCREEN.x1 - KIOSK_SCREEN.x0, d: KIOSK_SCREEN.z1 - KIOSK_SCREEN.z0, r: KIOSK_SCREEN.r }, 6).map(
    ([x, z]) => at([x, 14 - KIOSK_BEZEL.depth, z]),
  ),
  true,
);

// Animated ECG Pulse Wave across Vitals Display
export function ecgWavePath(offset01: number, spikeAmp: number): string {
  const steps = 30;
  const pts: Flat[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const p = (u + offset01) % 1;
    let dv = 0;
    if (p > 0.35 && p < 0.42) dv = 0.24 * spikeAmp;
    else if (p >= 0.42 && p < 0.47) dv = -0.18 * spikeAmp;
    else if (p >= 0.47 && p < 0.54) dv = 0.12 * spikeAmp;
    const x = KIOSK_SCREEN.x0 + 2 + u * (KIOSK_SCREEN.x1 - KIOSK_SCREEN.x0 - 4);
    const z = (KIOSK_SCREEN.z0 + KIOSK_SCREEN.z1) / 2 + dv * 24;
    pts.push(at([x, SCREEN_Y, z]));
  }
  return pathOf(pts);
}

export const INITIAL_ECG = ecgWavePath(0, 1);

// Side Apricot Blood Pressure Cuff Dock
export const CUFF_BRACKET = slabOf({ x: 21, y: -4, w: 7, d: 14, r: 2 }, 38, 12, P, 3);
export const CUFF_CYLINDER = cylinder(30, 3, 6.2, 34, 14, P, 24, 0.5);
export const CUFF_BORE = ring(30, 3, 3.6, 48, P, 18);

export const HEALTH_KIOSK_LABEL =
  `Isometric clinical digital health kiosk at ${tenth(P.azimuth ?? 52)} degrees azimuth: plum floor base, warm ivory lower console and upright violet diagnostics tower with animated ECG pulse screen, top height scanner, and apricot BP cuff dock.`;
