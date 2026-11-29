import { describe, expect, it } from 'vitest';
import { MARGIN_STEPS } from './model';
import { warmOrder } from './simulator-run';

describe('warmOrder', () => {
  it('starts at the neighbours of the default, then both ends, then fans out', () => {
    expect(warmOrder(4, MARGIN_STEPS.length).slice(0, 8)).toEqual([3, 5, 0, 20, 2, 6, 1, 7]);
  });

  it('covers every step except the default, once', () => {
    const order = warmOrder(4, MARGIN_STEPS.length);
    expect(order).toHaveLength(MARGIN_STEPS.length - 1);
    expect(new Set(order).size).toBe(order.length);
    expect(order).not.toContain(4);
  });

  it('stays inside the steps at the edges', () => {
    expect(warmOrder(0, 4)).toEqual([1, 3, 2]);
    expect(warmOrder(3, 4)).toEqual([2, 0, 1]);
  });
});
