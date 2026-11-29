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

/** Hero look: 0 = LV 1 starter, 1 = after NPD, 2 = after Cluster, 3 = now. */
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
  | 'schemaMap'
  | 'platformLoop'
  | 'migrationFlow'
  | 'insightPipeline'
  | 'creativeFanOut';

/** Simple pictures built in the screen from existing pieces (no art component). */
export type FigureName = 'retailer-flow';

export interface LevelUp {
  stage: StageIndex;
  level: number;
}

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
  /** The catalog motif at its largest. */
  motif?: true;
  chips?: string[];
  /** Tiny label above the chips. */
  chipsLabel?: string;
  /** A comic caption under the panel content, e.g. "To be continued…". */
  caption?: string;
  /** Quests screen: how many achievement tiles are showing at this beat. */
  show?: number;
  /** The hero levels up at this beat (avatar stage + level badge, LEVEL UP burst). */
  levelUp?: LevelUp;
  /** Presenter cues, shown only in the E detail panel. 2–4 short lines. */
  notes: string[];
}

export type ScreenId =
  | 'title'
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

export interface Stat {
  id: string;
  label: string;
  value: number;
  /** One of the two signature stats. */
  signature?: true;
  /** Still levelling up: dimmed on the first beat, lit with an animated bar on the second. */
  levelling?: true;
}

export interface Achievement {
  id: string;
  icon: IconName;
  label: string;
}

export interface FeaturedSideQuest {
  id: string;
  icon: IconName;
  label: string;
  visual: VisualName;
  /** Shown in the card's panel. */
  details: string[];
}

