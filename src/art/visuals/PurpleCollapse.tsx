import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const CX = 320;
const CY = 172;

/** What kind of spelling a tag is; sets its lettering and paper. */
type Kind = 'shade' | 'lang' | 'product' | 'code' | 'typo';

/**
 * Each real variety gets its own tint (lighter for lavender and periwinkle, deeper for plum and
 * indigo...) and a lettering style by kind. Unknown words fall back to a plain purple shade.
 */
const VARIETY: Record<string, readonly [Kind, string]> = {
  purple: ['shade', '#8b4fe0'],
  purpel: ['typo', '#9257dc'],
  prpl: ['code', '#7a3fc8'],
  violet: ['lang', '#7f5bdc'],
  morado: ['lang', '#6e2c9e'],
  lila: ['lang', '#c3a0ec'],
  viola: ['lang', '#9a5fd0'],
  indigo: ['shade', '#3f2a9c'],
  periwinkle: ['shade', '#a3a8f2'],
  lavender: ['shade', '#c8b0f0'],
  plum: ['shade', '#6b2457'],
  mauve: ['shade', '#c08bb8'],
  'royal purple': ['product', '#6a2fb8'],
  'grape crush': ['product', '#6f2d8f'],
  'midnight orchid': ['product', '#3d2268'],
  'purple/dk': ['code', '#5a2a8f'],
  'dk purple': ['code', '#55278a'],
  purplish: ['shade', '#a476dc'],
};
/** Lettering per kind: font class, size (px), average glyph width (em), ink, paper. */
const KIND: Record<Kind, readonly [string, number, number, string, string]> = {
  shade: ['vis-cond', 21, 0.5, '#4a1f78', '#ffffff'],
  lang: ['vis-serif', 19, 0.66, '#5b2a86', '#fffaf0'],
  product: ['vis-hand', 20, 0.5, '#6a1b9a', '#fff4d8'],
  code: ['vis-mono', 17, 0.62, '#3d2a5c', '#eef1f6'],
  typo: ['vis-hand', 20, 0.52, '#7b3fc4', '#ffffff'],
};

const TAG_H = 34;
const SW = 13;
const PAD_L = 9;
const GAP = 7;
const PAD_R = 11;
/** Tag width from its word: left pad + swatch + gap + text + right pad. */
function tagW(word: string, kind: Kind): number {
  const [, size, em] = KIND[kind];
  return Math.round(PAD_L + SW + GAP + word.length * size * em + PAD_R);
}

/** Which spellings sit where (by index): a ring of rows and columns around the chip. */
const TOP = [0, 2, 3, 10, 5, 4];
const BOTTOM = [6, 14, 13, 11];
const LEFT = [1, 8, 7, 15];
const RIGHT = [9, 12, 16, 17];
const TILT = [-5, 4, -3, 5, -4, 3, -6, 4, -2, 6, -5, 3, 4, -4, 5, -3, 2, -5];

interface Placed {
  x: number;
  y: number;
  w: number;
  kind: Kind;
  tint: string;
}

function variety(word: string): readonly [Kind, string] {
  return VARIETY[word.toLowerCase()] ?? ['shade', '#8b4fe0'];
}

/** Spread one row across the width, gaps shared evenly. */
function row(ids: number[], words: readonly string[], y: number, out: Map<number, Placed>) {
  const ws = ids.map((i) => tagW(words[i] ?? '', variety(words[i] ?? '')[0]));
  const total = ws.reduce((a, b) => a + b, 0);
  const gap = (636 - total) / Math.max(1, ids.length - 1);
  let x = 2;
  ids.forEach((i, k) => {
    const w = ws[k] ?? 0;
    const [kind, tint] = variety(words[i] ?? '');
    out.set(i, { x: x + w / 2, y: y + (k % 2 ? 5 : 0), w, kind, tint });
    x += w + gap;
  });
}

function column(ids: number[], words: readonly string[], cx: number, y0: number, y1: number, out: Map<number, Placed>) {
  const step = ids.length > 1 ? (y1 - y0) / (ids.length - 1) : 0;
  ids.forEach((i, k) => {
    const [kind, tint] = variety(words[i] ?? '');
    const w = tagW(words[i] ?? '', kind);
    out.set(i, { x: cx + (k % 2 ? 4 : -4) * Math.sign(cx - CX), y: y0 + k * step, w, kind, tint });
  });
}

function layout(words: readonly string[]): Placed[] {
  const out = new Map<number, Placed>();
  row(TOP, words, 40, out);
  row(BOTTOM, words, 306, out);
  column(LEFT, words, 84, 98, 248, out);
  column(RIGHT, words, 552, 98, 248, out);
  return words.map((w, i) => out.get(i) ?? { x: CX, y: CY, w: tagW(w, 'shade'), kind: 'shade', tint: '#8b4fe0' });
}

