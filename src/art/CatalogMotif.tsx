import { useId } from "react";
import type { CSSProperties } from "react";
import "./art.css";

export interface CatalogMotifProps {
  /** 0 smallest … 4 largest. */
  tier: 0 | 1 | 2 | 3 | 4;
  size?: number;
}

type Tier = CatalogMotifProps["tier"];

/** Position, scale and opacity of one card at one tier. */
interface Pose {
  x: number;
  y: number;
  s: number;
  o: number;
}
const p = (x: number, y: number, s: number, o = 1): Pose => ({ x, y, s, o });
/** Hidden pose: parked where the card will appear, shrunk and transparent, so it grows in. */
const h = (x: number, y: number, s: number): Pose => p(x, y, s * 0.55, 0);

/** The central card: the same object at every tier. */
const MAIN: Record<Tier, Pose> = {
  0: p(0, 2, 1.15),
  1: p(-6, 8, 1.12),
  2: p(0, 0, 1.08),
  3: p(0, 0, 1.0),
  4: p(0, 0, 1.08),
};

/** Satellite cards, one row of five poses (tier 0 … 4) each. */
const SATS: [Pose, Pose, Pose, Pose, Pose][] = [
  // A: the second card behind at tier 1, then top-left
  [
    h(18, -14, 1.45),
    p(20, -16, 1.45),
    p(-60, -34, 0.8),
    p(-70, -62, 0.82),
    p(-68, -64, 0.82),
  ],
  // B: top-right
  [
    h(60, -34, 0.8),
    h(60, -34, 0.8),
    p(60, -34, 0.8),
    p(70, -62, 0.82),
    p(68, -64, 0.82),
  ],
  // C: bottom-left
  [
    h(-60, 36, 0.8),
    h(-60, 36, 0.8),
    p(-60, 36, 0.8),
    p(-70, 62, 0.82),
    p(-68, 64, 0.82),
  ],
  // D: bottom-right
  [
    h(60, 36, 0.8),
    h(60, 36, 0.8),
    p(60, 36, 0.8),
    p(70, 62, 0.82),
    p(68, 64, 0.82),
  ],
  // E, F: the legendary flank cards
  [
    h(-90, 0, 0.66),
    h(-90, 0, 0.66),
    h(-90, 0, 0.66),
    h(-90, 0, 0.66),
    p(-90, 0, 0.66),
  ],
  [
    h(90, 0, 0.66),
    h(90, 0, 0.66),
    h(90, 0, 0.66),
    h(90, 0, 0.66),
    p(90, 0, 0.66),
  ],
];

/** Where the identity-resolution links land (tier 3 and 4 satellite centres). */
const LINKS: { x: number; y: number; from: Tier }[] = [
  { x: -68, y: -64, from: 3 },
  { x: 68, y: -64, from: 3 },
  { x: -68, y: 64, from: 3 },
  { x: 68, y: 64, from: 3 },
  { x: -90, y: 0, from: 4 },
  { x: 90, y: 0, from: 4 },
];

const RING_NODES = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
  return { x: Math.cos(a) * 98, y: Math.sin(a) * 98, big: i % 3 === 0 };
});

const pose = (q: Pose): CSSProperties => ({
  transform: `translate(${q.x}px, ${q.y}px) scale(${q.s})`,
  opacity: q.o,
});
const show = (on: boolean): CSSProperties => ({ opacity: on ? 1 : 0 });

/** Small product card (satellite). Drawn centred on 0,0. */
function MiniCard() {
  return (
    <>
      <rect
        className="art-cat__mini"
        x="-20"
        y="-26"
        width="40"
        height="52"
        rx="5"
      />
      <rect
        className="art-cat__mini-img"
        x="-14"
        y="-20"
        width="12"
        height="12"
        rx="2"
      />
      <rect
        className="art-cat__bar-hi art-cat__fine"
        x="1"
        y="-19"
        width="13"
        height="3.5"
        rx="1"
      />
      <rect
        className="art-cat__bar-cy art-cat__fine"
        x="1"
        y="-12.5"
        width="9"
        height="3"
        rx="1"
      />
      <path
        className="art-cat__dia art-cat__fine"
        d="M-14 3 l3 -3 l3 3 l-3 3 Z M-14 13 l3 -3 l3 3 l-3 3 Z"
      />
      <rect
        className="art-cat__bar art-cat__fine"
        x="-5"
        y="1.5"
        width="19"
        height="3"
        rx="1"
      />
      <rect
        className="art-cat__bar art-cat__fine"
        x="-5"
        y="11.5"
        width="14"
        height="3"
        rx="1"
      />
    </>
  );
}

/**
 * The hero's legendary item: product-catalog data. One card at tier 0 grows into a small
 * catalog, a structured grid, a connected (identity-resolved) catalog, and finally a
 * legendary, gold-keyed catalog an AI agent can rely on. System (HUD) visual language.
 */
