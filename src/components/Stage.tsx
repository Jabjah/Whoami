import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import './Stage.css';

export const STAGE_WIDTH = 1600;
export const STAGE_HEIGHT = 900;

function fitScale(): number {
  return Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
}

interface StageProps {
  children: ReactNode;
  /** Called for clicks on the canvas that are not on a control. */
  onAdvance?: () => void;
}

/** Fixed 1600x900 logical canvas, scaled to fit the window and centred (letterboxed). */
export function Stage({ children, onAdvance }: StageProps) {
  const [scale, setScale] = useState(fitScale);

  useEffect(() => {
    const onResize = () => setScale(fitScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, [data-no-advance]')) return;
    onAdvance?.();
  };

  return (
    <div className="stage-frame">
      <div
        className="stage"
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `translate(-50%, -50%) scale(${scale})` }}
        onClick={onClick}
      >
        {children}
      </div>
    </div>
  );
}
