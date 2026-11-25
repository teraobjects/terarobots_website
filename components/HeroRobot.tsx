"use client";

import { useEffect, useRef } from "react";

export default function HeroRobot() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = stage.current?.closest("section");
    if (!hero) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      hero.style.setProperty("--travel", motion.matches ? String(progress) : "0");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <figure ref={stage} className="robot-stage">
      <img
        src="/assets/equipment/hero-delivery-robot.png"
        alt="TeraRobots autonomous delivery robot with three serving trays and an interactive display"
        width={1100}
        height={1430}
      />
      <figcaption>TeraRobots delivery robot</figcaption>
    </figure>
  );
}
