import { SCREENS, beatAt, cardsAt, isScreenId, lastStep, screenAt, screenIndex, type ScreenId } from './screens';

export interface NavPosition {
  index: number;
  step: number;
}

export interface NavState extends NavPosition {
  /** The E panel (presenter notes for the current beat) is open. */
  notesOpen: boolean;
  /** The openable card (see cardsAt) whose overlay is open (0-based), or null. */
  openCard: number | null;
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

function isOpen(state: NavState): boolean {
  return state.notesOpen || state.openCard !== null;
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
    sideReturn: index === SIDE ? state.sideReturn : null,
    skillReturn: index === TITLE ? null : state.skillReturn,
  };
}

function close(state: NavState): NavState {
  return isOpen(state) ? { ...state, notesOpen: false, openCard: null } : state;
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
  return { ...pos, notesOpen: false, openCard: null, hintsVisible: false, sideReturn: null, skillReturn: null };
}

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'next': {
      // First press closes an open panel; the next press advances.
      if (isOpen(state)) return close(state);
      if (state.step < lastStep(state.index)) return { ...state, step: state.step + 1 };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index < LAST) return move(state, state.index + 1, 0);
      return state;
    }
    case 'prev': {
      if (isOpen(state)) return close(state);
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
      if (isOpen(state)) return close(state);
      const beat = beatAt(screenAt(state.index).id, state.step);
      if (!beat || beat.notes.length === 0) return state;
      return { ...state, notesOpen: true };
    }
    case 'openCard': {
      const cards = cardsAt(screenAt(state.index).id, state.step);
      if (action.index < 0 || action.index >= cards.length) return state;
      if (state.openCard === action.index) return close(state);
      return { ...state, notesOpen: false, openCard: action.index };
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
