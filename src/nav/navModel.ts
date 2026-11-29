import { SCREENS, chapterFor, isScreenId, lastStep, screenAt, screenIndex, type ScreenId } from './screens';

export interface NavPosition {
  index: number;
  step: number;
}

export interface NavState extends NavPosition {
  expanded: boolean;
  /** Chapter 3 beat whose details are open (0-based), or null for the screen's own details. */
  expandedBeat: number | null;
  hintsVisible: boolean;
  /** Where S returns to when side quests were opened with S. */
  sideReturn: NavPosition | null;
}

export type NavAction =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'goTo'; id: ScreenId; step?: number }
  | { type: 'toggleExpand' }
  | { type: 'openBeat'; index: number }
  | { type: 'collapse' }
  | { type: 'toggleSide' }
  | { type: 'toggleHints' }
  | { type: 'fromHash'; hash: string };

const SIDE = screenIndex('side-quests');
const FINAL = screenIndex('final');
const CHARACTER = screenIndex('character');
const LAST = SCREENS.length - 1;

function clampStep(index: number, step: number): number {
  return Math.min(Math.max(0, Math.trunc(step)), lastStep(index));
}

/** Move to a position; closes any panel and forgets the side-quest return unless staying on side quests. */
function move(state: NavState, index: number, step: number): NavState {
  return {
    ...state,
    index,
    step: clampStep(index, step),
    expanded: false,
    expandedBeat: null,
    sideReturn: index === SIDE ? state.sideReturn : null,
  };
}

function collapse(state: NavState): NavState {
  return state.expanded ? { ...state, expanded: false, expandedBeat: null } : state;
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
  return { ...pos, expanded: false, expandedBeat: null, hintsVisible: false, sideReturn: null };
}

export function navReducer(state: NavState, action: NavAction): NavState {
  switch (action.type) {
    case 'next': {
      // First press closes an open panel; the next press advances.
      if (state.expanded) return collapse(state);
      if (state.step < lastStep(state.index)) return { ...state, step: state.step + 1 };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index < LAST) return move(state, state.index + 1, 0);
      return state;
    }
    case 'prev': {
      if (state.expanded) return collapse(state);
      if (state.step > 0) return { ...state, step: state.step - 1 };
      if (state.index === SIDE && state.sideReturn) {
        return move(state, state.sideReturn.index, state.sideReturn.step);
      }
      if (state.index > 0) return move(state, state.index - 1, lastStep(state.index - 1));
      return state;
    }
    case 'goTo':
      return move(state, screenIndex(action.id), action.step ?? 0);
    case 'toggleExpand':
      if (state.expanded) return collapse(state);
      if (!screenAt(state.index).hasDetails) return state;
      return { ...state, expanded: true, expandedBeat: null };
    case 'openBeat': {
      const beats = chapterFor(screenAt(state.index).id)?.beats;
      if (!beats || action.index < 0 || action.index >= beats.length) return state;
      if (state.expanded && state.expandedBeat === action.index) return collapse(state);
      return { ...state, expanded: true, expandedBeat: action.index };
    }
    case 'collapse':
      return collapse(state);
    case 'toggleSide': {
      if (state.index === SIDE) {
        const back = state.sideReturn ?? { index: FINAL, step: lastStep(FINAL) };
        return move(state, back.index, back.step);
      }
      if (state.index === CHARACTER || state.index === FINAL) {
        return { ...move(state, SIDE, 0), sideReturn: { index: state.index, step: state.step } };
      }
      return state;
    }
    case 'toggleHints':
      return { ...state, hintsVisible: !state.hintsVisible };
    case 'fromHash': {
      const pos = parseHash(action.hash);
      if (!pos || (pos.index === state.index && pos.step === state.step)) return state;
      return move(state, pos.index, pos.step);
    }
    default:
      return state;
  }
}

