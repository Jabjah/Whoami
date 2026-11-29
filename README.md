# Whoami

An interactive "about me" page, told as a video-game hero's journey. Nine keyboard-driven screens on a fixed 16:9 canvas, built to be screen-shared while talking. Static, client-side only, no backend, no analytics, no external requests, `noindex`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

## Edit the content

Every word, stat, level, quest, chapter, boss, party member and side quest lives in **one file: `src/content.ts`**. Components contain no copy.

- Each chapter slot has a short `label` (shown on the main path, aim for six words or fewer) and `details` (2–4 lines, shown only in the expanded panel).
- Stat values are `[start, afterNpd, afterCluster, now]`; levels per stage are in `levels`.
- Money is placeholders only: `$XXM+` (tens of millions) and `$XXXM` (hundreds of millions).
- Role titles marked "OWNER TO CONFIRM" in the file still need sign-off.

## Re-skin it

Theme values (colours, fonts, type scale, radii, motion timing, art fills) live only in `src/styles/tokens.css`. Placeholder art lives in `src/art/` (Avatar, CatalogMotif, BossSilhouette, Icon) and `src/art/visuals/` (the six signature visuals). Replace the insides; keep the props.

## Keyboard controls

| Key | Action |
| --- | --- |
| → · Space · PageDown · Enter (or click) | Next step, then next screen (closes an open panel first) |
| ← · PageUp | Previous step, then previous screen at its last step |
| E · ↓ | Toggle the detail panel (quests and chapters) |
| Esc · ↑ | Close the detail panel |
| 1 · 2 · 3 | Chapter 3: open that beat's details |
| S | Side quests from the character sheet or final screen; press again to return |
| Home | Back to the title |
| H | Toggle the key-hint overlay |

Deep links: `#/title`, `#/character`, `#/quests`, `#/rewind`, `#/chapter-1` … `#/chapter-3`, `#/final`, `#/side-quests`. Add a step to jump into a screen, e.g. `#/chapter-2/3` (chapter steps: 0 scene, 1 quest and party, 2 boss, 3 level up).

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