export function CatalogMotif({ tier, size = 120 }: CatalogMotifProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const glowId = `${uid}-cat-glow`;
  const auraId = `${uid}-cat-aura`;
  const compact = size < 72;
  const legendary = tier === 4;

  return (
    <svg
      className={`art-cat art-cat--t${tier}${compact ? " art-cat--compact" : ""}${
        legendary ? " art-cat--legendary" : ""
      }`}
      width={size}
      height={size}
      viewBox="-106 -106 212 212"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={auraId}>
          <stop
            offset="0"
            stopColor="var(--art-cat-gold, #ffcf4a)"
            stopOpacity="0.55"
          />
          <stop
            offset="0.55"
            stopColor="var(--art-cat-gold, #ffcf4a)"
            stopOpacity="0.16"
          />
          <stop
            offset="1"
            stopColor="var(--art-cat-gold, #ffcf4a)"
            stopOpacity="0"
          />
        </radialGradient>
        <radialGradient id={`${auraId}-c`}>
          <stop
            offset="0"
            stopColor="var(--art-cat-key, #7fe9ff)"
            stopOpacity="0.4"
          />
          <stop
            offset="0.55"
            stopColor="var(--art-cat-key, #7fe9ff)"
            stopOpacity="0.1"
          />
          <stop
            offset="1"
            stopColor="var(--art-cat-key, #7fe9ff)"
            stopOpacity="0"
          />
        </radialGradient>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* legendary aura */}
      <circle
        className="art-cat__fade"
        r="92"
        fill={`url(#${auraId}-c)`}
        style={show(tier === 3)}
      />
      <circle
        className="art-cat__fade"
        r="104"
        fill={`url(#${auraId})`}
        style={show(legendary)}
      />

      {/* outer ring of nodes (tier 4) */}
      <g
        className="art-cat__ring-wrap art-cat__fade"
        style={{
          ...show(legendary),
          transform: `scale(${legendary ? 1 : 0.8})`,
        }}
      >
        <g className="art-cat__ring">
          <circle className="art-cat__orbit" r="98" />
          {RING_NODES.map((n, i) =>
            n.big ? (
              <path
                key={i}
                className="art-cat__ring-node art-cat__ring-node--big"
                d={`M${n.x} ${n.y - 6} l6 6 l-6 6 l-6 -6 Z`}
              />
            ) : (
              <circle
                key={i}
                className="art-cat__ring-node"
                cx={n.x}
                cy={n.y}
                r="3.2"
              />
            ),
          )}
        </g>
      </g>

      {/* identity-resolution links (tier 3+) */}
      <g filter={legendary ? `url(#${glowId})` : undefined}>
        {LINKS.map((l, i) => (
          <g key={i} className="art-cat__fade" style={show(tier >= l.from)}>
            <path className="art-cat__link" d={`M0 0 L${l.x} ${l.y}`} />
            <path
              className="art-cat__link-node"
              d={`M${l.x * 0.55} ${l.y * 0.55 - 5} l5 5 l-5 5 l-5 -5 Z`}
            />
          </g>
        ))}
      </g>

      {/* satellite cards */}
      {SATS.map((poses, i) => (
        <g key={i} className="art-cat__move" style={pose(poses[tier])}>
          <MiniCard />
        </g>
      ))}

      {/* the central card */}
      <g className="art-cat__move" style={pose(MAIN[tier])}>
        {/* stack depth (tier 2+) */}
        <g className="art-cat__fade" style={show(tier >= 2)}>
          <rect
            className="art-cat__ghost"
            x="-24"
            y="-50"
            width="64"
            height="84"
            rx="7"
          />
          <rect
            className="art-cat__ghost"
            x="-28"
            y="-46"
            width="64"
            height="84"
            rx="7"
          />
        </g>
        <rect
          className="art-cat__main"
          x="-32"
          y="-42"
          width="64"
          height="84"
          rx="7"
          filter={legendary ? `url(#${glowId})` : undefined}
        />
        {/* product image */}
        <rect
          className="art-cat__img"
          x="-24"
          y="-34"
          width="24"
          height="24"
          rx="3"
        />
        <path
          className="art-cat__img-ink"
          d="M-20 -13 C -18 -24, -6 -24, -4 -13 Z"
        />
        <circle className="art-cat__img-ink" cx="-8" cy="-27" r="2.6" />
        {/* title + subtitle */}
        <rect
          className="art-cat__bar-hi"
          x="5"
          y="-33"
          width="20"
          height="6"
          rx="2"
        />
        <rect
          className="art-cat__bar-cy"
          x="5"
          y="-23"
          width="14"
          height="5"
          rx="2"
        />
        <rect
          className="art-cat__bar-cy art-cat__fine"
          x="5"
          y="-15"
          width="18"
          height="3"
          rx="1.5"
          opacity={0.55}
        />
        {/* tier 0: a single plain line */}
        <g className="art-cat__fade" style={show(tier === 0)}>
          <rect
            className="art-cat__bar"
            x="-24"
            y="2"
            width="44"
            height="5"
            rx="2"
          />
          <rect
            className="art-cat__bar art-cat__fine"
            x="-24"
            y="14"
            width="28"
            height="5"
            rx="2"
            opacity={0.6}
          />
        </g>
        {/* tier 1+: structured attribute rows */}
        <g className="art-cat__fade" style={show(tier >= 1)}>
          {[0, 11, 22].map((y, i) => (
            <g key={y}>
              <path
                className="art-cat__dia"
                d={`M-25 ${y + 2} l4 -4 l4 4 l-4 4 Z`}
              />
              <rect
                className="art-cat__bar"
                x="-13"
                y={y}
                width={[38, 30, 34][i]}
                height="4.5"
                rx="2"
              />
            </g>
          ))}
          <rect
            className="art-cat__bar art-cat__fine"
            x="-13"
            y="33"
            width="24"
            height="4.5"
            rx="2"
            opacity={0.6}
          />
          <path
            className="art-cat__dia art-cat__fine"
            d="M-25 35 l4 -4 l4 4 l-4 4 Z"
          />
        </g>
      </g>
    </svg>
  );
}
