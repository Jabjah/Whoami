import { useId, type ReactElement } from "react";
import type { AboutArtName } from "../content";
import "./about.css";

/*
 * "Who I am": six small inked drawings in the System Comic style.
 * Flowing contours with weight variation, spot blacks, flat colour plus one shadow tone,
 * and a subtle halftone in the shadows. Original art, no text inside the drawings.
 */

const INK = "#111111";

/** Stroke presets: a heavy contour and a lighter interior line. */
const heavy = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const light = { stroke: INK, strokeWidth: 3.2, strokeLinejoin: "round", strokeLinecap: "round" } as const;

function useUid(): string {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/** Halftone dots used to texture shadow areas. */
function Dots({ id, color = INK, opacity = 0.32, step = 8 }: { id: string; color?: string; opacity?: number; step?: number }) {
  return (
    <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx={step / 2} cy={step / 2} r={step * 0.2} fill={color} opacity={opacity} />
    </pattern>
  );
}

/** A small four-point sparkle. */
function Sparkle({ x, y, r, fill = "#ffffff" }: { x: number; y: number; r: number; fill?: string }) {
  const k = r * 0.28;
  return (
    <path
      className="art-about-sparkle"
      d={`M ${x} ${y - r} C ${x + k} ${y - k}, ${x + k} ${y - k}, ${x + r} ${y} C ${x + k} ${y + k}, ${x + k} ${y + k}, ${x} ${y + r} C ${x - k} ${y + k}, ${x - k} ${y + k}, ${x - r} ${y} C ${x - k} ${y - k}, ${x - k} ${y - k}, ${x} ${y - r} Z`}
      fill={fill}
      {...light}
      strokeWidth={2.4}
    />
  );
}

/** An ink-outlined heart. */
function Heart({ x, y, s, fill = "#ff5d7a" }: { x: number; y: number; s: number; fill?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M 0 8 C -4 2, -14 -2, -14 -9 C -14 -16, -6 -18, 0 -11 C 6 -18, 14 -16, 14 -9 C 14 -2, 4 2, 0 8 Z"
      fill={fill}
      {...light}
      strokeWidth={2.6 / s}
    />
  );
}

// ------------------------------------------------------------------ family

/** Three figures from behind, holding hands on a hill at sunset. No faces. */
function Family() {
  const u = useUid();
  const dots = `${u}-fam-dots`;
  const skin = "#f0c19c";
  return (
    <svg className="art-about art-about-family" viewBox="0 0 400 375" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
      </defs>
      {/* sun and hill */}
      <circle cx="200" cy="200" r="132" fill="#fff1b8" opacity="0.92" />
      <circle cx="200" cy="200" r="132" fill="none" stroke="#ffffff" strokeWidth="6" opacity="0.6" />
      <path d="M -10 322 C 110 292, 290 292, 410 322 L 410 390 L -10 390 Z" fill="#5ccf8f" {...heavy} />
      <path d="M 250 300 C 320 304, 380 312, 410 322 L 410 390 L 300 390 C 320 360, 300 320, 250 300 Z" fill="#2f9e6c" />
      <path d="M 250 300 C 320 304, 380 312, 410 322 L 410 390 L 300 390 C 320 360, 300 320, 250 300 Z" fill={`url(#${dots})`} />
      <path d="M -10 322 C 110 292, 290 292, 410 322" fill="none" {...heavy} />

      {/* --- dad (left) --- */}
      <g className="art-about-dad">
        <path d="M 98 250 L 96 322 C 96 328, 112 328, 112 322 L 116 262 Z" fill="#33507f" {...light} />
        <path d="M 138 250 L 140 322 C 140 328, 124 328, 124 322 L 120 262 Z" fill="#2a4068" {...light} />
        <ellipse cx="102" cy="326" rx="13" ry="6" fill={INK} />
        <ellipse cx="134" cy="326" rx="13" ry="6" fill={INK} />
        {/* left arm hangs */}
        <path d="M 84 182 C 74 210, 72 236, 74 256" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" />
        <path d="M 84 182 C 74 210, 72 236, 74 256" fill="none" stroke="#1f8f8a" strokeWidth="13" strokeLinecap="round" />
        <circle cx="74" cy="260" r="8" fill={skin} {...light} />
        <path d="M 80 262 C 76 206, 88 170, 118 166 C 148 170, 160 206, 156 262 Z" fill="#1f8f8a" {...heavy} />
        <path d="M 126 170 C 150 178, 158 214, 156 262 L 136 262 C 142 224, 140 192, 126 170 Z" fill="#136b67" />
        <path d="M 126 170 C 150 178, 158 214, 156 262 L 136 262 C 142 224, 140 192, 126 170 Z" fill={`url(#${dots})`} />
        <path d="M 118 176 L 118 258" fill="none" stroke="#136b67" strokeWidth="3" strokeLinecap="round" />
        <path d="M 108 150 L 108 166 L 128 166 L 128 150 Z" fill="#d9a07c" {...light} />
        <ellipse cx="89" cy="132" rx="6" ry="9" fill={skin} {...light} />
        <ellipse cx="147" cy="132" rx="6" ry="9" fill={skin} {...light} />
        <path
          d="M 90 128 C 88 100, 102 90, 118 90 C 136 90, 150 100, 147 128 C 146 146, 136 154, 118 155 C 100 154, 91 146, 90 128 Z"
          fill="#4a2f1e"
          {...heavy}
        />
        <path d="M 104 102 C 112 96, 124 96, 132 102" fill="none" stroke="#6b4630" strokeWidth="4" strokeLinecap="round" />
        <path d="M 100 116 C 110 110, 126 110, 138 116" fill="none" stroke="#6b4630" strokeWidth="4" strokeLinecap="round" />

        {/* the baby, six months, up on dad's shoulder: back of a small round head and one little arm */}
        <g className="art-about-baby">
          <path d="M 136 176 C 134 158, 146 148, 162 150 C 178 152, 184 166, 180 184 C 168 190, 148 188, 136 176 Z" fill="#ffcf4a" {...heavy} strokeWidth={4} />
          <path d="M 166 152 C 178 158, 182 170, 180 184 C 174 186, 170 186, 166 186 C 170 174, 170 162, 166 152 Z" fill="#e8a92a" />
          {/* a little arm over the shoulder */}
          <path d="M 146 172 C 140 180, 136 188, 134 196" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
          <path d="M 146 172 C 140 180, 136 188, 134 196" fill="none" stroke="#ffcf4a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="133" cy="199" r="5.5" fill="#f3c9a6" {...light} strokeWidth={2.4} />
          <ellipse cx="146" cy="140" rx="4" ry="5.5" fill="#f3c9a6" {...light} strokeWidth={2.2} />
          <circle cx="161" cy="138" r="18" fill="#f3c9a6" {...heavy} strokeWidth={4} />
          <path d="M 168 124 C 176 130, 179 140, 177 150 C 172 154, 166 156, 160 156 C 168 146, 170 134, 168 124 Z" fill="#dca582" />
          <path d="M 156 121 C 158 114, 166 112, 170 117 C 165 117, 162 120, 162 124" fill="none" stroke="#8a5a3a" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 150 124 C 154 120, 160 120, 164 122" fill="none" stroke="#8a5a3a" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        {/* dad's arm comes up to hold the baby */}
        <path d="M 152 186 C 170 200, 184 196, 182 182" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" />
        <path d="M 152 186 C 170 200, 184 196, 182 182" fill="none" stroke="#1f8f8a" strokeWidth="13" strokeLinecap="round" />
        <circle cx="181" cy="178" r="8" fill={skin} {...light} />
      </g>

      {/* --- mum (right) --- */}
      <g className="art-about-mum" transform="translate(-44 0)">
        <path d="M 266 252 L 264 322 C 264 328, 280 328, 280 322 L 284 262 Z" fill="#33507f" {...light} />
        <path d="M 300 252 L 304 322 C 304 328, 288 328, 288 322 L 286 262 Z" fill="#2a4068" {...light} />
        <ellipse cx="270" cy="326" rx="12" ry="6" fill={INK} />
        <ellipse cx="298" cy="326" rx="12" ry="6" fill={INK} />
        <path d="M 312 186 C 322 212, 324 236, 322 256" fill="none" stroke={INK} strokeWidth="20" strokeLinecap="round" />
        <path d="M 312 186 C 322 212, 324 236, 322 256" fill="none" stroke="#ff7a59" strokeWidth="12" strokeLinecap="round" />
        <circle cx="322" cy="260" r="7.5" fill={skin} {...light} />
        <path d="M 252 264 C 248 210, 258 176, 284 172 C 310 176, 320 210, 316 264 Z" fill="#ff7a59" {...heavy} />
        <path d="M 292 176 C 314 186, 320 222, 316 264 L 300 264 C 304 226, 302 196, 292 176 Z" fill="#d9573a" />
        <path d="M 292 176 C 314 186, 320 222, 316 264 L 300 264 C 304 226, 302 196, 292 176 Z" fill={`url(#${dots})`} />
        <path d="M 276 158 L 276 174 L 292 174 L 292 158 Z" fill="#d9a07c" {...light} />
        {/* long hair, gathered low */}
        <path
          d="M 258 140 C 254 108, 266 96, 284 96 C 302 96, 314 108, 310 140 C 308 160, 302 168, 296 172 C 300 190, 296 208, 284 214 C 272 208, 268 190, 272 172 C 264 166, 260 158, 258 140 Z"
          fill="#7a3b22"
          {...heavy}
        />
        <path d="M 284 104 C 292 120, 292 150, 288 168" fill="none" stroke="#a4573a" strokeWidth="4" strokeLinecap="round" />
        <path d="M 272 110 C 268 128, 270 148, 276 162" fill="none" stroke="#a4573a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 274 170 C 280 166, 290 166, 296 170" fill="none" stroke="#ffcf4a" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* mum's arm around dad's back */}
      <path d="M 214 188 C 196 214, 176 230, 150 236" fill="none" stroke={INK} strokeWidth="20" strokeLinecap="round" />
      <path d="M 214 188 C 196 214, 176 230, 150 236" fill="none" stroke="#ff7a59" strokeWidth="12" strokeLinecap="round" />
      <circle cx="146" cy="237" r="7.5" fill={skin} {...light} />

      <Heart x={196} y={100} s={1.5} />
      <Heart x={232} y={70} s={0.85} fill="#ffcf4a" />
      <Heart x={168} y={84} s={0.7} fill="#ffffff" />
    </svg>
  );
}

