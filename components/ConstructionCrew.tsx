import { memo, type CSSProperties, type ReactNode } from "react";
import s from "./ConstructionCrew.module.css";

const YELLOW = "#FBB81B";
const AMBER = "#DE9410";
const GREY = "#5D6B73";
const DARK = "#38434A";
const ORANGE = "#F4691B";
const ORANGE_DARK = "#CF4E0C";
const SHIRT = "#CDD3D8";
const SNOW = "#F6F4FF";

type Point = [number, number];
const at = (x: number, y = 0, scale = 1) => `translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`;
const origin = (x: number, y: number) => ({ transformOrigin: `${x}px ${y}px` });

/* Every drawing stands on y = 0. The snow canvas covers the last few pixels. */

function Arm({ from, elbow, hand, skin }: { from: Point; elbow: Point; hand: Point; skin: string }) {
  return (
    <>
      <path d={`M${from} L${elbow} L${hand}`} fill="none" stroke={SHIRT} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r="5" fill={skin} />
    </>
  );
}

function Head({ skin, hair, beard, long }: { skin: string; hair: string; beard?: boolean; long?: boolean }) {
  return (
    <g>
      {long && <path d="M-11 -121 Q-15 -104 -8 -99 H9 Q15 -104 11 -121 Z" fill={hair} />}
      <rect x="-4.5" y="-106" width="9" height="11" fill={skin} />
      <path d="M-10 -121 H10 V-113 Q9 -102 0 -101 Q-9 -102 -10 -113 Z" fill={skin} />
      {beard && <path d="M-10 -114 Q-6 -110 0 -110.5 Q6 -110 10 -114 Q10 -100 0 -98 Q-10 -100 -10 -114 Z" fill={hair} />}
      <path d="M-10.5 -121 h3 v6 h-3 Z M7.5 -121 h3 v6 h-3 Z" fill={hair} />
      <circle cx="-3.5" cy="-115" r="1.3" fill="#2B2023" />
      <circle cx="4" cy="-115" r="1.3" fill="#2B2023" />
      <path d="M-3 -108.5 Q.5 -105.5 4 -108.5" fill="none" stroke={beard ? "#fff" : "#8E3B2B"} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M-12 -120 Q-12 -135 0 -135 Q12 -135 12 -120 Z" fill={YELLOW} />
      <path d="M-2.5 -136 h5 v14 h-5 Z" fill={AMBER} />
      <rect x="-14" y="-121.5" width="29" height="3.5" rx="1.7" fill={AMBER} />
      <path d="M-10 -129 Q-7 -139 1 -138.5 Q9 -138 10.5 -129 Q5 -132 0 -130.5 Q-5 -129 -10 -129 Z" fill={SNOW} />
    </g>
  );
}

function Leg({ x, className }: { x: number; className?: string }) {
  return (
    <g className={className} style={origin(x, -56)}>
      <path d={`M${x - 7} -58 H${x + 7} L${x + 5.5} -6 H${x - 5.5} Z`} fill={ORANGE} />
      <path d={`M${x - 6} -9 H${x + 5} L${x + 10} -1 V1 H${x - 6} Z`} fill={DARK} />
    </g>
  );
}

function Worker({ skin = "#F2B48C", hair = "#4A2B1D", beard, long, walking, children }: { skin?: string; hair?: string; beard?: boolean; long?: boolean; walking?: boolean; children?: ReactNode }) {
  return (
    <g>
      <Leg x={-7} className={walking ? s.stepA : undefined} />
      <Leg x={7} className={walking ? s.stepB : undefined} />
      <path d="M-16 -91 Q-15 -98 -7 -98 H7 Q15 -98 16 -91 L14 -56 H-14 Z" fill={SHIRT} />
      <path d="M-10 -82 H10 L14 -68 V-53 H-14 V-68 Z" fill={ORANGE} />
      <path d="M-9 -80 L-10.5 -97 M9 -80 L10.5 -97" stroke={ORANGE} strokeWidth="4.5" />
      <rect x="-5.5" y="-77" width="11" height="8" rx="1.5" fill={ORANGE_DARK} />
      <Head skin={skin} hair={hair} beard={beard} long={long} />
      {children}
    </g>
  );
}

function Shoveler() {
  const skin = "#F2B48C";
  return (
    <Worker skin={skin}>
      <g className={s.dig} style={origin(4, -80)}>
        <path d="M2 -72 L52 -20" stroke="#A8692F" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 -25 L56 -33 Q70 -20 66 -7 Q52 -6 46 -25 Z" fill={GREY} />
        <path d="M46 -25 Q56 -40 68 -26 Q71 -18 67 -11 Q58 -14 46 -25 Z" fill={SNOW} />
        <Arm from={[-13, -91]} elbow={[-15, -73]} hand={[5, -69]} skin={skin} />
        <Arm from={[13, -91]} elbow={[25, -74]} hand={[27, -46]} skin={skin} />
      </g>
    </Worker>
  );
}

function Driller() {
  const skin = "#A9704B";
  return (
    <Worker skin={skin} hair="#1E1512" beard>
      <g className={s.shake}>
        <path d="M26 -28 h6 l-1 27 l-2 5 l-2 -5 Z" fill="#AEB8BE" />
        <rect x="21" y="-62" width="16" height="36" rx="3" fill={YELLOW} />
        <rect x="21" y="-50" width="16" height="5" fill={DARK} />
        <rect x="14" y="-68" width="30" height="6" rx="3" fill={DARK} />
        <Arm from={[-13, -91]} elbow={[-8, -72]} hand={[17, -66]} skin={skin} />
        <Arm from={[13, -91]} elbow={[31, -84]} hand={[40, -66]} skin={skin} />
      </g>
    </Worker>
  );
}

