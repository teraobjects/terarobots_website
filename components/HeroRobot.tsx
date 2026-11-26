"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";

interface HeroRobotSpec {
  id: string;
  src: string;
  slot: number;
  wakeRight: string;
  alt?: string;
}

const HERO_ROBOTS: HeroRobotSpec[] = [
  {
    id: "t9",
    src: "/assets/equipment/hero-delivery-robot.png",
    slot: 0,
    wakeRight: "46%",
    alt: "TeraRobots autonomous delivery fleet featuring T9, KEENON T5, glass-cabinet robot, and KEENON W3",
  },
  {
    id: "t5",
    src: "/assets/equipment/hero-delivery-robot-t5.webp",
    slot: 3,
    wakeRight: "54%",
  },
  {
    id: "cabinet",
    src: "/assets/equipment/hero-delivery-robot-cabinet.webp",
    slot: 2,
    wakeRight: "50%",
  },
  {
    id: "w3",
    src: "/assets/equipment/hero-delivery-robot-w3.webp",
    slot: 1,
    wakeRight: "52%",
  },
];

function SpeedWakeSvg() {
  const uid = useId().replace(/:/g, "");
  const gradMain = `${uid}-wake-main`;
  const gradSoft = `${uid}-wake-soft`;
  const gradFloor = `${uid}-wake-floor`;
  const gradAura = `${uid}-wake-aura`;

  return (
    <svg
      className="robot-wake"
      viewBox="0 0 600 480"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradMain} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#72FCFD" stopOpacity="0" />
          <stop offset="48%" stopColor="#72FCFD" stopOpacity="0.18" />
          <stop offset="82%" stopColor="#72FCFD" stopOpacity="0.48" />
          <stop offset="93%" stopColor="#72FCFD" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#72FCFD" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={gradSoft} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#72FCFD" stopOpacity="0" />
          <stop offset="52%" stopColor="#72FCFD" stopOpacity="0.1" />
          <stop offset="86%" stopColor="#72FCFD" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#72FCFD" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={gradFloor} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#72FCFD" stopOpacity="0" />
          <stop offset="54%" stopColor="#72FCFD" stopOpacity="0.18" />
          <stop offset="88%" stopColor="#72FCFD" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#72FCFD" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={gradAura} cx="80%" cy="55%" r="54%">
          <stop offset="0%" stopColor="#72FCFD" stopOpacity="0.12" />
          <stop offset="50%" stopColor="#72FCFD" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#72FCFD" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="445" cy="272" rx="220" ry="184" fill={`url(#${gradAura})`} />
      <ellipse cx="490" cy="442" rx="160" ry="22" fill={`url(#${gradAura})`} />

      <path d="M150,66 Q360,65.5 568,65.1 Q574,66 568,66.9 Q360,66.5 150,66 Z" fill={`url(#${gradMain})`} />
      <path d="M225,92 Q390,91.7 552,91.5 Q555,92 552,92.5 Q390,92.3 225,92 Z" fill={`url(#${gradSoft})`} />

      <path d="M95,158 Q335,157.3 574,156.9 Q580,158 574,159.1 Q335,158.7 95,158 Z" fill={`url(#${gradMain})`} />
      <path d="M175,198 Q365,197.7 558,197.5 Q561,198 558,198.5 Q365,198.3 175,198 Z" fill={`url(#${gradSoft})`} />

      <path d="M55,256 Q320,255.1 580,254.6 Q586,256 580,257.4 Q320,256.9 55,256 Z" fill={`url(#${gradMain})`} />
      <path d="M135,296 Q350,295.7 560,295.5 Q563,296 560,296.5 Q350,296.3 135,296 Z" fill={`url(#${gradSoft})`} />

      <path d="M105,356 Q340,355.3 570,354.9 Q576,356 570,357.1 Q340,356.7 105,356 Z" fill={`url(#${gradMain})`} />
      <path d="M190,392 Q370,391.7 554,391.5 Q557,392 554,392.5 Q370,392.3 190,392 Z" fill={`url(#${gradSoft})`} />

      <path d="M65,444 Q325,443.1 574,442.7 Q582,444 574,445.3 Q325,444.9 65,444 Z" fill={`url(#${gradFloor})`} />
    </svg>
  );
}

export default function HeroRobot() {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = stage.current;
    const hero = node?.closest("section");
    if (!node || !hero) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let visible = true;

    const paintTravel = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      hero.style.setProperty("--travel", motion.matches ? String(progress) : "0");
    };

    const syncPaused = () => {
      const paused = !visible || document.hidden;
      node.toggleAttribute("data-paused", paused);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paintTravel);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        syncPaused();
      },
      { threshold: 0.02 }
    );
    observer.observe(hero);

    paintTravel();
    syncPaused();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", syncPaused);
    motion.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", syncPaused);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <figure ref={stage} className="robot-stage">
      <div className="robot-runway">
        {HERO_ROBOTS.map((robot, index) => (
          <div
            key={robot.id}
            className={`robot-carrier robot-carrier--${robot.id}`}
            aria-hidden={index > 0 ? true : undefined}
            style={
              {
                "--slot": robot.slot,
                "--wake-right": robot.wakeRight,
              } as CSSProperties
            }
          >
            <SpeedWakeSvg />
            <img
              className="robot-sprite"
              src={robot.src}
              alt={robot.alt ?? ""}
              width={1100}
              height={1430}
              loading="eager"
              decoding="async"
            />
          </div>
        ))}
      </div>
      <figcaption>
        TeraRobots autonomous delivery fleet: T9, KEENON T5, glass-cabinet robot, and KEENON W3
      </figcaption>
    </figure>
  );
}
