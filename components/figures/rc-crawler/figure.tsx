"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  AXIS_X,
  AXIS_Z,
  CAB_BODY,
  CAB_ROOF,
  CHASSIS_FRAME,
  FEET,
  HEIGHT,
  HUB_FL,
  HUB_FR,
  HUB_RL,
  HUB_RR,
  LIGHT_BAR,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  PYLON_L,
  PYLON_R,
  RAMP_BASE,
  RC_CRAWLER_LABEL,
  ROCK_CREST,
  SPOTLIGHTS,
  TIRE_FL,
  TIRE_FR,
  TIRE_RL,
  TIRE_RR,
  WIDTH,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 0.9 },
  { x: -3.2, z: 1.6, hold: 1.1 },
  { x: 3.2, z: 0.2, hold: 1.1 },
  { x: 0, z: 0.8, hold: 1.0 },
];

export function RcCrawlerArenaFigure() {
  const buggyRef = React.useRef<SVGGElement>(null);
  const lightsRef = React.useRef<SVGGElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const bounce = Math.max(0, z + pulse * 2.4);
    const dx = x * AXIS_X[0] + bounce * AXIS_Z[0];
    const dy = x * AXIS_X[1] + bounce * AXIS_Z[1];
    if (buggyRef.current) {
      buggyRef.current.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    }
    if (lightsRef.current) {
      lightsRef.current.setAttribute("opacity", (0.55 + Math.min(0.45, Math.abs(x) * 0.1 + pulse * 0.45)).toFixed(2));
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 4,
    maxZ: 2.5,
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
        aria-label="Interactive 1:12 scale 4x4 RC rock crawler obstacle course. Move pointer or press arrow keys to drive across bridge crest and pulse roof lights."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={RC_CRAWLER_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`rcf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          <Solid paths={PYLON_L} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={RAMP_BASE} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={ROCK_CREST} tone="hi" crease="faint" className="bk-apricot" />

          <g ref={buggyRef}>
            <Solid paths={TIRE_RL} tone="hi" crease="faint" className="bk-ink" />
            <Solid paths={HUB_RL} tone="hi" crease="none" className="bk-mustard" />
            <Solid paths={TIRE_RR} tone="hi" crease="faint" className="bk-ink" />
            <Solid paths={HUB_RR} tone="hi" crease="none" className="bk-mustard" />

            <Solid paths={CHASSIS_FRAME} tone="hi" crease="faint" className="bk-plum" />
            <Solid paths={CAB_BODY} tone="hi" crease="faint" className="bk-violet" />
            <Solid paths={CAB_ROOF} tone="hi" crease="faint" className="bk-ivory" />
            <Solid paths={LIGHT_BAR} tone="hi" crease="none" className="bk-mustard" />
            <g ref={lightsRef}>
              {SPOTLIGHTS.map(([lx, ly], i) => (
                <circle key={`sp-${i}`} cx={lx} cy={ly} r={1.5} fill="#ffe189" />
              ))}
            </g>

            <Solid paths={TIRE_FL} tone="hi" crease="faint" className="bk-ink" />
            <Solid paths={HUB_FL} tone="hi" crease="faint" className="bk-mustard" />
            <Solid paths={TIRE_FR} tone="hi" crease="faint" className="bk-ink" />
            <Solid paths={HUB_FR} tone="hi" crease="faint" className="bk-mustard" />
          </g>

          <Solid paths={PYLON_R} tone="hi" crease="faint" className="bk-mustard" />
        </svg>
      </div>
    </div>
  );
}
