import './art.css';

export interface CatalogMotifProps {
  /** 0 smallest … 4 largest. */
  tier: 0 | 1 | 2 | 3 | 4;
  size?: number;
}

/** Grid layout per tier: [columns, rows, scale of the whole group]. */
const LAYOUT: Record<CatalogMotifProps['tier'], [number, number, number]> = {
  0: [1, 1, 0.4],
  1: [2, 1, 0.55],
  2: [2, 2, 0.7],
  3: [3, 2, 0.85],
  4: [3, 3, 1],
};

/** PLACEHOLDER ART: a stack of product cards that grows per tier. Keep the props. */
export function CatalogMotif({ tier, size = 120 }: CatalogMotifProps) {
  const [cols, rows, scale] = LAYOUT[tier];
  const cell = 30;
  const gap = 4;
  const w = cols * cell + (cols - 1) * gap;
  const h = rows * cell + (rows - 1) * gap;
  const cards = Array.from({ length: cols * rows }, (_, i) => ({
    x: (i % cols) * (cell + gap) - w / 2,
    y: Math.floor(i / cols) * (cell + gap) - h / 2,
  }));
  return (
    <svg
      className={`catalog-motif catalog-motif--tier-${tier}`}
      width={size}
      height={size}
      viewBox="-55 -55 110 110"
      aria-hidden="true"
    >
      {tier >= 3 && <circle className="catalog-motif__glow" r={tier === 4 ? 54 : 46} />}
      <g className="catalog-motif__cards" style={{ transform: `scale(${scale})` }}>
        {cards.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y})`}>
            <rect className="catalog-motif__card" width={cell} height={cell} rx="4" />
            <rect className="catalog-motif__img" x="5" y="5" width={cell - 10} height={cell / 2 - 2} rx="2" />
            <rect className="catalog-motif__line" x="5" y={cell / 2 + 7} width={cell - 10} height="3" />
            <rect className="catalog-motif__line" x="5" y={cell / 2 + 12} width={(cell - 10) / 2} height="3" />
          </g>
        ))}
      </g>
      {tier === 4 && <path className="catalog-motif__crystal" d="M0 -52 L8 -40 L0 -28 L-8 -40 Z" />}
    </svg>
  );
}
