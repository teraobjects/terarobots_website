import { pathOf, roundedPlan, type Plane } from "../../iso/iso-kit";

export const WIDTH = 400;
export const HEIGHT = 268;

export const SCREEN = {
  x0: -38.5,
  x1: 38.5,
  z0: 41.5,
  z1: 76.5,
  r: 16.5,
  depth: 3.2,
} as const;

export const SCREEN_MID_X = (SCREEN.x0 + SCREEN.x1) / 2;
export const SCREEN_MID_Z = (SCREEN.z0 + SCREEN.z1) / 2;

export const EYE_W = 11.4;
export const EYE_H = 18.8;
export const EYE_R = 5.7;
export const EYE_SPACING = 11.6;
export const GAZE_MAX_X = 10.6;
export const GAZE_MAX_Z = 2.6;

export interface GazeTarget {
  x: number;
  z: number;
  blink: number;
}

export const INITIAL_GAZE: GazeTarget = { x: 0, z: 0, blink: 0 };

export const TOUR_STAGES: ReadonlyArray<{ x: number; z: number; hold: number; blinkAtEnd?: boolean }> = [
  { x: 0, z: 0, hold: 1.0 },
  { x: -GAZE_MAX_X, z: 0, hold: 1.35, blinkAtEnd: true },
  { x: GAZE_MAX_X, z: 0, hold: 1.35 },
  { x: 0, z: 0, hold: 1.6, blinkAtEnd: true },
];

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function eyePathInScreen(centerX: number, centerZ: number, blinkAmount: number) {
  const closed = clamp(blinkAmount, 0, 1);
  const h = Math.max(2.1, EYE_H * (1 - 0.88 * closed));
  const w = EYE_W * (1 + 0.08 * closed);
  const r = Math.min(w / 2, h / 2);
  const ring = roundedPlan({ x: centerX - w / 2, y: centerZ - h / 2, w, d: h, r }, 7);
  return pathOf(
    ring.map(([x, z]): Plane => [x, -z]),
    true,
  );
}

export function bothEyePaths(gazeX: number, gazeZ: number, blinkAmount: number) {
  const gx = clamp(gazeX, -GAZE_MAX_X, GAZE_MAX_X);
  const gz = clamp(gazeZ, -GAZE_MAX_Z, GAZE_MAX_Z);
  const cz = SCREEN_MID_Z + gz;
  return {
    left: eyePathInScreen(SCREEN_MID_X - EYE_SPACING + gx, cz, blinkAmount),
    right: eyePathInScreen(SCREEN_MID_X + EYE_SPACING + gx, cz, blinkAmount),
  };
}

export function readoutOf(gazeX: number, blink: number) {
  const gx = clamp(gazeX, -GAZE_MAX_X, GAZE_MAX_X);
  const signed = `${gx >= 0 ? "+" : ""}${gx.toFixed(1)} mm`;
  if (blink > 0.35) return `gaze ${signed} · blink`;
  if (gx < -2.2) return `gaze ${signed} · left`;
  if (gx > 2.2) return `gaze ${signed} · right`;
  return `gaze 0.0 mm · center`;
}
