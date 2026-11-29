/**
 * The single source of truth for every word, number and list on the site.
 * Components render this data and contain no copy of their own.
 *
 * Content rules (BRIEF section 6) apply to everything in this file:
 * placeholders only for money, no invented metrics, permitted company names only.
 *
 * How the page works: every screen is a list of beats. One press = one beat = one panel.
 * A beat is `kicker` (tiny label), `headline` (the one point, set large), optional `sub`,
 * optional picture (`visual`, `picture`, `figure`, `motif`), optional `chips`, and `notes`
 * (presenter cues, shown only in the E detail panel).
 */

// ---------------------------------------------------------------- types

/** Hero look: 0 = LV 13 (start of the story), 1 = after NPD, 2 = after Cluster, 3 = now. */
export type StageIndex = 0 | 1 | 2 | 3;

/** Icon names drawn by src/art/Icon.tsx. */
export type IconName =
  | 'retailer'
  | 'analysts'
  | 'engineers'
  | 'sales'
  | 'company'
  | 'product-team'
  | 'launch'
  | 'migrate'
  | 'ai'
  | 'handshake'
  | 'chart'
  | 'team'
  | 'agent'
  | 'web'
  | 'game'
  | 'app'
  | 'skill'
  | 'video'
  | 'doc'
  | 'star';

/** Villain illustrations drawn by src/art/BossSilhouette.tsx (the picture of a threat). */
export type BossId = 'walled-marketplace' | 'rising-models' | 'agent-at-the-gate';

/** Kept for src/art/visuals/index.ts, which keys its legacy map by plain strings. */
export type VisualKey = string;

/**
 * Signature visuals, by the name of the component exported from src/art/visuals/index.ts
 * (key with a capital first letter). A key whose component is not there yet renders nothing.
 */
export type VisualName =
  | 'manualGrind'
  | 'slideBuilder'
  | 'matchConfidence'
  | 'filterVanish'
  | 'purpleCollapse'
  | 'platformLoop'
  | 'migrationFlow'
  | 'insightPipeline'
  | 'creativeFanOut'
  | 'idMismatch'
  | 'confidenceApi'
  | 'oneLogin'
  | 'launchPlan'
  | 'vantageResult'
  | 'clusterIntro'
  | 'pushLive';

/** Icons for large icon lines: any Icon name, plus glyphs drawn in the screen itself. */
export type LineIconName = IconName | 'graph';

/** One large line with an icon (e.g. "What I learned"). */
export interface IconLine {
  icon: LineIconName;
  text: string;
}

/** Simple pictures built in the screen from existing pieces (no art component). */
export type FigureName = 'retailer-flow';

export interface LevelUp {
  stage: StageIndex;
  level: number;
}

export type LogoName = 'npd' | 'cluster' | 'vantage';

export interface Beat {
  /** Tiny label above the headline. */
  kicker: string;
  /** The one point, at most about eight words. */
  headline: string;
  /** At most about ten words. */
  sub?: string;
  visual?: VisualName;
  /** A villain illustration: the picture of the threat. */
  picture?: BossId;
  figure?: FigureName;
  /** The catalog motif at its largest, beside the headline. */
  motif?: true;
  /** Large lines under the headline, set as a short list (not chips). */
  lines?: string[];
  /** Large lines, each with an icon. Beside a figure, or under the headline. */
  iconLines?: IconLine[];
  /**
   * Openable cards (keys 1, 2; click; Esc closes), shown in the shared overlay
   * as a small chip in the panel's bottom-right corner.
   */
  cards?: Card[];
  /**
   * A roadmap beat: the chapter's core themes as numbered tiles on a journey path.
   * A theme with `steps` opens a detail (click or its number key) that steps through them.
   */
  themes?: Theme[];
  /** The company's logo, shown in the panel's top-right corner. */
  logo?: LogoName;
  /** The closing beat: `headline` as a big comic caption, the hero's next level loading, press start. */
  ending?: { level: number };
  chips?: string[];
  /** Tiny label above the chips. */
  chipsLabel?: string;
  /** A small caption under the panel content (on a picture beat, under the picture). */
  caption?: string;
  /** A small footnote chip under the sub line, e.g. a result. */
  footnote?: string;
  /** The hero levels up at this beat (avatar stage + level badge, LEVEL UP burst). */
  levelUp?: LevelUp;
  /** Presenter cues, shown only in the E detail panel. 2–4 short lines. */
  notes: string[];
}

