"use client";

import * as React from "react";
import { follow, useInView, useLoop, useStillness } from "../iso/live";

export interface TourStage {
  x: number;
  z: number;
  hold: number;
}

export interface InteractiveTourOptions {
  maxX: number;
  maxZ: number;
  stages: ReadonlyArray<TourStage>;
  smoothSeconds?: number;
  pulseDuration?: number;
  autoPulseCadence?: number;
  onFrame: (x: number, z: number, pulse: number) => void;
}

const TOUR_START_DELAY = 1.2;
const TOUR_RESUME_DELAY = 3.6;

export function useInteractiveTour({
  maxX,
  maxZ,
  stages,
  smoothSeconds = 0.16,
  pulseDuration = 0.24,
  autoPulseCadence = 4.2,
  onFrame,
}: InteractiveTourOptions) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef);
  const stillness = useStillness();
  const [awake, setAwake] = React.useState(true);

  const sim = React.useRef({
    x: stages[0]?.x ?? 0,
    z: stages[0]?.z ?? 0,
    tx: stages[0]?.x ?? 0,
    tz: stages[0]?.z ?? 0,
    pulse: 0,
    pulseTimer: 0,
    autoPulseWait: autoPulseCadence,
    mode: "tour" as "tour" | "manual",
    stageIdx: 0,
    stageWait: TOUR_START_DELAY,
    resumeWait: 0,
  });

  const frameCb = React.useRef(onFrame);
  frameCb.current = onFrame;

  const paint = React.useCallback(() => {
    const s = sim.current;
    frameCb.current(s.x, s.z, s.pulse);
  }, []);

  const step = React.useCallback(
    (dt: number, calm: boolean) => {
      const s = sim.current;

      if (s.mode === "manual") {
        s.resumeWait -= dt;
        if (s.resumeWait <= 0 && !calm) {
          s.mode = "tour";
          s.stageIdx = 0;
          s.stageWait = 0.3;
        }
      }

      if (s.mode === "tour" && !calm) {
        s.stageWait -= dt;
        if (s.stageWait <= 0) {
          s.stageIdx = (s.stageIdx + 1) % stages.length;
          const next = stages[s.stageIdx]!;
          s.tx = next.x;
          s.tz = next.z;
          s.stageWait = next.hold;
        }
      }

      if (!calm && autoPulseCadence > 0 && s.pulseTimer <= 0) {
        s.autoPulseWait -= dt;
        if (s.autoPulseWait <= 0) {
          s.pulseTimer = pulseDuration;
          s.autoPulseWait = autoPulseCadence;
        }
      }

      if (s.pulseTimer > 0) {
        s.pulseTimer = Math.max(0, s.pulseTimer - dt);
        const progress = 1 - s.pulseTimer / pulseDuration;
        s.pulse = calm ? 0 : Math.sin(progress * Math.PI);
      } else {
        s.pulse = 0;
      }

      s.x = follow(s.x, s.tx, dt, smoothSeconds, calm);
      s.z = follow(s.z, s.tz, dt, smoothSeconds, calm);
      paint();

      if (calm) {
        setAwake(false);
        return false;
      }
      if (s.mode === "tour") return true;
      const settled =
        s.x === s.tx && s.z === s.tz && s.pulseTimer === 0 && s.resumeWait <= 0;
      if (settled) setAwake(false);
      return !settled;
    },
    [autoPulseCadence, paint, pulseDuration, smoothSeconds, stages],
  );

  const running = !stillness && inView && awake;
  const kick = useLoop(step, running);

  React.useEffect(() => {
    if (stillness) {
      const s = sim.current;
      s.x = 0;
      s.z = 0;
      s.tx = 0;
      s.tz = 0;
      s.pulse = 0;
      s.pulseTimer = 0;
      paint();
    }
  }, [stillness, paint]);

  const wake = () => {
    setAwake(true);
    kick();
  };

  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

  const steer = (nx: number, nz: number) => {
    const s = sim.current;
    s.mode = "manual";
    s.resumeWait = TOUR_RESUME_DELAY;
    s.tx = clamp(nx, maxX);
    s.tz = clamp(nz, maxZ);
    if (stillness) {
      s.x = s.tx;
      s.z = s.tz;
      s.pulse = 0;
      paint();
      return;
    }
    wake();
  };

  const triggerPulse = () => {
    const s = sim.current;
    s.mode = "manual";
    s.resumeWait = TOUR_RESUME_DELAY;
    if (!stillness) {
      s.pulseTimer = pulseDuration;
      wake();
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stillness) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const nz = (0.5 - (e.clientY - rect.top) / rect.height) * 2;
    steer(nx * maxX, nz * maxZ);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      steer(s.tx - Math.max(0.25, maxX * 0.35), s.tz);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      steer(s.tx + Math.max(0.25, maxX * 0.35), s.tz);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      steer(s.tx, s.tz + Math.max(0.25, maxZ * 0.35));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      steer(s.tx, s.tz - Math.max(0.25, maxZ * 0.35));
    } else if (e.key === "Home") {
      e.preventDefault();
      steer(0, 0);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      triggerPulse();
    }
  };

  return {
    stageRef,
    inView,
    onPointerMove,
    onPointerDown: triggerPulse,
    onKeyDown,
  };
}
