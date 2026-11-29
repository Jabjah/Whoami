import type { StageIndex } from '../content';
import './art.css';

export interface AvatarProps {
  /** 0 starter, 1 NPD, 2 Cluster, 3 current. */
  stage: StageIndex;
  size?: number;
}

/** PLACEHOLDER ART. Illustrators replace the SVG; keep the props. */
export function Avatar({ stage, size = 320 }: AvatarProps) {
  return (
    <svg
      className={`avatar avatar--stage-${stage}`}
      width={size}
      height={size * 1.25}
      viewBox="0 0 200 250"
      role="img"
      aria-hidden="true"
    >
      {stage >= 3 && <circle className="avatar__aura" cx="100" cy="125" r="96" />}
      {/* cape from stage 2 */}
      {stage >= 2 && <path className="avatar__cape" d="M58 110 L142 110 L160 235 L40 235 Z" />}
      {/* body */}
      <rect className="avatar__body" x="62" y="108" width="76" height="96" rx="18" />
      {/* belt / badge from stage 1 */}
      {stage >= 1 && <rect className="avatar__belt" x="62" y="168" width="76" height="12" />}
      {stage >= 2 && <circle className="avatar__badge" cx="118" cy="132" r="9" />}
      {/* legs */}
      <rect className="avatar__legs" x="72" y="200" width="22" height="40" rx="6" />
      <rect className="avatar__legs" x="106" y="200" width="22" height="40" rx="6" />
      {/* head */}
      <circle className="avatar__skin" cx="100" cy="72" r="38" />
      <path className="avatar__hair" d="M62 66 Q66 30 100 30 Q134 30 138 66 Q120 50 100 52 Q80 50 62 66 Z" />
      <circle className="avatar__eye" cx="86" cy="76" r="4" />
      <circle className="avatar__eye" cx="114" cy="76" r="4" />
      {/* glasses from stage 1 */}
      {stage >= 1 && (
        <g className="avatar__glasses">
          <circle cx="86" cy="76" r="10" />
          <circle cx="114" cy="76" r="10" />
          <line x1="96" y1="76" x2="104" y2="76" />
        </g>
      )}
      {/* headset from stage 2 */}
      {stage >= 2 && <path className="avatar__headset" d="M60 74 Q60 26 100 26 Q140 26 140 74" />}
      {/* crown / star at current level */}
      {stage >= 3 && <path className="avatar__star" d="M100 2 L107 18 L124 18 L110 28 L115 44 L100 34 L85 44 L90 28 L76 18 L93 18 Z" />}
      {/* held item: notebook (1), tablet (2), data crystal (3) */}
      {stage === 1 && <rect className="avatar__item" x="140" y="140" width="26" height="34" rx="3" />}
      {stage === 2 && <rect className="avatar__item" x="138" y="134" width="34" height="44" rx="5" />}
      {stage === 3 && <path className="avatar__crystal" d="M156 120 L174 144 L156 172 L138 144 Z" />}
    </svg>
  );
}