export type ScreenId =
  | 'title'
  | 'about'
  | 'character'
  | 'quests'
  | 'rewind'
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'final'
  | 'side-quests';

export interface Screen {
  /** Name in the HUD strip. */
  name: string;
  /** The breadcrumb line at the top of the content area. */
  crumb: string;
  beats: Beat[];
}

/** Drawings in src/art/AboutArt.tsx ("Who I am"). */
export type AboutArtName = 'family' | 'dog' | 'cats' | 'travel' | 'games' | 'reading' | 'lifting' | 'ai';

/** One illustrated tile on "Who I am": a drawing and a one-to-three-word label, nothing else. */
export interface AboutTile {
  id: string;
  art: AboutArtName;
  label: string;
}

/** A footnote on a stat: where in the deck the skill was earned (a screen and its 0-based beat). */
export interface StatSource {
  label: string;
  screen: ScreenId;
  beat: number;
}

export interface Stat {
  id: string;
  label: string;
  /** Sets the bar's length only (relative to the other skills); never printed. */
  value: number;
  /** Footnote chips at the right end of the row; a click jumps to that beat (B returns). */
  sources: StatSource[];
  /** One of the two signature stats. */
  signature?: true;
  /**
   * Still levelling up: on the second beat the row takes this label and its bar drains
   * from `value` to this value, with the "Levelling up" tag and an animated bar.
   */
  levelling?: { label: string; value: number };
}

/** The big graphic drawn in each "What I've unlocked" tile (src/screens/TrophyArt.tsx). */
export type TrophyArtName = 'zero-to-product' | 'campaigns' | 'enrichment' | 'agents';

export interface Achievement {
  id: string;
  art: TrophyArtName;
  /** At most four words. */
  label: string;
  /** Lettering inside the graphic, in order (e.g. the figure in the burst). */
  figures: string[];
}

/** A quiet small note under the trophy tiles. */
export interface AchievementNote {
  id: string;
  icon: IconName;
  label: string;
}

/** An openable card: a chip or tile that opens the shared overlay with a visual and two lines. */
export interface FeaturedSideQuest {
  id: string;
  icon: IconName;
  /** On the chip or tile. */
  label: string;
  /** Overlay title; defaults to `label`. */
  heading?: string;
  visual: VisualName;
  /** Shown in the card's panel, under the visual. At most two short lines. */
  details: string[];
}

export type Card = FeaturedSideQuest;

/** One step of an open detail: a headline, an optional sub, the visual shown large, optional lines. */
export interface DetailStep {
  headline: string;
  sub?: string;
  visual?: VisualName;
  /** Short lines under the visual (at most two). */
  lines?: string[];
  /** Presenter cues for this step (E while the detail is open); falls back to the beat's notes. */
  notes?: string[];
}

/** One theme on a roadmap beat: a numbered tile with an icon, a title and one short line. */
export interface Theme {
  id: string;
  icon: IconName;
  title: string;
  /** One short line of detail on the tile. */
  line: string;
  /** Extra detail, opened only on request (click or number key). No steps: the tile does not open. */
  steps?: DetailStep[];
}

/** A card as a one-step detail, with its own presenter notes. */
function cardStep(card: Card, notes?: string[]): DetailStep {
  return { headline: card.heading ?? card.label, visual: card.visual, lines: card.details, notes };
}

export interface SideQuest {
  id: string;
  icon: IconName;
  label: string;
}

export interface KeyHint {
  keys: string[];
  action: string;
}

// ---------------------------------------------------------------- profile

export const profile = {
  name: 'Brian Jolliffe',
  classLine: 'Product Manager · Catalog, Commerce and AI',
};

