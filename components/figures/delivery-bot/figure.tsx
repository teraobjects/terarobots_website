"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  BOT_HEAD_SHELL,
  BOT_VISOR_BG,
  CHASSIS_SOLID,
  DELIVERY_BOT_LABEL,
  HEIGHT,
  INITIAL_BOT_EYES,
  INITIAL_SCAN_PATH,
  LIDAR_PUCK,
  LIDAR_RING,
  LIDAR_WELL,
  PAYLOAD_A,
  PAYLOAD_B,
  SKIRT_SOLID,
  SPINE_FRONT,
  SPINE_REAR,
  TABLE_DISK,
  TABLE_HALO,
  TABLE_OUTER_RING,
  TABLE_TICKS,
  TRAYS,
  WIDTH,
  botEyesProjected,
  lidarSectorPath,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 1.0 },
  { x: -0.65, z: 0.4, hold: 1.3 },
  { x: 0.65, z: 0.8, hold: 1.3 },
  { x: 0, z: 0.35, hold: 1.2 },
];

export function DeliveryBotFigure() {
  const scanRef = React.useRef<SVGPathElement>(null);
  const eyeLRef = React.useRef<SVGPathElement>(null);
  const eyeRRef = React.useRef<SVGPathElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const spread = Math.max(0.2, Math.min(1, 0.35 + z * 0.4 + pulse * 0.45));
    if (scanRef.current) {
      scanRef.current.setAttribute("d", lidarSectorPath(-x * 0.55, spread));
      scanRef.current.setAttribute("opacity", (0.42 + pulse * 0.48).toFixed(2));
    }
    const eyes = botEyesProjected(x * 4.5);
    if (eyeLRef.current) eyeLRef.current.setAttribute("d", eyes.left);
    if (eyeRRef.current) eyeRRef.current.setAttribute("d", eyes.right);
  }, []);

  const tour = useInteractiveTour({
    maxX: 0.8,
    maxZ: 0.8,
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
        aria-label="Interactive autonomous delivery robot with sweeping LiDAR beam and animated display eyes. Move pointer or press arrows to steer scan."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={DELIVERY_BOT_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={TABLE_HALO} />
          <g className="bk-plum">
            <Solid paths={TABLE_DISK} tone="hi" crease="mid" />
            <Line d={TABLE_OUTER_RING} tone="mid" />
          </g>
          <g className="bk-mustard">
            <Line d={TABLE_TICKS.minor} tone="mid" />
            <Line d={TABLE_TICKS.major} tone="hi" />
          </g>

          <path ref={scanRef} className="bk-scan-glow" d={INITIAL_SCAN_PATH} opacity={0.55} />

          <Solid paths={SKIRT_SOLID} tone="hi" crease="faint" className="bk-plum" />
          <Solid paths={CHASSIS_SOLID} tone="hi" crease="faint" className="bk-ivory" />
          <Solid paths={LIDAR_WELL} tone="hi" crease="none" className="bk-violet" />
          <Solid
            paths={LIDAR_PUCK}
            tone="hi"
            crease="faint"
            className="bk-mustard"
            inner={<Line d={LIDAR_RING} tone="hi" />}
          />

          <Solid paths={SPINE_REAR} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={SPINE_FRONT} tone="hi" crease="faint" className="bk-ivory" />

          {TRAYS.map((tray, i) => (
            <React.Fragment key={`tray-${i}`}>
              <Solid paths={tray.solid} tone="hi" crease="faint" className="bk-ink" />
              <g className="bk-mustard">
                <Line d={tray.rim} tone="hi" />
              </g>
              {i === 1 ? (
                <>
                  <Solid paths={PAYLOAD_A} tone="hi" crease="faint" className="bk-apricot" />
                  <Solid paths={PAYLOAD_B} tone="hi" crease="faint" className="bk-mustard" />
                </>
              ) : null}
            </React.Fragment>
          ))}

          <Solid paths={BOT_HEAD_SHELL} tone="hi" crease="faint" className="bk-ivory" />
          <path d={BOT_VISOR_BG} fill="#21132e" stroke="#efc858" strokeWidth="0.6" />
          <path ref={eyeLRef} d={INITIAL_BOT_EYES.left} fill="#efc858" />
          <path ref={eyeRRef} d={INITIAL_BOT_EYES.right} fill="#efc858" />
        </svg>
      </div>
    </div>
  );
}
