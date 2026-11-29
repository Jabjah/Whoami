import { useId } from "react";
import type { BossId } from "../content";
import "./art.css";

export interface BossSilhouetteProps {
  id: BossId;
  defeated?: boolean;
  size?: number;
}

/* INK palette (literal: villains keep their own colours whatever the theme). */
const INK = "#111111";
const DEAD_EYE = "#2a2a33";

interface Ids {
  glow: string;
  dots: string;
  dotsLight: string;
  aura: string;
}
interface PartProps {
  ids: Ids;
  defeated: boolean;
}

/* ------------------------------------------------------------------ walled marketplace */

function Awning({ cx, defeated }: { cx: number; defeated: boolean }) {
  const n = 6;
  const top = { l: cx - 17, r: cx + 17, y: 82 };
  const bot = { l: cx - 29, r: cx + 29, y: 106 };
  const tw = (top.r - top.l) / n;
  const bw = (bot.r - bot.l) / n;
  const red = defeated ? "#7a5a5e" : "#e2434f";
  const scallops = Array.from(
    { length: n },
    () => `a${bw / 2} ${bw / 2} 0 0 0 ${bw} 0`,
  ).join(" ");
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${top.l + i * tw} ${top.y} L${top.l + (i + 1) * tw} ${top.y} L${bot.l + (i + 1) * bw} ${bot.y} L${
            bot.l + i * bw
          } ${bot.y} Z`}
          fill={i % 2 === 0 ? red : "#f4e7c8"}
        />
      ))}
      <path
        d={`M${bot.l} ${bot.y} ${scallops} Z`}
        fill={red}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={`M${top.l} ${top.y} L${top.r} ${top.y} L${bot.r} ${bot.y} L${bot.l} ${bot.y} Z`}
        fill="none"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* finial */}
      <path
        d={`M${cx} ${top.y} L${cx} ${top.y - 12}`}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M${cx} ${top.y - 12} l9 3 l-9 3 Z`}
        fill={red}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
  );
}

