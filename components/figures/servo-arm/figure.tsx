"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  ARM_CABLE_FROM,
  ARM_CABLE_TO,
  ARM_CABLE_VIA,
  AXIS_X,
  AXIS_Z,
  FEET,
  GRIPPER_RAIL,
  HEIGHT,
  JAW_LEFT,
  JAW_RIGHT,
  PAYLOAD_CUBE,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  SERVO_ARM_LABEL,
  SHOULDER_CAP,
  SHOULDER_POST,
  SHOULDER_SERVO,
  TARGET_CROSS,
  TARGET_SOLID,
  UPPER_BOOM,
  WAIST_COLLAR,
  WAIST_FLANGE,
  WAIST_KNURL,
  WIDTH,
  WRIST_CAP,
  WRIST_COLLAR,
  WRIST_FLANGE,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 1.0 },
  { x: -1.8, z: -2.2, hold: 1.2 },
  { x: 1.8, z: 0, hold: 1.2 },
  { x: 0, z: -2.6, hold: 1.3 },
];

export function ServoArmFigure() {
  const wristRef = React.useRef<SVGGElement>(null);
  const jawLRef = React.useRef<SVGGElement>(null);
  const jawRRef = React.useRef<SVGGElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const dip = Math.max(-4.5, Math.min(1.5, z - pulse * 3.2));
    const dx = dip * AXIS_Z[0];
    const dy = dip * AXIS_Z[1];
    if (wristRef.current) {
      wristRef.current.setAttribute(
        "transform",
        `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`,
      );
    }

    const pinch = Math.max(-2.2, Math.min(2.6, x * 0.9 - pulse * 2.2));
    if (jawLRef.current) {
      jawLRef.current.setAttribute(
        "transform",
        `translate(${(-pinch * AXIS_X[0]).toFixed(2)} ${(-pinch * AXIS_X[1]).toFixed(2)})`,
      );
    }
    if (jawRRef.current) {
      jawRRef.current.setAttribute(
        "transform",
        `translate(${(pinch * AXIS_X[0]).toFixed(2)} ${(pinch * AXIS_X[1]).toFixed(2)})`,
      );
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 2.4,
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
        aria-label="Interactive 4-axis robotic manipulator arm and gripper. Move pointer or press arrow keys to articulate wrist and pinch gripper."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={SERVO_ARM_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`saf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          <Solid paths={TARGET_SOLID} tone="hi" crease="mid" className="bk-ink" />
          <g className="bk-mustard">
            <Line d={TARGET_CROSS} tone="hi" />
          </g>
          <Solid paths={PAYLOAD_CUBE} tone="hi" crease="faint" className="bk-apricot" />

          <Solid paths={WAIST_FLANGE} tone="hi" crease="faint" className="bk-violet" />
          <Solid
            paths={WAIST_COLLAR}
            tone="hi"
            crease="faint"
            className="bk-mustard"
            inner={<Line d={WAIST_KNURL} tone="mid" />}
          />
          <Solid paths={SHOULDER_SERVO} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={SHOULDER_POST} tone="hi" crease="faint" className="bk-ivory" />

          <g className="bk-wire-apricot">
            <Wire from={ARM_CABLE_FROM} to={ARM_CABLE_TO} via={ARM_CABLE_VIA} tone="hi" size={1.1} />
          </g>

          <g ref={wristRef}>
            <g ref={jawLRef}>
              <Solid paths={JAW_LEFT} tone="hi" crease="faint" className="bk-apricot" />
            </g>
            <g ref={jawRRef}>
              <Solid paths={JAW_RIGHT} tone="hi" crease="faint" className="bk-apricot" />
            </g>
            <Solid paths={GRIPPER_RAIL} tone="hi" crease="faint" className="bk-plum" />
            <Solid paths={WRIST_FLANGE} tone="hi" crease="faint" className="bk-mustard" />
            <Solid paths={WRIST_COLLAR} tone="hi" crease="faint" className="bk-violet" />
          </g>

          <Solid paths={UPPER_BOOM} tone="hi" crease="faint" className="bk-ivory" />
          <Solid paths={SHOULDER_CAP} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={WRIST_CAP} tone="hi" crease="faint" className="bk-mustard" />
        </svg>
      </div>
    </div>
  );
}
