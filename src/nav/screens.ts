import { chapters, finalScreen, quests, type Chapter, type ChapterId } from '../content';

export type ScreenId =
  | 'title'
  | 'character'
  | 'quests'
  | 'rewind'
  | ChapterId
  | 'final'
  | 'side-quests';

export interface ScreenDef {
  id: ScreenId;
  /** Number of progressive-reveal steps (>= 1). */
  steps: number;
  /** Whether E / ↓ opens a detail panel on this screen. */
  hasDetails: boolean;
}

/** What a chapter step reveals on the comic page. */
export type ChapterStep =
  | { kind: 'setting' }
  | { kind: 'challenge' }
  | { kind: 'quest' }
  | { kind: 'beat'; index: number }
  | { kind: 'boss' }
  | { kind: 'levelUp' };

/** Chapter steps in order: setting, challenge, quest complete (chapter 3: one step per beat), boss, level up. */
export function chapterSteps(chapter: Chapter): ChapterStep[] {
  const middle: ChapterStep[] = chapter.beats
    ? chapter.beats.map((_, index) => ({ kind: 'beat', index }) as const)
    : [{ kind: 'quest' }];
  return [{ kind: 'setting' }, { kind: 'challenge' }, ...middle, { kind: 'boss' }, { kind: 'levelUp' }];
}

/** Trophy-wall tiles appear in groups, one group per step. */
export const QUEST_GROUPS: number[][] = (() => {
  const groups = 2;
  const per = Math.ceil(quests.length / groups);
  return Array.from({ length: groups }, (_, g) =>
    quests.map((_, i) => i).filter((i) => Math.floor(i / per) === g),
  ).filter((g) => g.length > 0);
})();

/** Final screen: 0 the boss, 1..n one point-of-view line per press, then "to be continued". */
export const FINAL_LINE_STEPS = finalScreen.lines.length;

/** Main path, in order. Index = position in the progress indicator. */
export const SCREENS: readonly ScreenDef[] = [
  { id: 'title', steps: 1, hasDetails: false },
  { id: 'character', steps: 1, hasDetails: false },
  { id: 'quests', steps: QUEST_GROUPS.length, hasDetails: true },
  // 0: full sheet now, 1: drained to level 1, 2: docks to the rail
  { id: 'rewind', steps: 3, hasDetails: false },
  ...chapters.map((c) => ({ id: c.id, steps: chapterSteps(c).length, hasDetails: true })),
  // 0: the boss, 1–3: one line each, 4: to be continued
  { id: 'final', steps: FINAL_LINE_STEPS + 2, hasDetails: false },
  { id: 'side-quests', steps: 1, hasDetails: false },
];

export function screenIndex(id: ScreenId): number {
  return SCREENS.findIndex((s) => s.id === id);
}

export function screenAt(index: number): ScreenDef {
  const def = SCREENS[index];
  if (!def) throw new Error(`No screen at index ${index}`);
  return def;
}

export function lastStep(index: number): number {
  return screenAt(index).steps - 1;
}

export function isScreenId(value: string): value is ScreenId {
  return SCREENS.some((s) => s.id === value);
}

export function chapterFor(id: ScreenId): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}
