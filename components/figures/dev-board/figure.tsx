"use client";

import * as React from "react";
import "../../iso/iso.css";
import "../brand.css";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import { useInteractiveTour } from "../use-tour";
import {
  BB_BUS_L,
  BB_BUS_R,
  BB_DIAL_RING,
  BB_HOLES_A,
  BB_HOLES_B,
  BB_SOLID,
  DEV_BOARD_LABEL,
  DIAL_LINE_END,
  FEET,
  HEADER_BOT,
  HEADER_BOT_PINS,
  HEADER_TOP,
  HEADER_TOP_PINS,
  HEIGHT,
  LED_BASES,
  MCU_CHIP,
  MCU_DOT,
  PCB_SOLID,
  PCB_STANDOFFS,
  PCB_TRACE_BOX,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  POT_BASE,
  POT_KNOB,
  POT_KNURL,
  RESET_BTN_BASE,
  RESET_BTN_CAP,
  USB_PORT,
  WIDTH,
  WIRES,
} from "./geometry";

const STAGES = [
  { x: -1.5, z: 0, hold: 0.9 },
  { x: -0.5, z: 0.4, hold: 0.9 },
  { x: 0.5, z: 0.4, hold: 0.9 },
  { x: 1.5, z: 0, hold: 0.9 },
];

export function DevBoardFigure() {
  const dialRef = React.useRef<SVGPathElement>(null);
  const ledRefs = React.useRef<(SVGCircleElement | null)[]>([]);

  const onFrame = React.useCallback((x: number, _z: number, pulse: number) => {
    const channelFloat = ((x + 1.5) / 3) * 3;
    if (dialRef.current) {
      const angle = -2.2 + ((x + 1.5) / 3) * 4.4;
      const [c, e] = DIAL_LINE_END(angle);
      dialRef.current.setAttribute("d", `M${c[0].toFixed(1)} ${c[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}`);
    }
    LED_BASES.forEach((_, idx) => {
      const node = ledRefs.current[idx];
      if (!node) return;
      const proximity = Math.max(0, 1 - Math.abs(channelFloat - idx));
      const radius = 2.4 + proximity * 1.4 + pulse * 0.9;
      node.setAttribute("r", radius.toFixed(2));
      node.setAttribute("opacity", (0.38 + Math.min(0.62, proximity * 0.62 + pulse * 0.35)).toFixed(2));
    });
  }, []);

  const tour = useInteractiveTour({
    maxX: 1.5,
    maxZ: 1,
    stages: STAGES,
    smoothSeconds: 0.12,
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
        aria-label="Interactive microcontroller PCB and breadboard testbench. Move pointer or press arrow keys to sweep LED channels and turn dial."
        onPointerMove={tour.onPointerMove}
        onPointerDown={tour.onPointerDown}
        onKeyDown={tour.onKeyDown}
      >
        <svg
          className="iso-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={DEV_BOARD_LABEL}
          focusable="false"
        >
          <path className="iso-halo" d={PLATE_HALO} />
          <g className="bk-plum">
            {FEET.map((foot, i) => (
              <React.Fragment key={`dbf-${i}`}>
                <Solid paths={foot.pad} tone="lo" crease="none" />
                <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
              </React.Fragment>
            ))}
            <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
            <Line d={PLATE_GROOVE} tone="mid" />
            <Line d={PLATE_SCREW_RINGS} tone="mid" />
            <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
          </g>

          {PCB_STANDOFFS.map((standoff, i) => (
            <Solid key={`st-${i}`} paths={standoff} tone="hi" crease="none" className="bk-mustard" />
          ))}
          <Solid paths={PCB_SOLID} tone="hi" crease="faint" className="bk-violet" />
          <g className="bk-violet">
            <Line d={PCB_TRACE_BOX} tone="mid" />
          </g>

          <Solid paths={USB_PORT} tone="hi" crease="faint" className="bk-mustard" />
          <Solid paths={MCU_CHIP} tone="hi" crease="faint" className="bk-ink" />
          <g className="bk-led-mustard">
            <Dots points={MCU_DOT} size={0.7} tone="hi" />
          </g>

          <Solid paths={HEADER_TOP} tone="hi" crease="none" className="bk-ink" />
          <Solid paths={HEADER_BOT} tone="hi" crease="none" className="bk-ink" />
          <g className="bk-led-mustard">
            <Dots points={HEADER_TOP_PINS} size={0.65} tone="hi" />
            <Dots points={HEADER_BOT_PINS} size={0.65} tone="hi" />
          </g>

          <Solid paths={RESET_BTN_BASE} tone="hi" crease="none" className="bk-ink" />
          <Solid paths={RESET_BTN_CAP} tone="hi" crease="none" className="bk-apricot" />

          <Solid paths={BB_SOLID} tone="hi" crease="faint" className="bk-ivory" />
          <g className="bk-ivory">
            <Line d={BB_BUS_L} tone="mid" />
            <Line d={BB_BUS_R} tone="mid" />
            <Dots points={BB_HOLES_A} size={0.45} tone="mid" />
            <Dots points={BB_HOLES_B} size={0.45} tone="mid" />
          </g>

          <Solid paths={POT_BASE} tone="hi" crease="faint" className="bk-plum" />
          <Solid
            paths={POT_KNOB}
            tone="hi"
            crease="faint"
            className="bk-mustard"
            inner={<Line d={POT_KNURL} tone="mid" />}
          />
          <g className="bk-mustard">
            <Line d={BB_DIAL_RING} tone="hi" />
            <path
              ref={dialRef}
              className="iso-line"
              data-tone="hi"
              data-free=""
              d={`M${DIAL_LINE_END(-1.1)[0][0].toFixed(1)} ${DIAL_LINE_END(-1.1)[0][1].toFixed(1)}L${DIAL_LINE_END(-1.1)[1][0].toFixed(1)} ${DIAL_LINE_END(-1.1)[1][1].toFixed(1)}`}
            />
          </g>

          {LED_BASES.map((led, i) => (
            <React.Fragment key={`led-${i}`}>
              <Solid paths={led.solid} tone="hi" crease="none" className={led.colorClass} />
              <circle
                ref={(el) => {
                  ledRefs.current[i] = el;
                }}
                cx={led.capPos[0]}
                cy={led.capPos[1]}
                r={2.8}
                fill={led.glowFill}
                stroke="#2b133d"
                strokeWidth="0.65"
                opacity={i === 0 ? 1 : 0.45}
              />
            </React.Fragment>
          ))}

          {WIRES.map((w, i) => (
            <g key={`wire-${i}`} className={w.cls}>
              <Wire from={w.from} to={w.to} via={w.via} tone="hi" size={1.1} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
