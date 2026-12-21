import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPriorityLoadOrder,
  clamp01,
  computeBeatOpacity,
  computeCanvasDrawRect,
  computeGateRevealProgress,
  computePortraitAlignX,
  computePortraitBandLayout,
  computePostGateVideoOpacity,
  computeScrollAffordanceOpacity,
  computeScrollProgress,
  computeTargetScrollY,
  dampProgress,
  findNearestLoadedFrame,
  formatFrameNumber,
  frameIndexToProgress,
  getActiveChapterIndex,
  getNextLoopVideoIndex,
  mapRunwayToSequenceProgress,
  progressToFrameIndex,
  shouldDismissLandingClip,
  shouldPlayPostGateVideos,
} from './scrollScrubber';

test('clamp01 bounds values cleanly including non-finite inputs', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.5), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeScrollProgress maps sticky runway bounds accurately', () => {
  // 5000px section inside 1000px viewport => 4000px scrollable distance
  assert.equal(computeScrollProgress(200, 5000, 1000), 0);
  assert.equal(computeScrollProgress(0, 5000, 1000), 0);
  assert.equal(computeScrollProgress(-2000, 5000, 1000), 0.5);
  assert.equal(computeScrollProgress(-4000, 5000, 1000), 1);
  assert.equal(computeScrollProgress(-6000, 5000, 1000), 1);
});

test('computeTargetScrollY inverts computeScrollProgress', () => {
  const y = computeTargetScrollY(120, 5000, 1000, 0.75);
  assert.equal(y, 120 + 3000);
});

test('progressToFrameIndex and frameIndexToProgress round-trip across 240 frames', () => {
  assert.equal(progressToFrameIndex(0, 240), 0);
  assert.equal(progressToFrameIndex(1, 240), 239);
  assert.equal(progressToFrameIndex(0.5, 240), 120);
  assert.equal(frameIndexToProgress(0, 240), 0);
  assert.equal(frameIndexToProgress(239, 240), 1);

  for (const idx of [0, 1, 59, 120, 180, 239]) {
    const p = frameIndexToProgress(idx, 240);
    assert.equal(progressToFrameIndex(p, 240), idx);
  }
});

test('dampProgress approaches target smoothly and settles cleanly', () => {
  let current = 0;
  let settled = false;

  for (let i = 0; i < 120; i += 1) {
    const step = dampProgress(current, 0.8, 1 / 60, 14, 0.0005);
    assert.ok(step.value >= current, 'damping should move monotonically toward target');
    current = step.value;
    if (step.settled) {
      settled = true;
      break;
    }
  }

  assert.equal(settled, true);
  assert.equal(current, 0.8);
});

test('buildPriorityLoadOrder covers all 240 frames uniquely with keyframes first', () => {
  const order = buildPriorityLoadOrder(240, 12);
  assert.equal(order.length, 240);
  assert.equal(new Set(order).size, 240);
  assert.equal(order[0], 0);
  assert.equal(order[1], 239);
  assert.equal(order[2], 12);
  assert.equal(order[3], 24);
});

test('findNearestLoadedFrame returns exact match or nearest neighbor without flicker', () => {
  const mask = new Uint8Array(20);
  mask[0] = 1;
  mask[10] = 1;
  mask[19] = 1;

  assert.equal(findNearestLoadedFrame(10, mask), 10);
  assert.equal(findNearestLoadedFrame(8, mask), 10);
  assert.equal(findNearestLoadedFrame(3, mask), 0);
  assert.equal(findNearestLoadedFrame(17, mask), 19);

  const empty = new Uint8Array(10);
  assert.equal(findNearestLoadedFrame(4, empty), -1);
});

test('computeCanvasDrawRect preserves 16:9 aspect ratio in cover and contain modes', () => {
  // Desktop 1440x900 (1.6) with 640x360 (1.778) in cover mode
  const cover = computeCanvasDrawRect(1440, 900, 640, 360, 'cover');
  assert.equal(cover.dh, 900);
  assert.equal(Math.round(cover.dw), 1600);
  assert.equal(Math.round(cover.dx), -80);
  assert.equal(cover.dy, 0);

  // Mobile 390x844 with 640x360 in contain mode
  const contain = computeCanvasDrawRect(390, 844, 640, 360, 'contain');
  assert.equal(contain.dw, 390);
  assert.ok(Math.abs(contain.dh - 219.375) < 0.01);
  assert.equal(contain.dx, 0);
  assert.ok(contain.dy > 0);
});

test('getActiveChapterIndex and computeBeatOpacity align cleanly to story beats', () => {
  const chapters = [
    { start: 0, end: 0.21 },
    { start: 0.24, end: 0.46 },
    { start: 0.5, end: 0.72 },
    { start: 0.76, end: 1 },
  ];

  assert.equal(getActiveChapterIndex(0, chapters), 0);
  assert.equal(getActiveChapterIndex(0.32, chapters), 1);
  assert.equal(getActiveChapterIndex(0.6, chapters), 2);
  assert.equal(getActiveChapterIndex(0.92, chapters), 3);

  // Opening beat must be visible immediately at scroll 0
  assert.equal(computeBeatOpacity(0, 0, 0.21, 0.04), 1);
  // Mid beat fades in and out
  assert.equal(computeBeatOpacity(0.24, 0.24, 0.46, 0.04), 0);
  assert.equal(computeBeatOpacity(0.35, 0.24, 0.46, 0.04), 1);
  // Final beat remains visible at progress 1
  assert.equal(computeBeatOpacity(1, 0.76, 1, 0.04), 1);
});

