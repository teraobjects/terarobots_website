import {
  boxCorners,
  corners,
  cylinder,
  dotGrid,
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
import { byDepth, tenth } from "../iso-extra";

export const WIDTH = 400;
export const HEIGHT = 262;

const PLATE: Plan = { x: -66, y: -44, w: 132, d: 88, r: 8 };
const PLATE_H = 4;
const FOOT_H = 3.5;

const PCB: Plan = { x: -56, y: -32, w: 54, d: 64, r: 4 };
const PCB_Z = 3;
const PCB_H = 3;
const PCB_TOP = PCB_Z + PCB_H;

const BB: Plan = { x: 6, y: -32, w: 50, d: 64, r: 3 };
const BB_Z = 1.5;
const BB_H = 5;
const BB_TOP = BB_Z + BB_H;

export const P = fitProjection(
  [
    ...boxCorners(PLATE, -(PLATE_H + FOOT_H), 0),
    ...boxCorners({ x: -64, y: -36, w: 124, d: 74, r: 0 }, 0, 26),
  ],
  WIDTH,
  HEIGHT,
  { pad: 12, headroom: 4, azimuth: 50, elevation: 30 },
);

export const at = (p: Point3): Flat => iso(p, P);

export const PLATE_HALO = haloOf(PLATE, -(PLATE_H + FOOT_H), PLATE_H, P);
export const FEET = byDepth(corners(PLATE, 12), P).map(([x, y]) => ({
  pad: cylinder(x, y, 5.2, -(PLATE_H + FOOT_H), 1.4, P, 22),
  spacer: cylinder(x, y, 4.0, -(PLATE_H + FOOT_H) + 1.4, FOOT_H - 1.4, P, 22),
}));

export const PLATE_SOLID = slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.2);
export const PLATE_GROOVE = planOutline(insetPlan(PLATE, 4.5), 0, P, 8);
const PLATE_SCREWS = corners(PLATE, 9.5);
export const PLATE_SCREW_RINGS = PLATE_SCREWS.map(([x, y]) => ring(x, y, 2.0, 0, P, 14)).join("");
export const PLATE_SCREW_DOTS = PLATE_SCREWS.map(([x, y]) => at([x, y, 0]));

// Left PCB on 4 Mustard Standoffs
export const PCB_STANDOFFS = byDepth(corners(PCB, 6), P).map(([x, y]) =>
  cylinder(x, y, 2.4, 0, PCB_Z, P, 16),
);
export const PCB_SOLID = slabOf(PCB, PCB_Z, PCB_H, P, 4, 0.5);
export const PCB_TRACE_BOX = planOutline(insetPlan(PCB, 4), PCB_TOP, P, 4);

export const USB_PORT = slabOf({ x: PCB.x - 4, y: -7, w: 12, d: 14, r: 1.5 }, PCB_TOP, 5.2, P, 3, 0.4);
export const MCU_CHIP = slabOf({ x: -38, y: -11, w: 20, d: 20, r: 1.8 }, PCB_TOP, 2.4, P, 3, 0.4);
export const MCU_DOT = [at([-34, -7, PCB_TOP + 2.4])];

export const HEADER_TOP = slabOf({ x: -48, y: -28, w: 40, d: 5, r: 1 }, PCB_TOP, 3.2, P, 2);
export const HEADER_BOT = slabOf({ x: -48, y: 23, w: 40, d: 5, r: 1 }, PCB_TOP, 3.2, P, 2);
export const HEADER_TOP_PINS = dotGrid(-46, -25.5, 8, 1, 5.1, PCB_TOP + 3.2, P);
export const HEADER_BOT_PINS = dotGrid(-46, 25.5, 8, 1, 5.1, PCB_TOP + 3.2, P);

export const RESET_BTN_BASE = slabOf({ x: -16, y: -16, w: 8, d: 8, r: 1.2 }, PCB_TOP, 1.8, P, 2);
export const RESET_BTN_CAP = cylinder(-12, -12, 2.5, PCB_TOP + 1.8, 2.0, P, 16);

