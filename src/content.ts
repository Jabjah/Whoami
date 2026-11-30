/**
 * The single source of truth for every word, number and list on the site.
 * Components render this data and contain no copy of their own.
 *
 * Content rules (BRIEF section 6) apply to everything in this file:
 * placeholders only for money, no invented metrics, permitted company names only.
 *
 * How the page works: every screen is a list of beats. One press = one beat = one panel.
 * A beat is `kicker` (tiny label), `headline` (the one point, set large), optional `sub`,
 * optional picture (`visual`, `picture`, `figure`, `motif`) and optional `chips`.
 */

// ---------------------------------------------------------------- types

/** Hero look: 0 = LV 13 (start of the story), 1 = after NPD, 2 = after Cluster, 3 = now. */
export type StageIndex = 0 | 1 | 2 | 3;

/** Icon names drawn by src/art/Icon.tsx. */
export type IconName =
  | "retailer"
  | "analysts"
  | "engineers"
  | "sales"
  | "company"
  | "product-team"
  | "launch"
  | "migrate"
  | "ai"
  | "handshake"
  | "chart"
  | "team"
  | "agent"
  | "web"
  | "game"
  | "app"
  | "skill"
  | "video"
  | "doc"
  | "star";

/** Villain illustrations drawn by src/art/BossSilhouette.tsx (the picture of a threat). */
export type BossId =
  "walled-marketplace" | "rising-models" | "agent-at-the-gate";

/** Kept for src/art/visuals/index.ts, which keys its legacy map by plain strings. */
export type VisualKey = string;

/**
 * Signature visuals, by the name of the component exported from src/art/visuals/index.ts
 * (key with a capital first letter). A key whose component is not there yet renders nothing.
 */
export type VisualName =
  | "manualGrind"
  | "slideBuilder"
  | "matchConfidence"
  | "filterVanish"
  | "purpleCollapse"
  | "platformLoop"
  | "migrationFlow"
  | "insightPipeline"
  | "creativeFanOut"
  | "idMismatch"
  | "confidenceApi"
  | "oneLogin"
  | "launchPlan"
  | "vantageResult"
  | "clusterIntro"
  | "pushLive"
  | "aiShoppingEvidence"
  | "beforeAfter"
  | "coOp"
  | "plan90";

/** Icons for large icon lines: any Icon name, plus glyphs drawn in the screen itself. */
export type LineIconName = IconName | "graph";

/** One large line with an icon (e.g. "What I learned"). */
export interface IconLine {
  icon: LineIconName;
  text: string;
}

/** Simple pictures built in the screen from existing pieces (no art component). */
export type FigureName = "retailer-flow";

export interface LevelUp {
  stage: StageIndex;
  level: number;
}

export type LogoName = "npd" | "cluster" | "vantage";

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
}

export type ScreenId =
  | "title"
  | "about"
  | "character"
  | "rewind"
  | "chapter-1"
  | "chapter-2"
  | "chapter-3"
  | "final"
  | "side-quests";

export interface Screen {
  /** Name in the HUD strip. */
  name: string;
  /** The breadcrumb line at the top of the content area. */
  crumb: string;
  beats: Beat[];
}

/** Drawings in src/art/AboutArt.tsx ("Who I am"). */
export type AboutArtName =
  "family" | "dog" | "cats" | "travel" | "games" | "reading" | "lifting" | "ai";

/** One illustrated tile on "Who I am": a drawing and a one-to-three-word label, nothing else. */
export interface AboutTile {
  id: string;
  art: AboutArtName;
  label: string;
}

export interface Stat {
  id: string;
  label: string;
  /** Sets the bar's length only (relative to the other skills); never printed. */
  value: number;
  /** The signature stat (gold, with a tag). */
  signature?: true;
}

/** The small picture drawn in each trophy tile on "PM skills" beat 2 (src/screens/TrophyArt.tsx). */
export type TrophyArtName =
  "zero-to-product" | "campaigns" | "enrichment" | "teams";

