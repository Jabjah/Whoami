import type { ReactElement } from "react";
import type { IconName } from "../content";
import "./art.css";

export interface IconProps {
  name: IconName;
  size?: number;
}

/** System line glyphs on a 24px grid: 2px strokes, round caps, currentColor. */
const GLYPHS: Record<IconName, ReactElement> = {
  retailer: (
    <>
      <path d="M3.5 9 5 4h14l1.5 5" />
      <path d="M3.5 9a2.75 2.75 0 0 0 5.5 0 2.75 2.75 0 0 0 5.5 0 2.75 2.75 0 0 0 5.5 0" />
      <path d="M5 11.5V20h14v-8.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  analysts: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
      <path d="M8 12.5v-1.5M10.5 12.5v-4M13 12.5V10" />
    </>
  ),
  engineers: (
    <>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m14 4-4 16" />
    </>
  ),
  sales: (
    <>
      <path d="M3 3h8.5l9.5 9.5-8.5 8.5L3 11.5Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  company: (
    <>
      <path d="M4 21V5l9-2v18" />
      <path d="M13 9h7v12" />
      <path d="M2 21h20" />
      <path d="M7.5 8h2M7.5 12h2M7.5 16h2M16.5 13h.01M16.5 17h.01" />
    </>
  ),
  "product-team": (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M6.5 20a5.5 5.5 0 0 1 11 0" />
      <circle cx="4.5" cy="10" r="2" />
      <circle cx="19.5" cy="10" r="2" />
      <path d="M1.5 18a3.5 3.5 0 0 1 3.5-3.5M22.5 18a3.5 3.5 0 0 0-3.5-3.5" />
    </>
  ),
  launch: (
    <>
      <path d="M12 2.5c3.4 2.4 5 6.3 4.5 11.5h-9C7 8.8 8.6 4.9 12 2.5Z" />
      <circle cx="12" cy="9" r="1.8" />
      <path d="M7.6 12.5 4.5 15.5v2.5h3M16.4 12.5l3.1 3v2.5h-3" />
      <path d="M12 17v4.5" />
    </>
  ),
  migrate: (
    <>
      <rect x="2.5" y="6" width="6.5" height="12" rx="1.5" />
      <rect
        x="15"
        y="6"
        width="6.5"
        height="12"
        rx="1.5"
        strokeDasharray="2 2.6"
      />
      <path d="M9.5 12h5M12.5 9.5l2.5 2.5-2.5 2.5" />
    </>
  ),
  ai: (
    <>
      <path d="m11 3.5 1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L4 10.5l5.1-1.9Z" />
      <path d="M19 15v5M16.5 17.5h5" />
    </>
  ),
  handshake: (
    <>
      <path d="M2 10.5 5.5 7M22 10.5 18.5 7" />
      <path d="M5.5 7 9 6.5l3 2 3-2 3.5.5 1.5 6-6 5.5a1.6 1.6 0 0 1-2.3 0L4 13Z" />
      <path d="m12 8.5-3.2 3.2a1.4 1.4 0 0 0 2 2L13.5 11" />
      <path d="m13.5 11 3.5 3.5M9.5 15.5l1.5 1.5" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 3.5V20.5H20.5" />
      <path d="M8 16.5v-4M12 16.5V9M16 16.5V6" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20.5a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17.5 14a4.5 4.5 0 0 1 4 4.5" />
    </>
  ),
  agent: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 8V5" />
      <circle cx="12" cy="3.5" r="1" />
      <path d="M9.5 13v1.5M14.5 13v1.5" />
      <path d="M2.5 12.5v3M21.5 12.5v3" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9h18" />
      <path d="M6 6.75h.01M8.5 6.75h.01" />
    </>
  ),
  game: (
    <>
      <path d="M7 7h10a5 5 0 0 1 4.8 6.4l-1.2 4a2.5 2.5 0 0 1-4.3.9L14 16h-4l-2.3 2.3a2.5 2.5 0 0 1-4.3-.9l-1.2-4A5 5 0 0 1 7 7Z" />
      <path d="M7.5 10v4M5.5 12h4" />
      <path d="M15.5 11h.01M17.5 13h.01" />
    </>
  ),
  app: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  skill: <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6Z" />,
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9.5v5l4.5-2.5Z" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <path d="M9 11.5h6M9 15h6M9 18.5h3" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
  ),
};

export function Icon({ name, size = 48 }: IconProps) {
  return (
    <svg
      className={`art-icon art-icon--${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}