function WalledMarketplace({ ids, defeated }: PartProps) {
  const eye = defeated ? DEAD_EYE : "#ff4d6d";
  const gold = "#ffcf4a";
  const glow = defeated ? undefined : `url(#${ids.glow})`;
  return (
    <g>
      {/* hoard aura */}
      <circle
        cx="100"
        cy="60"
        r="72"
        fill={`url(#${ids.aura})`}
        opacity={defeated ? 0.15 : 1}
      />

      {/* hoarded sales data glowing over the battlements */}
      <g filter={glow} opacity={defeated ? 0.35 : 1}>
        {(
          [
            [67, 44],
            [79, 34],
            [91, 22],
            [103, 30],
            [115, 16],
            [127, 38],
          ] as [number, number][]
        ).map(([x, y]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width="8"
            height={72 - y}
            rx="1.5"
            fill={gold}
            stroke={INK}
            strokeWidth="1.5"
          />
        ))}
        <path
          d="M118 8 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"
          fill="#fff3c4"
        />
        <path
          d="M80 18 l1.5 3.5 l3.5 1.5 l-3.5 1.5 l-1.5 3.5 l-1.5 -3.5 l-3.5 -1.5 l3.5 -1.5 Z"
          fill="#fff3c4"
        />
      </g>

      {/* flanking stall towers */}
      {[
        "M10 190 C 13 162, 16 134, 18 106 L 60 106 L 60 190 Z",
        "M190 190 C 187 162, 184 134, 182 106 L 140 106 L 140 190 Z",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill={i === 0 ? "#34405f" : "#252d47"}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ))}
      <path
        d="M140 108 L 182 108 C 184 134, 187 162, 190 190 L 140 190 Z"
        fill={`url(#${ids.dots})`}
      />
      {[38, 162].map((cx) => (
        <g key={cx}>
          <path
            d={`M${cx - 7} 152 L${cx - 7} 134 C ${cx - 7} 124, ${cx + 7} 124, ${cx + 7} 134 L${cx + 7} 152 Z`}
            fill={defeated ? "#3a3a44" : gold}
            stroke={INK}
            strokeWidth="2.5"
            filter={glow}
          />
          <path
            d={`M${cx - 2.5} 128 V152 M${cx + 2.5} 128 V152 M${cx - 7} 141 H${cx + 7}`}
            stroke={INK}
            strokeWidth="2"
          />
        </g>
      ))}
      <Awning cx={38} defeated={defeated} />
      <Awning cx={162} defeated={defeated} />

      {/* the keep: hunched vault body */}
      <path
        d="M54 190 C 57 150, 60 110, 61 70 L61 58 L71 58 L71 70 L78 70 L78 58 L88 58 L88 70 L95 70 L95 58 L105 58 L105 70 L112 70 L112 58 L122 58 L122 70 L129 70 L129 58 L139 58 L139 70 C 140 110, 143 150, 146 190 Z"
        fill="#3b4766"
        stroke={INK}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* shadow side + halftone */}
      <path
        d="M120 72 L 139 72 C 140 110, 143 150, 146 188 L 118 188 C 121 150, 121 110, 120 72 Z"
        fill="#252d47"
      />
      <path
        d="M122 74 L 138 74 C 139 110, 141 150, 144 186 L 122 186 C 124 150, 123 110, 122 74 Z"
        fill={`url(#${ids.dots})`}
      />
      <path
        d="M63 60 L 69 60 L 69 70"
        fill="none"
        stroke="#5d6c96"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 110 C 64 140, 62 160, 61 182"
        fill="none"
        stroke="#5d6c96"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* stone courses: broken ink lines, thick to thin */}
      <path
        d="M66 116 H 88 M 96 110 H 136 M 64 128 H 76 M 118 126 H 140 M 112 110 V 126 M 84 116 V 128 M 126 142 H 142"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M61 70 C 80 74, 120 74, 139 70"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* heavy stone brow (spot black) and slit eyes */}
      <path
        d="M62 80 C 80 78, 92 84, 100 91 C 108 84, 120 78, 138 80 L 138 89 C 122 87, 110 93, 100 100 C 90 93, 78 87, 62 89 Z"
        fill={INK}
      />
      <g filter={glow}>
        <path
          d="M70 94 C 79 94, 88 98, 94 104 C 85 106, 76 104, 70 99 Z"
          fill={eye}
        />
        <path
          d="M130 94 C 121 94, 112 98, 106 104 C 115 106, 124 104, 130 99 Z"
          fill={eye}
        />
      </g>

      {/* the gate: a black mouth with portcullis teeth */}
      <path
        d="M78 190 L78 154 C 78 130, 122 130, 122 154 L122 190 Z"
        fill={INK}
      />
      {!defeated && (
        <ellipse
          cx="100"
          cy="182"
          rx="17"
          ry="6"
          fill={gold}
          opacity="0.85"
          filter={glow}
        />
      )}
      <path
        d="M86 138 V176 M93 135 V178 M100 134 V180 M107 135 V178 M114 138 V176 M80 152 H120 M79 166 H121"
        fill="none"
        stroke="#5d6c96"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M83 176 L86 184 L89 176 M90 178 L93 186 L96 178 M97 180 L100 188 L103 180 M104 178 L107 186 L110 178 M111 176 L114 184 L117 176"
        fill="none"
        stroke="#5d6c96"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* padlock (opens when beaten) */}
      <g
        transform={defeated ? "translate(4 -7) rotate(24 107 152)" : undefined}
      >
        <path
          d="M93 154 V146 C 93 138, 107 138, 107 146 V154"
          fill="none"
          stroke={INK}
          strokeWidth="5.5"
        />
        <path
          d="M93 154 V146 C 93 138, 107 138, 107 146 V154"
          fill="none"
          stroke={defeated ? "#8a8a8a" : gold}
          strokeWidth="2.4"
        />
      </g>
      <rect
        x="90"
        y="151"
        width="20"
        height="16"
        rx="3"
        fill={defeated ? "#8a8a8a" : gold}
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d="M100 156 V162"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* stone claws */}
      <path
        d="M44 190 L50 180 L56 190 Z M55 190 L61 178 L67 190 Z M133 190 L139 178 L145 190 Z M144 190 L150 180 L156 190 Z"
        fill={INK}
      />

      {defeated && (
        <g
          fill="none"
          stroke={INK}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M100 60 L 96 74 L 104 84 L 97 96" strokeWidth="3" />
          <path d="M70 120 L 78 132 L 72 140 L 80 152" strokeWidth="2.5" />
          <path d="M134 98 L 126 112 L 132 120" strokeWidth="2.5" />
          <path d="M24 120 L 30 132 L 26 142" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ rising models */

/** A tier slab: wider at the top than the bottom, slight brush bulge on the sides. */
function slab(yTop: number, yBot: number, hwTop: number, hwBot: number) {
  const mid = (yTop + yBot) / 2;
  return `M${100 - hwBot} ${yBot} C ${100 - (hwBot + hwTop) / 2 - 3} ${mid}, ${100 - hwTop} ${yTop + 6}, ${
    100 - hwTop
  } ${yTop} L ${100 + hwTop} ${yTop} C ${100 + hwTop} ${yTop + 6}, ${100 + (hwBot + hwTop) / 2 + 3} ${mid}, ${
    100 + hwBot
  } ${yBot} Z`;
}

const TIERS: [number, number, number, number][] = [
  [150, 182, 26, 16],
  [114, 150, 40, 27],
  [76, 114, 56, 41],
  [42, 76, 74, 57],
];

const NODES: [number, number][] = [
  [100, 56],
  [74, 52],
  [126, 52],
  [50, 48],
  [150, 48],
  [86, 94],
  [114, 94],
  [64, 90],
  [136, 90],
  [100, 130],
  [80, 128],
  [120, 128],
  [100, 166],
];
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [0, 5],
  [0, 6],
  [1, 5],
  [2, 6],
  [1, 7],
  [2, 8],
  [3, 7],
  [4, 8],
  [5, 9],
  [6, 9],
  [5, 10],
  [6, 11],
  [7, 10],
  [8, 11],
  [9, 12],
  [10, 12],
  [11, 12],
];

function RisingModels({ ids, defeated }: PartProps) {
  const body = defeated ? "#4a4658" : "#40307e";
  const shade = defeated ? "#2f2c3a" : "#271c55";
  const lattice = defeated ? "#55525e" : "#c9a7ff";
  const node = defeated ? "#55525e" : "#efe4ff";
  const eye = defeated ? DEAD_EYE : "#8ff4ff";
  const glow = defeated ? undefined : `url(#${ids.glow})`;
  const upper = defeated ? "rotate(-9 100 114) translate(-4 10)" : undefined;
  return (
    <g>
      <circle
        cx="100"
        cy="70"
        r="80"
        fill={`url(#${ids.aura})`}
        opacity={defeated ? 0.12 : 1}
      />

      {/* the wave it rises from */}
      <path
        d="M6 194 C 16 176, 32 166, 48 172 C 60 176, 62 166, 54 158 C 70 164, 80 184, 100 184 C 120 184, 130 164, 146 158 C 138 166, 140 176, 152 172 C 168 166, 184 176, 194 194 Z"
        fill="#1c1540"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M22 184 C 32 176, 44 174, 52 178 M148 178 C 156 174, 168 176, 178 184 M60 164 C 66 168, 70 174, 72 180"
        fill="none"
        stroke={defeated ? "#55525e" : "#7fe9ff"}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* lower tiers */}
      {TIERS.slice(0, 2).map(([yt, yb, ht, hb], i) => (
        <g key={i}>
          <path
            d={slab(yt, yb, ht, hb)}
            fill={body}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d={`M${100 + ht * 0.35} ${yt} L${100 + ht} ${yt} L${100 + hb} ${yb} L${100 + hb * 0.35} ${yb} Z`}
            fill={shade}
          />
          <path
            d={`M${100 + ht * 0.4} ${yt + 2} L${100 + ht - 2} ${yt + 2} L${100 + hb - 2} ${yb - 2} L${100 + hb * 0.4} ${yb - 2} Z`}
            fill={`url(#${ids.dotsLight})`}
          />
        </g>
      ))}

      <g transform={upper}>
        {/* raised wave-crest arms */}
        <path
          d="M34 56 C 16 54, 4 40, 8 20 C 10 10, 20 4, 28 8 C 22 12, 18 22, 24 30 C 30 38, 40 40, 48 46 Z"
          fill={body}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M166 56 C 184 54, 196 40, 192 20 C 190 10, 180 4, 172 8 C 178 12, 182 22, 176 30 C 170 38, 160 40, 152 46 Z"
          fill={shade}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M30 50 C 18 46, 10 36, 12 22 C 13 15, 18 11, 24 10"
          fill="none"
          stroke={defeated ? "#55525e" : "#7fe9ff"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M170 50 C 182 46, 190 36, 188 22 C 187 15, 182 11, 176 10"
          fill="none"
          stroke={defeated ? "#55525e" : "#7fe9ff"}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.75"
        />
        <g filter={glow}>
          {[
            [26, 9],
            [174, 9],
            [10, 28],
            [190, 28],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="2.6"
              fill={node}
              stroke={INK}
              strokeWidth="1.2"
            />
          ))}
        </g>

        {/* upper tiers, each bigger than the last */}
        {TIERS.slice(2).map(([yt, yb, ht, hb], i) => (
          <g key={i}>
            <path
              d={slab(yt, yb, ht, hb)}
              fill={body}
              stroke={INK}
              strokeWidth={4.5 + i}
              strokeLinejoin="round"
            />
            <path
              d={`M${100 + ht * 0.35} ${yt} L${100 + ht} ${yt} L${100 + hb} ${yb} L${100 + hb * 0.35} ${yb} Z`}
              fill={shade}
            />
            <path
              d={`M${100 + ht * 0.4} ${yt + 2} L${100 + ht - 2} ${yt + 2} L${100 + hb - 2} ${yb - 2} L${100 + hb * 0.4} ${yb - 2} Z`}
              fill={`url(#${ids.dotsLight})`}
            />
          </g>
        ))}
        {/* spot-black overhang shadows under each bigger tier */}
        {TIERS.slice(0, 3).map(([yt, , ht], i) => (
          <path
            key={i}
            d={`M${100 - ht} ${yt + 1} L${100 + ht} ${yt + 1} L${100 + ht - 3} ${yt + 7} L${100 - ht + 3} ${yt + 7} Z`}
            fill={INK}
          />
        ))}

        {/* neural lattice */}
        <g filter={glow}>
          {EDGES.map(([a, b], i) => {
            const [ax, ay] = NODES[a] ?? [100, 100];
            const [bx, by] = NODES[b] ?? [100, 100];
            return (
              <path
                key={i}
                d={`M${ax} ${ay} L${bx} ${by}`}
                stroke={lattice}
                strokeWidth="1.6"
                strokeOpacity="0.85"
              />
            );
          })}
          {NODES.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 0 ? 4 : 2.8}
              fill={node}
              stroke={INK}
              strokeWidth="1.2"
            />
          ))}
        </g>

        {/* hooded head */}
        <path
          d="M77 46 C 74 24, 86 8, 100 6 C 114 8, 126 24, 123 46 Z"
          fill={body}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M84 30 C 92 36, 108 36, 116 30 L 120 46 L 80 46 Z"
          fill={INK}
        />
        <path
          d="M108 10 C 116 16, 121 26, 122 40"
          fill="none"
          stroke={shade}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M89 14 C 85 19, 83 24, 82 30"
          fill="none"
          stroke={lattice}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <g filter={glow}>
          <path d="M85 34 L 97 38 L 96 42 L 86 39 Z" fill={eye} />
          <path d="M115 34 L 103 38 L 104 42 L 114 39 Z" fill={eye} />
        </g>
      </g>

      {defeated && (
        <g
          fill="none"
          stroke={INK}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M70 118 L 80 128 L 74 136 L 84 146" strokeWidth="2.5" />
          <path d="M118 152 L 112 162 L 120 170" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ agent at the gate */

function AgentAtTheGate({ ids, defeated }: PartProps) {
  const rim = defeated ? "#77727f" : "#ff5d7a";
  const hot = defeated ? DEAD_EYE : "#ff3b6b";
  const glow = defeated ? undefined : `url(#${ids.glow})`;
  const plate = "#2a2142";
  const dark = "#120d20";
  const armT = defeated ? "rotate(-112 62 126)" : undefined;
  const headT = defeated ? "rotate(16 100 112) translate(3 10)" : undefined;
  const bars = [46, 62, 78, 122, 138, 154];
  return (
    <g>
      {/* the archway */}
      <path
        d="M8 194 L8 74 C 8 6, 192 6, 192 74 L192 194 Z"
        fill="#3a3270"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M150 26 C 178 40, 184 58, 184 80 L184 194 L192 194 L192 74 C 192 50, 178 30, 150 20 Z"
        fill="#2a2356"
      />
      <path
        d="M16 186 L16 76 C 16 24, 56 16, 80 14"
        fill="none"
        stroke="#8a80dd"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[40, 70, 100, 130, 160].map((x, i) => (
        <path
          key={x}
          d={`M${x + (x - 100) * 0.04} ${[42, 30, 27, 30, 42][i]} L${x + (x - 100) * 0.1} ${[54, 42, 39, 42, 54][i]}`}
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      {/* the shelves beyond */}
      <path
        d="M28 194 L28 78 C 28 32, 172 32, 172 78 L172 194 Z"
        fill="#1b1440"
        stroke={INK}
        strokeWidth="3.5"
      />
      <g opacity={defeated ? 0.95 : 0.85}>
        {[88, 118, 148, 178].map((y) => (
          <path key={y} d={`M30 ${y} H170`} stroke="#5a4fa6" strokeWidth="3" />
        ))}
        {[
          [34, 72, 10, 16],
          [46, 76, 8, 12],
          [136, 70, 12, 18],
          [150, 74, 9, 14],
          [160, 78, 7, 10],
          [34, 102, 9, 16],
          [45, 106, 12, 12],
          [138, 100, 10, 18],
          [150, 104, 12, 14],
          [36, 134, 12, 14],
          [140, 132, 9, 16],
          [151, 136, 11, 12],
        ].map(([x, y, w, hh], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={hh}
            rx="1.5"
            fill={["#7b6fd0", "#5b4fa0", "#6a5cbf"][i % 3]}
          />
        ))}
      </g>
      {/* bars between shopper and shelves */}
      {bars.map((x) => (
        <g key={x}>
          <path
            d={`M${x} ${x < 50 || x > 150 ? 56 : 42} V194`}
            stroke="#2e2760"
            strokeWidth="5"
          />
          <path
            d={`M${x + 1} ${x < 50 || x > 150 ? 56 : 42} V194`}
            stroke="#8a80dd"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
        </g>
      ))}
      <circle
        cx="100"
        cy="86"
        r="60"
        fill={`url(#${ids.aura})`}
        opacity={defeated ? 0.1 : 1}
      />

      {/* the automaton: torso */}
      <path
        d="M38 196 C 38 152, 56 124, 82 116 L 118 116 C 144 124, 162 152, 162 196 Z"
        fill={plate}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* shadow side, halftone, rim light */}
      <path
        d="M112 118 L 118 116 C 144 124, 162 152, 162 196 L 124 196 C 126 162, 122 136, 112 118 Z"
        fill={dark}
      />
      <path
        d="M118 124 C 138 134, 152 160, 154 194 L 128 194 C 128 164, 126 142, 118 124 Z"
        fill={`url(#${ids.dots})`}
      />
      <path
        d="M122 120 C 144 130, 156 156, 158 194"
        fill="none"
        stroke={rim}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* chest plate */}
      <path
        d="M68 140 C 82 150, 118 150, 132 140 L 126 176 C 112 184, 88 184, 74 176 Z"
        fill={dark}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M100 150 V 182"
        stroke={rim}
        strokeWidth="1.5"
        strokeOpacity="0.5"
      />
      <circle
        cx="100"
        cy="160"
        r="7.5"
        fill={hot}
        stroke={INK}
        strokeWidth="2.2"
        filter={glow}
      />
      {/* pauldrons */}
      <path
        d="M46 138 C 46 120, 66 108, 86 116 C 80 128, 64 138, 46 138 Z"
        fill={plate}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M154 138 C 154 120, 134 108, 114 116 C 120 128, 136 138, 154 138 Z"
        fill={dark}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M140 118 C 148 122, 152 128, 153 134"
        fill="none"
        stroke={rim}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* gripping arm on a bar */}
      <path
        d="M148 136 C 160 148, 162 160, 156 170"
        fill="none"
        stroke={INK}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M148 136 C 160 148, 162 160, 156 170"
        fill="none"
        stroke={dark}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M156 146 C 160 154, 160 160, 158 166"
        fill="none"
        stroke={rim}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M144 166 C 146 158, 160 158, 164 166 L 162 182 C 156 188, 146 188, 142 180 Z"
        fill={dark}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M144 172 H 161 M 144 178 H 159"
        stroke={rim}
        strokeWidth="1.4"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />

      {/* raised arm, palm out: halt */}
      <g transform={armT}>
        <path
          d="M62 126 C 46 122, 36 114, 34 98 L 35 82"
          fill="none"
          stroke={INK}
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M62 126 C 46 122, 36 114, 34 98 L 35 82"
          fill="none"
          stroke={plate}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 118 C 37 110, 36 102, 37 94"
          fill="none"
          stroke={dark}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M22 82 C 19 72, 21 62, 23 54 C 24 49, 29 49, 29 54 L 29 62 L 30 46 C 30 41, 36 41, 36 46 L 36 61 L 38 46 C 38 41, 44 41, 44 46 L 43 62 L 46 51 C 47 46, 52 47, 51 52 L 48 68 C 51 63, 56 62, 58 65 C 53 74, 50 82, 46 88 C 39 93, 26 92, 22 82 Z"
          fill={plate}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M33 62 V 70 M 40 62 V 70"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx="35"
          cy="78"
          r="5.5"
          fill="none"
          stroke={hot}
          strokeWidth="2.4"
          filter={glow}
        />
      </g>

      {/* head */}
      <g transform={headT}>
        <path
          d="M89 104 L 111 104 L 113 120 L 87 120 Z"
          fill={dark}
          stroke={INK}
          strokeWidth="3"
        />
        <path
          d="M82 64 C 72 52, 68 38, 58 26 C 72 32, 84 44, 92 58 Z"
          fill={dark}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M118 64 C 128 52, 132 38, 142 26 C 128 32, 116 44, 108 58 Z"
          fill={dark}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M78 76 C 78 48, 122 48, 122 76 L 126 104 C 126 118, 74 118, 74 104 Z"
          fill={plate}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M104 52 C 116 56, 121 66, 122 78 L 126 104 C 126 110, 116 114, 104 115 C 112 100, 112 70, 104 52 Z"
          fill={dark}
        />
        <path
          d="M112 56 C 120 62, 123 78, 124 100"
          fill="none"
          stroke={rim}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M78 84 C 92 75, 108 75, 122 84 L 120 95 C 107 87, 93 87, 80 95 Z"
          fill={INK}
        />
        <path
          d="M81 86 C 93 78, 107 78, 119 86 L 118 92 C 106 85, 94 85, 82 92 Z"
          fill={hot}
          filter={glow}
        />
        {!defeated && (
          <path
            d="M88 85 H 97"
            stroke="#ffd0da"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
        <path
          d="M84 104 C 94 108, 106 108, 116 104"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {defeated && (
          <path
            d="M97 78 L 101 86 L 96 92 L 102 100"
            fill="none"
            stroke="#d6d6de"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>

      <path
        d="M6 194 H194"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {defeated && (
        <g
          fill="none"
          stroke="#d6d6de"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        >
          <path d="M92 140 L 98 150 L 92 160 L 100 170" strokeWidth="2" />
          <path d="M132 150 L 140 164" strokeWidth="1.8" />
        </g>
      )}
    </g>
  );
}

const AURA: Record<BossId, string> = {
  "walled-marketplace": "#ffb547",
  "rising-models": "#9b6bff",
  "agent-at-the-gate": "#ff3b6b",
};

/**
 * The three industry-threat villains, in the INK (comic) language: brush contours with
 * weight variation, spot blacks, flat colour, one shadow tone, halftone, glowing eyes.
 */
export function BossSilhouette({
  id,
  defeated = false,
  size = 320,
}: BossSilhouetteProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids: Ids = {
    glow: `${uid}-boss-glow`,
    dots: `${uid}-boss-dots`,
    dotsLight: `${uid}-boss-dotsl`,
    aura: `${uid}-boss-aura`,
  };
  return (
    <svg
      className={`art-boss art-boss--${id}${defeated ? " art-boss--defeated" : ""}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <defs>
        <filter id={ids.glow} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern
          id={ids.dots}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2.5" cy="2.5" r="1" fill="#05070f" fillOpacity="0.55" />
        </pattern>
        <pattern
          id={ids.dotsLight}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2.5" cy="2.5" r="0.9" fill="#05030f" fillOpacity="0.45" />
        </pattern>
        <radialGradient id={ids.aura}>
          <stop offset="0" stopColor={AURA[id]} stopOpacity="0.5" />
          <stop offset="0.6" stopColor={AURA[id]} stopOpacity="0.14" />
          <stop offset="1" stopColor={AURA[id]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="194" rx="86" ry="5" fill="#000000" opacity="0.28" />
      <g className="art-boss__figure">
        {id === "walled-marketplace" && (
          <WalledMarketplace ids={ids} defeated={defeated} />
        )}
        {id === "rising-models" && (
          <RisingModels ids={ids} defeated={defeated} />
        )}
        {id === "agent-at-the-gate" && (
          <AgentAtTheGate ids={ids} defeated={defeated} />
        )}
      </g>
    </svg>
  );
}
