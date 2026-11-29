import type { ComponentType } from 'react';
import type { VisualKey } from '../../content';
import { CreativeFanOut } from './CreativeFanOut';
import { InsightPipeline } from './InsightPipeline';
import { MatchConfidence } from './MatchConfidence';
import { MigrationFlow } from './MigrationFlow';
import { PurpleCollapse } from './PurpleCollapse';
import { SlideBuilder, type VisualProps } from './SlideBuilder';

export type { VisualProps };
export { CreativeFanOut, InsightPipeline, MatchConfidence, MigrationFlow, PurpleCollapse, SlideBuilder };

/** Content refers to visuals by key; this maps keys to components. */
export const VISUALS: Record<VisualKey, ComponentType<VisualProps>> = {
  'slide-builder': SlideBuilder,
  'purple-collapse': PurpleCollapse,
  'match-confidence': MatchConfidence,
  'migration-flow': MigrationFlow,
  'insight-pipeline': InsightPipeline,
  'creative-fan-out': CreativeFanOut,
};
