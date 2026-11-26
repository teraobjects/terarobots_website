import {
  cameraOf,
  depthOf,
  iso,
  pathOf,
  roundedPlan,
  sideMatrix,
  type Flat,
  type Plane,
  type Projection,
  type SolidPaths,
} from "../iso/iso-kit";

const SHADES = 4;

export interface XZPlan {
  x0: number;
  z0: number;
  w: number;
  h: number;
  r: number;
}

export function signedArea2D(points: Plane[]) {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[(i + 1) % points.length]!;
    area += ax * by - bx * ay;
  }
  return area / 2;
}

export const orientedFlat = (points: Flat[]): Flat[] =>
  signedArea2D(points) < 0 ? [...points].reverse() : points;

export function convexHullFlat(points: Flat[]): Flat[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (sorted.length < 3) return sorted;
  const cross = (o: Flat, a: Flat, b: Flat) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Flat[] = [];
  for (const pt of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2]!, lower[lower.length - 1]!, pt) <= 0) {
      lower.pop();
    }
    lower.push(pt);
  }
  const upper: Flat[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const pt = sorted[i]!;
    while (upper.length >= 2 && cross(upper[upper.length - 2]!, upper[upper.length - 1]!, pt) <= 0) {
      upper.pop();
    }
    upper.push(pt);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

export function runsOf(flags: boolean[], want: boolean) {
  const count = flags.length;
  const runs: number[][] = [];
  const start = flags.findIndex((flag, idx) => flag !== flags[(idx + count - 1) % count]);
  if (start < 0) return flags[0] === want ? [Array.from({ length: count + 1 }, (_, i) => i % count)] : [];
  let run: number[] | null = null;
  for (let step = 0; step < count; step++) {
    const idx = (start + step) % count;
    if (flags[idx] === want) {
      if (!run) run = [idx];
      run.push((idx + 1) % count);
    } else if (run) {
      runs.push(run);
      run = null;
    }
  }
  if (run) runs.push(run);
  return runs;
}

export const xzRingOf = ({ x0, z0, w, h, r }: XZPlan, steps = 10): Plane[] =>
  roundedPlan({ x: x0, y: z0, w, d: h, r }, steps);

export function extrudeXZ(
  ringXZ: Plane[],
  y0: number,
  y1: number,
  projection: Projection,
  frontShade = 3,
): SolidPaths {
  const cam = cameraOf(projection);
  const count = ringXZ.length;
  const cx = ringXZ.reduce((s, p) => s + p[0], 0) / count;
  const cz = ringXZ.reduce((s, p) => s + p[1], 0) / count;
  const vx = cam.cosA * cam.cosE;
  const vz = cam.sinE;

  const normals: Plane[] = ringXZ.map(([ax, az], i) => {
    const [bx, bz] = ringXZ[(i + 1) % count]!;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz) || 1;
    let nx = dz / len;
    let nz = -dx / len;
    const mx = (ax + bx) / 2;
    const mz = (az + bz) / 2;
    if ((mx - cx) * nx + (mz - cz) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    return [nx, nz];
  });

  const facing = normals.map(([nx, nz]) => nx * vx + nz * vz > 1e-6);
  const front = ringXZ.map(([x, z]) => iso([x, y1, z], projection));
  const back = ringXZ.map(([x, z]) => iso([x, y0, z], projection));

  const outline: string[] = [];
  const crease: string[] = [];
  for (const run of runsOf(facing, false)) outline.push(pathOf(run.map((i) => front[i]!)));
  for (const run of runsOf(facing, true)) {
    crease.push(pathOf(run.map((i) => front[i]!)));
    outline.push(pathOf(run.map((i) => back[i]!)));
  }
  for (let i = 0; i < count; i++) {
    if (facing[(i + count - 1) % count] !== facing[i]) {
      outline.push(pathOf([front[i]!, back[i]!]));
    }
  }

  const topParts: string[] = [];
  const buckets: string[][] = Array.from({ length: SHADES }, () => []);
  buckets[frontShade]!.push(pathOf(orientedFlat(front), true));

  for (let i = 0; i < count; i++) {
    if (!facing[i]) continue;
    const next = (i + 1) % count;
    const quad = pathOf(orientedFlat([front[i]!, front[next]!, back[next]!, back[i]!]), true);
    const [nx, nz] = normals[i]!;
    if (nz > 0.72) {
      topParts.push(quad);
    } else {
      const lit = Math.max(0, Math.min(1, 0.52 + 0.38 * nz - 0.1 * nx));
      const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(lit * SHADES)));
      buckets[shade]!.push(quad);
    }
  }

  return {
    fill: pathOf(convexHullFlat([...front, ...back]), true),
    outline: outline.join(""),
    crease: crease.join(""),
    top: topParts.join(""),
    shades: buckets.map((b) => b.join("")),
    seamless: true,
  };
}