// Right Breadboard & Sensors
export const BB_SOLID = slabOf(BB, BB_Z, BB_H, P, 3, 0.6);
export const BB_BUS_L = planOutline({ x: BB.x + 3.5, y: BB.y + 4, w: 4.5, d: BB.d - 8, r: 1 }, BB_TOP, P, 2);
export const BB_BUS_R = planOutline({ x: BB.x + BB.w - 8, y: BB.y + 4, w: 4.5, d: BB.d - 8, r: 1 }, BB_TOP, P, 2);
export const BB_HOLES_A = dotGrid(BB.x + 12, BB.y + 6, 4, 9, 4.6, BB_TOP, P);
export const BB_HOLES_B = dotGrid(BB.x + 31, BB.y + 6, 3, 9, 4.6, BB_TOP, P);

// Potentiometer Dial on Breadboard
export const POT_BASE = slabOf({ x: 23, y: -25, w: 16, d: 16, r: 2.5 }, BB_TOP, 3.5, P, 3);
export const POT_KNOB_CENTER = at([31, -17, BB_TOP + 9.5]);
export const POT_KNOB = cylinder(31, -17, 5.6, BB_TOP + 3.5, 6.0, P, 24, 0.5);
export const POT_KNURL = knurl(31, -17, 5.6, BB_TOP + 3.5, BB_TOP + 9.5, 20, P, 0);

// Animated Channel LED Towers along Breadboard (4 nodes)
export const LED_BASES = [0, 1, 2, 3].map((i) => ({
  cx: 17 + i * 9.5,
  cy: 16,
  solid: slabOf({ x: 17 + i * 9.5 - 3, y: 12.5, w: 6, d: 7, r: 1 }, BB_TOP, 4.2, P, 2),
  capPos: at([17 + i * 9.5, 16, BB_TOP + 5.2]),
  colorClass: i % 2 === 0 ? "bk-mustard" : "bk-apricot",
  glowFill: i % 2 === 0 ? "#efc858" : "#ffbc87",
}));

// Apricot & Mustard Jumper Wires bridging PCB Header -> Breadboard
export const WIRES = [
  {
    from: at([-25.6, -25.5, PCB_TOP + 3.2]),
    to: at([12, -22, BB_TOP]),
    via: [at([-14, -29, 19]), at([0, -28, 17])],
    cls: "bk-wire-apricot",
  },
  {
    from: at([-15.4, 25.5, PCB_TOP + 3.2]),
    to: at([17, 12.5, BB_TOP + 4.2]),
    via: [at([-4, 29, 18]), at([8, 24, 17])],
    cls: "bk-wire-mustard",
  },
  {
    from: at([-25.6, 25.5, PCB_TOP + 3.2]),
    to: at([26.5, 12.5, BB_TOP + 4.2]),
    via: [at([-10, 34, 20]), at([12, 30, 19])],
    cls: "bk-wire-apricot",
  },
];

export const DEV_BOARD_LABEL =
  `Isometric embedded development workbench at ${tenth(P.azimuth ?? 50)} degrees azimuth: plum deck holding a royal violet microcontroller PCB with mustard USB-C port wired across to an ivory breadboard with pulsing telemetry LEDs and rotary dial.`;

export const DIAL_LINE_END = (angle: number): [Flat, Flat] => {
  const c = at([31, -17, BB_TOP + 9.5]);
  const e = at([31 + 4.2 * Math.cos(angle), -17 + 4.2 * Math.sin(angle), BB_TOP + 9.5]);
  return [c, e];
};
export const DIAL_RIM_RADIUS = 4.2;
export const lineOf = (a: Point3, b: Point3) => lineOnTop([a[0], a[1]], [b[0], b[1]], a[2], P);
export const BB_DIAL_RING = ring(31, -17, 4.6, BB_TOP + 9.5, P, 24);
export const MCU_LABEL = "MCU";
