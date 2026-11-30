import { createContext, useContext, useEffect, useLayoutEffect, useState, type CSSProperties, type RefObject } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { IntroKind } from '../nav/screens';

/*
 * Arrival intros. On arriving at a chapter's logo beat, the panel first shows only the
 * company logo, large and centred, with the chapter label under it; the logo then moves and
 * shrinks into its resting corner while the label fades, and the slide's content rises in.
 * On arriving at a title-intro screen ("What's next"), a large comic title card holds, then
 * shrinks and fades away upward, and the content rises in.
 * Every phase change is a timer, so the deck always comes to rest on the finished frame.
 */

/** All intro timings, in one place. */
export const INTRO = {
  /** Logo large and centred. */
  holdMs: 1100,
  /** Logo moves and shrinks into its corner. */
  moveMs: 700,
  /** Title card shrinks and fades away upward (title intro, in place of moveMs). */
  titleOutMs: 500,
  /** Content fades and rises in. */
  contentMs: 400,
  moveEase: 'cubic-bezier(0.65, 0, 0.35, 1)',
  /** Centred logo size: this width, but never taller than maxHeight (aspect kept). */
  width: 460,
  maxHeight: 300,
  /** Space between the centred logo and the label, and the label's line height. */
  labelGap: 22,
  labelHeight: 30,
} as const;

export type IntroPhase = 'hold' | 'move' | 'content' | 'done';

interface IntroContextValue {
  /** The intro should play for the panel inside (only ever the entering panel). */
  active: boolean;
  /** Which intro the entering position plays, if any. */
  kind: IntroKind | null;
  label: string;
  onDone: () => void;
}

const noop = () => {};
const IntroContext = createContext<IntroContextValue>({ active: false, kind: null, label: '', onDone: noop });

export const IntroProvider = IntroContext.Provider;

export interface ChapterIntro {
  /** The intro playing ('done' phase once finished, skipped, or when none plays). */
  kind: IntroKind | null;
  phase: IntroPhase;
  label: string;
}

/** Runs the arrival intro for a panel; `phase` is 'done' when it is not playing (or was skipped). */
export function useChapterIntro(): ChapterIntro {
  const { active, kind, label, onDone } = useContext(IntroContext);
  const reduced = useReducedMotion();
  const run = active && kind !== null && !reduced;
  const outMs = kind === 'title' ? INTRO.titleOutMs : INTRO.moveMs;
  const [phase, setPhase] = useState<IntroPhase>(run ? 'hold' : 'done');

  useEffect(() => {
    if (!active) return undefined;
    if (!run) {
      // Reduced motion (or nothing to show): straight to the finished frame.
      onDone();
      return undefined;
    }
    setPhase('hold');
    const timers = [
      window.setTimeout(() => setPhase('move'), INTRO.holdMs),
      window.setTimeout(() => setPhase('content'), INTRO.holdMs + outMs),
      window.setTimeout(() => {
        setPhase('done');
        onDone();
      }, INTRO.holdMs + outMs + INTRO.contentMs),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, run, outMs, onDone]);

  return { kind, phase: run ? phase : 'done', label };
}

/** Section classes for a panel while its intro plays. */
export function introClass({ kind, phase }: ChapterIntro): string {
  return phase === 'done' || !kind ? '' : ` is-intro is-intro--${phase} is-intro--${kind}`;
}

/** Whether the panel's own content (and visuals) should be running. */
export function introContentOn({ phase }: ChapterIntro): boolean {
  return phase === 'content' || phase === 'done';
}

/** The title card for a title intro: the screen's name, large, in the comic title style. */
export function IntroTitle({ intro }: { intro: ChapterIntro }) {
  if (intro.kind !== 'title' || (intro.phase !== 'hold' && intro.phase !== 'move')) return null;
  return (
    <span
      className="intro-title comic-title"
      aria-hidden="true"
      style={{ ['--intro-out' as string]: `${INTRO.titleOutMs}ms` }}
    >
      {intro.label}
    </span>
  );
}

interface Centre {
  /** Transform from the resting corner to the centred, enlarged logo. */
  transform: string;
  /** Top of the label, in px from the panel's padding edge. */
  labelTop: number;
}

/**
 * FLIP-style: measures the logo at rest (layout offsets, unaffected by transforms or the
 * stage's scale) and the centred target, once the image has its size.
 */
export function useIntroCentre(img: RefObject<HTMLImageElement>, measure: boolean): Centre | null {
  const [centre, setCentre] = useState<Centre | null>(null);

  useLayoutEffect(() => {
    const el = img.current;
    if (!measure || !el) return undefined;
    const compute = () => {
      const panel = el.offsetParent;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!(panel instanceof HTMLElement) || w === 0 || h === 0) return;
      const scale = Math.min(INTRO.width / w, INTRO.maxHeight / h);
      const cx = panel.clientWidth / 2;
      const cy = panel.clientHeight / 2 - (INTRO.labelGap + INTRO.labelHeight) / 2;
      const dx = cx - (el.offsetLeft + w / 2);
      const dy = cy - (el.offsetTop + h / 2);
      setCentre({
        transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
        labelTop: cy + (h * scale) / 2 + INTRO.labelGap,
      });
    };
    if (el.complete && el.naturalWidth > 0) compute();
    el.addEventListener('load', compute);
    return () => el.removeEventListener('load', compute);
  }, [img, measure]);

  return centre;
}

/** Inline style for the logo in each phase; none at rest, so the finished frame is unchanged. */
export function introLogoStyle(phase: IntroPhase, centre: Centre | null): CSSProperties | undefined {
  if (phase === 'hold') return centre ? { transform: centre.transform } : { visibility: 'hidden' };
  if (phase === 'move') return { transition: `transform ${INTRO.moveMs}ms ${INTRO.moveEase}` };
  return undefined;
}
