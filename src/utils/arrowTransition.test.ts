import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARROW_SWAP_PROGRESS,
  computeArrowTransitionFrame,
  shouldSwapRoute,
} from './arrowTransition';

test('upward arrow transition travels smoothly from below bottom edge to zenith and seals before swap', () => {
  const start = computeArrowTransitionFrame(0, 'up');
  const mid = computeArrowTransitionFrame(0.24, 'up');
  const swap = computeArrowTransitionFrame(ARROW_SWAP_PROGRESS, 'up');
  const end = computeArrowTransitionFrame(1, 'up');

  assert.ok(start.arrowTipYRatio > 1);
  assert.ok(mid.arrowTipYRatio < start.arrowTipYRatio && mid.arrowTipYRatio > 0.15);
  assert.ok(mid.arrowOpacity > 0.9);
  assert.ok(mid.trailOpacity > 0.8);

  assert.equal(swap.veilCoverage, 1);
  assert.equal(swap.veilAlpha, 1);
  assert.ok(swap.burstIntensity > 0.95);

  assert.equal(end.veilAlpha, 0);
  assert.equal(end.burstIntensity, 0);
  assert.equal(end.ribbonOpacity, 0);
  assert.equal(end.blockingPointer, false);
});

test('downward arrow transition mirrors upward trajectory cleanly from top edge to bottom zenith', () => {
  const start = computeArrowTransitionFrame(0, 'down');
  const mid = computeArrowTransitionFrame(0.24, 'down');
  const swap = computeArrowTransitionFrame(ARROW_SWAP_PROGRESS, 'down');
  const end = computeArrowTransitionFrame(1, 'down');

  assert.ok(start.arrowTipYRatio < 0);
  assert.ok(mid.arrowTipYRatio > start.arrowTipYRatio && mid.arrowTipYRatio < 0.85);
  assert.ok(swap.curtainEdgeYRatio > 1);
  assert.equal(swap.veilCoverage, 1);
  assert.equal(swap.veilAlpha, 1);
  assert.equal(end.veilAlpha, 0);
});

test('shouldSwapRoute fires strictly once when crossing ARROW_SWAP_PROGRESS', () => {
  assert.equal(shouldSwapRoute(0.1, 0.49), false);
  assert.equal(shouldSwapRoute(0.49, 0.5), true);
  assert.equal(shouldSwapRoute(0.48, 0.53), true);
  assert.equal(shouldSwapRoute(0.5, 0.55), false);
  assert.equal(shouldSwapRoute(0.52, 0.9), false);
});
