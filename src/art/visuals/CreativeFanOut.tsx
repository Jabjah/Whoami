import type { ReactNode } from 'react';
import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const SRC = { x: 66, y: 186, s: 100 };

/** Parses "9:16" into a numeric width/height ratio. */
function ratioOf(r: string): number {
  const [w, h] = r.split(':').map(Number);
  return w && h ? w / h : 1;
}

/** The product: one inked table lamp, drawn in a 60×100 box centred on (0,0). */
function Lamp({ id, glow }: { id: string; glow?: boolean }) {
  return (
    <g>
      {glow && <circle cx="0" cy="-6" r="46" fill={`url(#${id}-warm)`} />}
      <path className="vis-fan__shade" d="M-12 -46 H12 L26 -14 H-26 Z" />
      <path className="vis-fan__shade-hi" d="M-6 -42 L-16 -18" />
      <path className="vis-ink-line vis-ink-line--heavy" d="M0 -14 V36" />
      <path className="vis-fan__base" d="M-18 44 C -18 34, 18 34, 18 44 Z" />
    </g>
  );
}

interface Scene {
  ratio: string;
  bg: ReactNode;
  lamp: { x: number; y: number; s: number; glow?: boolean };
}

/** Chapter 3, beat 3: one catalog image fans out into lifestyle creative in every aspect ratio. */
export function CreativeFanOut({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const ratios = visualText.creativeFanOut.ratios;

  // Each creative: a little scene drawn in a box of the right ratio, centred on (0,0).
  const scene = (ratio: string, w: number, h: number): Scene => {
    const hw = w / 2;
    const hh = h / 2;
    const r = ratioOf(ratio);
    if (r < 0.7) {
      // tall: reading corner with a plant
      return {
        ratio,
        bg: (
          <>
            <rect x={-hw} y={-hh} width={w} height={h} fill="#9fd8d2" />
            <rect x={-hw} y={hh - 44} width={w} height="44" fill="#d98b5f" />
            <path d={`M${-hw} ${hh - 44} H${hw}`} className="vis-ink-line" />
            <path d={`M${hw - 30} ${hh - 50} L${hw - 22} ${hh - 20} H${hw - 6} L${hw + 2} ${hh - 50} Z`} fill="#e9eef2" className="vis-ink-stroke" />
            <path d={`M${hw - 14} ${hh - 50} C ${hw - 40} ${hh - 90}, ${hw - 44} ${hh - 130}, ${hw - 20} ${hh - 160} M${hw - 14} ${hh - 50} C ${hw - 6} ${hh - 100}, ${hw + 8} ${hh - 120}, ${hw + 2} ${hh - 150}`} className="vis-fan__leaf" />
            <rect x={-hw + 10} y={hh - 70} width="44" height="26" fill="#ffffff" className="vis-ink-stroke" />
          </>
        ),
        lamp: { x: -hw + 32, y: hh - 100, s: 0.62, glow: true },
      };
    }
    if (r < 0.9) {
      // 4:5: night bedside with a window and moon
      return {
        ratio,
        bg: (
          <>
            <rect x={-hw} y={-hh} width={w} height={h} fill="#22335a" />
            <rect x={-hw + 44} y={-hh + 16} width={w * 0.42} height={h * 0.36} fill="#3e6496" className="vis-ink-stroke" />
            <circle cx={-hw + 44 + w * 0.28} cy={-hh + 16 + h * 0.12} r="8" fill="#fff4d8" />
            <path d={`M${-hw + 44 + w * 0.21} ${-hh + 16} V${-hh + 16 + h * 0.36} M${-hw + 44} ${-hh + 16 + h * 0.18} H${-hw + 44 + w * 0.42}`} className="vis-ink-line" />
            <rect x={-hw} y={hh - 34} width={w} height="34" fill="#141f3a" />
            <rect x={-hw + 10} y={hh - 62} width={w / 2 - 8} height="40" fill="#c98a66" className="vis-ink-stroke" />
          </>
        ),
        lamp: { x: -hw + 10 + (w / 2 - 8) / 2, y: hh - 88, s: 0.58, glow: true },
      };
    }
    if (r < 1.3) {
      // 1:1: living room, sofa and side table
      return {
        ratio,
        bg: (
          <>
            <rect x={-hw} y={-hh} width={w} height={h} fill="#ffc8a8" />
            <rect x={-hw} y={hh - 30} width={w} height="30" fill="#b9704a" />
            <path d={`M${hw + 4} ${hh - 30} V${hh - 70} C ${hw - 20} ${hh - 84}, ${hw - 70} ${hh - 84}, ${hw - 86} ${hh - 70} V${hh - 30} Z`} fill="#3e6496" className="vis-ink-stroke" />
            <path d={`M${hw + 4} ${hh - 50} H${hw - 86}`} className="vis-ink-line" />
            <rect x={-hw + 12} y={hh - 58} width="40" height="28" fill="#fff4d8" className="vis-ink-stroke" />
            <rect x={hw - 64} y={-hh + 22} width="34" height="26" fill="#fff4d8" className="vis-ink-stroke" />
          </>
        ),
        lamp: { x: -hw + 32, y: hh - 84, s: 0.56, glow: true },
      };
    }
    // wide: desk under a window
    return {
      ratio,
      bg: (
        <>
          <rect x={-hw} y={-hh} width={w} height={h} fill="#ffe9a3" />
          <rect x={-hw + 18} y={-hh + 12} width={w * 0.42} height={h * 0.5} fill="#7fd3f0" className="vis-ink-stroke" />
          <path d={`M${-hw + 22} ${-hh + 12 + h * 0.5} V${-hh + 12 + h * 0.3} H${-hw + 34} V${-hh + 12 + h * 0.18} H${-hw + 48} V${-hh + 12 + h * 0.34} H${-hw + 60} V${-hh + 12 + h * 0.24} H${-hw + 72} V${-hh + 12 + h * 0.5}`} fill="#3e6496" />
          <rect x={-hw} y={hh - 30} width={w} height="30" fill="#8a5a3c" />
          <path d={`M${-hw} ${hh - 30} H${hw}`} className="vis-ink-line vis-ink-line--heavy" />
          <path d={`M${hw - 92} ${hh - 30} L${hw - 84} ${hh - 58} H${hw - 46} L${hw - 40} ${hh - 30} Z`} fill="#e9eef2" className="vis-ink-stroke" />
        </>
      ),
      lamp: { x: -16, y: hh - 54, s: 0.55, glow: true },
    };
  };

  // Layout: cards held like a hand, left to right from tallest to widest.
  const order = [...ratios].sort((a, b) => ratioOf(a) - ratioOf(b));
  const H_MAX = 170;
  const W_MAX = 190;
  const sizes = order.map((r) => {
    const k = ratioOf(r);
    let h = H_MAX;
    let w = h * k;
    if (w > W_MAX) {
      w = W_MAX;
      h = w / k;
    }
    if (k > 0.9 && k < 1.3) {
      w = 132;
      h = 132;
    }
    return { r, w: Math.round(w), h: Math.round(h) };
  });
  const ROT = [-9, -3, 3, 8];
  const CY = [192, 176, 176, 196];
  const OVERLAP = 30;
  let cursor = 152;
  const cards = sizes.map((s, i) => {
    const cx = cursor + s.w / 2;
    cursor += s.w - OVERLAP;
    return { ...s, cx, cy: CY[i] ?? 180, rot: ROT[i] ?? 0, i };
  });

  return (
    <svg
      key={run}
      className={`vis vis-fan${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={ratios.join(' · ')}
    >
      <defs>
        <radialGradient id={`${id}-warm`}>
          <stop offset="0" stopColor="#fff3a8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffcf4a" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        {cards.map((c) => (
          <clipPath key={c.r} id={`${id}-clip-${c.i}`}>
            <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} />
          </clipPath>
        ))}
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* source: the plain catalog image */}
      <g transform={`translate(${SRC.x} ${SRC.y})`}>
        <g className="vis-fan__src">
          <rect x={-SRC.s / 2 + 5} y={-SRC.s / 2 + 5} width={SRC.s} height={SRC.s} className="vis-ink-shadow" />
          <rect x={-SRC.s / 2} y={-SRC.s / 2} width={SRC.s} height={SRC.s} className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" />
          <ellipse cx="0" cy="44" rx="30" ry="5" className="vis-fan__floor" />
          <g transform="translate(0 2) scale(0.92)">
            <Lamp id={id} />
          </g>
        </g>
      </g>

      {/* spark between source and the hand */}
      <g transform="translate(134 186)">
        <path className="vis-fan__spark" d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" filter={`url(#${id}-glow)`} />
      </g>

      {/* the hand of creatives */}
      {cards.map((c) => {
        const sc = scene(c.r, c.w, c.h);
        return (
          <g key={c.r} transform={`translate(${c.cx} ${c.cy})`}>
            <g
              className="vis-fan__card"
              style={cssVars({
                '--dx': `${SRC.x - c.cx}px`,
                '--dy': `${SRC.y - c.cy}px`,
                '--rot': `${c.rot}deg`,
                '--d': `${250 + c.i * 140}ms`,
              })}
            >
              <rect x={-c.w / 2 - 2} y={-c.h / 2 + 4} width={c.w + 8} height={c.h + 4} className="vis-ink-shadow" />
              <g clipPath={`url(#${id}-clip-${c.i})`}>
                {sc.bg}
                <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} fill={`url(#${id}-dots)`} opacity="0.18" />
                <g transform={`translate(${sc.lamp.x} ${sc.lamp.y}) scale(${sc.lamp.s})`}>
                  <Lamp id={id} glow={sc.lamp.glow} />
                </g>
              </g>
              <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} className="vis-ink-stroke vis-ink-stroke--heavy vis-nofill" />
              <g transform={`translate(${-c.w / 2 + 6} ${-c.h / 2 - 14})`}>
                <rect width={c.r.length * 11 + 16} height="26" className="vis-caption" />
                <text x={(c.r.length * 11 + 16) / 2} y="20" textAnchor="middle" className="vis-caption__txt vis-caption__txt--mono">
                  {c.r}
                </text>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
