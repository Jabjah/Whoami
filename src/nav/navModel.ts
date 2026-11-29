import { SCREENS, beatAt, detailsAt, isScreenId, lastStep, screenAt, screenIndex, type ScreenId } from './screens';

export interface NavPosition {
  index: number;
  step: number;
}

export interface NavState extends NavPosition {
  /** The E panel (presenter notes for the current beat) is open. */
  notesOpen: boolean;
  /** The openable detail (see detailsAt) whose overlay is open (0-based), or null. */
  openCard: number | null;
  /** The step shown inside the open detail (0-based). */
  detailStep: number;
  hintsVisible: boolean;
  /** Where S returns to when side quests were opened with S. */
  sideReturn: NavPosition | null;
  /** Where B returns to after a "PM skills" footnote jump (cleared when used or on the title). */
  skillReturn: NavPosition | null;
}

export type NavAction =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'goTo'; id: ScreenId; step?: number }
  | { type: 'toggleNotes' }
  | { type: 'openCard'; index: number }
  | { type: 'close' }
  | { type: 'toggleSide' }
  | { type: 'toggleHints' }
  | { type: 'jumpFromSkills'; id: ScreenId; step: number }
  | { type: 'returnToSkills' }
  | { type: 'fromHash'; hash: string };

const SIDE = screenIndex('side-quests');
const FINAL = screenIndex('final');
const CHARACTER = screenIndex('character');
const CHAPTER_3 = screenIndex('chapter-3');
const TITLE = screenIndex('title');
const LAST = SCREENS.length - 1;

function clampStep(index: number, step: number): number {
  return Math.min(Math.max(0, Math.trunc(step)), lastStep(index));
}

/** Steps in the open detail (0 when none is open). */
function openSteps(state: NavState): number {
  if (state.openCard === null) return 0;
  return detailsAt(screenAt(state.index).id, state.step)[state.openCard]?.steps.length ?? 0;
}

/**
 * Move to a position; closes any panel and forgets the side-quest return unless staying on side quests.
 * The footnote return (skillReturn) survives everything except reaching the title.
 */
function move(state: NavState, index: number, step: number): NavState {
  return {
    ...state,
    index,
    step: clampStep(index, step),
    notesOpen: false,
    openCard: null,
    detailStep: 0,
    sideReturn: index === SIDE ? state.sideReturn : null,
    skillReturn: index === TITLE ? null : state.skillReturn,
  };
}

/** Closes the top layer: the notes first (over an open detail), then the detail. */
function close(state: NavState): NavState {
  if (state.notesOpen) return { ...state, notesOpen: false };
  if (state.openCard !== null) return { ...state, openCard: null, detailStep: 0 };
  return state;
}

/** Presenter notes for a position: the open detail step's notes, else the beat's. */
export function notesAt(state: NavState): readonly string[] {
  const id = screenAt(state.index).id;
  if (state.openCard !== null) {
    const step = detailsAt(id, state.step)[state.openCard]?.steps[state.detailStep];
    if (step?.notes && step.notes.length > 0) return step.notes;
  }
  return beatAt(id, state.step)?.notes ?? [];
}

export function parseHash(hash: string): NavPosition | null {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const id = parts[0];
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
  return { ...pos, notesOpen: false, openCard: null, detailStep: 0, hintsVisible: false, sideReturn: null, skillReturn: null };
}

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'next': {
      // Notes: first press closes them. An open detail steps forward, and its last step closes it
      // (back to the beat, never advancing the deck).
      if (state.notesOpen) return close(state);
      if (state.openCard !== null) {
        if (state.detailStep < openSteps(state) - 1) return { ...state, detailStep: state.detailStep + 1 };
        return close(state);
      }
      if (state.step < lastStep(state.index)) return { ...state, step: state.step + 1 };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index < LAST) return move(state, state.index + 1, 0);
      return state;
    }
    case 'prev': {
      if (state.notesOpen) return close(state);
      if (state.openCard !== null) {
        if (state.detailStep > 0) return { ...state, detailStep: state.detailStep - 1 };
        return close(state);
      }
      if (state.step > 0) return { ...state, step: state.step - 1 };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index > 0) return move(state, state.index - 1, lastStep(state.index - 1));
      return state;
    }
    case 'goTo':
      return move(state, screenIndex(action.id), action.step ?? 0);
    case 'toggleNotes': {
      // Notes sit over an open detail: E toggles them and leaves the detail where it was.
      if (state.notesOpen) return close(state);
      if (notesAt(state).length === 0) return state;
      return { ...state, notesOpen: true };
    }
    case 'openCard': {
      const detail = detailsAt(screenAt(state.index).id, state.step)[action.index];
      if (!detail || detail.steps.length === 0) return state;
      if (state.openCard === action.index && !state.notesOpen) return close(state);
      return { ...state, notesOpen: false, openCard: action.index, detailStep: 0 };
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
    case 'jumpFromSkills': {
      if (state.index !== CHARACTER) return move(state, screenIndex(action.id), action.step);
      const from = { index: state.index, step: state.step };
      return { ...move(state, screenIndex(action.id), action.step), skillReturn: from };
    }
    case 'returnToSkills': {
      if (!state.skillReturn) return state;
      const back = state.skillReturn;
      return { ...move(state, back.index, back.step), skillReturn: null };
    }
    case 'fromHash': {
      const pos = parseHash(action.hash);
      if (!pos || (pos.index === state.index && pos.step === state.step)) return state;
      return move(state, pos.index, pos.step);
    }
    default:
      return state;
  }
}
