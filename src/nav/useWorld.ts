import { chapters, levels, type StageIndex } from '../content';
import { CHAPTER_STEP, type ScreenId } from './screens';
import { useNav } from './NavContext';

export type MotifTier = 0 | 1 | 2 | 3 | 4;

export interface World {
  /** 0 start, 1 after NPD, 2 after Cluster, 3 now. */
  stageIndex: StageIndex;
  level: number;
  motifTier: MotifTier;
}

const NOW: World = { stageIndex: 3, level: levels[3], motifTier: 3 };

/** Pure derivation of the world state from a (screen, step) position. */
export function worldAt(screenId: ScreenId, step: number): World {
  switch (screenId) {
    case 'title':
    case 'character':
    case 'quests':
    case 'side-quests':
      return NOW;
    case 'rewind':
      return step >= 1 ? { stageIndex: 0, level: levels[0], motifTier: 0 } : NOW;
    case 'final':
      return { ...NOW, motifTier: 4 };
    case 'chapter-1':
    case 'chapter-2':
    case 'chapter-3': {
      const chapter = chapters.find((c) => c.id === screenId);
      const n = (chapter?.number ?? 1) as 1 | 2 | 3;
      const levelledUp = step >= CHAPTER_STEP.levelUp;
      const stage = (levelledUp ? n : n - 1) as StageIndex;
      const level = levelledUp ? (chapter?.levelTo ?? levels[stage]) : (chapter?.levelFrom ?? levels[stage]);
      return { stageIndex: stage, level, motifTier: stage };
    }
    default:
      return NOW;
  }
}

export function useWorld(): World {
  const { screenId, step } = useNav();
  return worldAt(screenId, step);
}
