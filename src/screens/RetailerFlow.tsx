import { CatalogMotif } from '../art/CatalogMotif';

/** Spots for up to five names around the hub, in a 1000×440 box (centre of each chip). */
const SPOTS: [number, number][] = [
  [190, 64],
  [810, 64],
  [150, 290],
  [850, 290],
  [500, 396],
];
const HUB: [number, number] = [500, 196];

/**
 * Chapter 1, Director years: the retailers as ink-lettered chips around a central catalog,
 * with insight flowing out from the centre to each one.
 */
export function RetailerFlow({ names }: { names: string[] }) {
  const shown = names.slice(0, SPOTS.length);
  return (
    <div className="flow">
      <svg className="flow__lines" viewBox="0 0 1000 440" width="1000" height="440" aria-hidden="true">
        {shown.map((name, i) => {
          const [x, y] = SPOTS[i]!;
          return (
            <line
              key={name}
              className="flow__line"
              x1={HUB[0]}
              y1={HUB[1]}
              x2={x}
              y2={y}
              style={{ animationDelay: `${i * 120}ms` }}
            />
          );
        })}
      </svg>
      <div className="flow__hub sys sys--gold" style={{ left: HUB[0], top: HUB[1] }}>
        <CatalogMotif tier={1} size={150} />
      </div>
      {shown.map((name, i) => {
        const [x, y] = SPOTS[i]!;
        return (
          <span key={name} className="flow__chip" style={{ left: x, top: y, animationDelay: `${150 + i * 90}ms` }}>
            {name}
          </span>
        );
      })}
    </div>
  );
}
