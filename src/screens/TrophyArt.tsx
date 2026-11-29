import type { ReactElement } from 'react';
import { Icon } from '../art/Icon';
import type { Achievement } from '../content';

/*
 * The big graphic in each "What I've unlocked" tile, built here from comic lettering and
 * small SVG pieces. Lettering comes from the achievement's `figures` (content.ts).
 */

function Arrow() {
  return (
    <svg className="tart__arrow" viewBox="0 0 90 48" width="90" height="48" aria-hidden="true">
      <path d="M6 24h62" />
      <path d="M52 8l22 16-22 16" />
    </svg>
  );
}

const BURST = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 24; i++) {
    const r = i % 2 === 0 ? 100 : 74;
    const a = (Math.PI * 2 * i) / 24 - Math.PI / 2;
    pts.push(`${(110 + r * Math.cos(a)).toFixed(1)},${(104 + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
})();

function Burst({ text }: { text: string }) {
  return (
    <span className="tart__burst">
      <svg viewBox="0 0 220 208" width="220" height="208" aria-hidden="true">
        <polygon points={BURST} />
      </svg>
      <span className="tart__burst-text">{text}</span>
    </span>
  );
}

/** Three small campaign tiles, stacked and offset. */
function CampaignStack() {
  return (
    <svg className="tart__stack" viewBox="0 0 150 150" width="150" height="150" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 20} ${i * 22})`}>
          <rect x="4" y="4" width="98" height="78" rx="6" className="tart__tile" />
          <rect x="14" y="14" width="34" height="34" rx="3" className="tart__tile-img" />
          <path d="M56 20h36M56 32h26M14 62h78" className="tart__tile-line" />
        </g>
      ))}
    </svg>
  );
}

/** A product card that gains attribute rows. */
function ProductCard() {
  return (
    <svg className="tart__card" viewBox="0 0 150 176" width="150" height="176" aria-hidden="true">
      <rect x="4" y="4" width="142" height="168" rx="8" className="tart__tile" />
      <rect x="16" y="16" width="118" height="54" rx="4" className="tart__tile-img" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="tart__row" style={{ animationDelay: `${300 + i * 220}ms` }}>
          <rect x="16" y={82 + i * 22} width="12" height="12" rx="2" />
          <path d={`M36 ${88 + i * 22}h${80 - (i % 2) * 24}`} />
        </g>
      ))}
    </svg>
  );
}

function MiniChart() {
  return (
    <svg className="tart__mini" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <rect x="4" y="4" width="72" height="72" rx="6" className="tart__tile" />
      <rect x="16" y="44" width="10" height="22" className="tart__bar" />
      <rect x="35" y="30" width="10" height="36" className="tart__bar" />
      <rect x="54" y="16" width="10" height="50" className="tart__bar" />
    </svg>
  );
}

function ImageFrames() {
  return (
    <svg className="tart__mini" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <rect x="22" y="4" width="54" height="44" rx="4" className="tart__tile" />
      <rect x="4" y="30" width="54" height="44" rx="4" className="tart__tile" />
      <path d="M10 68l14-16 10 10 8-8 12 14" className="tart__tile-line" />
      <circle cx="44" cy="42" r="5" className="tart__tile-img" />
    </svg>
  );
}

function Bot() {
  return (
    <span className="tart__bot">
      <Icon name="agent" size={84} />
    </span>
  );
}

export function TrophyArt({ achievement }: { achievement: Achievement }): ReactElement {
  const [a = '', b = ''] = achievement.figures;
  switch (achievement.art) {
    case 'zero-to-product':
      return (
        <div className="tart">
          <span className="tart__big tart__zero">{a}</span>
          <Arrow />
          <Burst text={b} />
        </div>
      );
    case 'campaigns':
      return (
        <div className="tart">
          <CampaignStack />
          <span className="tart__col">
            <span className="tart__big">{a}</span>
            <span className="tart__money">{b}</span>
          </span>
        </div>
      );
    case 'enrichment':
      return (
        <div className="tart">
          <ProductCard />
          <Arrow />
          <span className="tart__badge">
            <Icon name="handshake" size={104} />
          </span>
        </div>
      );
    case 'agents':
      return (
        <div className="tart tart--agents">
          <span className="tart__pair">
            <Bot />
            <MiniChart />
          </span>
          <span className="tart__pair">
            <Bot />
            <ImageFrames />
          </span>
        </div>
      );
  }
}
