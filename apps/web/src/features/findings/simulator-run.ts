import { type EngineResult, type Facts, recalculate } from '@refund/engine';
import { MARGIN_STEPS, type ProLaborePoint, proLaborePoint } from './model';
import type { CurvePoint } from './optimizer-curve';

// The simulator's single engine call (ARCHITECTURE §7.3), shared by the component and its warm-up worker so both
// run the same code over the same Facts.

export interface SimulatedPoint {
  point: ProLaborePoint;
  curve: CurvePoint[];
}

export function simulateMargin(facts: Facts, margin: string): SimulatedPoint | null {
  const r = recalculate(facts, {
    ...facts.assumptions,
    fatorRMargin: { value: margin, origin: 'user', editable: true, source: 'slider' },
  });
  if (!r.ok) return null;
  const point = proLaborePoint(r.value as EngineResult);
  // D48: the display curve (display-only points below the minimum wage) when the engine gives one.
  const curve = r.value.optimizerDisplayCurve ?? r.value.optimizerCurve ?? [];
  return point ? { point, curve } : null;
}

/**
 * The order the warm-up computes the steps in: the default's neighbours first (a drag or an arrow key starts there),
 * then both ends (Home/End, or a fling to the edge), then outwards from the default.
 */
export function warmOrder(defaultIndex: number, length: number): number[] {
  const order: number[] = [];
  const add = (i: number) => {
    if (i >= 0 && i < length && i !== defaultIndex && !order.includes(i)) order.push(i);
  };
  add(defaultIndex - 1);
  add(defaultIndex + 1);
  add(0);
  add(length - 1);
  for (let d = 2; d < length; d += 1) {
    add(defaultIndex - d);
    add(defaultIndex + d);
  }
  return order;
}

export interface WarmRequest {
  facts: Facts;
  indexes: number[];
  /** The default margin, for an index outside MARGIN_STEPS. */
  fallback: string;
}

export interface WarmReply {
  index: number;
  result: SimulatedPoint | null;
}

export function marginAt(index: number, fallback: string): string {
  return MARGIN_STEPS[index] ?? fallback;
}