export function extrudeYZ(
  ringYZ: Plane[],
  x0: number,
  x1: number,
  projection: Projection,
  outerFacesCamera: boolean,
): SolidPaths {
  const cam = cameraOf(projection);
  const count = ringYZ.length;
  const cy = ringYZ.reduce((s, p) => s + p[0], 0) / count;
  const cz = ringYZ.reduce((s, p) => s + p[1], 0) / count;
  const vy = cam.sinA * cam.cosE;
  const vz = cam.sinE;

  const normals: Plane[] = ringYZ.map(([ay, az], i) => {
    const [by, bz] = ringYZ[(i + 1) % count]!;
    const dy = by - ay;
    const dz = bz - az;
    const len = Math.hypot(dy, dz) || 1;
    let ny = dz / len;
    let nz = -dy / len;
    const my = (ay + by) / 2;
    const mz = (az + bz) / 2;
    if ((my - cy) * ny + (mz - cz) * nz < 0) {
      ny = -ny;
      nz = -nz;
    }
    return [ny, nz];
  });

  const facing = normals.map(([ny, nz]) => ny * vy + nz * vz > 1e-6);
  const outer = ringYZ.map(([y, z]) => iso([outerFacesCamera ? x1 : x0, y, z], projection));
  const inner = ringYZ.map(([y, z]) => iso([outerFacesCamera ? x0 : x1, y, z], projection));

  const outline: string[] = [];
  const crease: string[] = [];
  if (outerFacesCamera) {
    for (const run of runsOf(facing, false)) outline.push(pathOf(run.map((i) => outer[i]!)));
    for (const run of runsOf(facing, true)) {
      crease.push(pathOf(run.map((i) => outer[i]!)));
      outline.push(pathOf(run.map((i) => inner[i]!)));
    }
  } else {
    for (const run of runsOf(facing, true)) outline.push(pathOf(run.map((i) => outer[i]!)));
    for (const run of runsOf(facing, false)) outline.push(pathOf(run.map((i) => outer[i]!)));
  }
  for (let i = 0; i < count; i++) {
    if (facing[(i + count - 1) % count] !== facing[i]) {
      outline.push(pathOf([outer[i]!, inner[i]!]));
    }
  }

  const topParts: string[] = [];
  const buckets: string[][] = Array.from({ length: SHADES }, () => []);
  if (outerFacesCamera) {
    buckets[2]!.push(pathOf(orientedFlat(outer), true));
  }

  for (let i = 0; i < count; i++) {
    if (!facing[i]) continue;
    const next = (i + 1) % count;
    const quad = pathOf(orientedFlat([outer[i]!, outer[next]!, inner[next]!, inner[i]!]), true);
    const [ny, nz] = normals[i]!;
    if (nz > 0.72) {
      topParts.push(quad);
    } else {
      const lit = Math.max(0, Math.min(1, 0.5 + 0.36 * nz + 0.1 * ny));
      const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(lit * SHADES)));
      buckets[shade]!.push(quad);
    }
  }

  return {
    fill: pathOf(convexHullFlat([...outer, ...inner]), true),
    outline: outline.join(""),
    crease: crease.join(""),
    top: topParts.join(""),
    shades: buckets.map((b) => b.join("")),
    seamless: true,
  };
}

export function seamXZ(ringXZ: Plane[], y: number, projection: Projection) {
  const cam = cameraOf(projection);
  const count = ringXZ.length;
  const cx = ringXZ.reduce((s, p) => s + p[0], 0) / count;
  const cz = ringXZ.reduce((s, p) => s + p[1], 0) / count;
  const vx = cam.cosA * cam.cosE;
  const vz = cam.sinE;

  const facing = ringXZ.map(([ax, az], i) => {
    const [bx, bz] = ringXZ[(i + 1) % count]!;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz) || 1;
    let nx = dz / len;
    let nz = -dx / len;
    const mx = (ax + bx) / 2;
    const mz = (az + bz) / 2;
    if ((mx - cx) * nx + (mz - cz) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    return nx * vx + nz * vz > 1e-6;
  });

  return runsOf(facing, true)
    .map((run) => pathOf(run.map((i) => iso([ringXZ[i]![0], y, ringXZ[i]![1]], projection))))
    .join("");
}

export interface RecessGeometry {
  clipD: string;
  clipTransform: string;
  backTransform: string;
  tops: string;
  shades: string[];
}

export function buildRecess(
  rect: { x0: number; x1: number; z0: number; z1: number; r: number; depth: number },
  y: number,
  projection: Projection,
): RecessGeometry {
  const cam = cameraOf(projection);
  const ring = roundedPlan({ x: rect.x0, y: rect.z0, w: rect.x1 - rect.x0, d: rect.z1 - rect.z0, r: rect.r }, 8);
  const cx = (rect.x0 + rect.x1) / 2;
  const cz = (rect.z0 + rect.z1) / 2;
  const tops: string[] = [];
  const shades: string[][] = [[], [], [], []];

  for (let i = 0; i < ring.length; i++) {
    const [ax, az] = ring[i]!;
    const [bx, bz] = ring[(i + 1) % ring.length]!;
    const len = Math.hypot(bx - ax, bz - az) || 1;
    let nx = (bz - az) / len;
    let nz = -(bx - ax) / len;
    if (nx * (cx - (ax + bx) / 2) + nz * (cz - (az + bz) / 2) < 0) {
      nx = -nx;
      nz = -nz;
    }
    if (nx * cam.cosA * cam.cosE + nz * cam.sinE <= 1e-6) continue;
    const quad = pathOf(
      [iso([ax, y, az], projection), iso([bx, y, bz], projection), iso([bx, y - rect.depth, bz], projection), iso([ax, y - rect.depth, az], projection)],
      true,
    );
    if (nz >= nx * 0.85) {
      tops.push(quad);
    } else {
      const shade = Math.min(3, Math.max(0, Math.floor(((nx * -cam.sinA + 1) / 2) * 4)));
      shades[shade]!.push(quad);
    }
  }

  return {
    clipD: pathOf(ring.map(([x, z]): Plane => [x, -z]), true),
    clipTransform: sideMatrix([0, y], 0, projection, "left"),
    backTransform: sideMatrix([0, y - rect.depth], 0, projection, "left"),
    tops: tops.join(""),
    shades: shades.map((s) => s.join("")),
  };
}

export const byDepth = (points: Plane[], projection: Projection): Plane[] =>
  [...points].sort((a, b) => depthOf([a[0], a[1], 0], projection) - depthOf([b[0], b[1], 0], projection));

export const tenth = (v: number) => Math.round(v * 10) / 10;
