"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Line, Solid } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  AXIS_X,
  AXIS_Z,
  CORD_RING,
  CTRL_L,
  CTRL_R,
  CTRL_RING_L,
  CTRL_RING_R,
  DISH_BASE,
  DISH_HALO,
  DISH_INNER,
  DISH_RING,
  DISH_TICKS,
  HARNESS_BRACKET,
  HARNESS_PAD_L,
  HARNESS_PAD_R,
  HEADSET_FACE,
  HEADSET_LENS_L,
  HEADSET_LENS_R,
  HEADSET_SHELL,
  HEIGHT,
  INITIAL_RIPPLE,
  MAST_POST,
  MAST_SHOE,
  OVERHEAD_ARM,
  VR_PLATFORM_LABEL,
  WIDTH,
  rippleRingPath,
} from "./geometry";

const STAGES = [
  { x: 0, z: 0, hold: 1.0 },
  { x: -3.5, z: 2.8, hold: 1.25 },
  { x: 3.5, z: 0.6, hold: 1.25 },
  { x: 0, z: 2.2, hold: 1.2 },
];

export function VrPlatformFigure() {
  const gearRef = React.useRef<SVGGElement>(null);
  const rippleRef = React.useRef<SVGPathElement>(null);

  const onFrame = React.useCallback((x: number, z: number, pulse: number) => {
    const hoverZ = z + pulse * 3.2;
    const dx = x * 0.6 * AXIS_X[0] + hoverZ * AXIS_Z[0];
    const dy = x * 0.6 * AXIS_X[1] + hoverZ * AXIS_Z[1];
    if (gearRef.current) {
      gearRef.current.setAttribute(
        "transform",
        `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`,
      );
    }
    if (rippleRef.current) {
      const r = 18 + Math.abs(x) * 2.2 + pulse * 12;
      rippleRef.current.setAttribute("d", rippleRingPath(Math.min(35, r)));
      rippleRef.current.setAttribute("opacity", (0.45 + pulse * 0.5).toFixed(2));
    }
  }, []);

  const tour = useInteractiveTour({
    maxX: 5,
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
        aria-label="Interactive KAT VR omni-directional platform and VR headset rig. Move pointer or press arrow keys to float headset and trigger floor tracking pulse."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={VR_PLATFORM_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={DISH_HALO} />
          <g className="bk-plum">
            <Solid paths={DISH_BASE} tone="hi" crease="mid" />
          </g>
          <Solid paths={DISH_INNER} tone="hi" crease="faint" className="bk-ink" />
          <g className="bk-mustard">
            <Line d={DISH_TICKS.minor} tone="mid" />
            <Line d={DISH_TICKS.major} tone="hi" />
            <Line d={DISH_RING} tone="hi" />
          </g>

          <path
            ref={rippleRef}
            className="bk-scan-ring"
            d={INITIAL_RIPPLE}
            opacity={0.55}
          />

          <Solid paths={MAST_SHOE} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={MAST_POST} tone="hi" crease="faint" className="bk-violet" />
          <Solid paths={HARNESS_BRACKET} tone="hi" crease="faint" className="bk-plum" />
          <Solid paths={HARNESS_PAD_L} tone="hi" crease="faint" className="bk-apricot" />
          <Solid paths={HARNESS_PAD_R} tone="hi" crease="faint" className="bk-apricot" />
          <Solid paths={OVERHEAD_ARM} tone="hi" crease="faint" className="bk-mustard" />
          <g className="bk-mustard">
            <Line d={CORD_RING} tone="hi" />
          </g>

          <g ref={gearRef}>
            <Solid paths={CTRL_L} tone="hi" crease="faint" className="bk-mustard" />
            <g className="bk-mustard">
              <Line d={CTRL_RING_L} tone="hi" />
            </g>
            <Solid paths={HEADSET_SHELL} tone="hi" crease="faint" className="bk-ivory" />
            <path d={HEADSET_FACE} fill="#361c5c" stroke="#efc858" strokeWidth="0.65" />
            <path d={HEADSET_LENS_L} fill="#ffbc87" stroke="#21132e" strokeWidth="0.45" />
            <path d={HEADSET_LENS_R} fill="#ffbc87" stroke="#21132e" strokeWidth="0.45" />
            <Solid paths={CTRL_R} tone="hi" crease="faint" className="bk-mustard" />
            <g className="bk-mustard">
              <Line d={CTRL_RING_R} tone="hi" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
