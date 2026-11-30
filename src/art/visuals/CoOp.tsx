import { useId } from 'react';
import { visualText } from '../../content';
import { Avatar } from '../Avatar';
import { CatalogMotif } from '../CatalogMotif';
import { cssVars, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './CoOp.css';

/* viewBox 600×612: 1 unit ≈ 1 stage px at the panel's size. Two player slots over one shared objective. */
const W = 600;
const H = 612;

const SLOT = { y: 70, w: 262, h: 334 } as const;
const P1 = { x: 22, cx: 22 + SLOT.w / 2 } as const;
const P2 = { x: W - 22 - SLOT.w, cx: W - 22 - SLOT.w / 2 } as const;

const AVATAR = 132;
const OBJ = { x: 128, y: 470, w: 344, h: 124 } as const;
const MOTIF = 108;
/** Where both connectors meet: the top edge of the objective card. */
const MEET = { x: W / 2, y: OBJ.y } as const;

/** A connector from the bottom of a slot down to the shared objective. */
function connector(fromX: number): string {
  const y0 = SLOT.y + SLOT.h;
  const mid = (y0 + MEET.y) / 2;
  return `M${fromX} ${y0} C${fromX} ${mid} ${MEET.x} ${mid} ${MEET.x} ${MEET.y}`;
}

/** "Let's build it together": Player 1 is ready; Player 2 is the open invitation; one shared objective. */
export function CoOp({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const glow = `${useId().replace(/[^A-Za-z0-9_-]/g, '')}-coop-glow`;
  const { mode, player1, player2, objective } = visualText.coOp;

  return (
    <svg
      key={run}
      className={`vis vis-coop${on ? ' is-on' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${mode}: ${player1.label} ${player1.name}, ${player1.ready}. ${player2.label}: ${player2.join}. ${objective.kicker}: ${objective.label}.`}
    >
      <defs>
        <filter id={glow} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* header */}
      <g className="vis-coop__head">
        <path className="vis-coop__diamond" d={`M${W / 2 - 128} 34 l9 -9 l9 9 l-9 9 Z`} />
        <text className="vis-coop__mode" x={W / 2} y={46} textAnchor="middle">
          {mode}
        </text>
        <path className="vis-coop__diamond" d={`M${W / 2 + 110} 34 l9 -9 l9 9 l-9 9 Z`} />
      </g>

      {/* connectors (behind the cards) */}
      <path className="vis-coop__link" d={connector(P1.cx)} pathLength={1} style={cssVars({ '--d': '700ms' })} />
      <path
        className="vis-coop__link vis-coop__link--p2"
        d={connector(P2.cx)}
        pathLength={1}
        style={cssVars({ '--d': '820ms' })}
      />

      {/* PLAYER 1: ready */}
      <g className="vis-coop__slot vis-coop__slot--p1" style={cssVars({ '--d': '120ms', '--dx': '-28px' })}>
        <rect className="vis-coop__card vis-coop__card--p1" x={P1.x} y={SLOT.y} width={SLOT.w} height={SLOT.h} rx={8} />
        <text className="vis-coop__label" x={P1.cx} y={SLOT.y + 32} textAnchor="middle">
          {player1.label}
        </text>
        <g transform={`translate(${P1.cx - AVATAR / 2} ${SLOT.y + 44})`}>
          <Avatar stage={3} size={AVATAR} />
        </g>
        <text className="vis-coop__name" x={P1.cx} y={SLOT.y + 240} textAnchor="middle">
          {player1.name}
        </text>
        <text className="vis-coop__lv" x={P1.cx} y={SLOT.y + 268} textAnchor="middle">
          {player1.level}
        </text>
        <rect className="vis-coop__ready" x={P1.cx - 56} y={SLOT.y + 284} width={112} height={34} rx={4} />
        <text className="vis-coop__ready-txt" x={P1.cx} y={SLOT.y + 308} textAnchor="middle">
          {player1.ready}
        </text>
      </g>

      {/* PLAYER 2: the open slot, the focal point */}
      <g className="vis-coop__slot vis-coop__slot--p2" style={cssVars({ '--d': '320ms', '--dx': '28px' })}>
        <rect
          className="vis-coop__card vis-coop__card--p2"
          x={P2.x}
          y={SLOT.y}
          width={SLOT.w}
          height={SLOT.h}
          rx={8}
          filter={`url(#${glow})`}
        />
        <text className="vis-coop__label vis-coop__label--p2" x={P2.cx} y={SLOT.y + 32} textAnchor="middle">
          {player2.label}
        </text>
        {/* anonymous head and shoulders: no face */}
        <g className="vis-coop__ghost">
          <circle cx={P2.cx} cy={SLOT.y + 104} r={38} />
          <path
            d={`M${P2.cx - 76} ${SLOT.y + 226} C${P2.cx - 76} ${SLOT.y + 176} ${P2.cx - 46} ${SLOT.y + 152} ${P2.cx} ${SLOT.y + 152} C${P2.cx + 46} ${SLOT.y + 152} ${P2.cx + 76} ${SLOT.y + 176} ${P2.cx + 76} ${SLOT.y + 226} Z`}
          />
        </g>
        <g className="vis-coop__join">
          <rect className="vis-coop__join-box" x={P2.cx - 118} y={SLOT.y + 258} width={236} height={46} rx={4} />
          <text className="vis-coop__join-txt" x={P2.cx} y={SLOT.y + 288} textAnchor="middle">
            {player2.join}
          </text>
        </g>
      </g>

      {/* the shared objective */}
      <g className="vis-coop__obj" style={cssVars({ '--d': '1150ms' })}>
        <rect className="vis-coop__obj-card" x={OBJ.x} y={OBJ.y} width={OBJ.w} height={OBJ.h} rx={8} />
        <circle className="vis-coop__meet" cx={MEET.x} cy={MEET.y} r={6} />
        <g transform={`translate(${OBJ.x + 10} ${OBJ.y + (OBJ.h - MOTIF) / 2})`}>
          <CatalogMotif tier={3} size={MOTIF} />
        </g>
        <text className="vis-coop__obj-kicker" x={OBJ.x + 132} y={OBJ.y + 52}>
          {objective.kicker}
        </text>
        <text className="vis-coop__obj-label" x={OBJ.x + 132} y={OBJ.y + 86}>
          {objective.label}
        </text>
      </g>
    </svg>
  );
}
