import type { ReactElement } from 'react';
import type { IconName } from '../content';
import './art.css';

export interface IconProps {
  name: IconName;
  size?: number;
}

/** PLACEHOLDER ART: 48x48 line icons. Keep the props and the IconName set. */
const PATHS: Record<IconName, ReactElement> = {
  retailer: (
    <>
      <path d="M6 18 L10 8 H38 L42 18 Z" />
      <path d="M9 18 V40 H39 V18" />
      <rect x="20" y="28" width="8" height="12" />
    </>
  ),
  analysts: (
    <>
      <circle cx="16" cy="16" r="6" />
      <circle cx="32" cy="16" r="6" />
      <path d="M6 38 Q16 24 26 38 M22 38 Q32 24 42 38" />
    </>
  ),
  engineers: (
    <>
      <path d="M16 14 L6 24 L16 34" />
      <path d="M32 14 L42 24 L32 34" />
      <path d="M27 10 L21 38" />
    </>
  ),
  sales: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M7 24 H41 M24 7 Q14 24 24 41 M24 7 Q34 24 24 41" />
    </>
  ),
  company: (
    <>
      <rect x="10" y="8" width="20" height="32" />
      <rect x="30" y="18" width="10" height="22" />
      <path d="M15 14 H25 M15 21 H25 M15 28 H25" />
    </>
  ),
  'product-team': (
    <>
      <circle cx="24" cy="13" r="6" />
      <circle cx="11" cy="22" r="5" />
      <circle cx="37" cy="22" r="5" />
      <path d="M12 40 Q24 22 36 40" />
    </>
  ),
  launch: (
    <>
      <path d="M24 4 Q36 14 32 32 H16 Q12 14 24 4 Z" />
      <circle cx="24" cy="18" r="4" />
      <path d="M18 36 L16 44 M24 36 V44 M30 36 L32 44" />
    </>
  ),
  migrate: (
    <>
      <rect x="4" y="14" width="14" height="20" />
      <rect x="30" y="14" width="14" height="20" />
      <path d="M18 24 H30 M25 19 L30 24 L25 29" />
    </>
  ),
  ai: (
    <>
      <rect x="12" y="12" width="24" height="24" rx="4" />
      <path d="M18 4 V12 M30 4 V12 M18 36 V44 M30 36 V44 M4 18 H12 M4 30 H12 M36 18 H44 M36 30 H44" />
      <circle cx="24" cy="24" r="5" />
    </>
  ),
  handshake: (
    <>
      <path d="M4 22 L14 14 L24 20 L34 14 L44 22" />
      <path d="M14 26 L22 34 Q24 36 26 34 L34 26" />
    </>
  ),
  chart: (
    <>
      <path d="M6 42 H42" />
      <rect x="10" y="26" width="7" height="16" />
      <rect x="21" y="16" width="7" height="26" />
      <rect x="32" y="8" width="7" height="34" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="18" r="5" />
      <circle cx="24" cy="14" r="6" />
      <circle cx="36" cy="18" r="5" />
      <path d="M4 38 Q12 26 18 34 Q24 22 30 34 Q36 26 44 38" />
    </>
  ),
  agent: (
    <>
      <rect x="10" y="14" width="28" height="22" rx="6" />
      <circle cx="19" cy="25" r="3" />
      <circle cx="29" cy="25" r="3" />
      <path d="M24 14 V6 M20 6 H28 M16 36 V42 M32 36 V42" />
    </>
  ),
  web: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="3" />
      <path d="M4 16 H44" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="14" cy="12" r="1.5" />
    </>
  ),
  game: (
    <>
      <rect x="4" y="14" width="40" height="22" rx="10" />
      <path d="M14 21 V29 M10 25 H18" />
      <circle cx="31" cy="22" r="2" />
      <circle cx="36" cy="27" r="2" />
    </>
  ),
  app: (
    <>
      <rect x="12" y="4" width="24" height="40" rx="4" />
      <rect x="16" y="10" width="16" height="12" />
      <path d="M16 28 H32 M16 33 H26" />
    </>
  ),
  skill: (
    <>
      <path d="M24 4 L28 18 L42 18 L31 27 L35 42 L24 33 L13 42 L17 27 L6 18 L20 18 Z" />
    </>
  ),
  video: (
    <>
      <rect x="4" y="12" width="30" height="24" rx="3" />
      <path d="M34 20 L44 14 V34 L34 28" />
    </>
  ),
  doc: (
    <>
      <path d="M10 4 H30 L38 12 V44 H10 Z" />
      <path d="M30 4 V12 H38 M16 22 H32 M16 29 H32 M16 36 H26" />
    </>
  ),
  star: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 12 L27 21 L36 21 L29 27 L32 36 L24 30 L16 36 L19 27 L12 21 L21 21 Z" />
    </>
  ),
};

export function Icon({ name, size = 48 }: IconProps) {
  return (
    <svg className={`icon icon--${name}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
