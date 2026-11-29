# Whoami

An interactive "about me" page, told as a video-game hero's journey. Keyboard-driven screens on a fixed 16:9 canvas, built to be screen-shared while talking. Static, client-side only, no backend, no analytics, no external requests, `noindex`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

## How it looks and flows

One clear point per press. The warm cover background is the world; everything else sits on it.

- **The hero stays.** `src/components/Hero.tsx` is mounted once and never unmounts. On the cover the hero stands on the right; on "Press start" the same hero, sun and name slide into a left column (about 420px wide) with a level badge, and the content area opens beside it.
- **One panel at a time.** The content area (`src/components/Content.tsx`) shows one large panel per beat. Next replaces it with a 300ms slide (none under `prefers-reduced-motion`). A thin breadcrumb names the chapter, with one dot per beat.
- **A warm start.** Press start opens "Who I am" first: one beat, a comic grid of small drawings (family, the dog, the cats, travel, video games, reading, weightlifting).
- **Stats appear once**, on "PM skills". Nowhere else.
- **Levelling up is the hero changing**: at a level-up beat the avatar changes stage, the level badge counts up and a small LEVEL UP burst appears.
- White INK panels carry the story; navy SYSTEM panels carry data and the signature visuals.

| Screen | Beats |
| --- | --- |
| `title` | 1 — cover, hero on the right, press start |
| `about` | 1 — "Who I am": "Off the clock", seven illustrated tiles (family, dog, cats, then four hobbies) |
| `character` | 2 — "PM skills": six stats at full strength, then Evals drains to "Evals at Scale" 60, levelling up |
| `quests` | 2 — "What I've unlocked": three tiles, then all six |
| `rewind` | 1 — "Let's start from the beginning." Hero back to level 1 |
| `chapter-1` | 6 — NPD Group: retail data, Best Buy Canada, by hand, Insight Finder, Director (level 12, beat 5), marketplaces |
| `chapter-2` | 8 — Cluster: APIs, ID mismatch, match-confidence API, filters, purples, schema mapping, Mirakl talks (level 24, beat 7), commodity |
| `chapter-3` | 6 — Vantage: Home Depot, the loop, one login, replacing the incumbent, the result (level 36, beat 5), AI native to the platform |
| `final` | 6 — "What's next": the Agent at the Gate, my bet, product data, the catalog's voice, the problem (catalog tier V), "On to the next level." (LV 37 loading) |
| `side-quests` | 1 — four playful tiles, plus two openable chips (Strategist, Activate) |

34 beats in all.

## Edit a beat

Every word lives in **one file: `src/content.ts`**. Components contain no copy.

Each screen in `screens` is a list of beats; one beat is one press. A beat has:

- `kicker` — tiny label above the headline
- `headline` — the one point, at most about eight words
- `sub` — optional, at most about ten words
- `visual` — optional signature visual, by component name (`slideBuilder` → `SlideBuilder` in `src/art/visuals/index.ts`; a missing one renders nothing)
- `picture` — optional villain illustration (the picture of a threat)
- `figure`, `motif` (catalog beside the headline), `lines` (large list lines), `chips`, `chipsLabel`, `caption` — optional extras
- `ending: { level }` — the closing beat: headline as a comic caption, the next level loading, press start
- `levelUp: { stage, level }` — the hero levels up at this beat and stays there
- `notes` — 2–4 short presenter cues, shown only in the E panel

Add or remove a beat by adding or removing an object; the step count, dots and deep links follow. Stats are in `stats`, trophies in `achievements`, side quests in `featuredSideQuests` (the two openable chips) and `sideQuests` (the four tiles), the "Who I am" tiles in `aboutTiles`, text inside the visuals in `visualText`. Money is placeholders only: `$XXM+` and `$XXXM`.

## Re-skin it

Theme values live in `src/styles/tokens.css`; shared INK and SYSTEM building blocks in `src/styles/comic.css`. Fonts are bundled with `@fontsource` and imported in `src/main.tsx`. Art lives in `src/art/` (Avatar, CatalogMotif, BossSilhouette, Icon, AboutArt) and `src/art/visuals/`.

## Keyboard controls

| Key | Action |
| --- | --- |
| → · Space · PageDown · Enter (or click) | Next beat, then next screen (closes an open panel first) |
| ← · PageUp | Previous beat |
| E · ↓ | Presenter notes for the current beat |
| Esc · ↑ | Close notes or a side-quest card |
| 1 · 2 | Side quests: open Strategist or Activate (or click the chip) |
| S | Side quests from "PM skills", Chapter 3 or "What's next"; press again to return |
| Home | Back to the title |
| H | Toggle the key-hint overlay |

The HUD strip has the level, progress pips, the catalog motif, a key hint and ◀ ▶ buttons.

Deep links: `#/title`, `#/about`, `#/character`, `#/quests`, `#/rewind`, `#/chapter-1` … `#/chapter-3`, `#/final`, `#/side-quests`. Add a 0-based beat to jump in, e.g. `#/chapter-2/3`.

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