/** The hero as he is now (cover, "PM skills", "What I've unlocked", "What's next"). */
export const heroNow: LevelUp = { stage: 3, level: 36 };
/** The hero at "Rewind" (Chapter 1 levels up to LV 21 on its first beat). */
export const heroStart: LevelUp = { stage: 0, level: 13 };

// ---------------------------------------------------------------- stats ("PM skills" only)

export const stats: Stat[] = [
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    value: 95,
    signature: true,
    sources: [
      { label: 'NPD', screen: 'chapter-1', beat: 0 },
      { label: 'Cluster', screen: 'chapter-2', beat: 0 },
    ],
  },
  {
    id: 'curiosity',
    label: 'Curiosity',
    value: 95,
    signature: true,
    sources: [
      { label: 'Off the clock', screen: 'about', beat: 0 },
      { label: 'Side quests', screen: 'side-quests', beat: 0 },
    ],
  },
  {
    id: 'catalog-data',
    label: 'Catalog and Commerce Data',
    value: 90,
    sources: [
      { label: 'NPD', screen: 'chapter-1', beat: 0 },
      { label: 'Cluster', screen: 'chapter-2', beat: 0 },
    ],
  },
  {
    id: 'ai-product',
    label: 'AI Product Building',
    value: 85,
    sources: [
      { label: 'Cluster', screen: 'chapter-2', beat: 0 },
      { label: 'Vantage', screen: 'chapter-3', beat: 0 },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise Launches and Partners',
    value: 85,
    sources: [{ label: 'Vantage', screen: 'chapter-3', beat: 0 }],
  },
  {
    id: 'evals',
    label: 'Evals',
    value: 80,
    levelling: { label: 'Evals at Scale', value: 60 },
    sources: [
      { label: 'Cluster', screen: 'chapter-2', beat: 0 },
      { label: 'Vantage', screen: 'chapter-3', beat: 0 },
    ],
  },
];

// ---------------------------------------------------------------- achievements ("What I've unlocked")

export const achievements: Achievement[] = [
  { id: 'launch', art: 'zero-to-product', label: 'Zero to $XXM+ product', figures: ['0', '$XXM+'] },
  { id: 'platform', art: 'campaigns', label: 'Ad campaigns at scale', figures: ['100K+', '$XXXM'] },
  { id: 'enrichment', art: 'enrichment', label: 'AI catalog enrichment → acquisition talks', figures: [] },
  { id: 'agentic', art: 'agents', label: 'Launched agentic products', figures: [] },
];

/** The quiet row of two small notes under the trophy tiles. */
export const achievementNotes: AchievementNote[] = [
  { id: 'teams', icon: 'team', label: 'Built and led teams' },
  { id: 'merchandising', icon: 'chart', label: 'Retail merchandising advisor' },
];

// ---------------------------------------------------------------- openable cards

/** The two quieter, openable chips on side quests (click, or keys 1 and 2); also the steps of Chapter 3's last theme. */
export const featuredSideQuests: FeaturedSideQuest[] = [
  {
    id: 'strategist',
    icon: 'agent',
    label: 'Strategist',
    visual: 'insightPipeline',
    details: ['Analyst agents propose, a validator checks, a judge ranks.', 'In the platform, and to other agents through MCP.'],
  },
  {
    id: 'activate',
    icon: 'app',
    label: 'Activate',
    visual: 'creativeFanOut',
    details: ['One catalog image becomes creative in every format.', 'I built the working concept to show engineering how.'],
  },
];

// ---------------------------------------------------------------- the story, one beat per press