/** One tag: a tinted swatch and the word in its own lettering. Centred on 0,0. */
function Tag({ word, p, ghost }: { word: string; p: Placed; ghost?: boolean }) {
  const [font, , , ink, paper] = KIND[p.kind];
  const x0 = -p.w / 2;
  return (
    <g>
      {!ghost && <rect x={x0 + 3} y={-TAG_H / 2 + 3} width={p.w} height={TAG_H} rx="5" className="vis-ink-shadow" />}
      <rect
        x={x0}
        y={-TAG_H / 2}
        width={p.w}
        height={TAG_H}
        rx={p.kind === 'code' ? 2 : 5}
        fill={paper}
        className={ghost ? 'vis-purple__ghost-tag' : `vis-ink-stroke vis-purple__paper--${p.kind}`}
      />
      <rect x={x0 + PAD_L} y={-SW / 2} width={SW} height={SW} rx={p.kind === 'code' ? 1 : 4} fill={p.tint} className="vis-purple__sw" />
      <text x={x0 + PAD_L + SW + GAP} y="7" fill={ink} className={`vis-purple__word ${font}`}>
        {word}
      </text>
      {p.kind === 'typo' && <path className="vis-purple__squiggle" d={`M${x0 + 34} 12 q3 -4 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0`} />}
    </g>
  );
}

/** Chapter 2 signature: eighteen real varieties of purple collapse into one clean colour family. */
export function PurpleCollapse({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { spellings, family } = visualText.purpleCollapse;
  const placed = layout(spellings);
  const pipX0 = -37;
  return (
    <svg
      key={run}
      className={`vis vis-purple${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`${spellings.join(', ')} → ${family}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <linearGradient id={`${id}-sw`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a3ff" />
          <stop offset="0.5" stopColor="#8b4fe0" />
          <stop offset="1" stopColor="#5b2a9e" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* spokes left behind: every spelling now points at one family */}
      <g className="vis-purple__spokes">
        {placed.map(({ x, y }, i) => (
          <g key={i}>
            <path className="vis-purple__spoke" d={`M${x} ${y} L${CX} ${CY}`} style={cssVars({ '--d': `${900 + i * 18}ms` })} />
            <path className="vis-purple__node" d={`M${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} L${x - 5} ${y} Z`} style={cssVars({ '--d': `${900 + i * 18}ms` })} />
          </g>
        ))}
      </g>

      {/* what stays behind: every spelling, faded, still on its spoke */}
      <g className="vis-purple__ghosts">
        {spellings.map((word, i) => {
          const p = placed[i]!;
          return (
            <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${TILT[i % TILT.length] ?? 0})`} className="vis-purple__ghost">
              <Tag word={word} p={p} ghost />
            </g>
          );
        })}
      </g>

      {/* the chaos: tags that tumble into the centre */}
      {spellings.map((word, i) => {
        const p = placed[i]!;
        const rot = TILT[i % TILT.length] ?? 0;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <g
              className="vis-purple__tag"
              style={cssVars({
                '--dx': `${CX - p.x}px`,
                '--dy': `${CY - p.y}px`,
                '--r': `${rot}deg`,
                '--spin': `${rot > 0 ? 300 : -300}deg`,
                '--d': `${380 + ((i * 7) % 18) * 22}ms`,
              })}
            >
              <Tag word={word} p={p} />
            </g>
          </g>
        );
      })}

      {/* the order: one System chip */}
      <g transform={`translate(${CX} ${CY})`}>
        <g className="vis-purple__chip">
          <rect x="-150" y="-60" width="300" height="120" rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
          <path className="vis-corner" d="M-156 -44 V-66 H-134 M156 44 V66 H134" />
          <rect x="-126" y="-40" width="64" height="64" rx="8" fill={`url(#${id}-sw)`} className="vis-purple__swatch" />
          <rect x="-126" y="-40" width="64" height="64" rx="8" fill={`url(#${id}-dots)`} opacity="0.25" />
          <text x="-44" y="4" className="vis-purple__family">
            {family}
          </text>
          {/* one pip per variety, each in its own tint: all of them now live here */}
          <g className="vis-purple__pips">
            {placed.map((p, i) => (
              <rect key={i} x={pipX0 + i * 10 - 3} y="20" width="6" height="6" style={{ fill: p.tint }} transform={`rotate(45 ${pipX0 + i * 10} 23)`} />
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
