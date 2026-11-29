/**
 * The single source of truth for every word, number and list on the site.
 * Components render this data and contain no copy of their own.
 *
 * Content rules (BRIEF section 6) apply to everything in this file:
 * placeholders only for money, no invented metrics, permitted company names only.
 */

// ---------------------------------------------------------------- types

/** A piece of the story: a short main-path label plus 2–4 lines for the expanded panel. */
export interface Slot {
  /** Shown on the main path. Aim for six words or fewer. */
  label: string;
  /** Shown only in the expanded detail panel. */
  details: string[];
  /**
   * Stats this experience built. When the slot's comic panel appears, these rows on
   * the docked character sheet get a glowing marker; the bars only rise at the level-up.
   */
  feeds?: StatId[];
}

/** 0 = start, 1 = after NPD, 2 = after Cluster, 3 = now. */
export type StageIndex = 0 | 1 | 2 | 3;
export type StageValues = [number, number, number, number];

export type StatId =
  | 'problem-solving'
  | 'curiosity'
  | 'catalog-data'
  | 'product-sense'
  | 'data-driven'
  | 'ai-product'
  | 'partner-leadership'
  | 'go-to-market'
  | 'evals'
  | 'software-engineering';

export type StatTier = 'top' | 'high' | 'mid' | 'levelling' | 'low';

export interface Stat {
  id: StatId;
  label: string;
  /** Compact label for the docked sheet rail (one short word). */
  short: string;
  tier: StatTier;
  /** Small chip next to the label, e.g. "self-taught". */
  tag?: string;
  /** Animated XP treatment: still levelling up. */
  levelling?: true;
  /** Values (0–100) at [start, afterNpd, afterCluster, now]. */
  values: StageValues;
}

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

export type BossId = 'walled-marketplace' | 'rising-models' | 'agent-at-the-gate';

export type VisualKey =
  | 'slide-builder'
  | 'purple-collapse'
  | 'match-confidence'
  | 'migration-flow'
  | 'insight-pipeline'
  | 'creative-fan-out';

/** Keys into the chapter accent tokens (--color-accent-1 … -3). */
export type AccentKey = 'accent-1' | 'accent-2' | 'accent-3';

export type ChapterId = 'chapter-1' | 'chapter-2' | 'chapter-3';

export interface PartyMember {
  id: string;
  name: string;
  icon: IconName;
  /** Tiny caption under the name, e.g. "As Director". */
  note?: string;
}

export interface Party extends Slot {
  members: PartyMember[];
}

interface BossBase {
  id: BossId;
  name: string;
  threat: Slot;
}
export interface BeatenBoss extends BossBase {
  howBeaten: Slot;
  carriesForward?: never;
}
export interface CarriedBoss extends BossBase {
  carriesForward: true;
  /** What carrying forward means; shown in place of "how beaten". */
  openQuestion: Slot;
  howBeaten?: never;
}
export type Boss = BeatenBoss | CarriedBoss;

export interface SkillItem {
  label: string;
  /** When set, the matching stat bar is highlighted instead of showing a chip. */
  statId?: StatId;
}
export interface SkillsUnlocked extends Slot {
  items: SkillItem[];
}

export interface Beat extends Slot {
  id: string;
  number: 1 | 2 | 3;
  visual: VisualKey;
  /** Optional outcome badge on the beat card. */
  badge?: string;
}

export interface Chapter {
  id: ChapterId;
  number: 1 | 2 | 3;
  company: string;
  /**
   * Role title shown under the company.
   * OWNER TO CONFIRM (BRIEF section 10): ch2 "Head of Sales Engineering", ch3 "Product lead".
   */
  role?: string;
  /** Title gained at the level-up step. OWNER TO CONFIRM: ch1 "Director". */
  levelUpRole?: string;
  levelFrom: number;
  levelTo: number;
  accent: AccentKey;
  setting: Slot;
  challenge: Slot;
  questComplete: Slot & { badge?: string };
  party: Party;
  boss: Boss;
  skillsUnlocked: SkillsUnlocked;
  /** Signature visuals shown with "quest complete" (chapters 1 and 2). */
  visuals?: VisualKey[];
  /** Chapter 3 only: the three expandable beats. */
  beats?: [Beat, Beat, Beat];
}

