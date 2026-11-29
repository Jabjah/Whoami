import type { ReactNode } from 'react';
import { visualText } from '../../content';
import { splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './OneLogin.css';

/** The torn hole in the wall, through which the machinery shows. */
const HOLE =
  'M352 34 L392 46 L430 30 L478 44 L520 28 L566 42 L612 30 L660 44 L704 30 L748 42 L786 32 L784 120 L790 200 L782 290 L788 420 L742 410 L700 424 L652 412 L604 426 L556 412 L508 424 L462 410 L414 424 L366 414 L356 360 L344 300 L354 236 L340 170 L352 104 Z';
/** Module panels, 2 × 2 behind the wall: [left, top]. */
const MODULES = [
  [370, 52],
  [584, 52],
  [370, 252],
  [584, 252],
] as const;
const MOD_W = 194;
const MOD_H = 150;
const BUS_Y = 227;
/** Where the identity token reaches the modules, all at the same moment. */
const SYNC_MS = 1900;

/** SSO: a key. */
function IconKey() {
  return (
    <g>
      <circle cx="-26" cy="0" r="15" className="vis-login__icon-gold" />
      <circle cx="-26" cy="0" r="5" className="vis-login__icon-gold" />
      <path className="vis-login__icon-gold" d="M-11 0 H38 M24 0 V13 M33 0 V10" />
    </g>
  );
}

/** A small account card centred on (0,0). */
function AccountCard({ w = 44, h = 32 }: { w?: number; h?: number }) {
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" className="vis-login__card" />
      <circle cx={-w / 2 + 11} cy="-3" r="6" className="vis-login__avatar" />
      <path className="vis-login__card-line" d={`M${-w / 2 + 6} ${h / 2 - 7} H${-w / 2 + 16} M${-w / 2 + 22} -6 H${w / 2 - 6} M${-w / 2 + 22} 3 H${w / 2 - 12}`} />
    </g>
  );
}

/** Brand-to-advertiser mapping: two account cards, linked. */
function IconLinked() {
  return (
    <g>
      <g transform="translate(-34 -6)">
        <AccountCard />
      </g>
      <g transform="translate(34 6)">
        <AccountCard />
      </g>
      <rect x="-15" y="-8" width="18" height="11" rx="5.5" className="vis-login__icon-gold" />
      <rect x="-3" y="-3" width="18" height="11" rx="5.5" className="vis-login__icon-gold" />
    </g>
  );
}

/** Automatic account creation: a new account card, stamped with a plus. */
function IconNewAccount() {
  return (
    <g>
      <g transform="translate(-10 4)">
        <AccountCard w={64} h={42} />
      </g>
      <g transform="translate(30 -16)">
        <circle r="15" className="vis-login__stamp" />
        <path className="vis-login__stamp-plus" d="M0 -8 V8 M-8 0 H8" />
      </g>
    </g>
  );
}

/** Creative tool via SDK: a creative tile with a plug in its side. */
function IconCreative() {
  return (
    <g>
      <rect x="-48" y="-24" width="54" height="46" rx="4" className="vis-login__card" />
      <circle cx="-34" cy="-10" r="7" className="vis-login__swatch vis-login__swatch--a" />
      <circle cx="-20" cy="-12" r="7" className="vis-login__swatch vis-login__swatch--b" />
      <path className="vis-login__brush" d="M-40 12 C-30 2 -20 16 -6 4" />
      <path className="vis-login__icon-cyan" d="M6 0 H18" />
      <rect x="18" y="-12" width="18" height="24" rx="3" className="vis-login__plug" />
      <path className="vis-login__icon-gold" d="M36 -6 H48 M36 6 H48" />
    </g>
  );
}

const ICONS = [IconKey, IconLinked, IconNewAccount, IconCreative] as const;