test('formatFrameNumber pads 1-based frame index cleanly', () => {
  assert.equal(formatFrameNumber(0, 240), '001');
  assert.equal(formatFrameNumber(58, 240), '059');
  assert.equal(formatFrameNumber(239, 240), '240');
});

test('shouldDismissLandingClip triggers past scroll threshold and latches cleanly', () => {
  assert.equal(shouldDismissLandingClip(0, false, 8), false);
  assert.equal(shouldDismissLandingClip(8, false, 8), false);
  assert.equal(shouldDismissLandingClip(9, false, 8), true);
  assert.equal(shouldDismissLandingClip(0, true, 8), true);
  assert.equal(shouldDismissLandingClip(Number.NaN, false, 8), false);
});

test('mapRunwayToSequenceProgress anchors Frame 1 at start and holds Frame 240 at opened gate', () => {
  assert.equal(mapRunwayToSequenceProgress(0, 0.035, 0.85), 0);
  assert.equal(mapRunwayToSequenceProgress(0.035, 0.035, 0.85), 0);
  assert.ok(mapRunwayToSequenceProgress(0.45, 0.035, 0.85) > 0.5);
  assert.equal(mapRunwayToSequenceProgress(0.85, 0.035, 0.85), 1);
  assert.equal(mapRunwayToSequenceProgress(1, 0.035, 0.85), 1);
});

test('computeGateRevealProgress stays hidden before gate opens and rises smoothly to 1', () => {
  assert.equal(computeGateRevealProgress(0, 0.79, 0.95), 0);
  assert.equal(computeGateRevealProgress(0.79, 0.79, 0.95), 0);
  assert.equal(computeGateRevealProgress(0.87, 0.79, 0.95), 0.5);
  assert.equal(computeGateRevealProgress(0.95, 0.79, 0.95), 1);
  assert.equal(computeGateRevealProgress(1, 0.79, 0.95), 1);
});

test('computeScrollAffordanceOpacity starts full and fades out cleanly on scroll', () => {
  assert.equal(computeScrollAffordanceOpacity(0, 0.065), 1);
  assert.ok(computeScrollAffordanceOpacity(0.035, 0.065) > 0.4);
  assert.equal(computeScrollAffordanceOpacity(0.065, 0.065), 0);
  assert.equal(computeScrollAffordanceOpacity(0.5, 0.065), 0);
});

test('computeCanvasDrawRect alignX matches CSS object-position in cover mode', () => {
  const left = computeCanvasDrawRect(390, 440, 640, 360, 'cover', 0);
  const right = computeCanvasDrawRect(390, 440, 640, 360, 'cover', 1);
  const custom = computeCanvasDrawRect(390, 440, 640, 360, 'cover', 0.38);

  assert.equal(left.dx, 0);
  assert.ok(Math.abs(right.dx - (390 - right.dw)) < 0.01);
  assert.ok(Math.abs(custom.dx - (390 - custom.dw) * 0.38) < 0.01);
});

test('computePortraitBandLayout frames generous cinema band with top & bottom breathing room', () => {
  const iphone = computePortraitBandLayout(390, 844);
  assert.ok(iphone.height >= 420 && iphone.height <= 480);
  assert.ok(iphone.top >= 120 && iphone.top <= 180);
  assert.ok(844 - (iphone.top + iphone.height) >= 180);

  const compact = computePortraitBandLayout(360, 740);
  assert.ok(compact.height >= 360 && compact.height <= 420);
  assert.ok(compact.top > 90);
});

test('computePortraitAlignX tracks archer at start, pans right on arrow flight, and centers on gate', () => {
  assert.equal(computePortraitAlignX(0), 0.38);
  assert.ok(computePortraitAlignX(0.27) > 0.52);
  assert.ok(computePortraitAlignX(0.59) > 0.58);
  assert.equal(computePortraitAlignX(0.75), 0.5);
  assert.equal(computePortraitAlignX(1), 0.5);
});

test('computePostGateVideoOpacity stays hidden until gate opens and fades smoothly to 1', () => {
  assert.equal(computePostGateVideoOpacity(0, 0.22, 0.82), 0);
  assert.equal(computePostGateVideoOpacity(0.22, 0.22, 0.82), 0);
  assert.ok(Math.abs(computePostGateVideoOpacity(0.52, 0.22, 0.82) - 0.5) < 1e-12);
  assert.equal(computePostGateVideoOpacity(0.82, 0.22, 0.82), 1);
  assert.equal(computePostGateVideoOpacity(1, 0.22, 0.82), 1);
});

test('getNextLoopVideoIndex cycles endlessly across both post-gate videos', () => {
  assert.equal(getNextLoopVideoIndex(0, 2), 1);
  assert.equal(getNextLoopVideoIndex(1, 2), 0);
  assert.equal(getNextLoopVideoIndex(0, 1), 0);
  assert.equal(getNextLoopVideoIndex(-1, 2), 0);
});

test('shouldPlayPostGateVideos enforces visibility, viewport presence, and tab focus', () => {
  assert.equal(shouldPlayPostGateVideos(0, false, false), false);
  assert.equal(shouldPlayPostGateVideos(0.02, false, false), false);
  assert.equal(shouldPlayPostGateVideos(0.5, false, false), true);
  assert.equal(shouldPlayPostGateVideos(1, true, false), false);
  assert.equal(shouldPlayPostGateVideos(1, false, true), false);
});

