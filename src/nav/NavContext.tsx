import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { initialState, navReducer, notesAt, toHash, type NavState } from './navModel';
import { screenAt, type ScreenDef, type ScreenId } from './screens';

export interface Nav {
  screenId: ScreenId;
  screen: ScreenDef;
  index: number;
  step: number;
  notesOpen: boolean;
  openCard: number | null;
  /** The step shown inside the open detail (0-based). */
  detailStep: number;
  /** Presenter notes for what is on screen: the open detail step's, else the beat's. */
  notes: readonly string[];
  hintsVisible: boolean;
  /** A "PM skills" footnote jump is pending its return (B). */
  canReturnToSkills: boolean;
  next: () => void;
  prev: () => void;
  goTo: (id: ScreenId, step?: number) => void;
  toggleNotes: () => void;
  showCard: (index: number) => void;
  close: () => void;
  toggleSide: () => void;
  toggleHints: () => void;
  /** Jump from a "PM skills" footnote, remembering the beat so B can return. */
  jumpFromSkills: (id: ScreenId, step: number) => void;
  returnToSkills: () => void;
}

const NavContext = createContext<Nav | null>(null);

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(navReducer, window.location.hash, initialState);

  const actions = useMemo(
    () => ({
      next: () => dispatch({ type: 'next' }),
      prev: () => dispatch({ type: 'prev' }),
      goTo: (id: ScreenId, step?: number) => dispatch({ type: 'goTo', id, step }),
      toggleNotes: () => dispatch({ type: 'toggleNotes' }),
      showCard: (index: number) => dispatch({ type: 'openCard', index }),
      close: () => dispatch({ type: 'close' }),
      toggleSide: () => dispatch({ type: 'toggleSide' }),
      toggleHints: () => dispatch({ type: 'toggleHints' }),
      jumpFromSkills: (id: ScreenId, step: number) => dispatch({ type: 'jumpFromSkills', id, step }),
      returnToSkills: () => dispatch({ type: 'returnToSkills' }),
    }),
    [],
  );

  // Keep the hash in sync with the position (replace, so history is not flooded).
  useEffect(() => {
    const hash = toHash(state);
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
  }, [state.index, state.step]);

  // Manual hash edits / pasted deep links.
  useEffect(() => {
    const onHash = () => dispatch({ type: 'fromHash', hash: window.location.hash });
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Presenter keyboard controls.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      // Let a focused button handle its own Enter / Space activation.
      if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof HTMLButtonElement) return;

      let handled = true;
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
        case 'Enter':
          dispatch({ type: 'next' });
          break;
        case 'ArrowLeft':
        case 'PageUp':
          dispatch({ type: 'prev' });
          break;
        case 'e':
        case 'E':
        case 'ArrowDown':
          dispatch({ type: 'toggleNotes' });
          break;
        case 'Escape':
        case 'ArrowUp':
          dispatch({ type: 'close' });
          break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
          dispatch({ type: 'openCard', index: Number(e.key) - 1 });
          break;
        case 's':
        case 'S':
          dispatch({ type: 'toggleSide' });
          break;
        case 'b':
        case 'B':
          dispatch({ type: 'returnToSkills' });
          break;
        case 'Home':
          dispatch({ type: 'goTo', id: 'title' });
          break;
        case 'h':
        case 'H':
          dispatch({ type: 'toggleHints' });
          break;
        default:
          handled = false;
      }
      if (handled) e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const value = useMemo<Nav>(() => {
    const screen = screenAt(state.index);
    return {
      screenId: screen.id,
      screen,
      index: state.index,
      step: state.step,
      notesOpen: state.notesOpen,
      openCard: state.openCard,
      detailStep: state.detailStep,
      notes: notesAt(state),
      hintsVisible: state.hintsVisible,
      canReturnToSkills: state.skillReturn !== null,
      ...actions,
    };
  }, [state, actions]);

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useNav must be used inside <NavProvider>');
  return nav;
}

export type { NavState };
