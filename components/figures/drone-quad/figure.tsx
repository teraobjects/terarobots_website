"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  ARM_STRUTS,
  BATTERY_PACK,
  BODY_CORE,
  DRONE_QUAD_LABEL,
  GIMBAL_POD,
  HEIGHT,
  INITIAL_BLADES,
  MOTOR_PODS,
  PAD_DISK,
  PAD_HALO,
  PAD_H_BOX,
  PAD_H_CROSS,
  PAD_RING,
  PAD_TICKS,
  ROTOR_SHROUDS,
  SKID_L,
  SKID_R,
  STRUT_L,
  STRUT_R,
  WIDTH,
  rotorBladesPath,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 0.7 },
  { x: 3.14, z: 1.5, hold: 0.7 },
  { x: 6.28, z: 0, hold: 0.7 },
];

export function DroneQuadFigure() {
  const bladesRef = React.useRef<SVGPathElement>(null);
  const craftRef = React.useRef<SVGGElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    if (bladesRef.current) {
      bladesRef.current.setAttribute("d", rotorBladesPath(x * 1.6 + pulse * 2.4));
    }
    if (craftRef.current) {
      const hoverY = -(z * 1.4 + pulse * 3.5);
      craftRef.current.setAttribute("transform", `translate(0 ${hoverY.toFixed(2)})`);
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 6.28,
    maxZ: 2.5,
    stages: STAGES,
    smoothSeconds: 0.18,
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
        aria-label="Interactive quadcopter drone hover rig. Move pointer or press arrow keys to spin rotors and adjust hover lift."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={DRONE_QUAD_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PAD_HALO} />
          <g className="bk-plum">
            <Solid paths={PAD_DISK} tone="hi" crease="mid" />
            <Line d={PAD_RING} tone="mid" />
          </g>
          <g className="bk-mustard">
            <Line d={PAD_TICKS.minor} tone="mid" />
            <Line d={PAD_TICKS.major} tone="hi" />
            <Line d={PAD_H_BOX} tone="hi" />
            <Line d={PAD_H_CROSS} tone="hi" />
          </g>

          <g ref={craftRef}>
            <Solid paths={SKID_L} tone="hi" crease="faint" className="bk-ivory" />
            <Solid paths={STRUT_L} tone="hi" crease="none" className="bk-ink" />
            <Solid paths={SKID_R} tone="hi" crease="faint" className="bk-ivory" />
            <Solid paths={STRUT_R} tone="hi" crease="none" className="bk-ink" />

            {ARM_STRUTS.slice(0, 2).map((arm, i) => (
              <g key={`arm-b-${i}`}>
                <path d={arm.side} fill="#4e2a99" stroke="#e2cfe4" strokeWidth="0.7" />
                <path d={arm.top} fill="#714ac9" stroke="#fff3dc" strokeWidth="0.7" />
              </g>
            ))}

            <Solid paths={MOTOR_PODS[0]!} tone="hi" crease="faint" className="bk-mustard" />
            <Solid paths={MOTOR_PODS[1]!} tone="hi" crease="faint" className="bk-mustard" />

            <Solid paths={GIMBAL_POD} tone="hi" crease="faint" className="bk-apricot" />
            <Solid paths={BODY_CORE} tone="hi" crease="faint" className="bk-ivory" />
            <Solid paths={BATTERY_PACK} tone="hi" crease="faint" className="bk-violet" />

            {ARM_STRUTS.slice(2).map((arm, i) => (
              <g key={`arm-f-${i}`}>
                <path d={arm.side} fill="#4e2a99" stroke="#e2cfe4" strokeWidth="0.7" />
                <path d={arm.top} fill="#714ac9" stroke="#fff3dc" strokeWidth="0.7" />
              </g>
            ))}

            <Solid paths={MOTOR_PODS[2]!} tone="hi" crease="faint" className="bk-mustard" />
            <Solid paths={MOTOR_PODS[3]!} tone="hi" crease="faint" className="bk-mustard" />

            <g opacity={0.45}>
              {ROTOR_SHROUDS.map((d, i) => (
                <path key={`sh-${i}`} d={d} fill="rgba(239, 200, 88, 0.14)" stroke="#efc858" strokeWidth="0.8" />
              ))}
            </g>
            <path ref={bladesRef} d={INITIAL_BLADES} fill="#ffbc87" stroke="#2b133d" strokeWidth="0.6" />
          </g>
        </svg>
      </div>
    </div>
  );
}
