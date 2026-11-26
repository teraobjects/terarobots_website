"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  AXIS_X,
  AXIS_Z,
  BED_GRID_FRAME,
  BED_GRID_LINES,
  BED_SOLID,
  BED_WHEELS,
  CARRIAGE_BODY,
  EXTRUDER_MOTOR,
  FAN_DUCT,
  FAN_RING,
  FEET,
  HEATER_BLOCK,
  HEIGHT,
  LEFT_COL,
  NOZZLE_CONE,
  NOZZLE_GLOW_AT,
  NOZZLE_TIP,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  PRINT_BASE,
  PRINT_BORE,
  PRINT_HEAD_LABEL,
  PRINT_MID,
  PRINT_TOP,
  PULLEY_L,
  PULLEY_R,
  RIGHT_COL,
  SPOOL_SIDE,
  TOP_BEAM,
  TUBE_FROM,
  TUBE_TO,
  TUBE_VIA,
  WIDTH,
  X_RAIL,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 1.0 },
  { x: -18, z: 2, hold: 1.4 },
  { x: 18, z: -2, hold: 1.4 },
  { x: 0, z: 0, hold: 1.4 },
];

export function PrintHeadFigure() {
  const carriageRef = React.useRef<SVGGElement>(null);
  const glowRef = React.useRef<SVGCircleElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const dx = x * AXIS_X[0] + z * AXIS_Z[0];
    const dy = x * AXIS_X[1] + z * AXIS_Z[1];
    if (carriageRef.current) {
      carriageRef.current.setAttribute(
        "transform",
        `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`,
      );
    }
    if (glowRef.current) {
      glowRef.current.setAttribute("r", (1.6 + pulse * 2.2).toFixed(2));
      glowRef.current.setAttribute("opacity", (0.55 + pulse * 0.45).toFixed(2));
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 20,
    maxZ: 4,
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
        aria-label="Interactive FDM 3D printer extruder and heated bed. Move pointer or press arrow keys to glide carriage, Space to purge nozzle."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={PRINT_HEAD_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`pf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          {BED_WHEELS.map((wheel, i) => (
            <Solid key={`bw-${i}`} paths={wheel} tone="hi" crease="faint" className="bk-mustard" />
          ))}
          <Solid paths={BED_SOLID} tone="hi" crease="mid" className="bk-apricot" />
          <g className="bk-apricot">
            <Line d={BED_GRID_FRAME} tone="hi" />
            <Line d={BED_GRID_LINES} tone="mid" />
          </g>

          <Solid paths={PRINT_BASE} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={PRINT_MID} tone="hi" crease="faint" className="bk-ivory" />
          <Solid paths={PRINT_TOP} tone="hi" crease="faint" className="bk-violet" />
          <g className="bk-violet">
            <Line d={PRINT_BORE} tone="hi" />
          </g>

          <Solid paths={SPOOL_SIDE} tone="hi" crease="faint" className="bk-apricot" />
          <Solid paths={LEFT_COL} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={RIGHT_COL} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={TOP_BEAM} tone="hi" crease="faint" className="bk-plum" />
          <Solid paths={PULLEY_L} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={PULLEY_R} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={X_RAIL} tone="hi" crease="faint" className="bk-mustard" />

          <g ref={carriageRef}>
            <Solid paths={CARRIAGE_BODY} tone="hi" crease="faint" className="bk-violet" />
            <Solid paths={EXTRUDER_MOTOR} tone="hi" crease="faint" className="bk-plum" />
            <Solid paths={FAN_DUCT} tone="hi" crease="faint" className="bk-ivory" />
            <g className="bk-ivory">
              <Line d={FAN_RING} tone="mid" />
            </g>
            <Solid paths={HEATER_BLOCK} tone="hi" crease="faint" className="bk-apricot" />
            <Solid paths={NOZZLE_CONE} tone="hi" crease="faint" className="bk-mustard" />
            <Solid paths={NOZZLE_TIP} tone="hi" crease="none" className="bk-mustard" />
            <circle
              ref={glowRef}
              cx={NOZZLE_GLOW_AT[0]}
              cy={NOZZLE_GLOW_AT[1]}
              r={1.6}
              fill="#efc858"
              opacity={0.75}
            />
          </g>

          <g className="bk-wire-apricot">
            <Wire from={TUBE_FROM} to={TUBE_TO} via={TUBE_VIA} tone="hi" size={1.1} />
          </g>
        </svg>
      </div>
    </div>
  );
}
