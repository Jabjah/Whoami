import { useLayoutEffect, useMemo, useRef, useState, type ReactElement } from 'react';
import { screens, ui } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useNav } from '../nav/NavContext';
import { beatAt, detailsAt, introKind, type IntroKind, type ScreenId } from '../nav/screens';
import { IntroProvider } from '../screens/ChapterIntro';
import { AboutPanel, RewindPanel, SideQuestsPanel, StatsPanel, StoryPanel } from '../screens/Panels';
import { VisualBox } from '../screens/Visual';
import { Overlay } from './DetailPanel';
import './Content.css';

const SWAP_MS = 300;

interface Shown {
  key: string;
  order: number;
  node: ReactElement | null;
}

/** The panel for a position. Screens whose beats build one panel keep one key, so the panel stays. */
function panelFor(
  screenId: ScreenId,
  step: number,
  onOpen: (i: number) => void,
): { key: string; node: ReactElement | null } {
  const beat = beatAt(screenId, step);
  if (!beat || screenId === 'title') return { key: 'title', node: null };
  switch (screenId) {
    case 'about':
      return { key: 'about', node: <AboutPanel beat={beat} /> };
    case 'character':
      return { key: 'character', node: <StatsPanel beat={beat} unlocked={step >= 1} /> };
    case 'rewind':
      return { key: 'rewind', node: <RewindPanel beat={beat} /> };
    case 'side-quests':
      return { key: 'side-quests', node: <SideQuestsPanel onOpen={onOpen} /> };
    default:
      return { key: `${screenId}/${step}`, node: <StoryPanel beat={beat} onOpen={onOpen} /> };
  }
}

interface Intro {
  active: boolean;
  kind: IntroKind | null;
  label: string;
  onDone: () => void;
}

/**
 * Swaps one panel for the next: the old one slides out while the new one slides in (none under reduced motion).
 * Only the entering panel can play the chapter intro; the leaving copy always shows its finished frame.
 */
function PanelSwitch({ shown, intro }: { shown: Shown; intro: Intro }) {
  const reduced = useReducedMotion();
  const prev = useRef<Shown>(shown);
  const [leaving, setLeaving] = useState<{ item: Shown; back: boolean } | null>(null);
  const [back, setBack] = useState(false);
  const timer = useRef(0);

  useLayoutEffect(() => {
    const before = prev.current;
    if (before.key !== shown.key) {
      const goingBack = shown.order < before.order;
      setBack(goingBack);
      window.clearTimeout(timer.current);
      if (!reduced && before.node) {
        setLeaving({ item: before, back: goingBack });
        timer.current = window.setTimeout(() => setLeaving(null), SWAP_MS);
      } else {
        setLeaving(null);
      }
    }
    prev.current = shown;
  }, [shown, reduced]);

  useLayoutEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="switch">
      {leaving && leaving.item.key !== shown.key && (
        <div key={`out-${leaving.item.key}`} className={`switch__item is-leaving${leaving.back ? ' is-back' : ''}`}>
          {leaving.item.node}
        </div>
      )}
      {shown.node && (
        <div key={shown.key} className={`switch__item is-entering${back ? ' is-back' : ''}`}>
          <IntroProvider value={intro}>{shown.node}</IntroProvider>
        </div>
      )}
    </div>
  );
}

/** The content area beside the hero: a breadcrumb line and one panel at a time. */
export function Content() {
  const nav = useNav();
  const { screenId, step, index, screen } = nav;
  const cover = screenId === 'title';
  const { key, node } = panelFor(screenId, step, nav.showCard);
  const detail = nav.openCard === null ? undefined : detailsAt(screenId, step)[nav.openCard];
  const detailStep = detail?.steps[Math.min(nav.detailStep, detail.steps.length - 1)];
  const total = detail?.steps.length ?? 0;
  const crumb = screens[screenId].crumb;
  const intro = useMemo(
    () => ({ active: nav.intro, kind: introKind(screenId, step), label: crumb, onDone: nav.finishIntro }),
    [nav.intro, screenId, step, crumb, nav.finishIntro],
  );

  return (
    <main className={`content${cover ? ' is-off' : ''}`}>
      {!cover && (
        <div className="crumb" data-no-advance>
          <span className="crumb__text mono">{crumb}</span>
          {screen.steps > 1 && (
            <span className="crumb__dots" aria-label={`${step + 1} / ${screen.steps}`}>
              {Array.from({ length: screen.steps }, (_, i) => (
                <i key={i} className={`crumb__dot${i === step ? ' is-on' : i < step ? ' is-done' : ''}`} />
              ))}
            </span>
          )}
        </div>
      )}
      <div className="content__panel">
        <PanelSwitch shown={{ key, order: index * 100 + step, node }} intro={intro} />
      </div>

      {detail && detailStep && (
        <Overlay
          heading={detailStep.headline}
          kicker={detail.kicker ?? ui.stepCounter(detail.title, nav.detailStep, total)}
          onClose={nav.close}
          onBoxClick={nav.next}
          progress={total > 1 ? [nav.detailStep, total] : undefined}
          hint={total > 1 ? ui.hints.steps : undefined}
          wide
        >
          {detailStep.sub && <p className="overlay__sub">{detailStep.sub}</p>}
          {detailStep.visual && (
            <div className="overlay__visual-slot" key={`${detail.id}/${nav.detailStep}`}>
              <VisualBox name={detailStep.visual} className="overlay__visual" />
            </div>
          )}
          {detailStep.lines && detailStep.lines.length > 0 && (
            <ul className="overlay__lines overlay__lines--card">
              {detailStep.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </Overlay>
      )}
    </main>
  );
}