export const screens: Record<ScreenId, Screen> = {
  title: {
    name: 'Title',
    crumb: '',
    beats: [
      {
        kicker: '',
        headline: profile.name,
        sub: profile.classLine,
        notes: [
          'Product manager across catalog, commerce and AI.',
          'This page is a guide for the conversation: ask to jump anywhere.',
        ],
      },
    ],
  },

  about: {
    name: 'Who I am',
    crumb: 'Who I am',
    beats: [
      {
        kicker: '',
        headline: 'Off the clock',
        notes: ['A little about me first: family, the pets, and what I do for fun.'],
      },
    ],
  },

  character: {
    name: 'PM skills',
    crumb: 'PM skills',
    beats: [
      {
        kicker: 'Character sheet',
        headline: 'PM skills',
        notes: [
          'I lead with delight: I love learning and problem solving.',
          'I dig deep to build things that are technically sound and delightful.',
          'A long history with catalog and commerce data, used to advise retailers and make better decisions.',
          'AI product building is the new unlock; enterprise launches with large partners are where I proved it.',
          "I've done eval work and I know it: the match confidence work at Cluster and the Strategist insight checks.",
        ],
      },
    ],
  },

  quests: {
    name: "What I've unlocked",
    crumb: '',
    beats: [
      {
        kicker: 'Achievements',
        headline: "What I've unlocked",
        notes: [
          'Took a product from zero to $XXM+.',
          'Built the platform that now manages 100K+ ad campaigns, worth $XXXM.',
          'Took AI catalog enrichment from 0 to 1, into acquisition talks.',
          'Launched agentic products: insights and image generation. Also built and led teams, and advised retailers on merchandising.',
        ],
      },
    ],
  },

  rewind: {
    name: 'Rewind',
    crumb: 'Rewind',
    beats: [
      {
        kicker: 'Rewind',
        headline: "Let's rewind a few levels.",
        notes: ['Skipping ahead to the parts of the story that matter here.', 'Three chapters: NPD Group, Cluster, Vantage.'],
      },
    ],
  },

  'chapter-1': {
    name: 'Chapter 1',
    crumb: 'Chapter 1 · NPD Group',
    beats: [
      {
        kicker: 'Where I learned retail strategy',
        logo: 'npd',
        headline: "Director, leading the teams behind retail's biggest names",
        figure: 'retailer-flow',
        chips: ['Amazon', 'Best Buy', 'Sephora', 'Nordstrom', 'Canadian Tire'],
        iconLines: [
          { icon: 'retailer', text: 'How retailers leverage catalog data' },
          { icon: 'chart', text: 'Turning point-of-sale data into strategy' },
          { icon: 'team', text: 'Leading a team' },
        ],
        cards: [
          {
            id: 'insight-finder',
            icon: 'doc',
            label: 'Insight Finder',
            heading: 'Insight Finder: two CSVs in, insights out',
            visual: 'slideBuilder',
            details: ['Every insight used to be pulled by hand.', 'Hundreds of hours a month became one.'],
          },
        ],
        levelUp: { stage: 1, level: 21 },
        notes: [
          'Market research: point-of-sale and catalog data, turned into strategy. The foundation for everything after it, so I will keep it quick.',
          'Embedded on site with Best Buy Canada, learning how merchants decide: assortments, price segments, key dates, weekly and daily rhythms.',
          'Then worked my way up to lead the analyst team supporting the biggest names in retail.',
          'Built the Insight Finder for myself and the team (press 1). That is where I fell in love with building products.',
        ],
      },
      {
        kicker: 'New opportunity',
        headline: "Marketplaces were growing. Our data couldn't see them.",
        sub: 'Cluster could.',
        picture: 'walled-marketplace',
        notes: [
          'NPD only received first-party sales.',
          'Marketplace and direct-to-consumer were the fastest-growing part of retail.',
          'Cluster tracked exactly that.',
        ],
      },
    ],
  },

  'chapter-2': {
    name: 'Chapter 2',
    crumb: 'Chapter 2 · Cluster',
    beats: [
      {
        kicker: 'Chapter 2 · Cluster',
        headline: 'My journey at Cluster',
        logo: 'cluster',
        sub: 'Head of Sales Engineering',
        levelUp: { stage: 2, level: 29 },
        themes: [
          {
            id: 'api-first',
            icon: 'engineers',
            title: 'API-first product',
            line: 'Marketplace sales and catalog data, sold through partner-facing APIs.',
            steps: [
              {
                headline: 'Marketplace sales and catalog data, sold by API',
                sub: 'My job: turn it into something people want',
                visual: 'clusterIntro',
                notes: [
                  'Cluster sold marketplace sales data and catalog data as external APIs.',
                  'With no interface, the data had to be brought to life for each customer.',
                ],
              },
            ],
          },
          {
            id: 'identity',
            icon: 'analysts',
            title: 'Identity resolution',
            line: 'Same product, different IDs. Matched with a match-confidence API.',
            steps: [
              {
                headline: 'Same product, different IDs',
                sub: "UPC, GTIN and EAN don't guarantee a match",
                visual: 'idMismatch',
                lines: ['Hardest case: Facebook Marketplace'],
                notes: [
                  'Marketplaces liked the sales data but could not match it to their own catalog.',
                  'The same product shows up under different identifiers.',
                  'The Meta work on identity resolution for Facebook Marketplace was the hardest version, and is probably still unsolved.',
                ],
              },
              {
                headline: 'A match-confidence API',
                sub: 'Scores every match on how unique its signals are',
                visual: 'confidenceApi',
                notes: [
                  'Maps GTIN, model number and name against what the retailer provides.',
                  'A matching UPC plus model number is a certain match; a matching title alone is not (variants).',
                  'Many GTINs are not genuine, so we built a check for real ones.',
                ],
              },
            ],
          },
          {
            id: 'enrichment',
            icon: 'ai',
            title: 'AI catalog enrichment',
            line: "Messy catalog data standardised, then mapped into each retailer's catalog with machine learning.",
            steps: [
              {
                headline: 'Retail sites run on structured catalog data',
                sub: 'Without it, marketplace products vanish from filters',
                visual: 'filterVanish',
                notes: [
                  'Marketplace listings had weak or wrong structured attributes.',
                  'So site filters dropped them.',
                ],
              },
              {
                headline: 'Standardise the mess',
                sub: 'Eighteen purples become one',
                visual: 'purpleCollapse',
                notes: [
                  'Real varieties, other languages, shades, product names and misspellings.',
                  'Every one mapped from colour to colour family.',
                  'Image recognition plus AI turned free text into structured attributes. Found OpenAI before ChatGPT.',
                  'Synonyms like purple and indigo are the easy case. The harder problem is different boundaries: our blue is their teal, so the mapping is rebuilt per retailer.',
                ],
              },
              {
                headline: "Structured data, pushed straight into the retailer's site",
                sub: "Through Mirakl's APIs. Switch it on, perform better.",
                visual: 'pushLive',
                notes: [
                  'For retailers such as Decathlon and Kingfisher. The retailer did not have to change how their site worked.',
                  'Once on, marketplace products showed up in filters again: better coverage and precision across a multi-million product catalog.',
                  'The product shipped before ChatGPT. As models improved, build versus buy changed.',
                  'The durable value is the trusted catalog and identity resolution underneath.',
                ],
              },
            ],
          },
        ],
        notes: [
          'Cluster sold marketplace sales and catalog data as external APIs. Three themes: press 1 to 3 to open any of them.',
          'Worked with Meta, Google, Mercado Libre and TikTok on catalog and identity problems.',
          'Identity resolution, product graphs, selling external APIs, catalog data at scale: all of it is the foundation for agentic shopping.',
        ],
      },
    ],
  },

  'chapter-3': {
    name: 'Chapter 3',
    crumb: 'Chapter 3 · Vantage',
    beats: [
      {
        kicker: 'Chapter 3 · Vantage',
        headline: 'Launching retail media for Home Depot',
        logo: 'vantage',
        sub: 'First PM. Led product, design and project management.',
        levelUp: { stage: 3, level: 36 },
        themes: [
          {
            id: 'influence',
            icon: 'team',
            title: 'Leading through influence',
            line: "Guided what the partner's product teams prioritised, as the industry expert.",
          },
          {
            id: 'zero-to-product',
            icon: 'launch',
            title: 'Zero to a $XXM+ product',
            line: 'Enterprise scale. Company grew 2X to 1XX people.',
            steps: [
              {
                headline: 'Zero to a $XXM+ product',
                visual: 'vantageResult',
                notes: [
                  'The result: zero to a $XXM+ product.',
                  'The company grew from 2X to 1XX people; the product team from 1 to 8.',
                ],
              },
            ],
          },
          {
            id: 'platform',
            icon: 'engineers',
            title: 'Many teams, one platform',
            line: 'Three engineering teams. Catalog in, ads out, measurement back.',
            steps: [
              {
                headline: 'The whole loop, end to end',
                visual: 'platformLoop',
                notes: [
                  'Product catalog and attribution pipelines in.',
                  'A UI that must show fresh data, or customers lose trust.',
                  'Publishing to multiple ad servers, with tight integration testing and launch checkpoints.',
                  'Closed-loop measurement coming back as insights.',
                ],
              },
              {
                headline: 'Under the hood',
                sub: 'One login. Many systems.',
                visual: 'oneLogin',
                lines: [
                  'SSO, account mapping and automatic account creation.',
                  'A creative tool built in by SDK, its accounts mapped behind the scenes.',
                ],
                notes: [
                  'One login for the advertiser; several systems behind it.',
                  'SSO, account mapping and automatic account creation, plus a creative tool built in by SDK.',
                ],
              },
            ],
          },
          {
            id: 'go-to-market',
            icon: 'handshake',
            title: 'Go-to-market with the partner',
            line: '50,000+ campaigns and $XXXM migrated, on a tight timeline',
            steps: [
              {
                headline: 'A high-stakes launch, run jointly with the partner',
                sub: '50,000+ campaigns and $XXXM migrated, on a tight timeline',
                visual: 'launchPlan',
                notes: [
                  "Owned the whole launch jointly with the partner, not only my own team's part, and guided what the partner's product teams prioritised, as the industry expert.",
                  'Managed risk carefully while holding the timeline: multiple rounds of migration and testing.',
                  'Daily partner calls and two other external integrations.',
                  'Three engineering teams plus account and support.',
                ],
              },
            ],
          },
          {
            id: 'agentic',
            icon: 'agent',
            title: 'Agentic Insights and Activation',
            line: 'Strategist: agentic insights. Activate: one catalog image, every format.',
            steps: [
              cardStep(featuredSideQuests[0]!, [
                'Strategist: agentic insights on platform data, checked before they ship.',
                'In the platform and to other agents through MCP.',
              ]),
              cardStep(featuredSideQuests[1]!, [
                'Activate: one catalog image becomes creative in every format.',
                'I built the working concept to show engineering how.',
              ]),
            ],
          },
        ],
        notes: [
          'Vantage builds retail media programs so retailers can monetise through advertising.',
          'Joined as the first product manager, leading product, design and project management.',
          'Five themes: press 2 to 5 to open the ones the room wants.',
        ],
      },
    ],
  },

  final: {
    name: "What's next",
    crumb: "What's next",
    beats: [
      {
        kicker: 'My bet',
        headline: 'Within five years, agents do most of the shopping.',
        picture: 'agent-at-the-gate',
        caption: 'The Agent at the Gate',
        notes: [
          "Not a question of if, but how fast: shopping moves from browsing a retailer's site to agents acting for the shopper.",
          'A fundamental shift in how people shop and how retailers sell, not a feature.',
          'Great product data stops being table stakes: fresh, accurate, structured and trusted matter even more.',
        ],
      },
      {
        kicker: 'Which means',
        headline: "The catalog becomes the retailer's voice.",
        sub: 'Agents will use catalog data to steer buying decisions, at massive scale.',
        lines: [
          'Your catalog is your marketing.',
          'Your catalog is your sales engine.',
          'Your structured data is your product.',
        ],
        notes: [
          'The agent reads the catalog, then recommends: every shopper, every query, at once.',
          'So the catalog has to carry the brand, the pitch and the product, and be fresh, accurate, structured and trusted.',
          'This changes how retail works: how people shop and how retailers sell.',
        ],
      },
      {
        kicker: '',
        headline: "That's the problem I want to solve.",
        motif: true,
        notes: ['The catalog has been on screen the whole story.', 'This is the problem I want to work on next.'],
      },
      {
        kicker: '',
        headline: 'On to the next level.',
        ending: { level: 37 },
        notes: ['The next level is loading.', 'Happy to go anywhere from here: press S for side quests.'],
      },
    ],
  },

  'side-quests': {
    name: 'Side quests',
    crumb: 'Side quests',
    beats: [
      {
        kicker: 'Side quests',
        headline: 'Side quests',
        notes: [
          'Things I build for fun: a personal site, video games, AI video, a hackathon win.',
          'Press 1 or 2 to open Strategist or Activate.',
        ],
      },
    ],
  },
};