export interface Quest extends Slot {
  id: string;
  icon: IconName;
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

// ---------------------------------------------------------------- stats

/** Level shown at each stage: start, after NPD, after Cluster, now. */
export const levels: StageValues = [1, 12, 24, 36];

export const stats: Stat[] = [
  { id: 'problem-solving', label: 'Problem Solving', short: 'Problem', tier: 'top', values: [40, 65, 82, 95] },
  { id: 'curiosity', label: 'Curiosity', short: 'Curiosity', tier: 'top', values: [55, 70, 85, 95] },
  { id: 'catalog-data', label: 'Catalog and Commerce Data', short: 'Catalog', tier: 'high', values: [10, 65, 85, 90] },
  { id: 'product-sense', label: 'Product Sense', short: 'Product', tier: 'high', values: [10, 35, 60, 88] },
  { id: 'data-driven', label: 'Data-Driven Decisions', short: 'Data', tier: 'high', values: [15, 65, 78, 88] },
  { id: 'ai-product', label: 'AI Product Building', short: 'AI build', tier: 'high', values: [0, 5, 55, 85] },
  {
    id: 'partner-leadership',
    label: 'Partner and Stakeholder Leadership', short: 'Partners',
    tier: 'mid',
    values: [10, 40, 60, 75],
  },
  { id: 'go-to-market', label: 'Go-to-Market', short: 'GTM', tier: 'mid', values: [5, 20, 45, 72] },
  {
    id: 'evals',
    label: 'Evals at Scale', short: 'Evals',
    tier: 'levelling',
    tag: 'levelling up',
    levelling: true,
    values: [0, 5, 35, 60],
  },
  {
    id: 'software-engineering',
    label: 'Software Engineering', short: 'Eng',
    tier: 'low',
    tag: 'self-taught',
    values: [5, 15, 25, 40],
  },
];

// ---------------------------------------------------------------- quests (trophy wall)

export const quests: Quest[] = [
  {
    id: 'launch',
    icon: 'launch',
    label: '$XXM+ product from zero',
    details: ['Launched a $XXM+ product from zero.'],
  },
  {
    id: 'migrate',
    icon: 'migrate',
    label: '50,000+ campaigns migrated',
    details: ['Migrated 50,000+ campaigns and $XXXM in ad spend off an incumbent platform.'],
  },
  {
    id: 'enrichment',
    icon: 'ai',
    label: 'AI catalog enrichment, 0 to 1',
    details: ['Built and sold an AI catalog enrichment product, 0 to 1.'],
  },
  {
    id: 'acquisition',
    icon: 'handshake',
    label: 'Acquisition talks',
    details: ['Went through acquisition talks on the strength of that product.'],
  },
  {
    id: 'merchandising',
    icon: 'chart',
    label: 'Retail merchandising advisor',
    details: ['Advised major retailers on merchandising strategy with catalog and POS data.'],
  },
  {
    id: 'teams',
    icon: 'team',
    label: 'Built and led teams',
    details: ['Built and led teams: analysts; product, project management and design.'],
  },
  {
    id: 'agentic',
    icon: 'agent',
    label: 'Agentic insights product',
    details: ['Sold in and built an agentic insights product.'],
  },
];

// ---------------------------------------------------------------- chapters

export const chapters: [Chapter, Chapter, Chapter] = [
  {
    id: 'chapter-1',
    number: 1,
    company: 'NPD Group',
    levelUpRole: 'Director',
    levelFrom: 1,
    levelTo: 12,
    accent: 'accent-1',
    setting: {
      label: 'Market research',
      feeds: ['catalog-data', 'data-driven', 'curiosity'],
      details: [
        'Learning how retailers think.',
        'How merchandising decisions get made.',
        'Building strategy from catalog and point-of-sale data.',
      ],
    },
    challenge: {
      label: 'Embedded with Best Buy Canada',
      feeds: ['partner-leadership', 'problem-solving'],
      details: [
        'Embedded in-house with Best Buy Canada.',
        'The product was a basic report builder.',
        'Export one spreadsheet and find the insights yourself.',
      ],
    },
    questComplete: {
      label: 'Two CSVs, one finished slide',
      feeds: ['problem-solving', 'software-engineering', 'product-sense', 'data-driven'],
      details: [
        'Built a tool: two CSVs for any category go in.',
        'It finds the key insights and exports a finished slide in one click.',
        'Days of data pulling became minutes.',
        'Covered hundreds of categories.',
      ],
    },
    visuals: ['slide-builder'],
    party: {
      label: 'Party members',
      details: ['Best Buy, before Director.', 'His analyst team, as Director.'],
      members: [
        { id: 'best-buy', name: 'Best Buy', icon: 'retailer', note: 'Before Director' },
        { id: 'analysts', name: 'Analyst team', icon: 'analysts', note: 'As Director' },
      ],
    },
    boss: {
      id: 'walled-marketplace',
      name: 'The Walled Marketplace',
      threat: {
        label: 'Marketplace data locked away',
        details: [
          'Marketplaces were the fastest-growing part of retail.',
          'Nobody would share marketplace sales data: it was their competitive advantage.',
          'The picture of the market was becoming incomplete.',
        ],
      },
      howBeaten: {
        label: 'Moved to Cluster',
        details: [
          'Moved to a company that calculates marketplace sales with its own method: Cluster.',
        ],
      },
    },
    skillsUnlocked: {
      label: 'Skills unlocked',
      details: [
        'Promoted to Director leading analyst teams.',
        'Supporting Amazon, Best Buy, Sephora, Nordstrom, Canadian Tire and other large Canadian retailers.',
      ],
      items: [
        { label: 'Catalog and Commerce Data', statId: 'catalog-data' },
        { label: 'Data-Driven Decisions', statId: 'data-driven' },
        { label: 'Retail and merchandising sense' },
        { label: 'First team leadership' },
      ],
    },
  },
  {
    id: 'chapter-2',
    number: 2,
    company: 'Cluster',
    role: 'Head of Sales Engineering',
    levelFrom: 12,
    levelTo: 24,
    accent: 'accent-2',
    setting: {
      label: 'Data as APIs, no interface',
      feeds: ['go-to-market', 'partner-leadership', 'catalog-data'],
      details: [
        'Cluster sold marketplace sales data and catalog data as external APIs.',
        'No interface: the data had to be brought to life for each customer.',
        'Turned it into strategies to build and grow marketplaces for hundreds of retailers.',
        'Also worked with Meta, Google, Mercado Libre and TikTok.',
      ],
    },
    challenge: {
      label: 'Messy text into structured schema',
      feeds: ['catalog-data', 'problem-solving'],
      details: [
        'Reliably turning messy, freeform catalog data (titles, descriptions)…',
        '…into another retailer’s structured schema.',
      ],
    },
    questComplete: {
      label: 'AI catalog enrichment, 0 to 1',
      feeds: ['ai-product', 'evals', 'curiosity', 'product-sense'],
      details: [
        'Found OpenAI before ChatGPT and trained its models to pull attributes out of freeform product text.',
        'Identity resolution, then enrichment against each retailer’s own schema.',
        'With an external team, shipped v1 through Mirakl’s APIs into marketplaces for Decathlon and Kingfisher.',
        'Sharply better coverage and precision across a multi-million product catalog; acquisition talks with Mirakl.',
      ],
    },
    visuals: ['purple-collapse', 'match-confidence'],
    party: {
      label: 'Party members',
      details: [
        'An external engineering team.',
        'A sales team across the United States.',
      ],
      members: [
        { id: 'engineering', name: 'External engineering team', icon: 'engineers' },
        { id: 'sales', name: 'Sales team', icon: 'sales', note: 'Across the United States' },
      ],
    },
    boss: {
      id: 'rising-models',
      name: 'The Rising Models',
      threat: {
        label: 'AI models getting better, fast',
        details: [
          'AI models kept getting better, fast.',
          'The company had to keep pace and hold a value the models themselves could not match.',
        ],
      },
      howBeaten: {
        label: 'Trusted data beats the model',
        details: [
          'Paired AI with a proprietary catalog and identity resolution.',
          'The value was the trusted data underneath, not the model.',
        ],
      },
    },
    skillsUnlocked: {
      label: 'Skills unlocked',
      details: [
        'AI product building and API products.',
        'Selling a product 0 to 1.',
        'Partner and stakeholder leadership.',
      ],
      items: [
        { label: 'AI Product Building', statId: 'ai-product' },
        { label: 'Partner and Stakeholder Leadership', statId: 'partner-leadership' },
        { label: 'API products' },
        { label: 'Selling 0 to 1' },
      ],
    },
  },
  {
    id: 'chapter-3',
    number: 3,
    company: 'Vantage',
    role: 'Product lead',
    levelFrom: 24,
    levelTo: 36,
    accent: 'accent-3',
    setting: {
      label: 'Onsite retail media launch',
      feeds: ['product-sense', 'partner-leadership'],
      details: [
        'Joined to lead product for the launch of a new onsite retail media program.',
        'Anchor client: Home Depot.',
      ],
    },
    challenge: {
      label: 'Replace the incumbent platform',
      feeds: ['problem-solving', 'go-to-market'],
      details: [
        'Replace the incumbent platform for an enterprise launch.',
        'Migrate 50,000+ campaigns and $XXXM in ad spend, including the change management.',
      ],
    },
    questComplete: {
      label: 'Three quests, one platform',
      feeds: ['product-sense'],
      details: ['Go-to-market, Strategist and Vantage Activate.'],
      badge: '0 → $XXM+',
    },
    beats: [
      {
        id: 'go-to-market',
        number: 1,
        label: 'Enterprise launch go-to-market',
      feeds: ['go-to-market', 'partner-leadership', 'product-sense'],
        visual: 'migration-flow',
        badge: '0 → $XXM+',
        details: [
          'Replaced the incumbent platform.',
          'Owned it end to end: product feed pipeline, attribution pipeline, user experience, publishing to multiple ad servers at once.',
          'Migrated 50,000+ campaigns and $XXXM in ad spend, including the change management.',
          'Then grew the business as a partnership: solutions that work for both sides.',
        ],
      },
      {
        id: 'strategist',
        number: 2,
        label: 'Strategist: AI media strategist',
      feeds: ['ai-product', 'evals', 'data-driven'],
        visual: 'insight-pipeline',
        details: [
          'AI chat combined with platform data, guided by tools and context.',
          'Available in the platform and externally through MCP.',
          'Agentic insight pipeline: analyst agents propose, a validator checks, a judge ranks.',
        ],
      },
      {
        id: 'activate',
        number: 3,
        label: 'Vantage Activate',
      feeds: ['ai-product', 'catalog-data', 'product-sense'],
        visual: 'creative-fan-out',
        details: [
          'Retailers take 4–15 weeks to launch a complex media plan.',
          'Creative is reworked for every format and brand guideline.',
          'One product catalog image becomes high-quality lifestyle creative in every aspect ratio.',
        ],
      },
    ],
    party: {
      label: 'Party members',
      details: [
        'Home Depot.',
        'A company that grew from 20 to 120 people.',
        'A product team that grew from 1 to 8.',
        'Early on, also managed the project management and design teams.',
      ],
      members: [
        { id: 'home-depot', name: 'Home Depot', icon: 'retailer' },
        { id: 'company', name: 'Company', icon: 'company', note: '20 → 120' },
        { id: 'product-team', name: 'Product team', icon: 'product-team', note: '1 → 8' },
      ],
    },
    boss: {
      id: 'agent-at-the-gate',
      name: 'The Agent at the Gate',
      threat: {
        label: 'Agents shop for the shopper',
        details: [
          'Agentic shopping.',
          'Shopping is moving from browsing a retailer’s site to agents acting for the shopper.',
          'The customer relationship moves with it.',
        ],
      },
      carriesForward: true,
      openQuestion: {
        label: 'Not beaten. It carries forward.',
        details: ['The open question for the whole industry.'],
      },
    },
    skillsUnlocked: {
      label: 'Skills unlocked',
      details: ['Product sense and go-to-market.', 'Product leadership.', 'Agentic product building.'],
      items: [
        { label: 'Product Sense', statId: 'product-sense' },
        { label: 'Go-to-Market', statId: 'go-to-market' },
        { label: 'Product leadership' },
        { label: 'Agentic product building' },
      ],
    },
  },
];

// ---------------------------------------------------------------- final screen

export const finalScreen = {
  heading: 'Final boss',
  bossId: 'agent-at-the-gate' as BossId,
  bossCaption: 'Carries forward',
  lines: [
    'Agents will do more of the shopping.',
    'Agents are only as good as their product data.',
    'The catalog is the foundation.',
  ],
  qualities: ['Accurate', 'Fresh', 'Structured', 'Trusted'],
  nextQuest: {
    label: 'To be continued',
    sub: 'Next quest',
  },
};

// ---------------------------------------------------------------- side quests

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
  creativeFanOut: { ratios: ['1:1', '4:5', '9:16', '16:9'] },
};