/** The advertiser: a three-quarter figure facing right, one hand on the login. */
function Advertiser() {
  return (
    <g>
      {/* legs: spot black */}
      <path className="vis-ink-fill" d="M88 322 C88 360 92 392 94 416 L116 416 L121 348 L127 416 L149 416 C152 390 154 356 152 322 Z" />
      <path className="vis-ink-fill" d="M88 414 H120 C124 414 124 424 118 424 H86 C82 424 82 414 88 414 Z M126 414 H160 C166 414 166 424 160 424 H124 C120 424 120 414 126 414 Z" />
      {/* jacket */}
      <path className="vis-login__jacket vis-ink-stroke" d="M86 244 C96 230 140 228 154 242 C160 270 160 300 156 330 C134 338 108 338 84 330 C80 300 80 270 86 244 Z" />
      <path className="vis-ink-line vis-ink-line--thin" d="M120 236 L114 266 L120 330 M112 238 L104 258" />
      <path className="vis-login__shirt" d="M112 234 L120 236 L114 262 Z" />
      {/* reaching arm */}
      <path className="vis-login__jacket vis-ink-stroke" d="M140 248 C162 254 182 266 200 278 L192 292 C174 284 156 276 136 270 Z" />
      <circle cx="203" cy="286" r="8.5" className="vis-login__skin vis-ink-stroke" />
      {/* head */}
      <path className="vis-login__skin vis-ink-stroke" d="M112 222 H130 V236 H112 Z" />
      <circle cx="122" cy="200" r="25" className="vis-login__skin vis-ink-stroke" />
      <path className="vis-ink-fill" d="M97 204 C92 180 108 168 128 172 C142 175 150 186 146 194 C134 186 118 188 110 200 C108 206 106 214 102 216 Z" />
      <path className="vis-ink-line vis-ink-line--thin" d="M136 204 C139 206 141 206 143 204" />
      <circle cx="136" cy="196" r="2.4" className="vis-ink-fill" />
    </g>
  );
}

