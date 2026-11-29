import { chapters, levels, type Chapter, type StageIndex, type StatId } from '../content';
import { chapterSteps, type ChapterStep, type ScreenId } from './screens';
import { useNav } from './NavContext';

export type MotifTier = 0 | 1 | 2 | 3 | 4;

/**
 * How the persistent character sheet is shown.
 * - hidden: title cover only
 * - full: large, all labels (character, rewind, final)
 * - rail: docked at the left edge, compact rows
 * - expanded: slid out to about half the stage for the level-up payoff
 */
export type SheetMode = 'hidden' | 'full' | 'rail' | 'expanded';
/** Where a `full` sheet sits: centred on the stage, or on the left half (final). */
export type SheetPlacement = 'center' | 'left';

export interface World {
  /** 0 start, 1 after NPD, 2 after Cluster, 3 now. Drives stat values and the avatar. */
  stageIndex: StageIndex;
  level: number;
  motifTier: MotifTier;
  sheetMode: SheetMode;
  sheetPlacement: SheetPlacement;
  /** Stats fed by the chapter panels revealed so far (glowing rail markers). */
  fed: StatId[];
  /** Stats highlighted as unlocked at a level-up step. */
  unlocked: StatId[];
  /** The chapter on screen, if any. */
  chapter?: Chapter;
  /** The chapter step on screen, if any. */
  chapterStep?: ChapterStep;
}

const NOW = { stageIndex: 3 as StageIndex, level: levels[3], motifTier: 3 as MotifTier };
const START = { stageIndex: 0 as StageIndex, level: levels[0], motifTier: 0 as MotifTier };
const BASE = { sheetPlacement: 'center' as SheetPlacement, fed: [] as StatId[], unlocked: [] as StatId[] };

export function feedsOf(chapter: Chapter, step: ChapterStep): StatId[] {
  switch (step.kind) {
    case 'setting':
      return chapter.setting.feeds ?? [];
    case 'challenge':
      return chapter.challenge.feeds ?? [];
    case 'quest':
      return chapter.questComplete.feeds ?? [];
    case 'beat':
      return chapter.beats?.[step.index]?.feeds ?? [];
    default:
      return [];
  }
}

/** Pure derivation of the world state from a (screen, step) position. */
export function worldAt(screenId: ScreenId, step: number): World {
  switch (screenId) {
    case 'title':
      return { ...BASE, ...NOW, sheetMode: 'hidden' };
    case 'character':
      return { ...BASE, ...NOW, sheetMode: 'full' };
    case 'quests':
    case 'side-quests':
      return { ...BASE, ...NOW, sheetMode: 'rail' };
    case 'rewind':
      if (step === 0) return { ...BASE, ...NOW, sheetMode: 'full' };
      return { ...BASE, ...START, sheetMode: step === 1 ? 'full' : 'rail' };
    case 'final':
      return { ...BASE, ...NOW, motifTier: 4, sheetMode: 'full', sheetPlacement: 'left' };
    case 'chapter-1':
    case 'chapter-2':
    case 'chapter-3': {
      const chapter = chapters.find((c) => c.id === screenId) as Chapter;
      const steps = chapterSteps(chapter);
      const current = steps[Math.min(step, steps.length - 1)] ?? { kind: 'setting' as const };
      const levelledUp = current.kind === 'levelUp';
      const stage = (levelledUp ? chapter.number : chapter.number - 1) as StageIndex;
      const fed = Array.from(new Set(steps.slice(0, step + 1).flatMap((s) => feedsOf(chapter, s))));
      const unlocked = levelledUp
        ? chapter.skillsUnlocked.items.flatMap((s) => (s.statId ? [s.statId] : []))
        : [];
      return {
        stageIndex: stage,
        level: levelledUp ? chapter.levelTo : chapter.levelFrom,
        motifTier: stage,
        sheetMode: levelledUp ? 'expanded' : 'rail',
        sheetPlacement: 'center',
        fed,
        unlocked,
        chapter,
        chapterStep: current,
      };
    }
    default:
      return { ...BASE, ...NOW, sheetMode: 'full' };
  }
}

export function useWorld(): World {
  const { screenId, step } = useNav();
  return worldAt(screenId, step);
}
