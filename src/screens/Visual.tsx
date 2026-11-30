import type { ComponentType } from 'react';
import * as Visuals from '../art/visuals';
import type { VisualName } from '../content';

const LIBRARY = Visuals as unknown as Record<string, ComponentType<{ active: boolean }> | undefined>;

/** The component for a visual key (`manualGrind` → `ManualGrind`), or undefined if it is not exported yet. */
export function visualComponent(name: VisualName): ComponentType<{ active: boolean }> | undefined {
  const component = LIBRARY[name.charAt(0).toUpperCase() + name.slice(1)];
  return component ?? undefined;
}

/** A signature visual on a navy System screen. Renders nothing for a visual that does not exist yet. */
export function VisualBox({
  name,
  className,
  active = true,
}: {
  name: VisualName;
  className?: string;
  /** False holds the visual at its start (e.g. behind an arrival intro). */
  active?: boolean;
}) {
  const Component = visualComponent(name);
  if (!Component) return null;
  return (
    <div className={`visual-box sys${className ? ` ${className}` : ''}`}>
      <Component active={active} />
    </div>
  );
}
