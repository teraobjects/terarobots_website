"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  AXIS_Z,
  CORD_FROM,
  CORD_TO,
  CORD_VIA,
  FEET,
  HEIGHT,
  HOLDER_BASE,
  INITIAL_METER,
  IRON_HANDLE,
  IRON_HOT_TIP,
  IRON_TIP_SHAFT,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  REEL_CORE,
  REEL_SPOOL,
  REEL_STAND,
  SOLDER_STATION_LABEL,
  SPONGE_CUP,
  SPONGE_MESH,
  SPRING_SLEEVE,
  TRAY_POCKET,
  UNIT_KNOB,
  UNIT_PORT,
  UNIT_RECESS,
  UNIT_SOLID,
  WIDTH,
  meterBarPath,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 1.0 },
  { x: 0.4, z: 4.0, hold: 1.3 },
  { x: 0.85, z: 1.2, hold: 1.1 },
  { x: 0.25, z: 0, hold: 1.0 },
];

export function SolderingStationFigure() {
  const ironRef = React.useRef<SVGGElement>(null);
  const meterRef = React.useRef<SVGPathElement>(null);
  const tipRef = React.useRef<SVGCircleElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const lift = Math.max(0, z + pulse * 4.2);
    if (ironRef.current) {
      ironRef.current.setAttribute(
        "transform",
        `translate(${(lift * AXIS_Z[0]).toFixed(2)} ${(lift * AXIS_Z[1]).toFixed(2)})`,
      );
    }
    const heat = Math.max(0.25, Math.min(1, 0.45 + Math.abs(x) * 0.4 + pulse * 0.45));
    if (meterRef.current) {
      meterRef.current.setAttribute("d", meterBarPath(heat));
    }
    if (tipRef.current) {
      tipRef.current.setAttribute("r", (1.6 + heat * 1.4).toFixed(2));
      tipRef.current.setAttribute("opacity", (0.5 + heat * 0.5).toFixed(2));
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 1,
    maxZ: 5,
    stages: STAGES,
    onFrame,
  });

  return (
    <div className="iso bk-figure">
      <div
        ref={tour.stageRef}
        className="iso-stage re-stage"
        data-inview={tour.inView ? "" : undefined}
        tabIndex={0}
        role="group"
        aria-label="Interactive ESD soldering rework station. Move pointer or press arrow keys to adjust target heat and lift soldering wand."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={SOLDER_STATION_LABEL}
          focusable="false"
        >
          <defs>
            <clipPath id="ss-bezel-clip">
              <path transform={UNIT_RECESS.clipTransform} d={UNIT_RECESS.clipD} />
            </clipPath>
          </defs>

          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`ssf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={TRAY_POCKET} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          <Solid paths={UNIT_SOLID} tone="hi" crease="faint" className="bk-violet" />
          <g clipPath="url(#ss-bezel-clip)" className="bk-plum">
            <path className="iso-top" d={UNIT_RECESS.tops} />
            {UNIT_RECESS.shades.map((d, i) =>
              d ? <path key={`sb-${i}`} className="iso-shade" data-shade={i} d={d} /> : null,
            )}
            <g transform={UNIT_RECESS.backTransform}>
              <path fill="#1b0d2d" d={UNIT_RECESS.clipD} />
            </g>
            <path ref={meterRef} d={INITIAL_METER} fill="#efc858" />
          </g>
          <path d={UNIT_RECESS.clipD} transform={UNIT_RECESS.clipTransform} fill="none" stroke="#fff3dc" strokeWidth="0.65" />

          <Solid paths={UNIT_KNOB} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={UNIT_PORT} tone="hi" crease="faint" className="bk-ink" />

          <Solid paths={REEL_STAND} tone="hi" crease="none" className="bk-plum" />
          <Solid paths={REEL_SPOOL} tone="hi" crease="faint" className="bk-mustard" />
          <g className="bk-mustard">
            <Line d={REEL_CORE} tone="hi" />
          </g>

          <Solid paths={SPONGE_CUP} tone="hi" crease="faint" className="bk-mustard" />
          <g className="bk-mustard">
            <Line d={SPONGE_MESH} tone="hi" />
          </g>

          <Solid paths={HOLDER_BASE} tone="hi" crease="faint" className="bk-ink" />
          <Solid paths={SPRING_SLEEVE} tone="hi" crease="faint" className="bk-plum" />

          <g className="bk-wire-apricot">
            <Wire from={CORD_FROM} to={CORD_TO} via={CORD_VIA} tone="hi" size={1.1} />
          </g>

          <g ref={ironRef}>
            <Solid paths={IRON_HANDLE} tone="hi" crease="faint" className="bk-apricot" />
            <Solid paths={IRON_TIP_SHAFT} tone="hi" crease="none" className="bk-ivory" />
            <circle ref={tipRef} cx={IRON_HOT_TIP[0]} cy={IRON_HOT_TIP[1]} r={2.2} fill="#ffe189" opacity={0.85} />
          </g>
        </svg>
      </div>
    </div>
  );
}
