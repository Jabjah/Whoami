import type { BossId } from '../content';
import './art.css';

export interface BossSilhouetteProps {
  id: BossId;
  defeated?: boolean;
  size?: number;
}

/** PLACEHOLDER ART: simple original silhouettes. Keep the props. */
export function BossSilhouette({ id, defeated = false, size = 320 }: BossSilhouetteProps) {
  return (
    <svg
      className={`boss boss--${id}${defeated ? ' boss--defeated' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      {id === 'walled-marketplace' && (
        <g>
          {/* fortress wall with battlements and a locked gate */}
          <path
            className="boss__body"
            d="M20 190 V80 H40 V64 H60 V80 H80 V64 H100 V80 H120 V64 H140 V80 H160 V64 H180 V190 Z"
          />
          <path className="boss__detail" d="M80 190 V140 Q100 118 120 140 V190 Z" />
          <rect className="boss__eye" x="56" y="100" width="18" height="10" rx="3" />
          <rect className="boss__eye" x="126" y="100" width="18" height="10" rx="3" />
          <rect className="boss__eye" x="94" y="152" width="12" height="14" rx="2" />
        </g>
      )}
      {id === 'rising-models' && (
        <g>
          {/* towering stacked figure rising from rising bars */}
          <rect className="boss__detail" x="20" y="150" width="30" height="40" />
          <rect className="boss__detail" x="150" y="120" width="30" height="70" />
          <path className="boss__body" d="M60 190 L70 90 Q100 20 130 90 L140 190 Z" />
          <path className="boss__body" d="M70 110 L30 70 L40 62 L80 96 Z" />
          <path className="boss__body" d="M130 110 L170 70 L160 62 L120 96 Z" />
          <circle className="boss__eye" cx="88" cy="82" r="7" />
          <circle className="boss__eye" cx="112" cy="82" r="7" />
        </g>
      )}
      {id === 'agent-at-the-gate' && (
        <g>
          {/* an archway gate with a robed agent standing in it */}
          <path className="boss__detail" d="M10 190 V70 Q100 -10 190 70 V190 H160 V80 Q100 20 40 80 V190 Z" />
          <path className="boss__body" d="M66 190 L78 100 Q100 70 122 100 L134 190 Z" />
          <circle className="boss__body" cx="100" cy="78" r="24" />
          <rect className="boss__eye" x="86" y="72" width="28" height="8" rx="4" />
          <path className="boss__detail" d="M100 46 V30 M92 30 H108" strokeWidth="4" />
        </g>
      )}
      {defeated && (
        <g className="boss__x">
          <line x1="30" y1="30" x2="170" y2="170" />
          <line x1="170" y1="30" x2="30" y2="170" />
        </g>
      )}
    </svg>
  );
}
