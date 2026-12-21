import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampUnit,
  computeBandScrollProgress,
  computeRightToLeftCardState,
  easeOutCubic,
  getActiveProcessStep,
  computeStackedDeckCardState,
} from './craftScroll';

test('clampUnit bounds inputs including non-finite values', () => {
  assert.equal(clampUnit(-0.4), 0);
  assert.equal(clampUnit(0), 0);
  assert.equal(clampUnit(0.55), 0.55);
  assert.equal(clampUnit(1.9), 1);
  assert.equal(clampUnit(Number.NaN), 0);
  assert.equal(clampUnit(Number.POSITIVE_INFINITY), 0);
});

test('easeOutCubic starts at 0, ends at 1, and accelerates cleanly', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
});

test('computeBandScrollProgress transitions smoothly from 0 to 1 as band scrolls upward', () => {
  assert.equal(computeBandScrollProgress(900, 400, 900, 0.85, 0.2), 0);
  const mid = computeBandScrollProgress(450, 400, 900, 0.85, 0.2);
  assert.ok(mid > 0 && mid < 1);
  assert.equal(computeBandScrollProgress(0, 400, 900, 0.85, 0.2), 1);
});

test('computeRightToLeftCardState staggers cards from right to left and settles cleanly at 1', () => {
  const startFirst = computeRightToLeftCardState(0, 0, 3, 50);
  const startLast = computeRightToLeftCardState(0, 2, 3, 50);
  assert.equal(startFirst.translateXPercent, 50);
  assert.equal(startLast.translateXPercent, 50);
  assert.equal(startFirst.settled, false);

  const midFirst = computeRightToLeftCardState(0.35, 0, 3, 50);
  const midLast = computeRightToLeftCardState(0.35, 2, 3, 50);
  assert.ok(midFirst.translateXPercent < midLast.translateXPercent);
  assert.ok(midFirst.opacity > midLast.opacity);

  const endAll = [0, 1, 2].map((i) => computeRightToLeftCardState(1, i, 3, 50));
  for (const state of endAll) {
    assert.equal(state.translateXPercent, 0);
    assert.equal(state.translateY, 0);
    assert.equal(state.rotateDeg, 0);
    assert.equal(state.scale, 1);
    assert.equal(state.opacity, 1);
    assert.equal(state.settled, true);
  }
});

test('getActiveProcessStep maps scroll progress monotonically across all steps', () => {
  assert.equal(getActiveProcessStep(0, 5), 0);
  assert.equal(getActiveProcessStep(0.25, 5), 1);
  assert.equal(getActiveProcessStep(0.62, 5), 3);
  assert.equal(getActiveProcessStep(1, 5), 4);
});

test('computeStackedDeckCardState stacks solid opaque cards sequentially with zero text bleed', () => {
  const start0 = computeStackedDeckCardState(0, 0, 3);
  const start1 = computeStackedDeckCardState(0, 1, 3);
  assert.equal(start0.translateY, 0);
  assert.equal(start0.opacity, 1);
  assert.equal(start0.isFront, true);
  assert.ok(start1.translateY > 400);
  assert.equal(start1.opacity, 0);
  assert.ok(start1.zIndex > start0.zIndex);

  // Mid-transition check: incoming card is solid opaque (never translucent double-text)
  const peel0 = computeStackedDeckCardState(0.22, 0, 3);
  const peel1 = computeStackedDeckCardState(0.22, 1, 3);
  assert.equal(peel0.opacity, 1);
  assert.equal(peel1.opacity, 1);
  assert.ok(peel1.zIndex > peel0.zIndex);
  assert.ok(peel0.translateY < 0);
  assert.ok(peel1.translateY > 0);

  const mid0 = computeStackedDeckCardState(0.5, 0, 3);
  const mid1 = computeStackedDeckCardState(0.5, 1, 3);
  assert.ok(mid0.translateY < -20);
  assert.equal(mid0.opacity, 1);
  assert.equal(mid1.translateY, 0);
  assert.equal(mid1.opacity, 1);
  assert.equal(mid1.isFront, true);

  const end0 = computeStackedDeckCardState(1, 0, 3);
  const end1 = computeStackedDeckCardState(1, 1, 3);
  const end2 = computeStackedDeckCardState(1, 2, 3);
  assert.ok(end0.translateY < end1.translateY && end1.translateY < end2.translateY);
  assert.equal(end2.translateY, 0);
  assert.equal(end2.scale, 1);
  assert.equal(end2.opacity, 1);
  assert.equal(end2.isFront, true);
});

