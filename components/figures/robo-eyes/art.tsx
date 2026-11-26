import * as React from "react";
import { Dots, Line, Solid, Wire } from "../../iso/draw";
import {
  BASE_PORT_RING,
  BASE_PORT_SOLID,
  BEZEL_RECESS,
  CABLE_FROM,
  CABLE_TO,
  CABLE_VIA,
  CALIB_SOLID,
  CALIB_TICKS,
  COLLAR_KNURL,
  COLLAR_SOLID,
  FEET_SOLIDS,
  FLANGE_BOLTS,
  FLANGE_SOLID,
  HEAD_BODY_SEAM,
  HEAD_BODY_SOLID,
  HEAD_LIP_SOLID,
  HEAD_REAR_SOLID,
  LABEL_LINES,
  LABEL_RIVET,
  LABEL_SOLID,
  LEFT_POD_SOLID,
  NECK_SEAMS,
  NECK_SOLID,
  PLATE_GROOVE,
  PLATE_HALO,
  PLATE_SCREW_DOTS,
  PLATE_SCREW_RINGS,
  PLATE_SOLID,
  RIGHT_POD_CAP,
  RIGHT_POD_MOUNT,
  RIGHT_POD_PLANE,
  RIGHT_POD_RING_D,
  RIGHT_POD_SLOT_D,
  SCREEN_RECESS,
  SENSOR_PINHOLE_X,
  SENSOR_PINHOLE_Z,
  TOP_MIC_HOLES,
  TOP_MIC_OUTLINE,
  YOKE_SOLID,
} from "./geometry";

export function RoboEyesDefs() {
  return (
    <defs>
      <clipPath id="re-bezel-clip">
        <path transform={BEZEL_RECESS.clipTransform} d={BEZEL_RECESS.clipD} />
      </clipPath>
      <clipPath id="re-screen-clip">
        <path transform={SCREEN_RECESS.clipTransform} d={SCREEN_RECESS.clipD} />
      </clipPath>
    </defs>
  );
}

export function RoboEyesBackArt() {
  return (
    <>
      <path className="iso-halo" d={PLATE_HALO} />
      <g className="bk-plum">
        {FEET_SOLIDS.map((foot, index) => (
          <React.Fragment key={`foot-${index}`}>
            <Solid paths={foot.pad} tone="lo" crease="none" />
            <Solid paths={foot.spacer} tone="mid" crease="none" className="bk-mustard" />
          </React.Fragment>
        ))}
        <Solid paths={PLATE_SOLID} tone="hi" crease="mid" />
        <Line d={PLATE_GROOVE} tone="mid" />
        <Line d={PLATE_SCREW_RINGS} tone="mid" />
        <Dots points={PLATE_SCREW_DOTS} size={0.5} tone="hi" />
      </g>

      <Solid paths={LABEL_SOLID} tone="hi" crease="none" className="bk-mustard" />
      <g className="bk-mustard">
        <Line d={LABEL_LINES} tone="hi" free />
        <Dots points={LABEL_RIVET} size={0.45} tone="hi" />
      </g>

      <Solid paths={CALIB_SOLID} tone="hi" crease="none" className="bk-violet" />
      <g className="bk-violet">
        <Line d={CALIB_TICKS.minor} tone="mid" />
        <Line d={CALIB_TICKS.major} tone="hi" />
      </g>

      <Solid paths={BASE_PORT_SOLID} tone="hi" crease="faint" className="bk-apricot" />
      <g className="bk-apricot">
        <Line d={BASE_PORT_RING} tone="hi" />
      </g>
      <g className="bk-wire-apricot">
        <Wire from={CABLE_FROM} to={CABLE_TO} via={CABLE_VIA} tone="hi" size={1.15} />
      </g>

      <Solid paths={FLANGE_SOLID} tone="hi" crease="faint" className="bk-violet" />
      <g className="bk-led-mustard">
        <Dots points={FLANGE_BOLTS} size={0.55} tone="hi" />
      </g>
      <Solid
        paths={COLLAR_SOLID}
        tone="hi"
        crease="faint"
        className="bk-mustard"
        inner={<Line d={COLLAR_KNURL} tone="mid" />}
      />
      <Solid
        paths={NECK_SOLID}
        tone="hi"
        crease="faint"
        className="bk-violet"
        inner={<Line d={NECK_SEAMS} tone="mid" />}
      />
      <Solid paths={YOKE_SOLID} tone="hi" crease="faint" className="bk-plum" />

      <Solid paths={LEFT_POD_SOLID} tone="hi" crease="none" className="bk-mustard" />

      <g className="re-head">
        <Solid paths={HEAD_REAR_SOLID} tone="mid" crease="faint" />
        <Solid paths={HEAD_BODY_SOLID} tone="hi" crease="faint" inner={<Line d={HEAD_BODY_SEAM} tone="lo" />} />
      </g>

      <g className="re-head re-head-front">
        <Solid paths={HEAD_LIP_SOLID} tone="hi" crease="faint" />
      </g>

      <g clipPath="url(#re-bezel-clip)" className="re-head re-bezel-reveal">
        <path className="iso-top" d={BEZEL_RECESS.tops} />
        {BEZEL_RECESS.shades.map((d, i) => (d ? <path key={`bz-${i}`} className="iso-shade" data-shade={i} d={d} /> : null))}
        <g transform={BEZEL_RECESS.backTransform}>
          <path className="re-visor-face" d={BEZEL_RECESS.clipD} />
        </g>
      </g>
    </>
  );
}

export function RoboEyesScreenUnderlay() {
  return (
    <>
      <g className="re-head re-bezel-reveal">
        <path className="iso-top" d={SCREEN_RECESS.tops} />
        {SCREEN_RECESS.shades.map((d, i) => (d ? <path key={`sc-${i}`} className="iso-shade" data-shade={i} d={d} /> : null))}
      </g>
      <g transform={SCREEN_RECESS.backTransform}>
        <path className="re-visor-face" d={SCREEN_RECESS.clipD} />
        <circle cx={SENSOR_PINHOLE_X} cy={SENSOR_PINHOLE_Z} r={0.75} className="re-visor-sensor" />
      </g>
    </>
  );
}

export function RoboEyesScreenOverlay() {
  return (
    <g transform={SCREEN_RECESS.backTransform}>
      <path className="iso-line" data-tone="faint" d={SCREEN_RECESS.clipD} />
    </g>
  );
}

export function RoboEyesFrontArt() {
  return (
    <>
      <g className="re-head">
        <g transform={BEZEL_RECESS.clipTransform}>
          <path className="iso-line" data-tone="lo" d={BEZEL_RECESS.clipD} />
        </g>
        <g transform={SCREEN_RECESS.clipTransform}>
          <path className="iso-line" data-tone="hi" d={SCREEN_RECESS.clipD} />
        </g>
        <Line d={TOP_MIC_OUTLINE} tone="lo" />
        <Dots points={TOP_MIC_HOLES} size={0.55} tone="hi" />
      </g>

      <Solid paths={RIGHT_POD_MOUNT} tone="hi" crease="faint" className="bk-mustard" />
      <Solid paths={RIGHT_POD_CAP} tone="hi" crease="faint" className="re-head" />
      <g transform={RIGHT_POD_PLANE} className="re-head">
        <path className="iso-line" data-tone="lo" d={RIGHT_POD_RING_D} />
        <path className="re-pod-slot" d={RIGHT_POD_SLOT_D} />
      </g>
    </>
  );
}