function Bricklayer() {
  const skin = "#F2B48C";
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <Worker skin={skin} hair="#8A4B24" long>
        <g className={s.lay} style={origin(13, -91)}>
          <Arm from={[13, -91]} elbow={[30, -80]} hand={[44, -66]} skin={skin} />
          <path d="M46 -66 L52 -61" stroke="#A8692F" strokeWidth="4" strokeLinecap="round" />
          <path d="M51 -65 L72 -55 L54 -52 Z" fill="#C3CBD0" />
        </g>
        <Arm from={[-13, -91]} elbow={[-24, -74]} hand={[-12, -62]} skin={skin} />
        <rect x="-26" y="-66" width="20" height="9" rx="1" fill="#C9432B" />
      </Worker>
      {rows.map((r) =>
        Array.from({ length: r === 3 ? 3 : 5 }, (_, i) => (
          <rect key={`${r}-${i}`} x={34 + i * 20 + (r % 2) * 9} y={-12 - r * 12} width="18.5" height="10.5" rx="1" fill={(r + i) % 3 ? "#C9432B" : "#AE3420"} />
        )),
      )}
      <path d="M42 -48 Q50 -56 66 -53 Q88 -56 103 -48 Z" fill={SNOW} />
      <path d="M103 -36 Q115 -42 134 -36 Z" fill={SNOW} />
    </g>
  );
}

function BarrowPusher() {
  const skin = "#8C5A3C";
  return (
    <g>
      <Worker skin={skin} hair="#1E1512" walking>
        <path d="M18 -52 L58 -32 L84 -12 M58 -32 L52 -3" fill="none" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
        <path d="M46 -42 H96 L82 -18 H58 Z" fill={GREY} />
        <path d="M46 -42 Q56 -60 72 -57 Q90 -58 96 -42 Z" fill={SNOW} />
        <circle cx="86" cy="-9" r="9" fill={DARK} />
        <circle cx="86" cy="-9" r="3.5" fill={YELLOW} />
        <Arm from={[-13, -91]} elbow={[-10, -72]} hand={[16, -54]} skin={skin} />
        <Arm from={[13, -91]} elbow={[16, -72]} hand={[24, -50]} skin={skin} />
      </Worker>
    </g>
  );
}

function PlankCarrier() {
  const skin = "#F2B48C";
  return (
    <Worker skin={skin} hair="#B4622A" beard>
      <rect x="20" y="-140" width="13" height="136" rx="1.5" fill="#B77436" />
      <path d="M26 -138 V-6" stroke="#95592A" strokeWidth="1.5" />
      <path d="M18 -139 Q26 -147 35 -139 Z" fill={SNOW} />
      <Arm from={[13, -91]} elbow={[24, -76]} hand={[29, -90]} skin={skin} />
      <path d="M-29 -52 q0 -7 7 -7 q7 0 7 7" fill="none" stroke={DARK} strokeWidth="2.5" />
      <rect x="-37" y="-52" width="30" height="18" rx="2" fill="#B3262B" />
      <rect x="-37" y="-46" width="30" height="3" fill="#811A1E" />
      <Arm from={[-13, -91]} elbow={[-21, -76]} hand={[-22, -58]} skin={skin} />
    </Worker>
  );
}

function Wheel({ x, r }: { x: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={-r} r={r} fill={DARK} />
      <circle cx={x} cy={-r} r={r * 0.55} fill="#B9C2C7" />
      <circle cx={x} cy={-r} r={r * 0.25} fill={GREY} />
    </>
  );
}

