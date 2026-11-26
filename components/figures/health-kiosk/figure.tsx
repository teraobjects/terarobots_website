"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  BASE_HALO,
  BASE_RIM,
  BASE_SOLID,
  BEZEL_RECESS,
  BROW_LENS_L,
  BROW_LENS_R,
  CABINET,
  CUFF_BORE,
  CUFF_BRACKET,
  CUFF_CYLINDER,
  DISPENSER_SLOT,
  HEALTH_KIOSK_LABEL,
  HEIGHT,
  INITIAL_ECG,
  SCREEN_BORDER_FRONT,
  SCREEN_RECESS,
  TOP_SENSOR_BROW,
  TOWER_BACK,
  WIDTH,
  ecgWavePath,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 0.9 },
  { x: 0.4, z: 0.25, hold: 1.0 },
  { x: 0.85, z: 0.35, hold: 1.0 },
];

export function HealthKioskFigure() {
  const ecgRef = React.useRef<SVGPathElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    if (ecgRef.current) {
      ecgRef.current.setAttribute(
        "d",
        ecgWavePath(Math.abs(x), Math.max(0.65, Math.min(1.4, 0.95 + z * 0.2 + pulse * 0.4))),
      );
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 1,
    maxZ: 1,
    stages: STAGES,
    smoothSeconds: 0.16,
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
        aria-label="Interactive digital health kiosk displaying live ECG pulse readout. Move pointer or press Space to pulse diagnostic scan."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={HEALTH_KIOSK_LABEL}
          focusable="false"
        >
          <defs>
            <clipPath id="hk-bezel-clip">
              <path transform={BEZEL_RECESS.clipTransform} d={BEZEL_RECESS.clipD} />
            </clipPath>
            <clipPath id="hk-screen-clip">
              <path transform={SCREEN_RECESS.clipTransform} d={SCREEN_RECESS.clipD} />
            </clipPath>
          </defs>

          <path className="iso-halo" d={BASE_HALO} />
          <g className="bk-plum">
            <Solid paths={BASE_SOLID} tone="hi" crease="mid" />
            <Line d={BASE_RIM} tone="mid" />
          </g>

          <Solid paths={CABINET} tone="hi" crease="faint" className="bk-ivory" />
          <Solid paths={DISPENSER_SLOT} tone="hi" crease="none" className="bk-mustard" />
          <Solid paths={TOWER_BACK} tone="hi" crease="faint" className="bk-violet" />

          <g clipPath="url(#hk-bezel-clip)" className="bk-plum">
            <path className="iso-top" d={BEZEL_RECESS.tops} />
            {BEZEL_RECESS.shades.map((d, i) =>
              d ? <path key={`hb-${i}`} className="iso-shade" data-shade={i} d={d} /> : null,
            )}
          </g>

          <g clipPath="url(#hk-screen-clip)">
            <g transform={SCREEN_RECESS.backTransform}>
              <path fill="#1b0d2d" d={SCREEN_RECESS.clipD} />
            </g>
            <path
              ref={ecgRef}
              d={INITIAL_ECG}
              fill="none"
              stroke="#efc858"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path d={SCREEN_BORDER_FRONT} fill="none" stroke="#fff3dc" strokeWidth="0.7" />

          <Solid paths={BROW_LENS_L} tone="hi" crease="none" className="bk-mustard" />
          <Solid paths={BROW_LENS_R} tone="hi" crease="none" className="bk-mustard" />
          <Solid paths={TOP_SENSOR_BROW} tone="hi" crease="faint" className="bk-ivory" />

          <Solid paths={CUFF_BRACKET} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={CUFF_CYLINDER} tone="hi" crease="faint" className="bk-apricot" />
          <g className="bk-apricot">
            <Line d={CUFF_BORE} tone="hi" />
          </g>
        </svg>
      </div>
    </div>
  );
}
