import type { ComponentType } from 'react';
import type { VisualKey } from '../../content';
import { CreativeFanOut } from './CreativeFanOut';
import { FilterVanish } from './FilterVanish';
import { InsightPipeline } from './InsightPipeline';
import { ManualGrind } from './ManualGrind';
import { MatchConfidence } from './MatchConfidence';
import { MigrationFlow } from './MigrationFlow';
import { PlatformLoop } from './PlatformLoop';
import { PurpleCollapse } from './PurpleCollapse';
import { SchemaMap } from './SchemaMap';
import { SlideBuilder, type VisualProps } from './SlideBuilder';

export type { VisualProps };
export {
  CreativeFanOut,
  FilterVanish,
  InsightPipeline,
  ManualGrind,
  MatchConfidence,
  MigrationFlow,
  PlatformLoop,
  PurpleCollapse,
  SchemaMap,
  SlideBuilder,
};
export { OneLogin } from './OneLogin';
export { LaunchPlan } from './LaunchPlan';
export { VantageResult } from './VantageResult';
export { IdMismatch } from './IdMismatch';
export { ConfidenceApi } from './ConfidenceApi';
export { ClusterResult } from './ClusterResult';
export { ClusterIntro } from './ClusterIntro';
export { PushLive } from './PushLive';

/** Keys for the chapter-beat visuals (named after their `visualText` entries). */
export type BeatVisualKey = 'manualGrind' | 'filterVanish' | 'schemaMap' | 'platformLoop';

/** Content refers to visuals by key; this maps keys to components. */
export const VISUALS: Record<VisualKey | BeatVisualKey, ComponentType<VisualProps>> = {
  'slide-builder': SlideBuilder,
  'purple-collapse': PurpleCollapse,
  'match-confidence': MatchConfidence,
  'migration-flow': MigrationFlow,
  'insight-pipeline': InsightPipeline,
  'creative-fan-out': CreativeFanOut,
  manualGrind: ManualGrind,
  filterVanish: FilterVanish,
  schemaMap: SchemaMap,
  platformLoop: PlatformLoop,
};
export { AiShoppingEvidence } from './AiShoppingEvidence';
export { BeforeAfter } from './BeforeAfter';
export { CoOp } from './CoOp';
export { Plan90 } from './Plan90';
