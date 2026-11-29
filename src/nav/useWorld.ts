import { heroNow, heroStart, screens, type StageIndex } from '../content';
import { SCREENS, beatAt, screenIndex, type ScreenId } from './screens';
import { useNav } from './NavContext';

export type MotifTier = 0 | 1 | 2 | 3 | 4;

export interface World {
  /** Avatar stage. */
  stage: StageIndex;
  level: number;
  /** Catalog motif tier in the HUD. */
  motifTier: MotifTier;
  /** The current beat is a level-up beat (LEVEL UP burst). */
  levelUpNow: boolean;
  /** The closing beat: the level badge shows the next level, still loading. */
  loading?: boolean;
}

const REWIND = screenIndex('rewind');
const FINAL = screenIndex('final');

/**
 * Pure derivation of the hero from a (screen, step) position.
 * Now (3 / LV 36, catalog tier 3) on the cover, "Who I am", "PM skills" and quests; the rewind rolls back to
 * LV 13 (stage 0); from there every `levelUp` beat passed so far applies, in order:
 * Chapter 1 beat 1 → LV 21, Chapter 2 beat 1 (the Cluster roadmap) → LV 29, Chapter 3 beat 1 (the Vantage
 * roadmap) → LV 36 (1-based). The closing beat (What's next beat 4) shows LV 37 loading.
 */
export function worldAt(screenId: ScreenId, step: number): World {
  const index = screenIndex(screenId);
  const levelUpNow = Boolean(beatAt(screenId, step)?.levelUp);
  if (index < REWIND) return { ...heroNow, motifTier: 3, levelUpNow };
  if (index >= FINAL) {
    // "What's next": catalog tier 4; the closing beat shows the next level loading.
    const ending = screenId === 'final' ? beatAt(screenId, step)?.ending : undefined;
    return {
      ...heroNow,
      level: ending ? ending.level : heroNow.level,
      motifTier: screenId === 'final' ? 4 : 3,
      levelUpNow,
      loading: Boolean(ending),
    };
  }

  let hero = heroStart;
  for (let i = REWIND; i <= index; i++) {
    const id = SCREENS[i]!.id;
    const beats = screens[id].beats;
    const upTo = i === index ? step : beats.length - 1;
    beats.slice(0, upTo + 1).forEach((b) => {
      if (b.levelUp) hero = b.levelUp;
    });
  }
  return { ...hero, motifTier: hero.stage as MotifTier, levelUpNow };
}

export function useWorld(): World {
  const { screenId, step } = useNav();
  return worldAt(screenId, step);
}
