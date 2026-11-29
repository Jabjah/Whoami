import { chapters, type ChapterId } from '../content';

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

/** Main path, in order. Index = position in the progress indicator. */
export const SCREENS: readonly ScreenDef[] = [
  { id: 'title', steps: 1, hasDetails: false },
  { id: 'character', steps: 1, hasDetails: false },
  { id: 'quests', steps: 1, hasDetails: true },
  // 0: current sheet, 1: drained to level 1
  { id: 'rewind', steps: 2, hasDetails: false },
  // 0: scene, 1: quest complete + party (ch3: beats), 2: boss, 3: level up
  { id: 'chapter-1', steps: 4, hasDetails: true },
  { id: 'chapter-2', steps: 4, hasDetails: true },
  { id: 'chapter-3', steps: 4, hasDetails: true },
  // 0: boss carries forward + point of view, 1: to be continued
  { id: 'final', steps: 2, hasDetails: false },
  { id: 'side-quests', steps: 1, hasDetails: false },
];

export const CHAPTER_STEP = { scene: 0, quest: 1, boss: 2, levelUp: 3 } as const;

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

export function chapterFor(id: ScreenId) {
  return chapters.find((c) => c.id === id);
}
