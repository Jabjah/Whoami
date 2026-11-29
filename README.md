# Whoami

An interactive "about me" page, told as a video-game hero's journey. Nine keyboard-driven screens on a fixed 16:9 canvas, built to be screen-shared while talking. Static, client-side only, no backend, no analytics, no external requests, `noindex`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

## How it looks and flows

"The System Comic": an inked comic page (the story) with a dry game "System" floating holographic panels over it (the data).

- **INK** — white page, thick ink panel borders, flat colour fields, halftone, yellow narration captions, Bangers titles.
- **SYSTEM** — translucent navy panels with cyan keylines, diamond markers, monospaced numbers; gold = legendary/loot, cyan = notifications, coral = bosses.

One **character sheet** (`src/components/CharacterSheet.tsx`) is mounted once and never leaves. It changes mode with CSS transitions (off under `prefers-reduced-motion`):

| Mode | Where | Used on |
| --- | --- | --- |
| `full` | centred (or the left half on the final screen) | character, rewind steps 0–1, final |
| `rail` | docked at the left edge, compact rows | quests, rewind step 2, chapters, side quests |
| `expanded` | slides out to half the stage | each chapter's level-up step |

The story stage fills the rest as a comic page: panels appear one per press, earlier panels stay but dim. When a chapter panel appears, the rail rows it `feeds` get a glowing cyan diamond for the rest of the chapter; the bars only rise at the level-up.

| Screen | Steps |
| --- | --- |
| `title` | 1 — comic cover, no sheet |
| `character` | 1 — full sheet |
| `quests` | 2 — achievement tiles appear in two groups |
| `rewind` | 3 — full sheet now · drained to level 1 ("Years earlier…") · docks to the rail |
| `chapter-1`, `chapter-2` | 5 — setting · key challenge · quest complete (visuals + party) · boss · level up |
| `chapter-3` | 7 — setting · key challenge · quest 1 · quest 2 · quest 3 (+ party) · boss · level up (the boss carries forward) |
| `final` | 5 — the unbeaten boss · three point-of-view lines, one per press · to be continued |
| `side-quests` | 1 |

## Edit the content

Every word, stat, level, quest, chapter, boss, party member and side quest lives in **one file: `src/content.ts`**. Components contain no copy.

- Each chapter slot has a short `label` (shown on the page, aim for six words or fewer), `details` (2–4 lines, shown only in the detail panel) and optional `feeds` (the stats that experience built; they light up on the rail).
- Each stat has a `label` (full sheet) and a `short` label (rail). Values are `[start, afterNpd, afterCluster, now]`; levels per stage are in `levels`.
- Money is placeholders only: `$XXM+` (tens of millions) and `$XXXM` (hundreds of millions).
- Role titles marked "OWNER TO CONFIRM" in the file still need sign-off.

## Re-skin it

Theme values (palette, panel treatments, fonts, type scale, motion timing, art fills) live in `src/styles/tokens.css`; the shared INK and SYSTEM building blocks are in `src/styles/comic.css`. Fonts are bundled with `@fontsource` (Bangers, Barlow Semi Condensed, Barlow, JetBrains Mono) and imported in `src/main.tsx`, so nothing is fetched at presentation time. Art lives in `src/art/` (Avatar, CatalogMotif, BossSilhouette, Icon) and `src/art/visuals/` (the six signature visuals). Replace the insides; keep the props.

## Keyboard controls

| Key | Action |
| --- | --- |
| → · Space · PageDown · Enter (or click) | Next step, then next screen (closes an open panel first) |
| ← · PageUp | Previous step, then previous screen at its last step |
| E · ↓ | Toggle the detail panel for the newest panel (quests and chapters); it covers the stage, the sheet stays visible |
| Esc · ↑ | Close the detail panel |
| 1 · 2 · 3 | Chapter 3: open that quest's details |
| S | Side quests from the character sheet or final screen; press again to return |
| Home | Back to the title |
| H | Toggle the key-hint overlay |

The HUD strip also has ◀ ▶ buttons, the level, nine progress pips (with step ticks for the current screen) and the catalog tier.

Deep links: `#/title`, `#/character`, `#/quests`, `#/rewind`, `#/chapter-1` … `#/chapter-3`, `#/final`, `#/side-quests`. Add a step to jump into a screen, e.g. `#/chapter-2/4` (the level-up) or `#/final/2`.

## Content check

```bash
npm run build
npm run check:content
BANNED_TERMS="term one,term two" npm run check:content
```

Scans `src/` and `dist/` and fails on a dollar sign followed by a digit, the word "lorem", and any comma-separated, case-insensitive terms in `BANNED_TERMS`. Run it before every deploy.

## Deploy

The build is fully static and uses relative asset paths (`base: './'`), so `dist/` works on any static host or sub-path.

```bash
npm run build
npx vercel --prod      # or upload dist/ to any static host (GitHub Pages, Netlify, S3…)
```