// ---------------------------------------------------------------- "Who I am"

/** Eight things, drawn: the first three are the large top row, the rest the hobby row. */
export const aboutTiles: AboutTile[] = [
  { id: 'family', art: 'family', label: 'Husband and dad' },
  { id: 'dog', art: 'dog', label: 'One mini Aussie' },
  { id: 'cats', art: 'cats', label: 'Two cats' },
  { id: 'ai', art: 'ai', label: 'AI experiments' },
  { id: 'travel', art: 'travel', label: 'Travel' },
  { id: 'games', art: 'games', label: 'Video games' },
  { id: 'reading', art: 'reading', label: 'Reading' },
  { id: 'lifting', art: 'lifting', label: 'Weightlifting' },
];

// ---------------------------------------------------------------- side quests


/** The four big, playful side-quest tiles. No sub-text. */
export const sideQuests: SideQuest[] = [
  { id: 'site', icon: 'web', label: 'jolliffe.app' },
  { id: 'games', icon: 'game', label: 'Personal video games' },
  { id: 'video', icon: 'video', label: 'AI video' },
  { id: 'hackathon', icon: 'star', label: 'Hackathon winner' },
];

// ---------------------------------------------------------------- text inside the signature visuals

export const visualText = {
  slideBuilder: { inputs: ['CSV', 'CSV'], output: 'Slide' },
  purpleCollapse: {
    spellings: [
      'purple', 'Purpel', 'PRPL', 'violet', 'morado', 'lila',
      'viola', 'indigo', 'periwinkle', 'lavender', 'plum', 'mauve',
      'Royal Purple', 'Grape Crush', 'Midnight Orchid', 'purple/dk', 'Dk Purple', 'purplish',
    ],
    family: 'Purple',
  },
  matchConfidence: { score: 'match 94%' },
  migrationFlow: { from: 'Incumbent platform', to: 'Vantage' },
  insightPipeline: {
    stages: ['Analysts', 'Validator', 'Judge'],
    verbs: ['propose', 'check', 'rank'],
  },
  manualGrind: { steps: ['Report builder', 'Copy', 'Paste', 'Chart'], caption: 'By hand, every month' },
  filterVanish: {
    filter: 'Colour: Purple',
    tag: 'Marketplace',
    lost: 'Lost sale',
    caption: 'Invisible products. Lost sales.',
  },
  schemaMap: {
    from: 'Cluster catalog',
    to: 'Retailer schema',
    fields: [
      ['color_family', 'Colour'],
      ['material', 'Fabric'],
      ['fit', 'Fit'],
    ],
  },
  platformLoop: {
    stages: ['Catalog and attribution in', 'Fresh data in the UI', 'Publish to ad servers', 'Measurement back as insights'],
  },
  idMismatch: { left: 'Retailer listing', right: 'Catalog entry', ids: ['UPC', 'GTIN', 'EAN', 'Model'] },
  confidenceApi: {
    inputs: ['GTIN', 'Model number', 'Product name'],
    cases: [
      ['UPC + model match', '100%'],
      ['Title only', 'Not enough'],
    ],
    label: 'Match confidence',
    check: 'Real GTIN check',
  },
  schemaValues: {
    caption: 'We say blue. They say teal.',
    pairs: [
      ['Blue', 'Teal'],
      ['Knit', 'Mesh knit'],
      ['Regular', 'True to size'],
    ],
  },
  clusterIntro: {
    product: 'Cluster',
    feeds: ['Marketplace sales data', 'Catalog data'],
    via: 'API',
    role: 'Head of Sales Engineering',
    output: 'Something people want',
  },
  pushLive: {
    from: 'Cluster catalog',
    via: 'Mirakl APIs',
    to: 'Retailer site',
    caption: 'Products back in the filter',
  },
  clusterResult: { gauges: ['Coverage', 'Precision'], partner: 'Mirakl', caption: 'Acquisition talks' },
  oneLogin: {
    user: 'Advertiser',
    door: 'One login',
    systems: ['SSO', 'Brand-to-advertiser mapping', 'Automatic account creation', 'Creative tool via SDK'],
  },
  launchPlan: {
    rows: ['Migration rounds', 'Testing', 'Daily partner calls', 'External integrations', 'Teams'],
    rounds: ['Round 1', 'Round 2', 'Round 3'],
    integrations: ['Integration 1', 'Integration 2'],
    teams: ['Engineering x3', 'Account', 'Support'],
  },
  vantageResult: { from: 'Zero', to: '$XXM+', lines: ['Company 2X → 1XX people', 'Product team 1 → 8'] },
  creativeFanOut: { ratios: ['1:1', '4:5', '9:16', '16:9'] },
};