// ------------------------------------------------------------------ dog

/** One ear, the left one; the right one is mirrored. Semi-folded: the tip tips forward and out. */
function DogEar({ tone }: { tone: string }) {
  return (
    <g transform="translate(142 120) scale(1.22) translate(-142 -120)">
      <path
        d="M 116 138 C 104 112, 98 88, 100 64 L 136 52 C 154 66, 168 82, 180 102 Z"
        fill={tone}
        {...heavy}
      />
      <path d="M 122 122 C 116 104, 114 88, 116 74 C 132 80, 146 92, 158 108 Z" fill="#f0b277" />
      <circle cx="146" cy="74" r="5" fill="#d9935a" />
      {/* the folded tip, flopping forward and out */}
      <path
        d="M 100 64 L 136 52 C 130 70, 112 88, 82 102 C 80 98, 84 86, 90 76 C 93 70, 96 66, 100 64 Z"
        fill="#9a4f26"
        {...heavy}
        strokeWidth={4.2}
      />
      <path d="M 92 92 C 104 84, 118 74, 128 62" fill="none" stroke="#d9935a" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 104 70 C 112 66, 122 62, 130 58" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A happy mini Australian shepherd: a brown-and-black merle, chestnut coat with black flecks, white blaze and ruff, tan points. */
function Dog() {
  const u = useUid();
  const clip = `${u}-dog-head`;
  const chestClip = `${u}-dog-chest`;
  const dots = `${u}-dog-dots`;
  const merle = "#b0612f";
  const black = "#6e3318";
  const copper = "#f0b277";
  const mottle = "#d9935a";
  const fleck = "#1e1512";
  const head =
    "M 200 64 C 252 62, 292 92, 300 142 C 306 170, 314 188, 330 202 L 310 208 L 324 226 L 300 228 L 308 248 C 280 264, 240 276, 200 276 C 160 276, 120 264, 92 248 L 100 228 L 76 226 L 90 208 L 70 202 C 86 188, 94 170, 100 142 C 108 92, 148 66, 200 64 Z";
  const chest = "M 34 380 C 46 300, 98 250, 150 244 L 250 244 C 302 250, 354 300, 366 380 Z";
  return (
    <svg className="art-about art-about-dog" viewBox="0 0 400 375" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
        <clipPath id={clip}>
          <path d={head} />
        </clipPath>
        <clipPath id={chestClip}>
          <path d={chest} />
        </clipPath>
      </defs>

      <Sparkle x={52} y={70} r={14} fill="#ffe14d" />
      <Sparkle x={350} y={96} r={11} />
      <Sparkle x={336} y={40} r={7} fill="#ffe14d" />

      {/* shoulders and chest */}
      <path d={chest} fill={merle} {...heavy} />
      <g clipPath={`url(#${chestClip})`}>
        <path d="M 20 300 C 60 260, 110 262, 130 300 C 140 330, 110 360, 70 380 L 20 380 Z" fill={black} />
        <path d="M 300 262 C 330 270, 360 300, 370 340 L 330 340 C 320 310, 306 290, 290 280 Z" fill={black} />
        <circle cx="300" cy="320" r="7" fill={mottle} />
        <circle cx="318" cy="350" r="5" fill={mottle} />
        <circle cx="70" cy="330" r="6" fill={mottle} />
        <path d="M 60 306 C 74 296, 92 300, 94 314 C 84 326, 66 324, 60 306 Z" fill={fleck} />
        <path d="M 316 292 C 330 290, 340 300, 336 312 C 326 316, 314 308, 316 292 Z" fill={fleck} />
        <circle cx="104" cy="344" r="4.5" fill={fleck} />
        <circle cx="338" cy="336" r="4" fill={fleck} />
        <path d="M 290 280 C 330 300, 350 340, 356 380 L 300 380 Z" fill={INK} opacity="0.16" />
      </g>
      <path d={chest} fill="none" {...heavy} />
      {/* the white ruff */}
      <path
        d="M 112 380 C 110 340, 122 306, 144 280 L 160 300 L 172 280 L 186 302 L 200 282 L 214 302 L 228 280 L 240 300 L 256 282 C 278 308, 290 342, 288 380 Z"
        fill="#ffffff"
        {...heavy}
        strokeWidth={4.2}
      />
      <path d="M 240 300 C 262 320, 272 350, 272 380 L 288 380 C 290 338, 276 298, 252 270 Z" fill="#f1e3d6" />
      <path d="M 150 322 C 156 330, 158 340, 156 350" fill="none" {...light} strokeWidth={2.6} />
      <path d="M 186 330 C 190 338, 192 346, 190 356" fill="none" {...light} strokeWidth={2.6} />
      <path d="M 224 326 C 222 336, 222 344, 226 352" fill="none" {...light} strokeWidth={2.6} />

      {/* the head, tilted a little */}
      <g className="art-about-dog-head" transform="rotate(-5 200 180)">
        <DogEar tone={black} />
        <g transform="matrix(-1 0 0 1 400 0)">
          <DogEar tone={black} />
        </g>

        <path d={head} fill={merle} />
        <g clipPath={`url(#${clip})`}>
          {/* merle patches */}
          <path d="M 86 54 C 140 46, 176 80, 178 120 C 180 152, 166 178, 138 188 C 108 194, 78 180, 66 148 Z" fill={black} />
          <path d="M 232 66 C 274 58, 312 90, 322 132 C 304 150, 274 142, 258 122 C 244 106, 228 90, 232 66 Z" fill={black} />
          <circle cx="276" cy="178" r="7" fill={mottle} />
          <circle cx="296" cy="200" r="4.5" fill={mottle} />
          <circle cx="262" cy="200" r="3.5" fill={mottle} />
          <circle cx="132" cy="100" r="6" fill={mottle} />
          <circle cx="114" cy="140" r="4" fill={mottle} />
          <circle cx="272" cy="96" r="5" fill={mottle} />
          {/* black merle patches and flecks mixed through the brown */}
          <path d="M 112 86 C 128 76, 150 82, 152 98 C 146 112, 124 114, 112 86 Z" fill={fleck} />
          <path d="M 262 118 C 278 112, 296 120, 300 136 C 288 146, 268 140, 262 118 Z" fill={fleck} />
          <circle cx="90" cy="168" r="5" fill={fleck} />
          <circle cx="104" cy="122" r="3.5" fill={fleck} />
          <circle cx="288" cy="164" r="4" fill={fleck} />
          <circle cx="250" cy="84" r="3.5" fill={fleck} />
          <path d="M 100 214 C 108 206, 118 208, 120 218 C 114 226, 104 226, 100 214 Z" fill={black} />
          {/* white blaze and muzzle */}
          <path
            d="M 190 60 C 193 96, 192 116, 186 138 C 178 164, 160 186, 148 214 C 168 254, 232 254, 252 214 C 240 186, 222 164, 214 138 C 208 116, 207 96, 210 60 Z"
            fill="#ffffff"
          />
          <ellipse cx="200" cy="218" rx="58" ry="44" fill="#ffffff" />
          {/* copper points: brows and cheeks */}
          <ellipse cx="154" cy="126" rx="12" ry="7" transform="rotate(-18 154 126)" fill={copper} />
          <ellipse cx="246" cy="126" rx="12" ry="7" transform="rotate(18 246 126)" fill={copper} />
          <path d="M 112 186 C 126 174, 148 176, 156 192 C 150 208, 128 214, 108 206 Z" fill={copper} />
          <path d="M 288 186 C 274 174, 252 176, 244 192 C 250 208, 272 214, 292 206 Z" fill={copper} />
          {/* one shadow tone with halftone, on the far side */}
          <path d="M 268 84 C 304 120, 316 186, 304 246 C 290 258, 268 268, 246 274 C 284 222, 294 156, 268 84 Z" fill={INK} opacity="0.14" />
          <path d="M 268 84 C 304 120, 316 186, 304 246 C 290 258, 268 268, 246 274 C 284 222, 294 156, 268 84 Z" fill={`url(#${dots})`} />
        </g>
        <path d={head} fill="none" {...heavy} />
        {/* fur flicks on the cheeks */}
        <path d="M 94 168 C 100 176, 102 186, 100 196" fill="none" {...light} />
        <path d="M 306 168 C 300 176, 298 186, 300 196" fill="none" {...light} />

        {/* eyes: warm amber */}
        <g className="art-about-dog-eyes">
          <circle cx="158" cy="160" r="18" fill="#d98f2e" {...heavy} strokeWidth={4} />
          <circle cx="158" cy="160" r="9.5" fill={INK} />
          <circle cx="151" cy="153" r="6.5" fill="#ffffff" />
          <circle cx="164" cy="166" r="2.6" fill="#ffffff" />
          <circle cx="242" cy="160" r="18" fill="#d98f2e" {...heavy} strokeWidth={4} />
          <circle cx="242" cy="160" r="9.5" fill={INK} />
          <circle cx="235" cy="153" r="6.5" fill="#ffffff" />
          <circle cx="248" cy="166" r="2.6" fill="#ffffff" />
          {/* happy lower lids */}
          <path d="M 140 172 C 150 182, 166 182, 176 172" fill="none" {...light} strokeWidth={2.6} />
          <path d="M 224 172 C 234 182, 250 182, 260 172" fill="none" {...light} strokeWidth={2.6} />
        </g>

        {/* open, panting smile */}
        <path d="M 164 226 C 170 270, 230 270, 236 226 C 222 238, 178 238, 164 226 Z" fill="#6e1a28" {...heavy} strokeWidth={4} />
        <path d="M 180 242 C 178 282, 222 282, 220 242 C 212 250, 188 250, 180 242 Z" fill="#ff7c98" {...heavy} strokeWidth={3.6} />
        <path d="M 200 250 C 199 258, 199 264, 200 270" fill="none" stroke="#d04a6a" strokeWidth="3" strokeLinecap="round" />
        <path d="M 200 210 L 200 224" fill="none" {...heavy} strokeWidth={4} />
        <path d="M 200 224 C 190 236, 170 236, 160 222" fill="none" {...heavy} strokeWidth={4.5} />
        <path d="M 200 224 C 210 236, 230 236, 240 222" fill="none" {...heavy} strokeWidth={4.5} />
        {/* nose */}
        <path d="M 176 192 C 184 182, 216 182, 224 192 C 226 202, 212 212, 200 214 C 188 212, 174 202, 176 192 Z" fill={INK} />
        <ellipse cx="192" cy="190" rx="7" ry="3.5" fill="#ffffff" opacity="0.85" />
        {/* cheek blush */}
        <ellipse cx="134" cy="214" rx="11" ry="5.5" fill="#ff8fa8" opacity="0.6" />
        <ellipse cx="266" cy="214" rx="11" ry="5.5" fill="#ff8fa8" opacity="0.6" />
        {/* brush accent under the chin */}
        <path d="M 150 268 C 176 284, 224 284, 250 268 C 224 278, 176 278, 150 268 Z" fill={INK} />
      </g>
    </svg>
  );
}

// ------------------------------------------------------------------ cats

interface CatLook {
  fill: string;
  shade: string;
  inner: string;
  eye: string;
  nose: string;
  /** Whiskers and mouth: ink on a light coat, pale on a dark one. */
  detail: string;
  /** A pale rim light along the lit edge (dark coat only). */
  rim?: string;
  cheek?: string;
}

/** A sitting cat, drawn around (0, 0) at its feet. */
function Cat({ look, tail, headTilt, dots }: { look: CatLook; tail: "wrap" | "curl"; headTilt: number; dots: string }) {
  const body = "M -64 0 C -74 -52, -60 -112, 0 -124 C 60 -112, 74 -52, 64 0 Z";
  const tailPath =
    tail === "wrap"
      ? "M 48 -26 C 92 -20, 96 14, 54 12 C 20 14, -20 12, -52 6"
      : "M 50 -22 C 104 -30, 112 -96, 86 -126 C 74 -140, 58 -130, 66 -116";
  return (
    <g>
      {tail === "curl" && (
        <>
          <path d={tailPath} fill="none" stroke={INK} strokeWidth="28" strokeLinecap="round" />
          <path d={tailPath} fill="none" stroke={look.fill} strokeWidth="18" strokeLinecap="round" />
        </>
      )}
      <path d={body} fill={look.fill} {...heavy} />
      <path d="M 26 -112 C 60 -92, 72 -44, 64 0 L 32 0 C 46 -40, 44 -82, 26 -112 Z" fill={look.shade} />
      <path d="M 26 -112 C 60 -92, 72 -44, 64 0 L 32 0 C 46 -40, 44 -82, 26 -112 Z" fill={`url(#${dots})`} />
      {look.rim && <path d="M -56 -14 C -64 -50, -54 -96, -14 -116" fill="none" stroke={look.rim} strokeWidth="4" strokeLinecap="round" />}
      <path d={body} fill="none" {...heavy} />
      {/* chest fluff flick */}
      <path d="M -16 -78 C -8 -70, 8 -70, 16 -78 M -8 -62 C -3 -58, 3 -58, 8 -62" fill="none" stroke={look.detail} strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
      {/* front paws */}
      <ellipse cx="-22" cy="-6" rx="19" ry="11" fill={look.fill} {...light} />
      <ellipse cx="22" cy="-6" rx="19" ry="11" fill={look.fill} {...light} />
      <path d="M -26 -8 L -26 -2 M -18 -8 L -18 -2 M 18 -8 L 18 -2 M 26 -8 L 26 -2" stroke={look.detail} strokeWidth="2.4" strokeLinecap="round" />
      {tail === "wrap" && (
        <>
          <path d={tailPath} fill="none" stroke={INK} strokeWidth="27" strokeLinecap="round" />
          <path d={tailPath} fill="none" stroke={look.fill} strokeWidth="17" strokeLinecap="round" />
          <path d="M 70 -10 C 76 0, 70 8, 56 9" fill="none" stroke={look.shade} strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      <g transform={`rotate(${headTilt} 0 -118)`}>
        {/* ears */}
        <path d="M -60 -168 C -64 -200, -60 -226, -50 -242 C -34 -230, -20 -216, -12 -204 Z" fill={look.fill} {...heavy} />
        <path d="M 60 -168 C 64 -200, 60 -226, 50 -242 C 34 -230, 20 -216, 12 -204 Z" fill={look.fill} {...heavy} />
        <path d="M -52 -180 C -54 -202, -51 -218, -47 -228 C -38 -220, -30 -212, -24 -204 Z" fill={look.inner} />
        <path d="M 52 -180 C 54 -202, 51 -218, 47 -228 C 38 -220, 30 -212, 24 -204 Z" fill={look.inner} />
        {/* head with cheek tufts */}
        <path
          d="M -64 -150 C -66 -188, -38 -208, 0 -208 C 38 -208, 66 -188, 64 -150 C 64 -140, 72 -136, 76 -128 C 68 -128, 64 -124, 62 -118 C 52 -104, 28 -98, 0 -98 C -28 -98, -52 -104, -62 -118 C -64 -124, -68 -128, -76 -128 C -72 -136, -64 -140, -64 -150 Z"
          fill={look.fill}
          {...heavy}
        />
        <path d="M 30 -200 C 56 -190, 66 -164, 62 -130 C 52 -110, 34 -102, 14 -99 C 44 -120, 50 -164, 30 -200 Z" fill={look.shade} />
        {look.rim && <path d="M -56 -170 C -50 -192, -30 -204, -6 -206" fill="none" stroke={look.rim} strokeWidth="4" strokeLinecap="round" />}
        {/* eyes */}
        <g className="art-about-cat-eyes">
          <ellipse cx="-25" cy="-154" rx="14" ry="16" fill={look.eye} {...light} strokeWidth={3.4} />
          <ellipse cx="25" cy="-154" rx="14" ry="16" fill={look.eye} {...light} strokeWidth={3.4} />
          <ellipse cx="-24" cy="-153" rx="4.6" ry="11" fill={INK} />
          <ellipse cx="26" cy="-153" rx="4.6" ry="11" fill={INK} />
          <circle cx="-30" cy="-161" r="4.6" fill="#ffffff" />
          <circle cx="20" cy="-161" r="4.6" fill="#ffffff" />
          <circle cx="-20" cy="-146" r="2" fill="#ffffff" />
          <circle cx="30" cy="-146" r="2" fill="#ffffff" />
        </g>
        {look.cheek && (
          <>
            <ellipse cx="-42" cy="-128" rx="9" ry="5" fill={look.cheek} opacity="0.7" />
            <ellipse cx="42" cy="-128" rx="9" ry="5" fill={look.cheek} opacity="0.7" />
          </>
        )}
        {/* nose, mouth, whiskers */}
        <path d="M -7 -132 C -3 -134, 3 -134, 7 -132 C 6 -127, 2 -124, 0 -123 C -2 -124, -6 -127, -7 -132 Z" fill={look.nose} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 0 -123 C 0 -115, -10 -112, -14 -119 M 0 -123 C 0 -115, 10 -112, 14 -119" fill="none" stroke={look.detail} strokeWidth="2.8" strokeLinecap="round" />
        <path
          d="M -30 -128 C -44 -132, -58 -134, -72 -134 M -30 -121 C -44 -121, -58 -118, -70 -114 M 30 -128 C 44 -132, 58 -134, 72 -134 M 30 -121 C 44 -121, 58 -118, 70 -114"
          fill="none"
          stroke={look.detail}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

/** One white cat and one black cat, sitting close. */
function Cats() {
  const u = useUid();
  const dots = `${u}-cats-dots`;
  const dotsLight = `${u}-cats-dots-light`;
  const white: CatLook = {
    fill: "#ffffff",
    shade: "#d4dcef",
    inner: "#ffb3c4",
    eye: "#7fd3ff",
    nose: "#ff8fa8",
    detail: INK,
    cheek: "#ffb3c4",
  };
  const black: CatLook = {
    fill: "#24242f",
    shade: "#15151c",
    inner: "#8a4466",
    eye: "#e6f74a",
    nose: "#a65a78",
    detail: "#c9cfe4",
    rim: "#6a74a8",
  };
  return (
    <svg className="art-about art-about-cats" viewBox="0 0 400 375" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
        <Dots id={dotsLight} color="#ffffff" opacity={0.18} />
      </defs>
      <ellipse cx="200" cy="356" rx="180" ry="14" fill={INK} opacity="0.16" />
      <g transform="translate(276 350) scale(1.02)">
        <Cat look={black} tail="curl" headTilt={-9} dots={dotsLight} />
      </g>
      <g transform="translate(128 356) scale(1.06)">
        <Cat look={white} tail="wrap" headTilt={6} dots={dots} />
      </g>
      <Heart x={204} y={64} s={1.3} />
      <Sparkle x={344} y={60} r={10} fill="#ffe14d" />
      <Sparkle x={40} y={90} r={8} />
    </svg>
  );
}

// ------------------------------------------------------------------ hobbies (smaller tiles)

function Travel() {
  const u = useUid();
  const dots = `${u}-travel-dots`;
  return (
    <svg className="art-about art-about-travel" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
      </defs>
      <path d="M 34 96 C 54 40, 140 14, 196 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" />
      <ellipse cx="116" cy="188" rx="74" ry="7" fill={INK} opacity="0.2" />
      <path d="M 96 74 L 96 56 C 96 46, 136 46, 136 56 L 136 74" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M 96 74 L 96 56 C 96 46, 136 46, 136 56 L 136 74" fill="none" stroke="#3a3f55" strokeWidth="5" strokeLinecap="round" />
      <rect x="56" y="72" width="120" height="108" rx="14" fill="#ff7a59" {...heavy} />
      <path d="M 150 74 L 164 74 C 172 74, 176 80, 176 88 L 176 166 C 176 174, 172 180, 164 180 L 150 180 Z" fill="#d9573a" />
      <path d="M 150 74 L 164 74 C 172 74, 176 80, 176 88 L 176 166 C 176 174, 172 180, 164 180 L 150 180 Z" fill={`url(#${dots})`} />
      <path d="M 82 76 L 82 178 M 150 76 L 150 178" stroke="#b8442c" strokeWidth="5" />
      <rect x="56" y="72" width="120" height="108" rx="14" fill="none" {...heavy} />
      {/* stickers */}
      <circle cx="112" cy="104" r="15" fill="#ffe14d" {...light} />
      <path d="M 112 94 L 115 101 L 122 101 L 116.5 106 L 118.5 113 L 112 109 L 105.5 113 L 107.5 106 L 102 101 L 109 101 Z" fill="#ff7a59" />
      <rect x="96" y="134" width="40" height="22" rx="4" transform="rotate(-10 116 145)" fill="#1fb5b0" {...light} />
      <path d="M 104 147 C 112 139, 120 151, 128 141" transform="rotate(-10 116 145)" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="68" cy="160" r="8" fill="#ffffff" {...light} strokeWidth={2.4} />
      <circle cx="68" cy="160" r="3" fill="#3a8ee8" />
      <circle cx="76" cy="186" r="7" fill={INK} />
      <circle cx="156" cy="186" r="7" fill={INK} />
      {/* paper plane on its way */}
      <path d="M 180 46 L 244 22 L 210 74 L 202 56 Z" fill="#ffffff" {...heavy} strokeWidth={4} />
      <path d="M 202 56 L 244 22 L 210 74 Z" fill="#d4dcef" {...light} />
      <path d="M 202 56 L 206 70" fill="none" {...light} />
    </svg>
  );
}

function Games() {
  const u = useUid();
  const dots = `${u}-games-dots`;
  const body =
    "M 72 62 C 104 54, 156 54, 188 62 C 222 70, 240 116, 240 144 C 240 170, 216 178, 200 160 C 190 148, 182 138, 162 136 L 98 136 C 78 138, 70 148, 60 160 C 44 178, 20 170, 20 144 C 20 116, 38 70, 72 62 Z";
  return (
    <svg className="art-about art-about-games" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
        <clipPath id={`${u}-games-clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx="130" cy="186" rx="96" ry="7" fill={INK} opacity="0.18" />
      <g transform="translate(0 14) rotate(-6 130 110)">
        <path d={body} fill="#2a3b6b" />
        <g clipPath={`url(#${u}-games-clip)`}>
          <path d="M 0 120 C 60 150, 200 150, 260 110 L 260 200 L 0 200 Z" fill="#1a2648" />
          <path d="M 0 120 C 60 150, 200 150, 260 110 L 260 200 L 0 200 Z" fill={`url(#${dots})`} />
          <path d="M 60 70 C 90 62, 130 62, 150 64" fill="none" stroke="#7fe9ff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </g>
        <path d={body} fill="none" {...heavy} />
        {/* d-pad */}
        <path d="M 62 86 L 76 86 L 76 74 L 88 74 L 88 86 L 102 86 L 102 98 L 88 98 L 88 110 L 76 110 L 76 98 L 62 98 Z" fill="#d4dcef" {...light} />
        {/* buttons */}
        <circle cx="184" cy="78" r="9" fill="#ffcf4a" {...light} />
        <circle cx="202" cy="96" r="9" fill="#ff5d7a" {...light} />
        <circle cx="166" cy="96" r="9" fill="#5ab8ff" {...light} />
        <circle cx="184" cy="114" r="9" fill="#5ccf8f" {...light} />
        <rect x="114" y="80" width="14" height="7" rx="3.5" fill="#d4dcef" {...light} strokeWidth={2} />
        <rect x="134" y="80" width="14" height="7" rx="3.5" fill="#d4dcef" {...light} strokeWidth={2} />
      </g>
      <Sparkle x={232} y={36} r={11} fill="#ffe14d" />
      <Sparkle x={30} y={40} r={7} />
    </svg>
  );
}

function Reading() {
  const u = useUid();
  const dots = `${u}-reading-dots`;
  return (
    <svg className="art-about art-about-reading" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
      </defs>
      <ellipse cx="130" cy="186" rx="104" ry="7" fill={INK} opacity="0.18" />
      {/* cover */}
      <path d="M 20 62 L 20 172 C 60 160, 100 162, 130 178 C 160 162, 200 160, 240 172 L 240 62 Z" fill="#3a8ee8" {...heavy} />
      {/* pages */}
      <path d="M 130 58 C 100 40, 60 40, 30 52 L 30 160 C 60 148, 100 150, 130 166 Z" fill="#ffffff" {...heavy} strokeWidth={4.2} />
      <path d="M 130 58 C 160 40, 200 40, 230 52 L 230 160 C 200 148, 160 150, 130 166 Z" fill="#fff4d8" {...heavy} strokeWidth={4.2} />
      <path d="M 130 58 C 160 40, 200 40, 230 52 L 230 160 C 200 148, 160 150, 130 166 Z" fill={`url(#${dots})`} opacity="0.5" />
      {/* lines of type, abstract */}
      <g fill="none" stroke="#8a93ad" strokeWidth="4" strokeLinecap="round">
        <path d="M 46 72 C 70 64, 96 64, 116 72" />
        <path d="M 46 90 C 70 82, 96 82, 116 90" />
        <path d="M 46 108 C 70 100, 96 100, 116 108" />
        <path d="M 46 126 C 66 119, 82 119, 96 124" />
        <path d="M 144 72 C 164 64, 190 64, 214 72" />
        <path d="M 144 90 C 164 82, 190 82, 214 90" />
        <path d="M 144 108 C 164 100, 190 100, 214 108" />
      </g>
      <path d="M 130 58 L 130 166" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* ribbon */}
      <path d="M 170 152 L 170 194 L 179 186 L 188 194 L 188 150" fill="#ff5d7a" {...light} />
      <Sparkle x={130} y={22} r={12} fill="#ffe14d" />
      <Sparkle x={222} y={24} r={7} />
    </svg>
  );
}

function Lifting() {
  const u = useUid();
  const dots = `${u}-lift-dots`;
  const bell = "M 130 78 C 186 78, 210 118, 206 150 C 202 176, 180 188, 130 188 C 80 188, 58 176, 54 150 C 50 118, 74 78, 130 78 Z";
  return (
    <svg className="art-about art-about-lifting" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
        <clipPath id={`${u}-lift-clip`}>
          <path d={bell} />
        </clipPath>
      </defs>
      <ellipse cx="130" cy="190" rx="86" ry="7" fill={INK} opacity="0.22" />
      {/* handle */}
      <path d="M 92 96 C 80 34, 180 34, 168 96" fill="none" stroke={INK} strokeWidth="30" strokeLinecap="round" />
      <path d="M 92 96 C 80 34, 180 34, 168 96" fill="none" stroke="#3a3f55" strokeWidth="19" strokeLinecap="round" />
      <path d="M 100 70 C 108 50, 126 46, 138 46" fill="none" stroke="#8a93ad" strokeWidth="5" strokeLinecap="round" />
      {/* bell */}
      <path d={bell} fill="#ffb547" />
      <g clipPath={`url(#${u}-lift-clip)`}>
        <path d="M 170 70 C 220 110, 220 180, 160 200 L 260 200 L 260 60 Z" fill="#e0862a" />
        <path d="M 170 70 C 220 110, 220 180, 160 200 L 260 200 L 260 60 Z" fill={`url(#${dots})`} />
        <rect x="40" y="128" width="200" height="22" fill="#ff7a59" />
      </g>
      <path d={bell} fill="none" {...heavy} />
      <path d="M 54 128 L 206 128 M 54 150 L 206 150" stroke={INK} strokeWidth="3.5" />
      <path d="M 82 102 C 90 92, 102 86, 114 84" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      {/* effort lines */}
      <path d="M 28 72 L 44 80 M 22 100 L 40 102 M 232 72 L 216 80 M 238 100 L 220 102" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** A home-made robot tinkering beside a bubbling flask, holding a glowing chip. */
function AiExperiments() {
  const u = useUid();
  const dots = `${u}-ai-dots`;
  const glow = `${u}-ai-glow`;
  return (
    <svg className="art-about art-about-ai" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <Dots id={dots} />
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="#fff3c4" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffcf4a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="130" cy="190" rx="104" ry="7" fill={INK} opacity="0.2" />
      {/* bubbling flask */}
      <path d="M 186 104 L 186 132 L 166 176 C 162 184, 168 190, 176 190 L 224 190 C 232 190, 238 184, 234 176 L 214 132 L 214 104 Z" fill="#ffffff" {...heavy} strokeWidth={4.2} />
      <path d="M 176 158 L 224 158 L 234 176 C 238 184, 232 190, 224 190 L 176 190 C 168 190, 162 184, 166 176 Z" fill="#5ccf8f" />
      <path d="M 210 158 L 224 158 L 234 176 C 238 184, 232 190, 224 190 L 214 190 C 222 180, 218 168, 210 158 Z" fill="#2f9e6c" />
      <path d="M 186 104 L 186 132 L 166 176 C 162 184, 168 190, 176 190 L 224 190 C 232 190, 238 184, 234 176 L 214 132 L 214 104 Z" fill="none" {...heavy} strokeWidth={4.2} />
      <rect x="180" y="96" width="40" height="10" rx="4" fill="#d4dcef" {...light} />
      <circle cx="194" cy="172" r="4" fill="#ffffff" />
      <circle cx="206" cy="80" r="7" fill="#ffffff" {...light} strokeWidth={2.6} />
      <circle cx="194" cy="58" r="5" fill="#ffffff" {...light} strokeWidth={2.4} />
      <circle cx="210" cy="40" r="3.5" fill="#ffffff" {...light} strokeWidth={2} />
      {/* the robot */}
      <path d="M 84 34 L 84 18" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="84" cy="14" r="16" fill={`url(#${glow})`} />
      <circle cx="84" cy="14" r="6.5" fill="#ff5d7a" {...light} />
      <rect x="44" y="32" width="80" height="58" rx="14" fill="#7fe9ff" {...heavy} />
      <path d="M 104 34 C 118 36, 124 44, 124 60 L 124 76 C 124 84, 118 90, 108 90 C 114 74, 114 50, 104 34 Z" fill="#3cc7ef" />
      <rect x="56" y="44" width="56" height="34" rx="9" fill="#1a2648" {...light} />
      <circle cx="72" cy="61" r="7" fill="#ffe14d" />
      <circle cx="96" cy="61" r="7" fill="#ffe14d" />
      <circle cx="74" cy="58" r="2.4" fill="#ffffff" />
      <circle cx="98" cy="58" r="2.4" fill="#ffffff" />
      <path d="M 78 72 C 82 76, 88 76, 92 72" fill="none" stroke="#ffe14d" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="44" cy="61" r="6" fill="#ff7a59" {...light} />
      <circle cx="124" cy="61" r="6" fill="#ff7a59" {...light} />
      <rect x="76" y="90" width="16" height="10" fill="#8a93ad" {...light} />
      {/* body, a box with a patch and bolts */}
      <rect x="50" y="98" width="68" height="62" rx="10" fill="#ffb547" {...heavy} />
      <path d="M 100 100 C 114 104, 118 114, 118 128 L 118 150 C 118 156, 114 160, 108 160 C 114 140, 112 116, 100 100 Z" fill="#e0862a" />
      <path d="M 100 100 C 114 104, 118 114, 118 128 L 118 150 C 118 156, 114 160, 108 160 C 114 140, 112 116, 100 100 Z" fill={`url(#${dots})`} />
      <rect x="58" y="108" width="20" height="14" rx="2" fill="#ffffff" {...light} strokeWidth={2.4} transform="rotate(-8 68 115)" />
      <circle cx="60" cy="150" r="3" fill={INK} />
      <circle cx="108" cy="110" r="3" fill={INK} />
      <path d="M 70 160 L 70 178 M 98 160 L 98 178" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="68" cy="182" rx="12" ry="6" fill="#3a3f55" {...light} strokeWidth={2.4} />
      <ellipse cx="100" cy="182" rx="12" ry="6" fill="#3a3f55" {...light} strokeWidth={2.4} />
      {/* arms: one waves, one holds up a glowing chip */}
      <path d="M 50 118 C 36 112, 30 100, 32 88" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="32" cy="84" r="7" fill="#d4dcef" {...light} />
      <path d="M 118 120 C 132 124, 140 128, 148 130" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <circle cx="152" cy="126" r="22" fill={`url(#${glow})`} />
      <rect x="140" y="114" width="24" height="24" rx="4" fill="#ffcf4a" {...light} transform="rotate(10 152 126)" />
      <rect x="146" y="120" width="12" height="12" rx="2" fill="#1a2648" transform="rotate(10 152 126)" />
      <path d="M 144 110 L 144 106 M 152 110 L 152 105 M 160 111 L 161 107 M 144 142 L 143 146 M 152 142 L 151 147 M 160 141 L 160 145" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Sparkle x={164} y={86} r={10} fill="#ffe14d" />
      <Sparkle x={24} y={140} r={7} />
      <Sparkle x={240} y={60} r={8} fill="#ffe14d" />
    </svg>
  );
}

const ART: Record<AboutArtName, () => ReactElement> = {
  family: Family,
  dog: Dog,
  cats: Cats,
  travel: Travel,
  games: Games,
  reading: Reading,
  lifting: Lifting,
  ai: AiExperiments,
};

export interface AboutArtProps {
  name: AboutArtName;
}

/** One "Who I am" drawing by name. Decorative: the tile label carries the meaning. */
export function AboutArt({ name }: AboutArtProps) {
  const Draw = ART[name];
  return <Draw />;
}
