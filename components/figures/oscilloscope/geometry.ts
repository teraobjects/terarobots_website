import {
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
import { buildRecess, byDepth, extrudeXZ, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 278;

const PLATE: Plan = { x: -66, y: -44, w: 132, d: 88, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

const SCOPE_BODY: Plan = { x: -56, y: -30, w: 78, d: 46, r: 5 };
const SCOPE_TOP_Z = 48;
const SCREEN_BEZEL = { x0: -50, x1: 0, z0: 12, z1: 42, r: 3.5, depth: 1.8 };
const SCOPE_SCREEN = { x0: -47, x1: -3, z0: 15, z1: 39, r: 2.5, depth: 2.4 };

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -58, y: -34, w: 118, d: 72, r: 0 }, 0, 56),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 50, elevation: 28 },
);

export const at = (p: Point3): Flat => iso(p, P);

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

// Oscilloscope Bench Main Unit + Top Carrying Handle
export const SCOPE_SOLID = slabOf(SCOPE_BODY, 0, SCOPE_TOP_Z, P, 5, 0.8);
export const SCOPE_HANDLE = planOutline({ x: -42, y: -22, w: 50, d: 8, r: 3 }, SCOPE_TOP_Z, P, 4);
export const SCOPE_BEZEL_RECESS = buildRecess(SCREEN_BEZEL, 16, P);
export const SCOPE_SCREEN_RECESS = buildRecess(SCOPE_SCREEN, 16 - SCREEN_BEZEL.depth, P);

export const SCREEN_Y = 16 - SCREEN_BEZEL.depth - SCOPE_SCREEN.depth;
const screenPt = (u01: number, v01: number): Flat => {
  const x = SCOPE_SCREEN.x0 + 2 + u01 * (SCOPE_SCREEN.x1 - SCOPE_SCREEN.x0 - 4);
  const z = SCOPE_SCREEN.z0 + 3 + v01 * (SCOPE_SCREEN.z1 - SCOPE_SCREEN.z0 - 6);
  return at([x, SCREEN_Y, z]);
};

// Enclosed Graticule Center Cross anchored strictly to SCREEN perimeter
export const SCREEN_BORDER_FRONT = pathOf(
  roundedPlan({ x: SCOPE_SCREEN.x0, y: SCOPE_SCREEN.z0, w: SCOPE_SCREEN.x1 - SCOPE_SCREEN.x0, d: SCOPE_SCREEN.z1 - SCOPE_SCREEN.z0, r: SCOPE_SCREEN.r }, 6).map(
    ([x, z]) => at([x, 16 - SCREEN_BEZEL.depth, z]),
  ),
  true,
);

// Animated Dual-Trace Oscilloscope Waveforms (sine + PWM) in projected world space
export function scopeWavePaths(phaseRad: number, ampScale: number): { ch1: string; ch2: string } {
  const steps = 26;
  const pts1: Flat[] = [];
  const pts2: Flat[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const sine = Math.sin(u * Math.PI * 3.5 + phaseRad) * 0.24 * ampScale;
    pts1.push(screenPt(u, 0.62 + sine));
    const sq = Math.sin(u * Math.PI * 3.5 + phaseRad + 1.1) >= 0 ? 0.14 : -0.14;
    pts2.push(screenPt(u, 0.28 + sq * ampScale));
  }
  return { ch1: pathOf(pts1), ch2: pathOf(pts2) };
}

export const INITIAL_WAVES = scopeWavePaths(0, 1);

// Front Panel Rotary Encoders & Coaxial BNC Ports (on right control strip x = 8..18, y = 16)
export const DIAL_TOP = extrudeXZ(circleRing(11, 35, 4.4, 20), 16, 20, P, 3);
export const DIAL_MID = extrudeXZ(circleRing(11, 24, 3.6, 20), 16, 19.5, P, 3);
export const BNC_PORT = extrudeXZ(circleRing(11, 13, 2.8, 18), 16, 19, P, 3);

// Right Test Circuit Jig connected via Apricot Coaxial Cable
export const DUT_BOARD = slabOf({ x: 28, y: -12, w: 30, d: 34, r: 3 }, 0, 4.5, P, 3, 0.5);
export const DUT_PAD = cylinder(43, 5, 6.2, 4.5, 3.2, P, 20, 0.4);
export const PROBE_FROM = at([11, 19, 13]);
export const PROBE_TO = at([43, 5, 7.7]);
export const PROBE_VIA: Flat[] = [at([22, 22, 11]), at([34, 16, 12])];

export const OSCILLOSCOPE_LABEL =
  `Isometric bench digital oscilloscope at ${tenth(P.azimuth ?? 50)} degrees azimuth: royal violet enclosure with dual sweeping mustard and apricot waveform traces, mustard rotary encoders, and apricot coaxial probe wired to an ivory test board.`;
