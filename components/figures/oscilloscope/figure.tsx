"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  BNC_PORT,
  DIAL_MID,
  DIAL_TOP,
  DUT_BOARD,
  DUT_PAD,
  FEET,
  HEIGHT,
  INITIAL_WAVES,
  OSCILLOSCOPE_LABEL,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  PROBE_FROM,
  PROBE_TO,
  PROBE_VIA,
  SCOPE_BEZEL_RECESS,
  SCOPE_HANDLE,
  SCOPE_SCREEN_RECESS,
  SCOPE_SOLID,
  SCREEN_BORDER_FRONT,
  WIDTH,
  scopeWavePaths,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 0.9 },
  { x: 2.2, z: 0.4, hold: 1.1 },
  { x: 4.4, z: -0.2, hold: 1.1 },
  { x: 6.28, z: 0, hold: 0.9 },
];

export function OscilloscopeFigure() {
  const ch1Ref = React.useRef<SVGPathElement>(null);
  const ch2Ref = React.useRef<SVGPathElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const waves = scopeWavePaths(x, Math.max(0.55, Math.min(1.25, 0.9 + z * 0.25 + pulse * 0.3)));
    if (ch1Ref.current) ch1Ref.current.setAttribute("d", waves.ch1);
    if (ch2Ref.current) ch2Ref.current.setAttribute("d", waves.ch2);
  }, []);

  const tour = useInteractiveTour({
    maxX: 6.28,
    maxZ: 1,
    stages: STAGES,
    smoothSeconds: 0.2,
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
        aria-label="Interactive digital oscilloscope and logic probe bench. Move pointer or press arrow keys to shift waveform phase and gain."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={OSCILLOSCOPE_LABEL}
          focusable="false"
        >
          <defs>
            <clipPath id="os-bezel-clip">
              <path transform={SCOPE_BEZEL_RECESS.clipTransform} d={SCOPE_BEZEL_RECESS.clipD} />
            </clipPath>
            <clipPath id="os-screen-clip">
              <path transform={SCOPE_SCREEN_RECESS.clipTransform} d={SCOPE_SCREEN_RECESS.clipD} />
            </clipPath>
          </defs>

          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`osf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          <Solid paths={SCOPE_SOLID} tone="hi" crease="faint" className="bk-violet" />
          <g className="bk-violet">
            <Line d={SCOPE_HANDLE} tone="mid" />
          </g>

          <g clipPath="url(#os-bezel-clip)" className="bk-plum">
            <path className="iso-top" d={SCOPE_BEZEL_RECESS.tops} />
            {SCOPE_BEZEL_RECESS.shades.map((d, i) =>
              d ? <path key={`ob-${i}`} className="iso-shade" data-shade={i} d={d} /> : null,
            )}
          </g>

          <g clipPath="url(#os-screen-clip)">
            <g transform={SCOPE_SCREEN_RECESS.backTransform}>
              <path fill="#1b0d2d" d={SCOPE_SCREEN_RECESS.clipD} />
            </g>
            <path
              ref={ch1Ref}
              d={INITIAL_WAVES.ch1}
              fill="none"
              stroke="#efc858"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={ch2Ref}
              d={INITIAL_WAVES.ch2}
              fill="none"
              stroke="#ffbc87"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path d={SCREEN_BORDER_FRONT} fill="none" stroke="#e2cfe4" strokeWidth="0.7" />

          <Solid paths={DIAL_TOP} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={DIAL_MID} tone="hi" crease="faint" className="bk-apricot" />
          <Solid paths={BNC_PORT} tone="hi" crease="faint" className="bk-ivory" />

          <Solid paths={DUT_BOARD} tone="hi" crease="faint" className="bk-ivory" />
          <Solid paths={DUT_PAD} tone="hi" crease="faint" className="bk-mustard" />
          <g className="bk-wire-apricot">
            <Wire from={PROBE_FROM} to={PROBE_TO} via={PROBE_VIA} tone="hi" size={1.15} />
          </g>
        </svg>
      </div>
    </div>
  );
}
