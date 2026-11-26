"use client";

import * as React from "react";
import { follow, useInView, useLoop, useStillness } from "../../iso/live";
import {
  GAZE_MAX_X,
  GAZE_MAX_Z,
  INITIAL_GAZE,
  TOUR_STAGES,
  bothEyePaths,
  clamp,
} from "./model";

interface RoboEyesLiveProps {
  width: number;
  height: number;
  label: string;
  screenPlaneTransform: string;
  initialLeftD: string;
  initialRightD: string;
  defs: React.ReactNode;
  back: React.ReactNode;
  screenUnderlay: React.ReactNode;
  screenOverlay: React.ReactNode;
  front: React.ReactNode;
}

const BLINK_DURATION = 0.17;
const TOUR_START_DELAY = 1.4;
const TOUR_RESUME_DELAY = 3.6;
const AUTO_BLINK_CADENCE = 4.4;

export function RoboEyesLive({
  width,
  height,
  label,
  screenPlaneTransform,
  initialLeftD,
  initialRightD,
  defs,
  back,
  screenUnderlay,
  screenOverlay,
  front,
}: RoboEyesLiveProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef);
  const stillness = useStillness();
  const [awake, setAwake] = React.useState(true);

  const leftEyeRef = React.useRef<SVGPathElement>(null);
  const rightEyeRef = React.useRef<SVGPathElement>(null);

  const sim = React.useRef({
    x: INITIAL_GAZE.x,
    z: INITIAL_GAZE.z,
    tx: INITIAL_GAZE.x,
    tz: INITIAL_GAZE.z,
    blink: 0,
    blinkTimer: 0,
    autoBlinkWait: AUTO_BLINK_CADENCE,
    mode: "tour" as "tour" | "manual",
    tourStage: 0,
    tourWait: TOUR_START_DELAY,
    resumeWait: 0,
  });

  const paint = React.useCallback(() => {
    const s = sim.current;
    const paths = bothEyePaths(s.x, s.z, s.blink);
    if (leftEyeRef.current) leftEyeRef.current.setAttribute("d", paths.left);
    if (rightEyeRef.current) rightEyeRef.current.setAttribute("d", paths.right);
  }, []);

  const step = React.useCallback(
    (dt: number, calm: boolean) => {
      const s = sim.current;

      if (s.mode === "manual") {
        s.resumeWait -= dt;
        if (s.resumeWait <= 0 && !calm) {
          s.mode = "tour";
          s.tourStage = 0;
          s.tourWait = 0.4;
        }
      }

      if (s.mode === "tour" && !calm) {
        s.tourWait -= dt;
        if (s.tourWait <= 0) {
          const current = TOUR_STAGES[s.tourStage]!;
          if (current.blinkAtEnd && s.blinkTimer <= 0) {
            s.blinkTimer = BLINK_DURATION;
          }
          s.tourStage = s.tourStage + 1 >= TOUR_STAGES.length ? 1 : s.tourStage + 1;
          const next = TOUR_STAGES[s.tourStage]!;
          s.tx = next.x;
          s.tz = next.z;
          s.tourWait = next.hold;
        }
      }

      if (!calm && s.blinkTimer <= 0) {
        s.autoBlinkWait -= dt;
        if (s.autoBlinkWait <= 0) {
          s.blinkTimer = BLINK_DURATION;
          s.autoBlinkWait = AUTO_BLINK_CADENCE;
        }
      }

      if (s.blinkTimer > 0) {
        s.blinkTimer = Math.max(0, s.blinkTimer - dt);
        const progress = 1 - s.blinkTimer / BLINK_DURATION;
        s.blink = calm ? 0 : Math.sin(progress * Math.PI);
      } else {
        s.blink = 0;
      }

      s.x = follow(s.x, s.tx, dt, 0.14, calm);
      s.z = follow(s.z, s.tz, dt, 0.14, calm);
      paint();

      if (calm) {
        setAwake(false);
        return false;
      }
      if (s.mode === "tour") return true;
      const settled = s.x === s.tx && s.z === s.tz && s.blinkTimer === 0 && s.resumeWait <= 0;
      if (settled) setAwake(false);
      return !settled;
    },
    [paint],
  );

  const running = !stillness && inView && awake;
  const kick = useLoop(step, running);

  React.useEffect(() => {
    if (stillness) {
      sim.current.tx = 0;
      sim.current.tz = 0;
      sim.current.x = 0;
      sim.current.z = 0;
      sim.current.blink = 0;
      sim.current.blinkTimer = 0;
      paint();
    }
  }, [stillness, paint]);

  const wake = () => {
    setAwake(true);
    kick();
  };

  const triggerManual = (nx: number, nz: number) => {
    const s = sim.current;
    s.mode = "manual";
    s.resumeWait = TOUR_RESUME_DELAY;
    s.tx = clamp(nx, -GAZE_MAX_X, GAZE_MAX_X);
    s.tz = clamp(nz, -GAZE_MAX_Z, GAZE_MAX_Z);
    if (stillness) {
      s.x = s.tx;
      s.z = s.tz;
      s.blink = 0;
      paint();
      return;
    }
    wake();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stillness) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    const normZ = clamp((0.46 - (e.clientY - rect.top) / rect.height) * 2, -1, 1);
    triggerManual(normX * GAZE_MAX_X, normZ * GAZE_MAX_Z);
  };

  const onPointerDown = () => {
    const s = sim.current;
    s.mode = "manual";
    s.resumeWait = TOUR_RESUME_DELAY;
    if (!stillness) {
      s.blinkTimer = BLINK_DURATION;
      wake();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      triggerManual(s.tx - 3.6, s.tz);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      triggerManual(s.tx + 3.6, s.tz);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      triggerManual(s.tx, s.tz + 1.4);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      triggerManual(s.tx, s.tz - 1.4);
    } else if (e.key === "Home") {
      e.preventDefault();
      triggerManual(0, 0);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onPointerDown();
    }
  };

  return (
    <div
      ref={stageRef}
      className="iso-stage re-stage"
      data-inview={inView ? "" : undefined}
      tabIndex={0}
      role="group"
      aria-label="Interactive white robot vision head with animated black eyes."
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
    >
      <svg className="iso-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} focusable="false">
        {defs}
        {back}
        <g clipPath="url(#re-screen-clip)">
          {screenUnderlay}
          <g transform={screenPlaneTransform}>
            <path ref={leftEyeRef} className="re-eye" d={initialLeftD} />
            <path ref={rightEyeRef} className="re-eye" d={initialRightD} />
          </g>
          {screenOverlay}
        </g>
        {front}
      </svg>
    </div>
  );
}
