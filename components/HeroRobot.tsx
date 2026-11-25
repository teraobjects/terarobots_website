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
      <svg viewBox="132 186 128 275" role="img" aria-labelledby="serving-robot-title">
        <title id="serving-robot-title">White delivery robot with three serving trays and a display</title>
        <defs>
          <clipPath id="serving-robot-outline">
            <path d="M173 199 Q178 193 207 191 Q227 189 233 196 L250 217 Q254 224 247 229 L237 234 Q243 251 241 276 L240 373 Q242 391 239 407 Q246 427 241 439 Q235 450 207 453 Q168 456 145 442 Q136 436 141 425 L141 394 Q140 379 150 374 Q162 368 194 366 L201 366 L204 327 Q175 332 146 326 Q136 324 145 318 Q166 304 205 305 L207 270 Q172 277 143 267 Q135 264 144 258 Q164 247 207 248 L202 236 Q194 233 188 223 Z"/>
          </clipPath>
        </defs>
        <image href="/assets/equipment/serving-robot.jpg" width="392" height="510" clipPath="url(#serving-robot-outline)" />
      </svg>
      <figcaption>Food delivery robot</figcaption>
    </figure>
  );
}
