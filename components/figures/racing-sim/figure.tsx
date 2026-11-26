"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  AXIS_Z,
  BRAKE_ARM,
  BRAKE_PAD,
  FEET,
  HEIGHT,
  INITIAL_WHEEL,
  PEDAL_BOX,
  PEDAL_GROOVE_L,
  PEDAL_GROOVE_R,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  RACING_SIM_LABEL,
  RPM_DOTS,
  SERVO_BODY,
  SERVO_HOUSING_CAP,
  SHAFT_COLLAR,
  STAND_BASE,
  STAND_RISER,
  THROTTLE_ARM,
  THROTTLE_PAD,
  WHEEL_HUB_SOLID,
  WHEEL_RIM_SOLID,
  WIDTH,
  wheelSpokesSvg,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0.6, hold: 1.0 },
  { x: -0.75, z: 0.85, hold: 1.2 },
  { x: 0.75, z: -0.65, hold: 1.2 },
  { x: 0, z: 0.2, hold: 1.1 },
];

export function RacingSimFigure() {
  const spokesRef = React.useRef<SVGPathElement>(null);
  const markerRef = React.useRef<SVGCircleElement>(null);
  const throttleRef = React.useRef<SVGGElement>(null);
  const brakeRef = React.useRef<SVGGElement>(null);
  const rpmRefs = React.useRef<(SVGCircleElement | null)[]>([]);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const wheelState = wheelSpokesSvg(x * 0.78);
    if (spokesRef.current) spokesRef.current.setAttribute("d", wheelState.spokesD);
    if (markerRef.current) {
      markerRef.current.setAttribute("cx", wheelState.markerAt[0].toFixed(1));
      markerRef.current.setAttribute("cy", wheelState.markerAt[1].toFixed(1));
    }

    const throttleDepress = Math.max(0, Math.min(1, 0.4 + z * 0.5 + pulse * 0.4)) * -3.8;
    const brakeDepress = Math.max(0, Math.min(1, -z * 0.7)) * -3.6;

    if (throttleRef.current) {
      throttleRef.current.setAttribute(
        "transform",
        `translate(${(throttleDepress * AXIS_Z[0]).toFixed(2)} ${(throttleDepress * AXIS_Z[1]).toFixed(2)})`,
      );
    }
    if (brakeRef.current) {
      brakeRef.current.setAttribute(
        "transform",
        `translate(${(brakeDepress * AXIS_Z[0]).toFixed(2)} ${(brakeDepress * AXIS_Z[1]).toFixed(2)})`,
      );
    }

    const activeLeds = Math.round(Math.max(1, Math.min(5, 2.5 + z * 2.5 + pulse * 2)));
    rpmRefs.current.forEach((dot, idx) => {
      if (!dot) return;
      dot.setAttribute("opacity", idx < activeLeds ? "1" : "0.24");
    });
  }, []);

  const tour = useInteractiveTour({
    maxX: 1,
    maxZ: 1,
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
        aria-label="Interactive racing simulator wheel base and dual pedals. Move pointer or press arrow keys to steer and pump pedals."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={RACING_SIM_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`rsf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          <Solid paths={STAND_BASE} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={STAND_RISER} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={SERVO_BODY} tone="hi" crease="faint" className="bk-ink" />
          <Solid paths={SERVO_HOUSING_CAP} tone="hi" crease="none" className="bk-ink" />

          {RPM_DOTS.map(([rx, ry], i) => (
            <circle
              key={`rpm-${i}`}
              ref={(el) => {
                rpmRefs.current[i] = el;
              }}
              cx={rx}
              cy={ry}
              r={1.6}
              fill={i >= 3 ? "#ffbc87" : "#efc858"}
              opacity={i < 3 ? 1 : 0.24}
            />
          ))}

          <Solid paths={SHAFT_COLLAR} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={WHEEL_RIM_SOLID} tone="hi" crease="faint" className="bk-mustard" />
          <g className="bk-mustard">
            <path d={INITIAL_WHEEL.rimInnerD} fill="#241238" stroke="#efc858" strokeWidth="0.7" />
            <path
              ref={spokesRef}
              d={INITIAL_WHEEL.spokesD}
              fill="none"
              stroke="#efc858"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle
              ref={markerRef}
              cx={INITIAL_WHEEL.markerAt[0]}
              cy={INITIAL_WHEEL.markerAt[1]}
              r={2.2}
              fill="#ffbc87"
            />
          </g>
          <Solid paths={WHEEL_HUB_SOLID} tone="hi" crease="faint" className="bk-violet" />

          <Solid paths={PEDAL_BOX} tone="hi" crease="faint" className="bk-plum" />
          <Solid paths={BRAKE_ARM} tone="hi" crease="none" className="bk-ink" />
          <Solid paths={THROTTLE_ARM} tone="hi" crease="none" className="bk-ink" />

          <g ref={brakeRef}>
            <Solid paths={BRAKE_PAD} tone="hi" crease="faint" className="bk-mustard" />
            <g className="bk-mustard">
              <Line d={PEDAL_GROOVE_L} tone="hi" />
            </g>
          </g>
          <g ref={throttleRef}>
            <Solid paths={THROTTLE_PAD} tone="hi" crease="faint" className="bk-apricot" />
            <g className="bk-apricot">
              <Line d={PEDAL_GROOVE_R} tone="hi" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
