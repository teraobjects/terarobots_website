import type { ReactNode } from "react";

export type DividerVariant =
  | "home"
  | "courses"
  | "field-trips"
  | "rentals"
  | "gaming"
  | "careers";

const SILHOUETTE_FILL = "#f7e296";

/** Reusable open-frame CoreXY / FDM 3D printer gantry silhouette with print head & conical model. */
function Printer3DSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <path
        fillRule="evenodd"
        d="M12 114 V34 H116 V114 H98 V50 H30 V114 Z M26 52 H102 V60 H26 Z"
      />
      <rect x="0" y="96" width="128" height="20" rx="4" />
      <rect x="52" y="48" width="24" height="16" rx="2" />
      <polygon points="58,64 70,64 64,74" />
      <polygon points="44,98 84,98 76,82 52,82" />
      <path fillRule="evenodd" d="M52 24 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z M59 24 a5 5 0 1 1 10 0 a5 5 0 1 1 -10 0 Z" />
    </g>
  );
}

/** Reusable articulated 6-axis robotics bench arm silhouette. */
function RobotArmSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect x="8" y="96" width="64" height="20" rx="5" />
      <rect x="22" y="72" width="36" height="28" rx="4" />
      <circle cx="40" cy="70" r="13" />
      <path d="M31 66 L68 30 L82 40 L48 76 Z" />
      <circle cx="76" cy="36" r="11" />
      <path d="M74 30 L118 42 L114 55 L70 43 Z" />
      <circle cx="116" cy="48" r="8" />
      <path d="M120 42 L140 31 L144 38 L124 48 Z" />
      <path d="M120 53 L140 64 L144 57 L124 47 Z" />
    </g>
  );
}