export interface SideQuest {
  id: string;
  icon: IconName;
  label: string;
  note?: string;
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

/** The hero as he is now (cover, "What I bring", "What I've unlocked", "What's next"). */
export const heroNow: LevelUp = { stage: 3, level: 36 };
/** The hero at "Day one". */
export const heroStart: LevelUp = { stage: 0, level: 1 };

// ---------------------------------------------------------------- stats ("What I bring" only)

export const stats: Stat[] = [
  { id: 'problem-solving', label: 'Problem Solving', value: 95, signature: true },
  { id: 'curiosity', label: 'Curiosity', value: 95, signature: true },
  { id: 'catalog-data', label: 'Catalog and Commerce Data', value: 90 },
  { id: 'ai-product', label: 'AI Product Building', value: 85 },
  { id: 'evals', label: 'Evals at Scale', value: 60, levelling: true },
];

// ---------------------------------------------------------------- achievements ("What I've unlocked")

export const achievements: Achievement[] = [
  { id: 'launch', icon: 'launch', label: 'From zero to a $XXM+ product' },
  { id: 'platform', icon: 'migrate', label: 'Hundreds of thousands of campaigns managed on a platform I built' },
  { id: 'enrichment', icon: 'ai', label: 'AI catalog enrichment, 0 to 1, into acquisition talks' },
  { id: 'merchandising', icon: 'chart', label: 'Retail merchandising advisor' },
  { id: 'teams', icon: 'team', label: 'Built and led teams' },
  { id: 'agentic', icon: 'agent', label: 'Launched agentic products: insights and image generation' },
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

  character: {
    name: 'What I bring',
    crumb: 'What I bring',
    beats: [
      {
        kicker: 'Character sheet',
        headline: 'What I bring',
        notes: [
          'I lead with delight: I love learning and problem solving.',
          'I dig deep to build things that are technically sound and delightful.',
          'A long history with catalog and commerce data, used to advise retailers and make better decisions.',
          'AI product building is the new unlock.',
        ],
      },
      {
        kicker: 'Still levelling',
        headline: 'What I bring',
        notes: [
          'Evals at scale is where I am still growing.',
          'What I have done so far: the match confidence work at Cluster and the Strategist insight checks.',
        ],
      },
    ],
  },

  quests: {
    name: "What I've unlocked",
    crumb: "What I've unlocked",
    beats: [
      {
        kicker: 'Achievements',
        headline: "What I've unlocked",
        show: 3,
        notes: [
          'Took a product from zero to $XXM+.',
          'Built the platform that now manages hundreds of thousands of campaigns.',
          'Took AI catalog enrichment from 0 to 1, into acquisition talks.',
        ],
      },
      {
        kicker: 'Achievements',
        headline: "What I've unlocked",
        show: 6,
        notes: [
          'Advised retailers on merchandising with catalog and point-of-sale data.',
          'Built and led teams: analysts, then product, design and project management.',
          'Launched agentic products: insights and image generation.',
        ],
      },
    ],
  },

  rewind: {
    name: 'Day one',
    crumb: 'Day one',
    beats: [
      {
        kicker: 'Day one',
        headline: "Let's start from the beginning.",
        notes: ['Back to level 1.', 'Three chapters: NPD Group, Cluster, Vantage.'],
      },
    ],
  },

  'chapter-1': {
    name: 'Chapter 1',
    crumb: 'Chapter 1 · NPD Group',
    beats: [
      {
        kicker: 'Chapter 1 · NPD Group · Director',
        headline: 'Point-of-sale and catalog data for retail',
        sub: 'How retailers decide what to buy and sell',
        notes: [
          'Market research: point-of-sale and catalog data.',
          'Where I learned how retailers think and how merchandising decisions get made.',
        ],
      },
      {
        kicker: 'Director, retailer business group',
        headline: "Running the flow of insight to retail's biggest names",
        figure: 'retailer-flow',
        chips: ['Amazon', 'Best Buy', 'Sephora', 'Nordstrom', 'Canadian Tire'],
        notes: [
          'For years I led the analyst teams supporting the largest retailers.',
          'Owned the flow of point-of-sale and catalog insight to them.',
        ],
      },
      {
        kicker: 'On site',
        headline: 'Embedded with Best Buy Canada',
        sub: 'Learning how merchants really make decisions',
        notes: [
          'Worked up to senior account manager, on site.',
          'Learned what data merchants want for buying decisions.',
          'How they fill out assortments, price segments and key dates.',
          'What they look at weekly and daily.',
        ],
      },
      {
        kicker: 'The problem',
        headline: 'My team pulled every insight by hand',
        visual: 'manualGrind',
        notes: [
          'Data came out of a report builder.',
          'Copied and pasted into charts.',
          'All manual.',
        ],
      },
      {
        kicker: 'What I built',
        headline: 'Insight Finder: two CSVs in, insights out',
        sub: 'Hundreds of hours a month became one, for the whole team',
        visual: 'slideBuilder',
        levelUp: { stage: 1, level: 12 },
        notes: [
          'The first thing I built, to make me and my team faster.',
          'Upload two large CSVs of the whole database.',
          'It combs attributes and catalog data with point-of-sale share: which products move the market, which attributes shoppers want.',
          "The team's time went to insight and to learning merchandising.",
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
        kicker: 'Chapter 2 · Cluster · Head of Sales Engineering',
        headline: 'Great data, sold as APIs. No front end.',
        sub: 'So I built the front end that showed its power',
        notes: [
          'Cluster sold marketplace sales data and catalog data as external APIs.',
          'With no interface, the data had to be brought to life for each customer.',
        ],
      },
      {
        kicker: 'Problem one',
        headline: 'Same product, different IDs',
        sub: "UPC, GTIN and EAN don't guarantee a match",
        visual: 'matchConfidence',
        notes: [
          'Marketplaces liked the sales data but could not match it to their own catalog.',
          'Built an identity resolution matching API.',
        ],
      },
      {
        kicker: 'Problem two',
        headline: 'Filter on. Marketplace products vanish.',
        sub: 'A coverage and precision problem',
        visual: 'filterVanish',
        notes: [
          'Marketplace listings had weak or wrong structured attributes.',
          'So site filters dropped them.',
        ],
      },
      {
        kicker: 'The fix',
        headline: 'Standardise the mess',
        sub: 'Eighteen purples become one',
        visual: 'purpleCollapse',
        notes: [
          'One schema across categories, starting with the categories driving the most API calls.',
          'Image recognition plus AI to turn free text into structured attributes.',
          'Found OpenAI before ChatGPT.',
        ],
      },
      {
        kicker: 'The insight',
        headline: 'Retailers wanted our data in their schema',
        sub: 'So AI mapped ours to theirs, and pushed it in',
        visual: 'schemaMap',
        notes: [
          "Retailers had no capacity to map to Cluster's catalog.",
          "The AI enrichment product translated our schema into each retailer's and pushed attributes in through Mirakl's APIs, for retailers such as Decathlon and Kingfisher.",
          'Also worked with Meta (identity resolution for Facebook Marketplace), Google (structured catalog data), Mercado Libre and TikTok.',
        ],
      },
      {
        kicker: 'The result',
        headline: 'Acquisition talks with Mirakl',
        sub: 'On the strength of that product',
        levelUp: { stage: 2, level: 24 },
        notes: [
          'Sharply better coverage and precision across a multi-million product catalog.',
          'Several rounds of talks.',
          'It did not close.',
        ],
      },
      {
        kicker: 'New opportunity',
        headline: 'State of the art became a commodity',
        sub: 'Trusted data under the model is what lasts',
        picture: 'rising-models',
        notes: [
          'The product shipped before ChatGPT.',
          'As models improved, build versus buy changed.',
          'The durable value is the trusted catalog and identity resolution underneath.',
        ],
      },
    ],
  },

  'chapter-3': {
    name: 'Chapter 3',
    crumb: 'Chapter 3 · Vantage',
    beats: [
      {
        kicker: 'Chapter 3 · Vantage · Product',
        headline: 'Launch on-site retail media for Home Depot',
        sub: 'The only product manager',
        chipsLabel: 'Reporting to me',
        chips: ['Design', 'Project management'],
        notes: [
          'Vantage builds retail media programs so retailers can monetise through advertising.',
          'Joined as the only product manager, with design and project management reporting to me.',
        ],
      },
      {
        kicker: 'What I owned',
        headline: 'The whole loop, end to end',
        visual: 'platformLoop',
        notes: [
          'Product catalog and attribution pipelines in.',
          'A UI that must show fresh data, or customers lose trust.',
          'Publishing to multiple ad servers, with tight integration testing and launch checkpoints.',
          'Closed-loop measurement coming back as insights that improve performance.',
        ],
      },
      {
        kicker: 'The switch',
        headline: 'Replaced the incumbent platform',
        sub: '50,000+ campaigns and $XXXM in ad spend migrated',
        visual: 'migrationFlow',
        notes: [
          'Including the change management.',
          'Then grew it as a partnership: solutions that work for both sides.',
        ],
      },
      {
        kicker: 'The result',
        headline: 'From zero to a $XXM+ product',
        levelUp: { stage: 3, level: 36 },
        notes: [
          'Learned enterprise scale and integration with a large partner.',
          'The company grew from 20 to 120 people.',
          'The product team grew from 1 to 8.',
        ],
      },
    ],
  },

  final: {
    name: "What's next",
    crumb: "What's next",
    beats: [
      {
        kicker: 'The open question',
        headline: 'The Agent at the Gate',
        sub: 'Shopping is moving to agents',
        picture: 'agent-at-the-gate',
        notes: [
          "Shopping is moving from browsing a retailer's site to agents acting for the shopper.",
          'The customer relationship moves with it.',
        ],
      },
      {
        kicker: 'What I believe',
        headline: 'Agents will do more of the shopping.',
        notes: ['Not a question of if, but how fast.'],
      },
      {
        kicker: 'What I believe',
        headline: 'An agent is only as good as its product data.',
        chips: ['Accurate', 'Fresh', 'Structured', 'Trusted'],
        notes: ['Accurate, fresh, structured and trusted.', 'Everything in my story so far has been about that data.'],
      },
      {
        kicker: 'What I believe',
        headline: 'The catalog is the foundation.',
        motif: true,
        caption: 'To be continued…',
        notes: ['The catalog has been on screen since level 1.', 'The next quest builds on it.'],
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
          'Press 1 or 2 to open Strategist or Vantage Activate.',
          'The rest back up the AI and software building.',
        ],
      },
    ],
  },
};

// ---------------------------------------------------------------- side quests

/** The two large, openable side-quest cards (click, or keys 1 and 2). */
export const featuredSideQuests: FeaturedSideQuest[] = [
  {
    id: 'strategist',
    icon: 'agent',
    label: 'Strategist: AI media strategist',
    visual: 'insightPipeline',
    details: [
      'AI chat combined with platform data, guided by tools and context.',
      'Available in the platform and externally through MCP.',
      'Every insight is checked before it ships: analyst agents propose, a validator checks, a judge ranks.',
    ],
  },
  {
    id: 'activate',
    icon: 'app',
    label: 'Vantage Activate',
    visual: 'creativeFanOut',
    details: [
      'Retailers take 4–15 weeks to launch a complex media plan.',
      'Creative is reworked for every format and brand guideline.',
      'One catalog image becomes lifestyle creative in every aspect ratio.',
      'Built the working concept myself to show engineering how.',
    ],
  },
];

export const sideQuests: SideQuest[] = [
  { id: 'site', icon: 'web', label: 'jolliffe.app' },
  { id: 'games', icon: 'game', label: 'Personal video games' },
  { id: 'activate-app', icon: 'app', label: 'The Activate app', note: 'A working concept for engineering' },
  { id: 'skills', icon: 'skill', label: 'Claude skills for the team' },
  { id: 'video', icon: 'video', label: 'AI video for marketing' },
  { id: 'docs', icon: 'doc', label: 'Product documentation' },
  { id: 'hackathon', icon: 'star', label: 'Vantage hackathon winner', note: 'The Chrome Depot project' },
];

// ---------------------------------------------------------------- text inside the signature visuals

export const visualText = {
  slideBuilder: { inputs: ['CSV', 'CSV'], output: 'Slide' },
  purpleCollapse: {
    spellings: [
      'purple', 'Purple', 'PURPLE', 'purpel', 'purpl', 'prpl',
      'pruple', 'Purp', 'PURP', 'purple-ish', 'purplish', 'Dk Purple',
      'purple/dk', 'Pur ple', 'PRPL', 'purp.', 'purple_', 'Purpel',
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
  filterVanish: { filter: 'Colour: Purple', tag: 'Marketplace', caption: 'Filter on. Marketplace products vanish.' },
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
    inputs: ['GTIN', 'Model number', 'Name'],
    cases: [
      ['UPC + model match', '100%'],
      ['Title only', 'Not enough'],
    ],
    label: 'Match confidence',
    check: 'Real GTIN check',
  },
  schemaValues: {
    caption: 'We say purple. They say indigo.',
    pairs: [
      ['Purple', 'Indigo'],
      ['Knit', 'Mesh knit'],
      ['Regular', 'True to size'],
    ],
  },
  clusterResult: { gauges: ['Coverage', 'Precision'], partner: 'Mirakl', caption: 'Acquisition talks' },
  oneLogin: {
    user: 'Advertiser',
    door: 'One login',
    systems: ['SSO', 'Brand-to-advertiser mapping', 'Automatic account creation', 'Creative tool via SDK'],
  },
  launchPlan: {
    rows: ['Migration rounds', 'Testing', 'Daily retailer calls', 'External integrations', 'Teams'],
    rounds: ['Round 1', 'Round 2', 'Round 3'],
    integrations: ['Integration 1', 'Integration 2'],
    teams: ['Engineering x3', 'Account', 'Support'],
  },
  vantageResult: { from: 'Zero', to: '$XXM+', lines: ['Company 20 → 120', 'Product team 1 → 8'] },
  creativeFanOut: { ratios: ['1:1', '4:5', '9:16', '16:9'] },
};

// ---------------------------------------------------------------- UI strings

export const ui = {
  pressStart: 'Press start',
  levelPrefix: 'LV',
  levelUp: 'Level up!',
  statTags: {
    signature: 'Signature',
    levelling: 'Levelling up',
  },
  catalog: 'Catalog',
  /** Roman numerals for catalog motif tiers 0–4. */
  tiers: ['I', 'II', 'III', 'IV', 'V'],
  /** Tiny label on the side-quest cards that open. */
  openCard: 'Open',
  hints: {
    notes: 'E · notes',
    sideQuests: 'S · side quests',
    cards: '1 · 2 · open',
    back: 'S · back',
    close: 'Esc · close',
  },
  notesHeading: 'Notes',
  buttons: {
    prev: 'Previous',
    next: 'Next',
  },
  progressLabel: 'Progress',
  keyHintsTitle: 'Controls',
  keyHints: [
    { keys: ['→', 'Space', 'Enter'], action: 'Next' },
    { keys: ['←'], action: 'Back' },
    { keys: ['E', '↓'], action: 'Presenter notes' },
    { keys: ['Esc', '↑'], action: 'Close' },
    { keys: ['1', '2'], action: 'Side quests: open a card' },
    { keys: ['S'], action: 'Side quests' },
    { keys: ['Home'], action: 'Title' },
    { keys: ['H'], action: 'Toggle this help' },
  ] satisfies KeyHint[],
};
