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
- **Roadmaps and openable detail.** Each career chapter is told in one or two slides. A roadmap beat (`themes`) shows the chapter's core themes as numbered tiles on a road; a theme with `steps` opens on request (click, or its number key 1–5) into the shared overlay, the hero still visible. Inside: → · Space · Enter · click go to the next step and the last step closes back to the roadmap (never advancing the deck); ← goes back a step (closes on the first); Esc closes; another number key switches theme. A beat can also carry `cards` (a small corner chip, one step). The HUD hint shows the keys (e.g. "1–3 · open").
- **A warm start.** Press start opens "Who I am" first: one beat, a comic grid of small drawings (family, the dog, the cats, travel, video games, reading, weightlifting).
- **Stats appear once**, on "PM skills". Nowhere else. They are a relative scale: bar lengths only (from `value` in `stats`), never printed numbers. Each row ends in small footnote chips (`sources`: `{ label, screen, beat }`) that jump to the beat where the skill was earned; a "↩ PM skills · B" chip then sits in the HUD, and B (or a click) returns to the beat you left. The return clears once used or on the title.
- **Levelling up is the hero changing**: at a level-up beat the avatar changes stage, the level badge counts up and a small LEVEL UP burst appears.
- White INK panels carry the story; navy SYSTEM panels carry data and the signature visuals.

| Screen | Beats |
| --- | --- |
| `title` | 1 — cover, hero on the right, press start |
| `about` | 1 — "Who I am": "Off the clock", seven illustrated tiles (family, dog, cats, then four hobbies) |
| `character` | 1 — "PM skills": six skills on a relative scale (bars, no numbers) with footnote chips |
| `quests` | 1 — "What I've unlocked": four big picture tiles (0 → $XXM+, 100K+ campaigns, catalog enrichment → acquisition talks, agentic products) and two small captions |
| `rewind` | 1 — "Let's rewind a few levels." Badge rolls 36 → 13 |
| `chapter-1` | 2 — NPD Group: Director, kicker "Where I learned retail strategy" (LV 21, beat 1) with the retailer hub, three "what I learned" lines and the Insight Finder card (key 1); marketplaces |
| `chapter-2` | 1 — Cluster roadmap (LV 29): API-first product (1 step), identity resolution (ID mismatch, match-confidence API), AI catalog enrichment (vanishing filters, purples, pushed live through Mirakl); keys 1–3 |
| `chapter-3` | 1 — Vantage roadmap (LV 36): leading through influence (no detail), zero to $XXM+ (result), engineering teams and one platform (the loop, under the hood), go-to-market (launch plan), agentic insights and activation (Strategist, Activate); keys 2–5 |
| `final` | 4 — "What's next": my bet (two System charts of AI-referred visits to U.S. retail sites: AI visits 18.7x since Oct 2024, and the hero, likelihood to convert vs. non-AI visits, −49% to +90%; `aiShoppingEvidence`), the catalog's voice (sub + three compact lines), the problem (catalog tier V), "On to the next level." (LV 37 loading) |
| `side-quests` | 1 — four playful tiles, plus two openable chips (Strategist, Activate) |

14 beats in all: 13 on the main path (12 presses from the cover to the closing beat) plus side quests. Theme details are extra presses only when opened.

Level ladder: LV 36 now (cover to "What I've unlocked"), rewind to LV 13, then LV 21 (NPD Director), LV 29 (Cluster roadmap), LV 36 (Vantage roadmap), LV 37 loading at the end.

## Edit a beat

Every word lives in **one file: `src/content.ts`**. Components contain no copy.

Each screen in `screens` is a list of beats; one beat is one press. A beat has:

- `kicker` — tiny label above the headline
- `headline` — the one point, at most about eight words
- `sub` — optional, at most about ten words
- `visual` — optional signature visual, by component name (`slideBuilder` → `SlideBuilder` in `src/art/visuals/index.ts`; a missing one renders nothing)
- `picture` — optional villain illustration (the picture of a threat)
- `figure`, `motif` (catalog beside the headline), `lines` (compact list lines), `iconLines` (large lines with icons), `chips`, `chipsLabel`, `caption` (on a `picture` beat, a small label under the picture), `footnote` (a small chip under the sub line) — optional extras
- `cards` — openable cards (corner chip, keys 1 · 2)
- `themes` — a roadmap: `{ id, icon, title, line, steps? }`; each step is `{ headline, sub?, visual?, lines? }` and opens in order
- `ending: { level }` — the closing beat: headline as a comic caption, the next level loading, press start
- `levelUp: { stage, level }` — the hero levels up at this beat and stays there

Add or remove a beat by adding or removing an object; the step count, dots and deep links follow. Stats are in `stats`, trophies in `achievements` (with `achievementNotes`, the two small captions; the tile graphics are drawn in `src/screens/TrophyArt.tsx`), side quests in `featuredSideQuests` (the two openable chips) and `sideQuests` (the four tiles), the "Who I am" tiles in `aboutTiles`, text inside the visuals in `visualText` (including the "My bet" chart data in `visualText.aiShoppingEvidence`). Money is placeholders only: `$XXM+` and `$XXXM`.

## Re-skin it

Theme values live in `src/styles/tokens.css`; shared INK and SYSTEM building blocks in `src/styles/comic.css`. Fonts are bundled with `@fontsource` and imported in `src/main.tsx`. Art lives in `src/art/` (Avatar, CatalogMotif, BossSilhouette, Icon, AboutArt) and `src/art/visuals/`.

## Keyboard controls

| Key | Action |
| --- | --- |
| → · Space · PageDown · Enter (or click) | Next beat, then next screen (in an open theme, the next step, closing after the last) |
| ← · PageUp | Previous beat (in an open theme, the previous step) |
| Esc · ↑ | Close an open theme or card |
| 1–5 | Open a theme or card where a beat has one (or click it); another number switches theme |
| S | Side quests from "PM skills", Chapter 3 or "What's next"; press again to return |
| B | Back to "PM skills" after jumping from one of its footnotes |
| Home | Back to the title |
| H | Toggle the key-hint overlay |

The HUD strip has the level, progress diamonds (click one to jump to that screen's first beat), the catalog motif, a key hint and ◀ ▶ buttons.

Deep links: `#/title`, `#/about`, `#/character`, `#/quests`, `#/rewind`, `#/chapter-1` … `#/chapter-3`, `#/final`, `#/side-quests`. Add a 0-based beat to jump in, e.g. `#/chapter-1/1`; an out-of-range beat clamps to the screen's last beat.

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