/** Reusable 3-tray autonomous delivery robot silhouette (icon of TeraRobots). */
function DeliveryRobotSilhouette({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${114 * (1 - scale)}) scale(${scale})`}>
      <path d="M12 114 L18 90 H94 L100 114 Z" />
      <path d="M56 94 L66 40 H88 L90 114 H56 Z" />
      <rect x="16" y="78" width="52" height="7" rx="3" />
      <rect x="18" y="61" width="52" height="7" rx="3" />
      <rect x="22" y="45" width="48" height="7" rx="3" />
      <path d="M32 22 C32 14 42 12 62 12 C82 12 90 18 90 28 C90 38 80 42 60 42 C40 42 32 34 32 22 Z" />
      <path d="M40 15 L46 6 L54 14 Z" />
      <path d="M72 13 L80 5 L84 15 Z" />
    </g>
  );
}

/** Reusable KAT VR omni-directional arena platform + harness boom silhouette. */
function KatVrSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <path d="M4 114 C16 98 112 98 124 114 Z" />
      <path d="M88 106 C108 82 112 42 84 26 L76 34 C96 46 94 78 76 106 Z" />
      <rect x="64" y="25" width="24" height="10" rx="4" />
      <circle cx="52" cy="36" r="10" />
      <rect x="44" y="30" width="20" height="10" rx="4" />
      <path d="M40 50 L62 50 L68 82 L58 104 L48 104 L52 80 L42 104 L32 104 L40 78 Z" />
      <path d="M44 54 L20 48 L18 56 L42 62 Z" />
      <circle cx="17" cy="51" r="6" />
    </g>
  );
}

/** Reusable Logitech G29 racing cockpit + curved display silhouette. */
function RacingRigSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect x="8" y="102" width="128" height="13" rx="4" />
      <path d="M12 104 L4 52 L16 32 L28 36 L22 56 L30 92 L58 92 L58 104 Z" />
      <path d="M76 104 L92 58 L102 62 L88 104 Z" />
      <rect
        x="82"
        y="46"
        width="18"
        height="10"
        rx="3"
        transform="rotate(-24 91 51)"
      />
      <rect x="114" y="72" width="10" height="32" rx="2" />
      <path d="M108 32 H126 L132 76 H114 Z" />
      <path d="M62 103 L80 94 L83 103 Z" />
    </g>
  );
}

/** Reusable multi-rotor drone on bench test pad silhouette. */
function DroneRigSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect x="18" y="102" width="124" height="13" rx="4" />
      <path d="M44 104 L58 76 H102 L116 104 H104 L94 84 H66 L56 104 Z" />
      <rect x="60" y="56" width="40" height="20" rx="7" />
      <circle cx="80" cy="80" r="8" />
      <rect x="18" y="59" width="124" height="7" rx="3" />
      <rect x="20" y="47" width="8" height="14" rx="2" />
      <rect x="132" y="47" width="8" height="14" rx="2" />
      <rect x="2" y="42" width="44" height="5" rx="2.5" />
      <rect x="114" y="42" width="44" height="5" rx="2.5" />
      <rect x="52" y="49" width="6" height="9" />
      <rect x="102" y="49" width="6" height="9" />
    </g>
  );
}

/** Reusable digital self-service health kiosk silhouette. */
function HealthKioskSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect x="10" y="102" width="66" height="13" rx="4" />
      <path d="M22 104 L28 60 H58 L64 104 Z" />
      <path d="M16 24 H70 L66 64 H20 Z" />
      <rect x="4" y="48" width="16" height="14" rx="3" />
      <rect x="66" y="48" width="14" height="14" rx="3" />
    </g>
  );
}

/** Reusable oscilloscope + square/triangle calibration wave silhouette. */
function OscilloscopeWaveSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect x="4" y="46" width="88" height="68" rx="6" />
      <rect x="18" y="37" width="14" height="10" rx="2" />
      <rect x="40" y="37" width="14" height="10" rx="2" />
      <rect x="64" y="37" width="16" height="10" rx="2" />
      <path d="M90 114 V80 H108 V50 H130 V84 H148 V60 H168 V90 H190 V42 H208 V114 Z" />
    </g>
  );
}

/** Reusable lifted 1:12 RC off-road crawler climbing a jagged boulder ramp. */
function RcCrawlerSlopeSilhouette({ x }: { x: number }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <polygon points="0,116 34,90 80,82 130,66 178,72 214,98 228,116" />
      <g transform="translate(46, 48) rotate(-11)">
        <path d="M18 30 L28 10 H82 L94 24 H116 L122 38 H10 Z" />
        <path d="M10 38 H124 L118 48 H16 Z" />
        <circle cx="28" cy="48" r="16" />
        <circle cx="100" cy="48" r="16" />
        <rect x="4" y="20" width="10" height="16" rx="2" />
      </g>
    </g>
  );
}

function renderVariant(variant: DividerVariant): ReactNode {
  switch (variant) {
    case "home":
      return (
        <>
          <g transform="translate(36, 0)">
            <rect x="0" y="80" width="96" height="34" rx="4" />
            <rect x="12" y="64" width="8" height="18" rx="2" />
            <rect x="28" y="64" width="8" height="18" rx="2" />
            <rect x="44" y="64" width="8" height="18" rx="2" />
            <rect x="60" y="64" width="8" height="18" rx="2" />
            <rect x="76" y="64" width="8" height="18" rx="2" />
          </g>
          <Printer3DSilhouette x={176} />
          <RobotArmSilhouette x={360} />
          <HealthKioskSilhouette x={548} />
          <DeliveryRobotSilhouette x={684} />
          <KatVrSilhouette x={840} />
          <RacingRigSilhouette x={1016} />
          <DroneRigSilhouette x={1208} />
          <OscilloscopeWaveSilhouette x={1395} />
        </>
      );

    case "courses":
      return (
        <>
          <g transform="translate(36, 0)">
            <rect x="0" y="72" width="106" height="42" rx="5" />
            <rect x="14" y="54" width="10" height="20" rx="2" />
            <rect x="34" y="50" width="10" height="24" rx="2" />
            <rect x="54" y="58" width="16" height="16" rx="2" />
            <rect x="80" y="48" width="12" height="26" rx="3" />
          </g>
          <Printer3DSilhouette x={182} />
          <g transform="translate(360, 0)">
            <rect x="0" y="76" width="66" height="38" rx="4" />
            <path d="M58 114 L76 60 H104 L92 114 Z" />
            <g transform="translate(106, 22) rotate(30)">
              <rect x="0" y="0" width="12" height="44" rx="3" />
              <rect x="3" y="44" width="6" height="22" />
              <polygon points="3,66 9,66 6,78" />
            </g>
          </g>
          <g transform="translate(534, 0)">
            <rect x="6" y="66" width="128" height="48" rx="6" />
            <path
              fillRule="evenodd"
              d="M36 46 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 Z M47 46 a11 11 0 1 1 22 0 a11 11 0 1 1 -22 0 Z"
            />
            <path
              fillRule="evenodd"
              d="M88 46 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 Z M99 46 a11 11 0 1 1 22 0 a11 11 0 1 1 -22 0 Z"
            />
          </g>
          <OscilloscopeWaveSilhouette x={716} />
          <g transform="translate(966, 0)">
            <path
              fillRule="evenodd"
              d="M66 116 A52 52 0 0 1 14 64 L6 58 L12 48 L22 52 A52 52 0 0 1 38 36 L34 26 L44 20 L52 28 A52 52 0 0 1 70 28 L78 20 L88 26 L84 36 A52 52 0 0 1 100 52 L110 48 L116 58 L108 64 A52 52 0 0 1 114 116 Z M46 74 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 Z"
            />
          </g>
          <RobotArmSilhouette x={1132} />
          <DroneRigSilhouette x={1325} />
          <g transform="translate(1505, 0)">
            <rect x="0" y="60" width="20" height="54" rx="4" />
            <rect x="28" y="44" width="22" height="70" rx="4" />
          </g>
        </>
      );

    case "field-trips":
      return (
        <>
          <g transform="translate(32, 0)">
            <path d="M6 106 V68 L22 44 H168 C178 44 184 52 184 62 V106 H162 A16 16 0 0 0 130 106 H58 A16 16 0 0 0 26 106 Z" />
            <rect x="38" y="36" width="38" height="10" rx="3" />
            <rect x="108" y="36" width="32" height="10" rx="3" />
            <circle cx="42" cy="102" r="13" />
            <circle cx="146" cy="102" r="13" />
          </g>
          <g transform="translate(260, 0)">
            <rect x="18" y="96" width="70" height="18" rx="4" />
            <path d="M60 98 C76 80 78 54 62 40 L52 46 C64 58 62 78 48 98 Z" />
            <rect
              x="36"
              y="22"
              width="20"
              height="44"
              rx="3"
              transform="rotate(-28 46 44)"
            />
          </g>
          <DeliveryRobotSilhouette x={410} />
          <g transform="translate(526, 0)">
            <path d="M8 114 L14 54 C14 34 30 22 44 22 C58 22 74 34 74 54 L80 114 Z" />
            <circle cx="44" cy="44" r="12" />
          </g>
          <DroneRigSilhouette x={650} />
          <KatVrSilhouette x={845} />
          <g transform="translate(1018, 0)">
            <path d="M8 114 L16 86 H112 L120 114 Z" />
            <rect x="18" y="64" width="92" height="24" rx="5" />
            <rect x="36" y="42" width="56" height="26" rx="4" />
            <rect x="44" y="28" width="12" height="16" rx="3" />
            <rect x="72" y="28" width="12" height="16" rx="3" />
          </g>
          <RacingRigSilhouette x={1184} />
          <RobotArmSilhouette x={1376} />
        </>
      );

    case "rentals":
      return (
        <>
          <g transform="translate(32, 0)">
            <path
              fillRule="evenodd"
              d="M6 114 V30 H164 V114 H146 V48 H24 V114 Z"
            />
            <polygon points="36,48 48,48 52,66 32,66" />
            <polygon points="78,48 90,48 94,66 74,66" />
            <polygon points="120,48 132,48 136,66 116,66" />
          </g>
          <RacingRigSilhouette x={242} />
          <DeliveryRobotSilhouette x={476} />
          <HealthKioskSilhouette x={604} />
          <RcCrawlerSlopeSilhouette x={718} />
          <KatVrSilhouette x={974} />
          <g transform="translate(1148, 0)">
            <polygon points="6,114 52,72 94,88 98,114" />
            <rect x="108" y="54" width="10" height="60" rx="2" />
            <rect x="108" y="54" width="46" height="9" rx="2" />
            <rect x="148" y="54" width="10" height="60" rx="2" />
          </g>
          <g transform="translate(1352, 0)">
            <path d="M12 108 L8 82 L44 74 L68 50 L80 54 L66 76 H112 L134 86 L138 108 Z" />
            <circle cx="36" cy="102" r="15" />
            <circle cx="114" cy="102" r="15" />
          </g>
        </>
      );

    case "gaming":
      return (
        <>
          <g transform="translate(36, 0)">
            <path d="M16 114 L24 64 C28 48 46 42 62 46 H118 C134 42 152 48 156 64 L164 114 H134 L124 88 H56 L46 114 Z" />
            <rect x="46" y="34" width="24" height="14" rx="5" />
            <rect x="110" y="34" width="24" height="14" rx="5" />
            <rect x="76" y="38" width="28" height="10" rx="3" />
          </g>
          <g transform="translate(248, 0)">
            <rect x="16" y="96" width="112" height="18" rx="4" />
            <path d="M26 98 V62 C26 48 40 42 68 42 C96 42 110 48 110 62 V98 Z" />
            <rect x="34" y="34" width="68" height="12" rx="4" />
            <path
              fillRule="evenodd"
              d="M114 68 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 Z M123 68 a9 9 0 1 1 18 0 a9 9 0 1 1 -18 0 Z"
            />
          </g>
          <KatVrSilhouette x={474} />
          <RacingRigSilhouette x={622} />
          <g transform="translate(784, 0)">
            <rect x="4" y="96" width="166" height="18" rx="4" />
            <path
              d="M22 98 C22 30 54 30 66 72 C76 104 98 104 108 52 C118 14 150 18 152 98"
              fill="none"
              stroke={SILHOUETTE_FILL}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="107" cy="58" r="11" fill="none" stroke={SILHOUETTE_FILL} strokeWidth="6" />
            <rect x="103" y="67" width="8" height="31" rx="3" />
          </g>
          <g transform="translate(978, 0)">
            <rect x="54" y="20" width="12" height="94" rx="3" />
            <rect x="0" y="20" width="120" height="11" rx="4" />
            <rect x="14" y="28" width="3" height="14" />
            <rect x="11" y="40" width="9" height="34" rx="4" />
            <rect x="36" y="28" width="3" height="24" />
            <rect x="33" y="50" width="9" height="36" rx="4" />
            <rect x="81" y="28" width="3" height="10" />
            <rect x="78" y="36" width="9" height="34" rx="4" />
            <rect x="103" y="28" width="3" height="28" />
            <rect x="100" y="54" width="9" height="36" rx="4" />
          </g>
          <RcCrawlerSlopeSilhouette x={1152} />
          <g transform="translate(1426, 0)">
            <rect x="0" y="80" width="124" height="34" rx="5" />
            <rect x="30" y="54" width="8" height="28" rx="2" />
            <circle cx="34" cy="48" r="12" />
            <rect x="64" y="68" width="16" height="14" rx="3" />
            <rect x="88" y="64" width="16" height="18" rx="3" />
          </g>
        </>
      );

    case "careers":
      return (
        <>
          <g transform="translate(34, 0)">
            <rect x="8" y="102" width="144" height="13" rx="3" />
            <rect x="44" y="76" width="12" height="28" />
            <rect x="10" y="34" width="82" height="48" rx="4" />
            <path d="M98 104 L112 58 L124 62 L112 96 H156 V104 Z" />
          </g>
          <Printer3DSilhouette x={232} />
          <RobotArmSilhouette x={410} />
          <g transform="translate(596, 0)">
            <path
              fillRule="evenodd"
              d="M6 74 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 Z M22 74 a10 10 0 1 1 20 0 a10 10 0 1 1 -20 0 Z"
            />
            <rect x="2" y="96" width="60" height="18" rx="3" />
            <rect x="74" y="78" width="76" height="36" rx="4" />
            <g transform="translate(120, 22) rotate(28)">
              <rect x="0" y="0" width="12" height="44" rx="3" />
              <rect x="3" y="44" width="6" height="20" />
              <polygon points="3,64 9,64 6,76" />
            </g>
          </g>
          <DroneRigSilhouette x={790} />
          <OscilloscopeWaveSilhouette x={990} />
          <DeliveryRobotSilhouette x={1232} />
          <g transform="translate(1380, 0)">
            <rect x="20" y="28" width="14" height="86" rx="2" />
            <path d="M34 32 H68 L48 48 H34 Z" />
            <path d="M34 62 H64 L48 76 H34 Z" />
            <rect x="78" y="76" width="24" height="38" rx="3" />
            <rect x="112" y="56" width="32" height="58" rx="4" />
          </g>
        </>
      );
  }
}

/**
 * Full-bleed domain-specific hardware silhouette divider between the continuous yellow Equipment and Lab sections.
 */
export default function YellowSectionDivider({
  variant,
}: {
  variant: DividerVariant;
}) {
  return (
    <div className="section-skyline" aria-hidden="true">
      <svg
        viewBox="0 0 1600 130"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        <path
          fill="rgba(255, 243, 220, 0.34)"
          d="M0 132 V102 C180 78 360 112 560 88 C740 66 940 106 1160 82 C1340 62 1480 96 1600 84 V132 Z"
        />
        <g fill={SILHOUETTE_FILL}>
          <path d="M0 132 V110 L210 112 L480 108 L760 112 L1060 107 L1340 112 L1600 110 V132 Z" />
          {renderVariant(variant)}
        </g>
      </svg>
    </div>
  );
}