// ---------------------------------------------------------------- UI strings

export const ui = {
  pressStart: 'Press start',
  levelPrefix: 'LV',
  levelUp: 'Level up',
  promoted: 'Promoted',
  screenNames: {
    title: 'Title',
    character: 'Character sheet',
    quests: 'Quests completed',
    rewind: 'Rewind',
    'chapter-1': 'Chapter 1',
    'chapter-2': 'Chapter 2',
    'chapter-3': 'Chapter 3',
    final: 'Final boss',
    'side-quests': 'Side quests',
  },
  chapterPrefix: 'Chapter',
  /** Short chapter tag on the comic page, e.g. "CH 1". */
  chapterShort: 'CH',
  sections: {
    setting: 'Setting',
    challenge: 'Key challenge',
    questComplete: 'Quest complete',
    quest: 'Quest',
    party: 'Party',
    boss: 'Boss',
    newBoss: 'New boss',
    howBeaten: 'Beaten',
    carriesForward: 'Carries forward',
    skillsUnlocked: 'Skills unlocked',
  },
  /** Character sheet (the System panel). */
  sheet: {
    status: 'Status',
    classShort: 'PM',
    signatureTag: 'Signature',
    catalog: 'Catalog',
    /** Roman numerals for catalog motif tiers 0–4. */
    tiers: ['I', 'II', 'III', 'IV', 'V'],
  },
  character: {
    caption: 'Level 36. Still curious.',
  },
  quests: {
    heading: 'Achievements unlocked',
  },
  rewind: {
    title: 'Rewind',
    caption: 'Years earlier…',
    subtitle: 'Back to level 1',
  },
  hints: {
    details: 'E · details',
    beats: '1 · 2 · 3 · details',
    sideQuests: 'S · side quests',
    back: 'S · back',
    close: 'Esc · close',
  },
  buttons: {
    prev: 'Previous',
    next: 'Next',
  },
  progressLabel: 'Progress',
  keyHintsTitle: 'Controls',
  keyHints: [
    { keys: ['→', 'Space', 'Enter'], action: 'Next' },
    { keys: ['←'], action: 'Back' },
    { keys: ['E', '↓'], action: 'Details' },
    { keys: ['Esc', '↑'], action: 'Close details' },
    { keys: ['1', '2', '3'], action: 'Chapter 3 quests' },
    { keys: ['S'], action: 'Side quests' },
    { keys: ['Home'], action: 'Title' },
    { keys: ['H'], action: 'Toggle this help' },
  ] satisfies KeyHint[],
};