/** Vantage chapter: one login out front; behind the wall, four systems stitched together answer as one. */
export function OneLogin({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { user, door, systems } = visualText.oneLogin;
  const bus = `M326 ${BUS_Y} H786`;
  const branchX = [MODULES[0][0] + MOD_W / 2, MODULES[1][0] + MOD_W / 2] as const;
  const branches = branchX.map((x) => `M${x} ${BUS_Y} V${MODULES[0][1] + MOD_H} M${x} ${BUS_Y} V${MODULES[2][1]}`).join(' ');
  const userW = user.length * 13 + 30;
  const doorW = door.length * 13 + 30;
  return (
    <svg
      key={run}
      className={`vis vis-login${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${user} → ${door} → ${systems.join(' + ')}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#7fe9ff" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <pattern id={`${id}-brick`} width="60" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 0 H60 M0 15 H60 M20 0 V15 M50 15 V30" fill="none" stroke="#111111" strokeOpacity="0.12" strokeWidth="2" />
        </pattern>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`${id}-hole`}>
          <path d={HOLE} />
        </clipPath>
      </defs>

      {/* out front: warm sun and halftone behind the advertiser */}
      <circle cx="150" cy="250" r="150" className="vis-sun" />
      <circle cx="150" cy="250" r="150" fill={`url(#${id}-dots)`} opacity="0.3" />
      <path className="vis-ink-line" d="M18 425 H300" />

      {/* the wall, with the machinery cut away */}
      <rect x="300" y="14" width="494" height="424" className="vis-login__wall" />
      <rect x="300" y="14" width="494" height="424" fill={`url(#${id}-brick)`} />
      <rect x="300" y="14" width="494" height="424" className="vis-ink-stroke vis-nofill" />
      <g clipPath={`url(#${id}-hole)`}>
        <rect x="330" y="20" width="470" height="420" className="vis-login__inside" />
        <rect x="330" y="20" width="470" height="420" fill={`url(#${id}-grid)`} />

        {/* the wiring: one bus from the door, a branch to each system, links between them */}
        <path d={bus} className="vis-login__wire" />
        <path d={branches} className="vis-login__wire" />
        <path d={bus} pathLength={1} className="vis-login__wire-lit vis-login__wire-lit--bus" filter={`url(#${id}-glow)`} />
        <path d={branches} className="vis-login__wire-lit vis-login__wire-lit--branch" filter={`url(#${id}-glow)`} />
        <path d={bus} className="vis-login__tokens" />

        {MODULES.map(([x, y], i) => {
          const Icon = ICONS[i] ?? IconKey;
          const lines = splitTwoLines(systems[i] ?? '');
          const labels: ReactNode[] = lines.map((l, k) => (
            <text
              key={k}
              x={x + MOD_W / 2}
              y={y + (lines.length === 1 ? 124 : 112 + k * 24)}
              textAnchor="middle"
              className="vis-login__label"
            >
              {l}
            </text>
          ));
          return (
            <g key={i}>
              <g className="vis-login__module" style={cssVars({ '--d': `${SYNC_MS}ms` })}>
                <rect x={x} y={y} width={MOD_W} height={MOD_H} rx="7" className="vis-sys" filter={`url(#${id}-glow)`} />
                <circle cx={x + MOD_W - 14} cy={y + 14} r="5" className="vis-login__live" />
                <g transform={`translate(${x + MOD_W / 2} ${y + 54})`}>
                  <g className="vis-login__icon" style={cssVars({ '--d': `${SYNC_MS + 80}ms` })}>
                    <Icon />
                  </g>
                </g>
                {labels}
              </g>
              <rect
                x={x}
                y={y}
                width={MOD_W}
                height={MOD_H}
                rx="7"
                className="vis-login__flash"
                filter={`url(#${id}-glow)`}
                style={cssVars({ '--d': `${SYNC_MS}ms` })}
              />
            </g>
          );
        })}
      </g>
      {/* the wall patch that tears away to show the machinery */}
      <g className="vis-login__cover">
        <path d={HOLE} className="vis-login__wall" />
        <path d={HOLE} fill={`url(#${id}-brick)`} />
      </g>
      <path d={HOLE} className="vis-login__hole-edge" />

      {/* the login, mounted on the front of the wall */}
      <g className="vis-login__door">
        <rect x="211" y="121" width="120" height="250" rx="8" className="vis-ink-shadow" />
        <rect x="205" y="115" width="120" height="250" rx="8" className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" />
        <circle cx="265" cy="168" r="22" className="vis-login__door-avatar vis-ink-stroke" />
        <circle cx="265" cy="162" r="8" className="vis-paper" />
        <path className="vis-paper" d="M251 182 C254 172 276 172 279 182 Z" />
        <rect x="223" y="208" width="84" height="20" rx="4" className="vis-login__field vis-ink-stroke vis-ink-stroke--thin" />
        <rect x="223" y="238" width="84" height="20" rx="4" className="vis-login__field vis-ink-stroke vis-ink-stroke--thin" />
        <path className="vis-login__dots" d="M232 248 h0.1 M242 248 h0.1 M252 248 h0.1 M262 248 h0.1 M272 248 h0.1" />
        <g className="vis-login__btn" style={cssVars({ '--d': '700ms' })}>
          <rect x="223" y="276" width="84" height="32" rx="5" className="vis-login__btn-bg vis-ink-stroke" />
          <path className="vis-ink-line" d="M252 292 H276 M268 284 L276 292 L268 300" />
        </g>
        {/* the token port where the login hands off to the machinery */}
        <path className="vis-login__port" d={`M325 ${BUS_Y - 10} L335 ${BUS_Y} L325 ${BUS_Y + 10} Z`} />
      </g>
      <g transform={`translate(265 96) rotate(-3)`}>
        <rect x={-doorW / 2 + 4} y="-19" width={doorW} height="38" className="vis-ink-shadow" />
        <rect x={-doorW / 2} y="-23" width={doorW} height="38" className="vis-caption" />
        <text y="5" textAnchor="middle" className="vis-caption__txt vis-login__cap-txt">
          {door}
        </text>
      </g>

      {/* the advertiser */}
      <g className="vis-login__user">
        <Advertiser />
      </g>
      <g transform="translate(112 132) rotate(-4)">
        <rect x={-userW / 2 + 4} y="-19" width={userW} height="38" className="vis-ink-shadow" />
        <rect x={-userW / 2} y="-23" width={userW} height="38" className="vis-caption" />
        <text y="5" textAnchor="middle" className="vis-caption__txt vis-login__cap-txt">
          {user}
        </text>
      </g>
    </svg>
  );
}