// ---------------------------------------------------------------- UI strings

export const ui = {
  logoAlt: { npd: 'NPD Group, now Circana', cluster: 'Cluster', vantage: 'Vantage' },
  pressStart: 'Press start',
  /** Shown beside the next level on the closing beat. */
  loading: 'loading…',
  levelPrefix: 'LV',
  levelUp: 'Level up!',
  /** HUD chip after jumping from a PM skills footnote (B or click returns). */
  skillsReturn: '↩ PM skills · B',
  /** Screen-reader prefix for a stat's footnote chips. */
  statSourcesLabel: 'Where this was earned',
  statTags: {
    signature: 'Signature',
    levelling: 'Levelling up',
  },
  catalog: 'Catalog',
  /** Roman numerals for catalog motif tiers 0–4. */
  tiers: ['I', 'II', 'III', 'IV', 'V'],
  /** Tiny label on the side-quest cards that open. */
  openCard: 'Open',
  /** Tiny tag on a roadmap theme tile that opens. */
  openTheme: 'Open ▸',
  hints: {
    /** The HUD hint for the number keys that open something here, e.g. "1 · open", "1 · 2 · open", "1–3 · open". */
    open: (keys: number[]): string => {
      if (keys.length === 0) return '';
      const first = keys[0]!;
      const last = keys[keys.length - 1]!;
      if (keys.length > 2 && last - first === keys.length - 1) return `${first}–${last} · open`;
      return `${keys.join(' · ')} · open`;
    },
    close: 'Esc · close',
    /** In an open detail with more than one step. */
    steps: '← → · step   Esc · close',
  },
  /** The step counter in an open detail's kicker, e.g. "Identity resolution · 1/2". */
  stepCounter: (title: string, step: number, total: number): string =>
    total > 1 ? `${title} · ${step + 1}/${total}` : title,
  /** Tooltip and label on each progress diamond in the HUD. */
  jumpTo: (name: string): string => `Jump to ${name}`,
  notesHeading: 'Notes',
  buttons: {
    prev: 'Previous',
    next: 'Next',
  },
  progressLabel: 'Progress',
  keyHintsTitle: 'Controls',
  keyHints: [
    { keys: ['→', 'Space', 'Enter'], action: 'Next (next step in an open theme)' },
    { keys: ['←'], action: 'Back (previous step in an open theme)' },
    { keys: ['E', '↓'], action: 'Presenter notes' },
    { keys: ['Esc', '↑'], action: 'Close' },
    { keys: ['1–5'], action: 'Open a theme or card (on beats that have one)' },
    { keys: ['S'], action: 'Side quests' },
    { keys: ['B'], action: 'Back to PM skills (after a footnote jump)' },
    { keys: ['Home'], action: 'Title' },
    { keys: ['H'], action: 'Toggle this help' },
  ] satisfies KeyHint[],
};