function CementTruck() {
  return (
    <g>
      <rect x="0" y="-34" width="206" height="12" rx="2" fill={DARK} />
      <path d="M12 -34 L20 -58 H34 V-34 Z M116 -34 V-62 H130 V-34 Z" fill={GREY} />
      <clipPath id="drum-shape">
        <path d="M10 -96 L26 -106 L74 -112 Q118 -106 134 -72 L128 -52 Q82 -34 40 -50 Z" />
      </clipPath>
      <g clipPath="url(#drum-shape)">
        <rect x="0" y="-116" width="150" height="86" fill="#C6CED3" />
        <g className={s.drum}>
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${i * 26 - 10} -120 l10 0 l22 92 l-10 0 Z`} fill="#98A4AB" />
          ))}
        </g>
        <path d="M0 -30 H150 V-60 Q80 -36 30 -58 Z" fill="#000" opacity=".12" />
      </g>
      <path d="M22 -104 Q48 -119 76 -114 Q100 -112 116 -97 Q92 -105 70 -105 Q46 -106 22 -104 Z" fill={SNOW} />
      <path d="M144 -30 V-84 Q144 -90 150 -90 H182 Q188 -90 190 -84 L198 -58 L206 -52 V-24 H144 Z" fill={YELLOW} />
      <path d="M160 -80 H180 L188 -57 H160 Z" fill="#A9DDF3" />
      <path d="M160 -57 L172 -80 H178 L166 -57 Z" fill="#fff" opacity=".45" />
      <rect x="144" y="-46" width="62" height="5" fill={AMBER} />
      <rect x="199" y="-40" width="7" height="8" rx="1.5" fill="#FFF3C4" />
      <path d="M144 -89 Q164 -99 189 -88 Z" fill={SNOW} />
      <Wheel x={28} r={16} />
      <Wheel x={66} r={16} />
      <Wheel x={174} r={16} />
    </g>
  );
}

function Tracks({ width }: { width: number }) {
  const count = Math.floor(width / 22);
  return (
    <>
      <rect x="0" y="-26" width={width} height="26" rx="13" fill={DARK} />
      <rect x="5" y="-21" width={width - 10} height="16" rx="8" fill={GREY} />
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} cx={13 + (i * (width - 26)) / (count - 1)} cy="-13" r="6" fill="#B9C2C7" />
      ))}
    </>
  );
}

function Excavator() {
  return (
    <g>
      <Tracks width={112} />
      <rect x="38" y="-34" width="34" height="9" fill={DARK} />
      <g className={s.boom} style={origin(24, -52)}>
        <path d="M14 -50 L-34 -128 L-24 -138 L-10 -132 L38 -58 Z" fill={YELLOW} />
        <path d="M18 -56 L-26 -128" stroke={AMBER} strokeWidth="4" />
        <path d="M-6 -86 L-44 -122" stroke="#B9C2C7" strokeWidth="5" />
        <path d="M-36 -138 L-20 -130 L-66 -56 L-78 -62 Z" fill={YELLOW} />
        <path d="M-30 -139 Q-20 -147 -9 -133 L-17 -131 Z" fill={SNOW} />
        <g className={s.bucket} style={origin(-71, -60)}>
          <path d="M-82 -64 H-58 L-50 -34 Q-68 -20 -92 -34 Z" fill={GREY} />
          <path d="M-92 -34 l-3 8 l8 -4 l2 7 l7 -6 l5 6 l5 -7 Z" fill={DARK} />
          <path d="M-84 -63 Q-70 -77 -57 -63 Z" fill={SNOW} />
        </g>
      </g>
      <path d="M50 -34 V-60 L62 -66 H110 Q118 -66 118 -58 V-34 Z" fill={YELLOW} />
      <path d="M82 -58 h28 M82 -51 h28 M82 -44 h28" stroke={AMBER} strokeWidth="3" />
      <path d="M8 -34 V-88 Q8 -94 14 -94 H46 Q52 -94 54 -88 L60 -34 Z" fill={GREY} />
      <path d="M14 -52 V-87 H44 L49 -52 Z" fill="#A9DDF3" />
      <path d="M16 -52 L30 -87 H37 L23 -52 Z" fill="#fff" opacity=".45" />
      <path d="M8 -93 Q28 -104 54 -92 Z M60 -65 Q88 -76 117 -64 Z" fill={SNOW} />
    </g>
  );
}

function Crane({ extra = 0 }: { extra?: number }) {
  const rungs = Array.from({ length: 12 + extra / 20 }, (_, i) => -14 - i * 20);
  const bays = Array.from({ length: 13 }, (_, i) => 22 + i * 15);
  return (
    <g>
      <rect x="-30" y="-14" width="60" height="14" rx="2" fill={GREY} />
      <path d={`M-13 -14 V${-258 - extra} M13 -14 V${-258 - extra} ${rungs.map((y, i) => `M-13 ${y} H13 M${i % 2 ? 13 : -13} ${y} L${i % 2 ? -13 : 13} ${y - 20}`).join(" ")}`} stroke={YELLOW} strokeWidth="4" fill="none" />
      <g transform={at(0, -extra)}>
      <path d="M0 -310 L-66 -268 M0 -310 L150 -272" stroke="#9AA5AB" strokeWidth="2" />
      <path d={`M-78 -258 H216 M14 -274 H206 L216 -258 ${bays.map((x) => `M${x} -258 l7.5 -16 l7.5 16`).join(" ")}`} stroke={YELLOW} strokeWidth="4" fill="none" strokeLinejoin="round" />
      <path d="M-8 -258 L0 -312 L8 -258 Z" fill={AMBER} />
      <rect x="-80" y="-262" width="30" height="26" rx="2" fill={GREY} />
      <rect x="-17" y="-258" width="34" height="28" rx="3" fill={YELLOW} />
      <rect x="-1" y="-253" width="14" height="14" rx="1.5" fill="#A9DDF3" />
      <path d="M-81 -261 Q-66 -271 -49 -261 Z M30 -276 Q110 -284 200 -276 Z" fill={SNOW} />
      <g className={s.swing} style={origin(168, -258)}>
        <path d="M168 -258 V-182" stroke="#9AA5AB" strokeWidth="2.5" />
        <rect x="160" y="-186" width="16" height="16" rx="3" fill={YELLOW} />
        <path d="M168 -170 L132 -150 M168 -170 L204 -150" stroke="#9AA5AB" strokeWidth="2" />
        <rect x="122" y="-150" width="92" height="12" rx="1.5" fill="#9AA5AB" />
        <path d="M122 -146 h92" stroke="#7B878E" strokeWidth="2" />
        <path d="M124 -149 Q168 -160 212 -149 Z" fill={SNOW} />
      </g>
      </g>
    </g>
  );
}

function Cone() {
  return (
    <g>
      <path d="M-13 0 V-4 H13 V0 Z M-9 -4 L-3 -32 H3 L9 -4 Z" fill="#E8401C" />
      <path d="M-7.3 -12 H7.3 L5.6 -20 H-5.6 Z" fill="#fff" />
      <path d="M-4 -31 Q0 -37 4 -31 Z" fill={SNOW} />
    </g>
  );
}

function Sign() {
  return (
    <g>
      <path d="M-34 0 L-26 -62 M34 0 L26 -62" stroke={DARK} strokeWidth="5" />
      <rect x="-50" y="-74" width="100" height="50" rx="3" fill={YELLOW} stroke={DARK} strokeWidth="3" />
      <text x="0" y="-55" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="15" fill="#1E1A14">UNDER</text>
      <text x="0" y="-41" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="#1E1A14">CONSTRUCTION</text>
      <path d="M-46 -28 l6 -8 h9 l-6 8 Z M-26 -28 l6 -8 h9 l-6 8 Z M-6 -28 l6 -8 h9 l-6 8 Z M14 -28 l6 -8 h9 l-6 8 Z M34 -28 l6 -8 h7 l-4 8 Z" fill="#1E1A14" />
      <path d="M-51 -73 Q-20 -84 10 -78 Q34 -84 51 -73 Z" fill={SNOW} />
    </g>
  );
}

function Bulldozer() {
  return (
    <svg viewBox="0 0 190 104" className="block h-auto w-full">
      <g transform="translate(20 102)">
        <path d="M128 -4 Q134 -30 150 -26 Q166 -22 170 -4 Z" fill={SNOW} />
        <g transform="translate(2 0)"><Tracks width={104} /></g>
        <path d="M80 -20 H124" stroke={GREY} strokeWidth="7" />
        <path d="M6 -26 V-56 H96 Q104 -56 104 -48 V-26 Z" fill={YELLOW} />
        <path d="M66 -48 h28 M66 -41 h28 M66 -34 h28" stroke={AMBER} strokeWidth="3" />
        <path d="M10 -56 V-90 Q10 -95 15 -95 H48 Q53 -95 54 -90 L60 -56 Z" fill={GREY} />
        <path d="M17 -58 V-88 H46 L51 -58 Z" fill="#A9DDF3" />
        <circle cx="33" cy="-68" r="6.5" fill="#F2B48C" />
        <path d="M24.5 -69 Q25 -79 33 -79 Q41 -79 42 -69 Z" fill={YELLOW} />
        <path d="M22 -58 Q24 -62 33 -62 Q42 -62 44 -58 Z" fill={ORANGE} />
        <rect x="74" y="-74" width="6" height="19" fill={DARK} />
        <circle className={s.beacon} cx="32" cy="-99" r="4" fill="#FF7A1A" />
        <path d="M10 -94 Q20 -101 28 -96 H40 Q48 -100 54 -93 Z M58 -55 Q80 -63 102 -54 Z" fill={SNOW} />
        <path d="M118 -46 Q132 -22 120 0 H132 Q144 -24 128 -48 Z" fill="#8C999F" />
      </g>
    </svg>
  );
}

function DumpTruck() {
  return (
    <svg viewBox="-100 -100 200 102" className="block h-auto w-full">
      <rect x="-88" y="-34" width="176" height="11" rx="2" fill={DARK} />
      <path d="M-96 -78 H22 L14 -36 H-76 Z" fill={YELLOW} />
      <path d="M-70 -72 L-60 -40 M-42 -72 L-36 -40 M-14 -72 L-12 -40" stroke={AMBER} strokeWidth="4" />
      <path d="M-90 -78 Q-64 -100 -34 -94 Q0 -100 18 -78 Z" fill={SNOW} />
      <path d="M32 -30 V-80 Q32 -86 38 -86 H68 Q74 -86 76 -80 L82 -56 L92 -50 V-24 H32 Z" fill={YELLOW} />
      <path d="M46 -76 H66 L73 -55 H46 Z" fill="#A9DDF3" />
      <path d="M32 -85 Q52 -95 75 -84 Z" fill={SNOW} />
      <Wheel x={-62} r={16} />
      <Wheel x={-24} r={16} />
      <Wheel x={62} r={16} />
    </svg>
  );
}

function Hammerer({ skin = "#F2B48C", hair }: { skin?: string; hair?: string }) {
  return (
    <Worker skin={skin} hair={hair}>
      <Arm from={[-13, -91]} elbow={[-8, -72]} hand={[16, -66]} skin={skin} />
      <g className={s.hammer} style={origin(13, -91)}>
        <Arm from={[13, -91]} elbow={[28, -84]} hand={[38, -70]} skin={skin} />
        <path d="M36 -72 L54 -80" stroke="#A8692F" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 -90 L60 -72" stroke={GREY} strokeWidth="9" />
      </g>
    </Worker>
  );
}

function Foreman() {
  const skin = "#F2B48C";
  return (
    <Worker skin={skin} hair="#2E2320">
      <Arm from={[-13, -91]} elbow={[-20, -74]} hand={[0, -70]} skin={skin} />
      <rect x="-8" y="-82" width="20" height="24" rx="1.5" fill="#fff" stroke={GREY} strokeWidth="2" />
      <g className={s.point} style={origin(13, -91)}>
        <Arm from={[13, -91]} elbow={[28, -96]} hand={[44, -104]} skin={skin} />
      </g>
    </Worker>
  );
}

function Climber({ skin = "#F2B48C" }: { skin?: string }) {
  return (
    <g className={s.climb}>
      <Worker skin={skin} walking>
        <g className={s.stepA} style={origin(0, -91)}>
          <Arm from={[-13, -91]} elbow={[-18, -106]} hand={[-9, -122]} skin={skin} />
          <Arm from={[13, -91]} elbow={[19, -102]} hand={[10, -114]} skin={skin} />
        </g>
      </Worker>
    </g>
  );
}

function Dancers() {
  return (
    <g className={s.dance}>
      <g transform={at(-20)}>
        <Worker walking hair="#1E1512"><Arm from={[13, -91]} elbow={[20, -80]} hand={[28, -88]} skin="#F2B48C" /></Worker>
      </g>
      <g transform={at(24, 0, -1)}>
        <Worker walking long skin="#A9704B" hair="#2A1712"><Arm from={[13, -91]} elbow={[20, -76]} hand={[28, -72]} skin="#A9704B" /></Worker>
      </g>
    </g>
  );
}

type Load = "plank" | "barrow" | "toolbox" | "snow" | "bricks";

function Walker({ load, skin = "#F2B48C", hair }: { load: Load; skin?: string; hair?: string }) {
  const up = (
    <>
      <Arm from={[-13, -91]} elbow={[-23, -108]} hand={[-14, -138]} skin={skin} />
      <Arm from={[13, -91]} elbow={[23, -108]} hand={[14, -138]} skin={skin} />
    </>
  );
  return (
    <svg viewBox="-100 -172 200 174" className="block h-auto w-full">
      {load === "barrow" ? <BarrowPusher /> : (
        <Worker skin={skin} hair={hair} walking>
          {load === "plank" && <><rect x="-78" y="-152" width="156" height="12" rx="2" fill="#B77436" /><path d="M-76 -151 Q0 -164 76 -151 Z" fill={SNOW} />{up}</>}
          {load === "snow" && <><circle cx="0" cy="-154" r="19" fill={SNOW} /><path d="M-12 -146 Q0 -136 13 -147" fill="none" stroke="#B9AEDB" strokeWidth="3" />{up}</>}
          {load === "toolbox" && <><Arm from={[-13, -91]} elbow={[-20, -76]} hand={[-14, -62]} skin={skin} /><Arm from={[13, -91]} elbow={[21, -74]} hand={[24, -54]} skin={skin} /><rect x="9" y="-49" width="32" height="19" rx="2" fill="#B3262B" /><rect x="9" y="-42" width="32" height="3" fill="#811A1E" /></>}
          {load === "bricks" && <><path d="M12 -64 h34 v-12 h-34 Z M16 -77 h28 v-11 h-28 Z" fill="#C9432B" stroke="#8E2A19" strokeWidth="1.5" /><Arm from={[-13, -91]} elbow={[-8, -68]} hand={[16, -60]} skin={skin} /><Arm from={[13, -91]} elbow={[14, -70]} hand={[34, -60]} skin={skin} /></>}
        </Worker>
      )}
    </svg>
  );
}

/* ---------- Structures, in miniature units: a worker is about 50 tall ---------- */
const FLOOR = 62;
const MINI = 0.36;

/** Places a drawing at miniature scale and shifts its rhythm so nobody moves in sync. */
function Mini({ x, y, flip, scale = MINI, beat = 0, children }: { x: number; y: number; flip?: boolean; scale?: number; beat?: number; children: ReactNode }) {
  return (
    <g transform={at(x, y, flip ? -scale : scale)} style={{ "--beat": `${-beat}s` } as CSSProperties}>
      {children}
    </g>
  );
}

function Ladder({ x, y, height = FLOOR }: { x: number; y: number; height?: number }) {
  const rungs = Array.from({ length: Math.floor(height / 8) }, (_, i) => `M${x - 6} ${y - 5 - i * 8} h12`).join(" ");
  return <path d={`M${x - 6} ${y} V${y - height - 6} M${x + 6} ${y} V${y - height - 6} ${rungs}`} stroke="#C98B4A" strokeWidth="2" fill="none" />;
}

function ConcreteFrame({ x, y, width, floors, bays }: { x: number; y: number; width: number; floors: number; bays: number }) {
  const columns = Array.from({ length: bays + 1 }, (_, i) => x + (i * (width - 8)) / bays);
  return (
    <g>
      <rect x={x} y={y - floors * FLOOR} width={width} height={floors * FLOOR} fill="#2B2433" opacity=".8" />
      {columns.map((cx, i) => (
        <g key={cx}>
          <rect x={cx} y={y - floors * FLOOR} width="8" height={floors * FLOOR} fill={i ? "#8D969D" : "#A7B0B6"} />
          <path d={`M${cx + 2} ${y - floors * FLOOR} v-20 M${cx + 6} ${y - floors * FLOOR} v-15`} stroke="#A4532F" strokeWidth="1.5" />
        </g>
      ))}
      {Array.from({ length: floors }, (_, f) => {
        const top = y - (f + 1) * FLOOR;
        return (
          <g key={f}>
            <rect x={x - 5} y={top} width={width + 10} height="7" fill="#B9C2C7" />
            <rect x={x - 5} y={top + 5} width={width + 10} height="2" fill="#7B878E" />
          </g>
        );
      })}
      <path d={`M${x - 5} ${y - floors * FLOOR} q${width * 0.3} -9 ${width * 0.55} -3 q${width * 0.3} -5 ${width * 0.45 + 10} 3 Z`} fill={SNOW} />
    </g>
  );
}

function Scaffold({ x, y, width, floors }: { x: number; y: number; width: number; floors: number }) {
  const top = y - floors * FLOOR;
  return (
    <g>
      <path d={`M${x} ${y} V${top - 22} M${x + width} ${y} V${top - 22} M${x} ${top - 20} H${x + width}`} stroke="#9AA5AB" strokeWidth="3" />
      {Array.from({ length: floors }, (_, f) => {
        const base = y - f * FLOOR;
        return (
          <g key={f}>
            <path d={f % 2 ? `M${x} ${base} L${x + width} ${base - FLOOR}` : `M${x + width} ${base} L${x} ${base - FLOOR}`} stroke="#6F7B82" strokeWidth="1.5" />
            <rect x={x - 6} y={base - FLOOR} width={width + 12} height="5" fill="#B77436" />
            <path d={`M${x - 6} ${base - FLOOR} q${width * 0.25} -5 ${width * 0.5} -2 q${width * 0.2} -3 ${width * 0.4} 2 Z`} fill={SNOW} />
          </g>
        );
      })}
    </g>
  );
}

/** The big thing they are all building: a golden cup, still missing its rim. */
function GiantCup({ x, y }: { x: number; y: number }) {
  return (
    <g transform={at(x, y)}>
      <path d="M-44 0 V-20 H44 V0 Z" fill="#3A0353" />
      <path d="M-34 -20 V-34 H34 V-20 Z" fill="#6107AA" />
      <path d="M-24 -34 Q-6 -48 -7 -80 H7 Q6 -48 24 -34 Z" fill="#C48F2C" />
      <path d="M-52 -186 Q-92 -186 -84 -150 Q-76 -118 -36 -112 M52 -186 Q92 -186 84 -150 Q76 -118 36 -112" fill="none" stroke="#D1A546" strokeWidth="10" />
      <path d="M-56 -206 L-38 -198 L-24 -210 L-8 -200 L10 -212 L26 -201 L40 -208 L56 -202 Q56 -100 0 -78 Q-56 -100 -56 -206 Z" fill="#E3B34C" />
      <path d="M-46 -194 Q-44 -118 -10 -92 Q-28 -130 -28 -194 Z" fill="#F7DC94" />
      <path d="M0 -172 l6.5 13 l14.5 2 l-10.5 10 l2.5 14.5 l-13 -7 l-13 7 l2.5 -14.5 l-10.5 -10 l14.5 -2 Z" fill="#3A0353" />
      <path d="M-56 -205 L-38 -197 L-24 -209 L-8 -199 L10 -211 L26 -200 L40 -207 L56 -201 L55 -212 Q36 -219 24 -212 Q8 -222 -8 -211 Q-24 -220 -38 -208 Q-50 -215 -56 -205 Z" fill={SNOW} />
    </g>
  );
}

const BULB_GAP = 14.4;
/** Marquee bulbs around the billboard frame, numbered so neighbours can alternate. */
const BULBS: Point[] = [
  ...Array.from({ length: 13 }, (_, i): Point => [-2.4 + i * BULB_GAP, -159]),
  ...Array.from({ length: 9 }, (_, i): Point => [170.4, -159 + (i + 1) * 14.9]),
  ...Array.from({ length: 13 }, (_, i): Point => [170.4 - i * BULB_GAP, -10]),
  ...Array.from({ length: 9 }, (_, i): Point => [-2.4, -10 - (i + 1) * 14.9]),
];

/** Rooftop billboard. Replace public/billboard.png to change the picture (it fits a 160 x 138 frame). */
function Billboard({ x, y }: { x: number; y: number }) {
  return (
    <g transform={at(x, y)}>
      <defs>
        <radialGradient id="billboard-glow">
          <stop offset="0.45" stopColor="#FFC83D" stopOpacity=".75" />
          <stop offset="1" stopColor="#FFC83D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className={s.flashGlow} cx="84" cy="-84" rx="150" ry="135" fill="url(#billboard-glow)" />
      <path d="M18 0 V-14 M62 0 V-14 M106 0 V-14 M150 0 V-14 M18 0 L62 -14 M150 0 L106 -14" stroke="#8D969D" strokeWidth="3" />
      <rect x="-3" y="-159" width="174" height="149" rx="2" fill={DARK} />
      <rect x="0" y="-156" width="168" height="143" fill="#3A0353" />
      {[28, 84, 140].map((lx) => (
        <g key={lx}>
          <path d={`M${lx - 26} -106 L${lx - 5} -162 H${lx + 5} L${lx + 26} -106 Z`} fill="#FFE9A8" opacity=".12" />
          <rect x={lx - 5} y="-165" width="10" height="4" rx="1" fill="#FFE9A8" />
        </g>
      ))}
      <image href="/billboard.png" x="4" y="-154" width="160" height="138" preserveAspectRatio="xMidYMid meet" />
      <path d="M-4 -158 q12 -7 26 -3 M38 -160 q18 -5 36 0 M94 -160 q18 -5 36 0 M150 -160 q12 -4 22 2" stroke={SNOW} strokeWidth="4" strokeLinecap="round" fill="none" />
      {BULBS.map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r="3" fill="#7A5310" />)}
      {[0, 1].map((side) => (
        <g key={side} className={side ? s.flashB : s.flashA}>
          {BULBS.map(([bx, by], i) => i % 2 === side && (
            <g key={i}>
              <circle cx={bx} cy={by} r="6" fill="#FFC83D" opacity=".4" />
              <circle cx={bx} cy={by} r="3.2" fill="#FFF3C4" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function LeftSite() {
  const g = 420;
  const f = (n: number) => g - n * FLOOR;
  return (
    <svg viewBox="0 0 480 420" className={`${s.site} left-0`}>
      <g className={s.tall}>
        <g transform={at(42, g, 1.26)}><Crane extra={100} /></g>
        <ConcreteFrame x={86} y={g} width={164} floors={2} bays={3} />
        <Billboard x={72} y={f(2)} />
        <Ladder x={226} y={g} /><Ladder x={249} y={f(2)} height={146} />
        <Mini x={226} y={g - 8} beat={0.4}><Climber /></Mini>
        <Mini x={106} y={f(1)} beat={0.3}><Foreman /></Mini>
        <Mini x={249} y={f(2) - 40} beat={3.4}><Climber /></Mini>
        <Mini x={104} y={g} beat={0.2}><Bricklayer /></Mini>
        <Mini x={186} y={g} beat={0.9}><Hammerer skin="#8C5A3C" hair="#1E1512" /></Mini>
        <Mini x={138} y={f(1)} beat={1.1}><Driller /></Mini>
        <Mini x={182} y={f(1)} beat={0.6}><Dancers /></Mini>
        <Mini x={226} y={f(1)} flip beat={0.8}><Hammerer /></Mini>
      </g>
      <g className={s.low}>
        <Mini x={282} y={g} scale={0.44}><CementTruck /></Mini>
        <Mini x={274} y={g} flip beat={0.9}><Foreman /></Mini>
        <Mini x={392} y={g} beat={0.2}><Shoveler /></Mini>
        <Mini x={424} y={g} scale={0.45}><Cone /></Mini>
        <Mini x={444} y={g} beat={0.7}><PlankCarrier /></Mini>
        <Mini x={468} y={g} flip beat={1.3}><Driller /></Mini>
      </g>
    </svg>
  );
}

function RightSite() {
  const g = 420;
  const f = (n: number) => g - n * FLOOR;
  return (
    <svg viewBox="0 0 480 420" className={`${s.site} right-0`}>
      <g className={s.tall}>
        <g transform={at(446, g, -1.2)}><Crane /></g>
        <GiantCup x={324} y={g} />
        <Scaffold x={196} y={g} width={52} floors={4} />
        <Scaffold x={398} y={g} width={64} floors={4} />
        <rect x="190" y={f(4)} width="278" height="5" fill="#B77436" />
        <path d={`M250 ${f(4)} q50 -7 90 -2 q30 -4 56 2 Z`} fill={SNOW} />
        <Ladder x={206} y={g} /><Ladder x={238} y={f(1)} /><Ladder x={206} y={f(2)} /><Ladder x={450} y={g} /><Ladder x={408} y={f(1)} /><Ladder x={450} y={f(2)} height={124} />
        <Mini x={206} y={g - 8} beat={1.2}><Climber /></Mini>
        <Mini x={238} y={f(1) - 8} beat={3}><Climber skin="#8C5A3C" /></Mini>
        <Mini x={450} y={g - 8} beat={2.4}><Climber skin="#A9704B" /></Mini>
        <Mini x={450} y={f(2) - 8} beat={0.6}><Climber /></Mini>
        <Mini x={218} y={f(1)} beat={0.4}><Hammerer /></Mini>
        <Mini x={230} y={f(2)} beat={1}><Hammerer skin="#A9704B" hair="#1E1512" /></Mini>
        <Mini x={222} y={f(3)} beat={0.2}><Hammerer /></Mini>
        <Mini x={432} y={f(1)} flip beat={0.7}><Hammerer skin="#8C5A3C" hair="#1E1512" /></Mini>
        <Mini x={420} y={f(2)} flip beat={0.3}><Hammerer /></Mini>
        <Mini x={424} y={f(3)} flip beat={0.9}><Hammerer hair="#B4622A" /></Mini>
        <Mini x={214} y={f(4)} beat={0.5}><Foreman /></Mini>
        <Mini x={270} y={f(4)} beat={0.8}><Shoveler /></Mini>
        <Mini x={322} y={f(4)} beat={0.1}><Driller /></Mini>
        <Mini x={384} y={f(4)} flip beat={0.6}><Bricklayer /></Mini>
        <Mini x={432} y={f(4)} beat={0.3}><PlankCarrier /></Mini>
        <Mini x={276} y={g} beat={0.9}><Shoveler /></Mini>
        <Mini x={380} y={g} flip beat={0.2}><Hammerer /></Mini>
      </g>
      <g className={s.low}>
        <Mini x={118} y={g} scale={0.44}><Excavator /></Mini>
        <Mini x={58} y={g} flip beat={0.4}><Shoveler /></Mini>
        <Mini x={12} y={g} beat={0.8}><Driller /></Mini>
        <Mini x={184} y={g} flip beat={0.3}><Foreman /></Mini>
      </g>
    </svg>
  );
}

function MiddleSite() {
  const g = 80;
  return (
    <svg viewBox="0 0 480 80" className={s.middle}>
      <Mini x={24} y={g} beat={0.2}><Bricklayer /></Mini>
      <Mini x={96} y={g} flip beat={0.9}><Hammerer skin="#8C5A3C" hair="#1E1512" /></Mini>
      <Mini x={130} y={g} scale={0.45}><Cone /></Mini>
      <Mini x={160} y={g} beat={0.5}><Driller /></Mini>
      <Mini x={196} y={g} flip beat={1.2}><Shoveler /></Mini>
      <Mini x={246} y={g} scale={0.52}><Sign /></Mini>
      <Mini x={296} y={g} beat={0.7}><Foreman /></Mini>
      <Mini x={334} y={g} beat={0.1}><Shoveler /></Mini>
      <Mini x={372} y={g} scale={0.45}><Cone /></Mini>
      <Mini x={398} y={g} beat={0.4}><Bricklayer /></Mini>
      <Mini x={466} y={g} flip beat={0.8}><Driller /></Mini>
    </svg>
  );
}

/* ---------- Depth: two dimmer layers behind the main site ---------- */

const FAR_BLOCKS: [x: number, width: number, height: number][] = [
  [-10, 90, 250], [96, 70, 330], [182, 96, 280], [296, 64, 235], [376, 88, 170], [484, 60, 205], [560, 104, 150], [684, 72, 190],
  [770, 96, 145], [884, 66, 200], [964, 92, 165], [1070, 70, 240], [1152, 88, 300], [1256, 64, 345], [1334, 116, 265],
];

function FarCity() {
  const g = 420;
  return (
    <svg viewBox="0 0 1440 420" className={s.back}>
      {FAR_BLOCKS.map(([x, width, height], b) => (
        <g key={x}>
          <rect x={x} y={g - height} width={width} height={height} fill={b % 2 ? "#30253F" : "#291F37"} />
          <path d={`M${x + 6} ${g - height} v-14 M${x + width / 2} ${g - height} v-20 M${x + width - 6} ${g - height} v-11`} stroke="#30253F" strokeWidth="3" />
          <path d={`M${x - 2} ${g - height} q${width / 2} -9 ${width + 4} 0 Z`} fill="#51456A" />
          {Array.from({ length: Math.floor(height / 26) }, (_, row) =>
            Array.from({ length: Math.floor(width / 18) }, (_, col) => (
              <rect key={`${row}-${col}`} x={x + 7 + col * 18} y={g - height + 14 + row * 26} width="7" height="10" fill={(b * 7 + row * 5 + col * 3) % 6 === 0 ? "#A97C3A" : "#1C1428"} />
            )),
          )}
        </g>
      ))}
      {[[250, 1], [660, -1], [1040, 1]].map(([x, dir]) => (
        <path key={x} transform={`translate(${x} ${g}) scale(${dir} 1)`} d={`M0 0 V${x === 660 ? -235 : -300} m-34 12 h150 m-116 -12 l-30 12 m30 -12 l100 12`} stroke="#45385A" strokeWidth="5" fill="none" />
      ))}
      <path d="M0 420 V356 Q180 334 380 352 T760 348 T1120 354 T1440 344 V420 Z" fill="#372C4B" />
    </svg>
  );
}

function BackSite() {
  const g = 390;
  const small = 0.29;
  const floor = (n: number) => g - n * FLOOR * 0.8;
  return (
    <svg viewBox="0 0 1440 420" className={s.back}>
      <g transform={at(338, g, -0.82)}><Crane /></g>
      <g transform={at(1106, g, 0.82)}><Crane extra={20} /></g>
      <g transform={at(232, g, 0.8)}><ConcreteFrame x={0} y={0} width={120} floors={4} bays={2} /></g>
      <g transform={at(1078, g, 0.8)}><Scaffold x={0} y={0} width={84} floors={4} /></g>
      <g transform={at(520, g, 0.8)}><ConcreteFrame x={0} y={0} width={130} floors={1} bays={2} /></g>
      <g transform={at(850, g, 0.8)}><Scaffold x={0} y={0} width={110} floors={1} /></g>
      <Mini x={262} y={floor(1)} scale={small} beat={0.3}><Shoveler /></Mini>
      <Mini x={300} y={floor(2)} scale={small} flip beat={0.8}><Hammerer /></Mini>
      <Mini x={268} y={floor(3)} scale={small} beat={0.5}><Driller /></Mini>
      <Mini x={302} y={floor(4)} scale={small} beat={0.2}><Foreman /></Mini>
      <Mini x={1096} y={floor(1)} scale={small} beat={0.9}><Hammerer /></Mini>
      <Mini x={1128} y={floor(2)} scale={small} flip beat={0.1}><Hammerer /></Mini>
      <Mini x={1100} y={floor(3)} scale={small} beat={0.6}><Shoveler /></Mini>
      <Mini x={1122} y={floor(4)} scale={small} beat={0.4}><Driller /></Mini>
      <Mini x={400} y={g} scale={0.36}><CementTruck /></Mini>
      <Mini x={544} y={floor(1)} scale={small} beat={0.7}><Hammerer /></Mini>
      <Mini x={590} y={floor(1)} scale={small} beat={0.2}><Bricklayer /></Mini>
      <Mini x={562} y={g} scale={small} beat={0.9}><Shoveler /></Mini>
      <Mini x={668} y={g} scale={small} beat={0.3}><Driller /></Mini>
      <Mini x={712} y={g} scale={small} flip beat={0.6}><Shoveler /></Mini>
      <Mini x={780} y={g} scale={0.36}><Excavator /></Mini>
      <Mini x={880} y={floor(1)} scale={small} beat={0.4}><Foreman /></Mini>
      <Mini x={914} y={floor(1)} scale={small} beat={0.8}><Hammerer /></Mini>
      <Mini x={892} y={g} scale={small} beat={0.1}><Bricklayer /></Mini>
      <Mini x={1000} y={g} scale={small} beat={0.5}><Shoveler /></Mini>
      <path d="M0 420 V388 Q160 376 330 386 T700 384 T1080 387 T1440 380 V420 Z" fill="#A79BC9" />
    </svg>
  );
}

const BACK_WALKERS: { load: Load; speed: number }[] = [
  { load: "plank", speed: 12 }, { load: "snow", speed: -10 }, { load: "bricks", speed: 12 }, { load: "barrow", speed: -13 }, { load: "toolbox", speed: 10 },
];

const WALKERS: { load: Load; speed: number; skin?: string; hair?: string; wideOnly?: boolean }[] = [
  { load: "plank", speed: 22 },
  { load: "snow", speed: 22, skin: "#A9704B", hair: "#1E1512" },
  { load: "toolbox", speed: 22, hair: "#B4622A" },
  { load: "bricks", speed: 22, skin: "#8C5A3C", hair: "#1E1512" },
  { load: "barrow", speed: 28 },
  { load: "snow", speed: -19 },
  { load: "toolbox", speed: -19, skin: "#A9704B", hair: "#1E1512", wideOnly: true },
  { load: "plank", speed: -19, wideOnly: true },
  { load: "bricks", speed: -24, wideOnly: true },
  { load: "barrow", speed: -26, wideOnly: true },
  { load: "snow", speed: 25, wideOnly: true },
  { load: "plank", speed: 25, skin: "#8C5A3C", hair: "#1E1512", wideOnly: true },
];

/** Decorative miniature building site. SnowScene moves everything marked data-mover. */
function ConstructionCrew() {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${s.world}`}>
      <FarCity />
      <div className={s.haze} />
      <BackSite />
      {BACK_WALKERS.map((w, i) => (
        <div key={i} data-mover="walk" data-back data-speed={w.speed} className={s.backWalker} style={{ "--beat": `${-i * 0.31}s` } as CSSProperties}>
          <Walker load={w.load} />
        </div>
      ))}
      <div className={`${s.haze} ${s.hazeNear}`} />
      <LeftSite />
      <RightSite />
      <MiddleSite />
      <div data-mover="drive" data-speed="20" className={s.vehicle}><DumpTruck /></div>
      {WALKERS.map((w, i) => (
        <div key={i} data-mover="walk" data-speed={w.speed} className={`${s.walker} ${w.wideOnly ? "max-md:hidden" : ""}`} style={{ "--beat": `${-i * 0.23}s` } as CSSProperties}>
          <Walker load={w.load} skin={w.skin} hair={w.hair} />
        </div>
      ))}
      <div data-mover="plow" data-speed="30" className={s.vehicle}><Bulldozer /></div>
      <div data-mover="plow" data-speed="-23" className={`${s.vehicle} max-md:hidden`}><Bulldozer /></div>
      <div data-mover="plow" data-speed="36" className={`${s.vehicle} max-lg:hidden`}><Bulldozer /></div>
    </div>
  );
}

// Nothing in here depends on props, so the page's one-second countdown must not redraw it.
export default memo(ConstructionCrew);
