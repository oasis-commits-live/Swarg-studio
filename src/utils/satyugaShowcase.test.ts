import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeManifestoLitCount,
  computeWordRevealProgress,
  cycleShowcaseIndex,
} from './satyugaShowcase';

test('computeManifestoLitCount illuminates words monotonically across scroll range', () => {
  assert.equal(computeManifestoLitCount(0, 20, 3), 3);
  assert.equal(computeManifestoLitCount(0.5, 20, 3), 10);
  assert.equal(computeManifestoLitCount(1, 20, 3), 20);
  assert.equal(computeManifestoLitCount(0.5, 0, 3), 0);
});

test('computeWordRevealProgress sweeps smoothly across words while keeping leading words lit', () => {
  assert.equal(computeWordRevealProgress(0, 0, 10, 3), 1);
  assert.equal(computeWordRevealProgress(0, 2, 10, 3), 1);
  assert.equal(computeWordRevealProgress(0, 5, 10, 3), 0);
  const mid = computeWordRevealProgress(0.5, 6, 10, 3);
  assert.ok(mid > 0 && mid <= 1);
  assert.equal(computeWordRevealProgress(1, 9, 10, 3), 1);
  assert.equal(computeWordRevealProgress(0.5, -1, 10, 3), 0);
});

test('cycleShowcaseIndex wraps forward and backward cleanly', () => {
  assert.equal(cycleShowcaseIndex(0, 1, 6), 1);
  assert.equal(cycleShowcaseIndex(5, 1, 6), 0);
  assert.equal(cycleShowcaseIndex(0, -1, 6), 5);
  assert.equal(cycleShowcaseIndex(2, -1, 6), 1);
  assert.equal(cycleShowcaseIndex(0, 1, 0), 0);
});