export interface Achievement {
  id: string;
  art: TrophyArtName;
  /** One short line under the picture (may wrap to two lines); says what the picture does not. */
  label: string;
  /** Lettering inside the graphic, in order (e.g. the figure in the burst). */
  figures: string[];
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

/** A card as a one-step detail. */
function cardStep(card: Card): DetailStep {
  return {
    headline: card.heading ?? card.label,
    visual: card.visual,
    lines: card.details,
  };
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
  name: "Brian Jolliffe",
  classLine: "Product Manager · Catalog, Commerce and AI",
};

/** The hero as he is now (cover, "PM skills", "What's next"). */
export const heroNow: LevelUp = { stage: 3, level: 36 };
/** The hero at "Rewind" (Chapter 1 levels up to LV 21 on its first beat). */
export const heroStart: LevelUp = { stage: 0, level: 13 };

// ---------------------------------------------------------------- stats ("PM skills" only)

export const stats: Stat[] = [
  {
    id: "curiosity",
    label: "Curiosity",
    value: 95,
    signature: true,
  },
  {
    id: "catalog-data",
    label: "Catalog and Commerce Data",
    value: 90,
  },
  {
    id: "ai-product",
    label: "AI Product Building",
    value: 85,
  },
  {
    id: "enterprise",
    label: "Enterprise Launches and Partners",
    value: 85,
  },
  {
    id: "evals",
    label: "Evals",
    value: 80,
  },
];

// ---------------------------------------------------------------- achievements ("PM skills" beat 2)

/** The small heading above the 2×2 trophy grid on "PM skills" beat 2. */
export const achievementsHeading = "Unlocked";

export const achievements: Achievement[] = [
  {
    id: "launch",
    art: "zero-to-product",
    label: "New product, built from zero",
    figures: ["0", "$XXM+"],
  },
  {
    id: "platform",
    art: "campaigns",
    label: "Enterprise-scale products that perform",
    figures: ["100K+", "$XXXM"],
  },
  {
    id: "enrichment",
    art: "enrichment",
    label: "AI catalog enrichment",
    figures: [],
  },
  { id: "teams", art: "teams", label: "Many teams, one platform", figures: [] },
];

// ---------------------------------------------------------------- openable cards

/** The two quieter, openable chips on side quests (click, or keys 1 and 2); also the steps of Chapter 3's last theme. */
export const featuredSideQuests: FeaturedSideQuest[] = [
  {
    id: "strategist",
    icon: "agent",
    label: "Strategist",
    visual: "insightPipeline",
    details: [
      "Analyst agents propose, a validator checks, a judge ranks.",
      "In the platform, and to other agents through MCP.",
    ],
  },
  {
    id: "activate",
    icon: "app",
    label: "Activate",
    visual: "creativeFanOut",
    details: [
      "One catalog image becomes creative in every format.",
      "I built the working concept to show engineering how.",
    ],
  },
];

// ---------------------------------------------------------------- the story, one beat per press

export const screens: Record<ScreenId, Screen> = {
  title: {
    name: "Title",
    crumb: "",
    beats: [
      {
        kicker: "",
        headline: profile.name,
        sub: profile.classLine,
      },
    ],
  },

  about: {
    name: "Who I am",
    crumb: "Who I am",
    beats: [
      {
        kicker: "",
        headline: "Off the clock",
      },
    ],
  },

  character: {
    name: "PM skills",
    crumb: "PM skills",
    beats: [
      {
        kicker: "Character sheet",
        headline: "PM skills",
      },
      // beat 2: the bars move left and the achievements appear on the right
      {
        kicker: "Character sheet",
        headline: "PM skills",
      },
    ],
  },

  rewind: {
    name: "Rewind",
    crumb: "Rewind",
    beats: [
      {
        kicker: "Rewind",
        headline: "Let's rewind a few levels.",
      },
    ],
  },

  "chapter-1": {
    name: "Chapter 1",
    crumb: "Chapter 1 · NPD Group",
    beats: [
      {
        kicker: "Where I learned retail strategy",
        logo: "npd",
        headline: "Director, leading the teams behind retail's biggest names",
        figure: "retailer-flow",
        chips: ["Amazon", "Best Buy", "Sephora", "Nordstrom", "Canadian Tire"],
        cards: [
          {
            id: "insight-finder",
            icon: "doc",
            label: "Insight Finder",
            heading: "Insight Finder: two CSVs in, insights out",
            visual: "slideBuilder",
            details: [
              "Every insight used to be pulled by hand.",
              "Hundreds of hours a month became one.",
            ],
          },
        ],
        levelUp: { stage: 1, level: 21 },
      },
      {
        kicker: "New opportunity",
        headline: "Marketplaces were growing. Our data couldn't see them.",
        sub: "Cluster could.",
        picture: "walled-marketplace",
      },
    ],
  },

  "chapter-2": {
    name: "Chapter 2",
    crumb: "Chapter 2 · Cluster",
    beats: [
      {
        kicker: "Chapter 2 · Cluster",
        headline: "My journey at Cluster",
        logo: "cluster",
        sub: "Head of Sales Engineering",
        levelUp: { stage: 2, level: 29 },
        themes: [
          {
            id: "api-first",
            icon: "engineers",
            title: "API-first product",
            line: "Marketplace sales and catalog data, sold through partner-facing APIs.",
            steps: [
              {
                headline: "Marketplace sales and catalog data, sold by API",
                sub: "My job: turn it into something people want",
                visual: "clusterIntro",
              },
            ],
          },
          {
            id: "identity",
            icon: "analysts",
            title: "Identity resolution",
            line: "Same product, different IDs. Matched with a match-confidence API.",
            steps: [
              {
                headline: "Same product, different IDs",
                sub: "UPC, GTIN and EAN don't guarantee a match",
                visual: "idMismatch",
                lines: ["Hardest case: Facebook Marketplace"],
              },
              {
                headline: "A match-confidence API",
                sub: "Scores every match on how unique its signals are",
                visual: "confidenceApi",
              },
            ],
          },
          {
            id: "enrichment",
            icon: "ai",
            title: "AI catalog enrichment",
            line: "Messy catalog data standardised, then mapped into each retailer's catalog with machine learning.",
            steps: [
              {
                headline: "Retail sites run on structured catalog data",
                sub: "Without it, marketplace products vanish from filters",
                visual: "filterVanish",
              },
              {
                headline: "Standardise the mess",
                sub: "Eighteen purples become one",
                visual: "purpleCollapse",
              },
              {
                headline:
                  "Structured data, pushed straight into the retailer's site",
                sub: "Through Mirakl's APIs. Switch it on, perform better.",
                visual: "pushLive",
              },
            ],
          },
        ],
      },
    ],
  },

  "chapter-3": {
    name: "Chapter 3",
    crumb: "Chapter 3 · Vantage",
    beats: [
      {
        kicker: "Chapter 3 · Vantage",
        headline: "Launching retail media for Home Depot",
        logo: "vantage",
        sub: "Hired as PM1. Led product, design and project management.",
        levelUp: { stage: 3, level: 36 },
        themes: [
          {
            id: "zero-to-product",
            icon: "launch",
            title: "Zero to a $XXM+ product",
            line: "Enterprise scale. Company grew 2X to 1XX people.",
            steps: [
              {
                headline: "Zero to a $XXM+ product",
                visual: "vantageResult",
              },
            ],
          },
          {
            id: "go-to-market",
            icon: "handshake",
            title: "Go-to-market with the partner",
            line: "50,000+ campaigns and $XXXM migrated, on a tight timeline",
            steps: [
              {
                headline: "A high-stakes launch, run jointly with the partner",
                sub: "50,000+ campaigns and $XXXM migrated, on a tight timeline",
                visual: "launchPlan",
              },
            ],
          },
          {
            id: "agentic",
            icon: "agent",
            title: "Agentic Insights and Activation",
            line: "Strategist: agentic insights. Activate: one catalog image, every format.",
            steps: [
              cardStep(featuredSideQuests[0]!),
              cardStep(featuredSideQuests[1]!),
            ],
          },
        ],
      },
    ],
  },

  final: {
    name: "What's next",
    crumb: "What's next",
    beats: [
      {
        kicker: "Why now",
        headline: "AI-referred shoppers already convert 90% better.",
        sub: "My bet: within five years, agents do most of the shopping.",
        visual: "aiShoppingEvidence",
      },
      {
        kicker: "Which means",
        headline: "The catalog becomes the retailer's voice.",
        visual: "beforeAfter",
      },
      {
        kicker: "Where I would start",
        headline: "Three questions for the first 90 days",
        visual: "plan90",
      },
      {
        kicker: "Next quest",
        headline: "Let's build it together.",
        visual: "coOp",
      },
      {
        kicker: "",
        headline: "On to the next level.",
        ending: { level: 37 },
      },
    ],
  },

  "side-quests": {
    name: "Side quests",
    crumb: "Side quests",
    beats: [
      {
        kicker: "Side quests",
        headline: "Side quests",
      },
    ],
  },
};

// ---------------------------------------------------------------- "Who I am"

/** Eight things, drawn: the first three are the large top row, the rest the hobby row. */
export const aboutTiles: AboutTile[] = [
  { id: "family", art: "family", label: "Husband and dad" },
  { id: "dog", art: "dog", label: "One mini Aussie" },
  { id: "cats", art: "cats", label: "Two cats" },
  { id: "ai", art: "ai", label: "AI experiments" },
  { id: "travel", art: "travel", label: "Travel" },
  { id: "games", art: "games", label: "Video games" },
  { id: "reading", art: "reading", label: "Reading" },
  { id: "lifting", art: "lifting", label: "Weightlifting" },
];

// ---------------------------------------------------------------- side quests

/** The four big, playful side-quest tiles. No sub-text. */
export const sideQuests: SideQuest[] = [
  { id: "site", icon: "web", label: "jolliffe.app" },
  { id: "games", icon: "game", label: "Personal video games" },
  { id: "video", icon: "video", label: "AI video" },
  { id: "hackathon", icon: "star", label: "Hackathon winner" },
];

// ---------------------------------------------------------------- text inside the signature visuals

export const visualText = {
  slideBuilder: { inputs: ["CSV", "CSV"], output: "Slide" },
  purpleCollapse: {
    spellings: [
      "purple",
      "Purpel",
      "PRPL",
      "violet",
      "morado",
      "lila",
      "viola",
      "indigo",
      "periwinkle",
      "lavender",
      "plum",
      "mauve",
      "Royal Purple",
      "Grape Crush",
      "Midnight Orchid",
      "purple/dk",
      "Dk Purple",
      "purplish",
    ],
    family: "Purple",
  },
  matchConfidence: { score: "match 94%" },
  migrationFlow: { from: "Incumbent platform", to: "Vantage" },
  insightPipeline: {
    stages: ["Analysts", "Validator", "Judge"],
    verbs: ["propose", "check", "rank"],
  },
  manualGrind: {
    steps: ["Report builder", "Copy", "Paste", "Chart"],
    caption: "By hand, every month",
  },
  filterVanish: {
    filter: "Colour: Purple",
    tag: "Marketplace",
    lost: "Lost sale",
    caption: "Invisible products. Lost sales.",
  },
  schemaMap: {
    from: "Cluster catalog",
    to: "Retailer schema",
    fields: [
      ["color_family", "Colour"],
      ["material", "Fabric"],
      ["fit", "Fit"],
    ],
  },
  platformLoop: {
    stages: [
      "Catalog and attribution in",
      "Fresh data in the UI",
      "Publish to ad servers",
      "Measurement back as insights",
    ],
  },
  idMismatch: {
    left: "Retailer listing",
    right: "Catalog entry",
    ids: ["UPC", "GTIN", "EAN", "Model"],
  },
  confidenceApi: {
    inputs: ["GTIN", "Model number", "Product name"],
    cases: [
      ["UPC + model match", "100%"],
      ["Title only", "Not enough"],
    ],
    label: "Match confidence",
    check: "Real GTIN check",
  },
  schemaValues: {
    caption: "We say blue. They say teal.",
    pairs: [
      ["Blue", "Teal"],
      ["Knit", "Mesh knit"],
      ["Regular", "True to size"],
    ],
  },
  clusterIntro: {
    product: "Cluster",
    feeds: ["Marketplace sales data", "Catalog data"],
    via: "API",
    role: "Head of Sales Engineering",
    output: "Something people want",
  },
  pushLive: {
    from: "Cluster catalog",
    via: "Mirakl APIs",
    to: "Retailer site",
    caption: "Products back in the filter",
  },
  clusterResult: {
    gauges: ["Coverage", "Precision"],
    partner: "Mirakl",
    caption: "Acquisition talks",
  },
  oneLogin: {
    user: "Advertiser",
    door: "One login",
    systems: [
      "SSO",
      "Brand-to-advertiser mapping",
      "Automatic account creation",
      "Creative tool via SDK",
    ],
  },
  launchPlan: {
    rows: [
      "Migration rounds",
      "Testing",
      "Daily partner calls",
      "External integrations",
      "Teams",
    ],
    rounds: ["Round 1", "Round 2", "Round 3"],
    integrations: ["Integration 1", "Integration 2"],
    teams: ["Engineering x3", "Account", "Support"],
  },
  vantageResult: {
    from: "Zero",
    to: "$XXM+",
    lines: ["Company 2X → 1XX people", "Product team 1 → 8"],
  },
  creativeFanOut: { ratios: ["1:1", "4:5", "9:16", "16:9"] },
  /** "My bet": AI-referred visits to U.S. retail sites. Traffic is the setup; conversion is the story. */
  aiShoppingEvidence: {
    traffic: {
      title: "AI visits to U.S. retail sites",
      note: "Index, Oct 2024 = 1.0x",
      callout: {
        value: 18.7,
        decimals: 1,
        prefix: "",
        suffix: "x",
        label: "AI visits since Oct 2024",
      },
      baseline: "1.0x · Oct 2024",
      estimated: "estimated",
      unit: "x",
      yTicks: [0, 5, 10, 15, 20],
      /** The time axis runs from `start` to `end` (year, month 1–12). */
      start: { year: 2024, month: 10 },
      end: { year: 2026, month: 9 },
      xTicks: [
        { year: 2024, month: 10, label: "Oct '24" },
        { year: 2025, month: 9, label: "Sep '25" },
        { year: 2026, month: 9, label: "Sep '26" },
      ],
      /** `estimated`: derived and approximate (hollow marker); the rest are reported. */
      points: [
        { year: 2024, month: 10, value: 1.0, estimated: false },
        { year: 2025, month: 5, value: 6.0, estimated: true },
        { year: 2025, month: 7, value: 8.1, estimated: true },
        { year: 2025, month: 9, value: 11.0, estimated: true },
        { year: 2026, month: 5, value: 14.2, estimated: false },
        { year: 2026, month: 7, value: 13.2, estimated: false },
        { year: 2026, month: 9, value: 18.7, estimated: false },
      ],
    },
    conversion: {
      title: "Likelihood to convert, AI vs. non-AI visits",
      callout: {
        value: 90,
        decimals: 0,
        prefix: "+",
        suffix: "%",
        label: "more likely to convert · Sep 2026",
      },
      zeroLabel: "non-AI visits",
      unit: "%",
      /** Percent vs. non-AI visits, in time order. A label's last word is set on its own line. */
      bars: [
        { label: "Jan '25", value: -49 },
        { label: "Apr '25", value: -38 },
        { label: "May '25", value: -22 },
        { label: "Jul '25", value: -23 },
        { label: "Aug '25", value: -9 },
        { label: "Nov–Dec '25", value: 31 },
        { label: "Mar '26", value: 42 },
        { label: "May '26", value: 54 },
        { label: "Jul '26", value: 60 },
        { label: "Sep '26", value: 90 },
      ],
    },
    source:
      "AI-referred visits to U.S. retail sites · Source: Adobe Digital Insights, data to Sep 2026",
  },
  /**
   * "The catalog becomes the retailer's voice": the market before and after agents.
   * Each flow step is an icon (drawn in BeforeAfter.tsx) and a label of one or two lines.
   */
  beforeAfter: {
    before: { title: "E-commerce today" },
    after: { title: "Agentic commerce" },
    rows: [
      {
        before: "Ads and SEO are your marketing.",
        after: "Your catalog is your marketing.",
      },
      {
        before: "Your website is your sales engine.",
        after: "Your catalog is your sales engine.",
      },
      {
        before: "Your pages are your product.",
        after: "Your data is your product.",
      },
    ],
  },
  /** "Where I would start": a 30 / 60 / 90 timeline, one question per milestone. */
  plan90: {
    unit: "DAY",
    steps: [
      {
        day: "30",
        question: ["What's missing?"],
        detail: [
          "What an agent needs from",
          "the catalog that a",
          "shopper never did.",
        ],
      },
      {
        day: "60",
        question: ["What do we fix first?"],
        detail: ["A prioritized list of", "improvements, ranked", "by impact."],
      },
      {
        day: "90",
        question: ["How do we know", "it worked?"],
        detail: ["A success dashboard", "and a feedback loop", "from live answers."],
      },
    ],
  },
  /** "Let's build it together": a two-player co-op invite. Player 2 is the open slot. */
  coOp: {
    mode: "CO-OP MODE",
    player1: {
      label: "PLAYER 1",
      name: profile.name,
      level: `LV ${heroNow.level}`,
      ready: "READY",
    },
    player2: { label: "PLAYER 2", join: "PRESS START TO JOIN" },
    objective: { kicker: "OBJECTIVE", label: "The AI catalog" },
  },
};

// ---------------------------------------------------------------- UI strings

export const ui = {
  logoAlt: {
    npd: "NPD Group, now Circana",
    cluster: "Cluster",
    vantage: "Vantage",
  },
  pressStart: "Press start",
  /** Shown beside the next level on the closing beat. */
  loading: "loading…",
  levelPrefix: "LV",
  levelUp: "Level up!",
  statTags: {
    signature: "Signature",
  },
  catalog: "Catalog",
  /** Roman numerals for catalog motif tiers 0–4. */
  tiers: ["I", "II", "III", "IV", "V"],
  /** Tiny label on the side-quest cards that open. */
  openCard: "Open",
  /** Tiny tag on a roadmap theme tile that opens. */
  openTheme: "Open ▸",
  hints: {
    /** The HUD hint for the number keys that open something here, e.g. "1 · open", "1 · 2 · open", "1–3 · open". */
    open: (keys: number[]): string => {
      if (keys.length === 0) return "";
      const first = keys[0]!;
      const last = keys[keys.length - 1]!;
      if (keys.length > 2 && last - first === keys.length - 1)
        return `${first}–${last} · open`;
      return `${keys.join(" · ")} · open`;
    },
    close: "Esc · close",
    /** In an open detail with more than one step. */
    steps: "← → · step   Esc · close",
  },
  /** The step counter in an open detail's kicker, e.g. "Identity resolution · 1/2". */
  stepCounter: (title: string, step: number, total: number): string =>
    total > 1 ? `${title} · ${step + 1}/${total}` : title,
  /** Tooltip and label on each progress diamond in the HUD. */
  jumpTo: (name: string): string => `Jump to ${name}`,
  buttons: {
    prev: "Previous",
    next: "Next",
  },
  progressLabel: "Progress",
  keyHintsTitle: "Controls",
  keyHints: [
    {
      keys: ["→", "Space", "Enter"],
      action: "Next (next step in an open theme)",
    },
    { keys: ["←"], action: "Back (previous step in an open theme)" },
    { keys: ["Esc", "↑"], action: "Close" },
    { keys: ["1–5"], action: "Open a theme or card (on beats that have one)" },
    { keys: ["S"], action: "Side quests" },
    { keys: ["Home"], action: "Title" },
    { keys: ["H"], action: "Toggle this help" },
  ] satisfies KeyHint[],
};
