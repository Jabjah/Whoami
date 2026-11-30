import { SCREENS, detailsAt, introKind, isScreenId, lastStep, screenAt, screenIndex, type ScreenId } from './screens';

export interface NavPosition {
  index: number;
  step: number;
}

export interface NavState extends NavPosition {
  /** The openable detail (see detailsAt) whose overlay is open (0-based), or null. */
  openCard: number | null;
  /** The step shown inside the open detail (0-based). */
  detailStep: number;
  hintsVisible: boolean;
  /**
   * An arrival intro (chapter logo, or the "What's next" title card) is playing: true on
   * arriving at such a beat from another screen. Next skips it; number keys wait for it.
   */
  intro: boolean;
  /** Where S returns to when side quests were opened with S. */
  sideReturn: NavPosition | null;
}

export type NavAction =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'goTo'; id: ScreenId; step?: number }
  | { type: 'openCard'; index: number }
  | { type: 'close' }
  | { type: 'toggleSide' }
  | { type: 'toggleHints' }
  | { type: 'introDone' }
  | { type: 'fromHash'; hash: string };

const SIDE = screenIndex('side-quests');
const FINAL = screenIndex('final');
const CHARACTER = screenIndex('character');
const CHAPTER_3 = screenIndex('chapter-3');
const LAST = SCREENS.length - 1;

function clampStep(index: number, step: number): number {
  return Math.min(Math.max(0, Math.trunc(step)), lastStep(index));
}

/** Whether a position plays an arrival intro (see introKind). */
function hasIntro(index: number, step: number): boolean {
  return introKind(screenAt(index).id, step) !== null;
}

/** Steps in the open detail (0 when none is open). */
function openSteps(state: NavState): number {
  if (state.openCard === null) return 0;
  return detailsAt(screenAt(state.index).id, state.step)[state.openCard]?.steps.length ?? 0;
}

/** Move to a position; closes any panel and forgets the side-quest return unless staying on side quests. */
function move(state: NavState, index: number, step: number): NavState {
  const to = clampStep(index, step);
  return {
    ...state,
    index,
    step: to,
    intro: index !== state.index && hasIntro(index, to),
    openCard: null,
    detailStep: 0,
    sideReturn: index === SIDE ? state.sideReturn : null,
  };
}

/** Closes the open detail, if any. */
function close(state: NavState): NavState {
  if (state.openCard !== null) return { ...state, openCard: null, detailStep: 0 };
  return state;
}

/** Retired screens: old deep links land where that content lives now. */
const LEGACY: Readonly<Record<string, NavPosition>> = {
  // "What I've unlocked" folded into "PM skills" beat 2
  quests: { index: screenIndex('character'), step: 1 },
};

export function parseHash(hash: string): NavPosition | null {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const id = parts[0];
  const legacy = id ? LEGACY[id] : undefined;
  if (legacy) return { index: legacy.index, step: clampStep(legacy.index, legacy.step) };
  if (!id || !isScreenId(id)) return null;
  const index = screenIndex(id);
  const rawStep = parts[1] === undefined ? 0 : Number.parseInt(parts[1], 10);
  return { index, step: clampStep(index, Number.isNaN(rawStep) ? 0 : rawStep) };
}

export function toHash({ index, step }: NavPosition): string {
  const id = screenAt(index).id;
  return step > 0 ? `#/${id}/${step}` : `#/${id}`;
}

export function initialState(hash: string): NavState {
  const pos = parseHash(hash) ?? { index: 0, step: 0 };
  return {
    ...pos,
    openCard: null,
    detailStep: 0,
    hintsVisible: false,
    intro: hasIntro(pos.index, pos.step),
    sideReturn: null,
  };
}

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'next': {
      // During the chapter intro, next only skips to its finished frame.
      if (state.intro) return { ...state, intro: false };
      // An open detail steps forward, and its last step closes it (back to the beat, never advancing the deck).
      if (state.openCard !== null) {
        if (state.detailStep < openSteps(state) - 1) return { ...state, detailStep: state.detailStep + 1 };
        return close(state);
      }
      if (state.step < lastStep(state.index)) return { ...state, step: state.step + 1, intro: false };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index < LAST) return move(state, state.index + 1, 0);
      return state;
    }
    case 'prev': {
      if (state.openCard !== null) {
        if (state.detailStep > 0) return { ...state, detailStep: state.detailStep - 1 };
        return close(state);
      }
      if (state.step > 0) return { ...state, step: state.step - 1, intro: false };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index > 0) return move(state, state.index - 1, lastStep(state.index - 1));
      return state;
    }
    case 'goTo':
      return move(state, screenIndex(action.id), action.step ?? 0);
    case 'openCard': {
      if (state.intro) return state;
      const detail = detailsAt(screenAt(state.index).id, state.step)[action.index];
      if (!detail || detail.steps.length === 0) return state;
      if (state.openCard === action.index) return close(state);
      return { ...state, openCard: action.index, detailStep: 0 };
    }
    case 'close':
      return close(state);
    case 'toggleSide': {
      if (state.index === SIDE) {
        const back = state.sideReturn ?? { index: FINAL, step: lastStep(FINAL) };
        return move(state, back.index, back.step);
      }
      if (state.index === CHARACTER || state.index === CHAPTER_3 || state.index === FINAL) {
        return { ...move(state, SIDE, 0), sideReturn: { index: state.index, step: state.step } };
      }
      return state;
    }
    case 'toggleHints':
      return { ...state, hintsVisible: !state.hintsVisible };
    case 'introDone':
      return state.intro ? { ...state, intro: false } : state;
    case 'fromHash': {
      const pos = parseHash(action.hash);
      if (!pos || (pos.index === state.index && pos.step === state.step)) return state;
      return move(state, pos.index, pos.step);
    }
    default:
      return state;
  }
}
