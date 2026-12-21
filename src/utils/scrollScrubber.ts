export interface CanvasDrawRect {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

export interface ChapterRange {
  start: number;
  end: number;
}

export interface DampResult {
  value: number;
  settled: boolean;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Computes normalized [0, 1] scroll progress through a sticky scroll runway.
 * `sectionTop` is the bounding rect's `top` relative to the viewport.
 */
export function computeScrollProgress(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
): number {
  const scrollableDistance = sectionHeight - viewportHeight;
  if (scrollableDistance <= 0) return 0;
  return clamp01(-sectionTop / scrollableDistance);
}

/**
 * Computes the document scrollY coordinate that corresponds to a desired
 * normalized progress [0, 1] within a scroll runway starting at `sectionOffsetTop`.
 */
export function computeTargetScrollY(
  sectionOffsetTop: number,
  sectionHeight: number,
  viewportHeight: number,
  targetProgress: number,
): number {
  const scrollableDistance = Math.max(0, sectionHeight - viewportHeight);
  return sectionOffsetTop + clamp01(targetProgress) * scrollableDistance;
}

/**
 * Maps normalized progress [0, 1] to a zero-based frame index [0, totalFrames - 1].
 */
export function progressToFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  const clamped = clamp01(progress);
  return Math.round(clamped * (totalFrames - 1));
}

/**
 * Maps a zero-based frame index back to normalized progress [0, 1].
 */
export function frameIndexToProgress(frameIndex: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  const clampedIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(frameIndex)));
  return clampedIndex / (totalFrames - 1);
}

/**
 * Frame-rate independent exponential damping for silky scroll-scrubbing.
 * Returns `settled: true` when within `snapEpsilon` so RAF loops can idle cleanly.
 */
export function dampProgress(
  current: number,
  target: number,
  dtSeconds: number,
  smoothingLambda = 14,
  snapEpsilon = 0.0004,
): DampResult {
  const safeTarget = clamp01(target);
  const safeCurrent = clamp01(current);
  const delta = safeTarget - safeCurrent;

  if (Math.abs(delta) <= snapEpsilon) {
    return { value: safeTarget, settled: true };
  }

  const dt = Math.max(0, Math.min(0.1, dtSeconds));
  const factor = 1 - Math.exp(-smoothingLambda * dt);
  const next = safeCurrent + delta * factor;

  if (Math.abs(safeTarget - next) <= snapEpsilon) {
    return { value: safeTarget, settled: true };
  }

  return { value: clamp01(next), settled: false };
}

/**
 * Builds a deduplicated priority load queue:
 * 1. First frame (0) and last frame (totalFrames - 1)
 * 2. Evenly spaced keyframes at `keyframeStride` so fast scrubbing works immediately
 * 3. All remaining intermediate frames in sequential order
 */
export function buildPriorityLoadOrder(
  totalFrames: number,
  keyframeStride = 12,
): number[] {
  if (totalFrames <= 0) return [];
  const stride = Math.max(1, Math.floor(keyframeStride));
  const seen = new Uint8Array(totalFrames);
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < totalFrames && seen[idx] === 0) {
      seen[idx] = 1;
      order.push(idx);
    }
  };

  push(0);
  push(totalFrames - 1);

  for (let i = stride; i < totalFrames; i += stride) {
    push(i);
  }

  for (let i = 0; i < totalFrames; i += 1) {
    push(i);
  }

  return order;
}

/**
 * Finds the nearest already-loaded frame index to prevent blank flashes when
 * the user scrubs quickly before every frame has finished decoding.
 */
export function findNearestLoadedFrame(
  targetIndex: number,
  loadedMask: Uint8Array | readonly boolean[],
): number {
  const count = loadedMask.length;
  if (count === 0) return -1;

  const clamped = Math.max(0, Math.min(count - 1, Math.round(targetIndex)));
  if (loadedMask[clamped]) return clamped;

  const maxOffset = Math.max(clamped, count - 1 - clamped);
  for (let offset = 1; offset <= maxOffset; offset += 1) {
    const prev = clamped - offset;
    if (prev >= 0 && loadedMask[prev]) return prev;
    const next = clamped + offset;
    if (next < count && loadedMask[next]) return next;
  }

  return -1;
}

export interface PortraitBandLayout {
  top: number;
  height: number;
}

/**
 * Calculates aspect-preserving draw rectangle for rendering a video frame
 * onto a canvas in either `cover` (full-bleed) or `contain` (letterboxed) mode.
 * `alignX` and `alignY` follow CSS `object-position` semantics in [0, 1]
 * so `<canvas>` frames match `<video class="object-cover">` pixel-for-pixel.
 */
export function computeCanvasDrawRect(
  canvasWidth: number,
  canvasHeight: number,
  imageWidth: number,
  imageHeight: number,
  mode: 'cover' | 'contain',
  alignX = 0.5,
  alignY = 0.5,
): CanvasDrawRect {
  if (canvasWidth <= 0 || canvasHeight <= 0 || imageWidth <= 0 || imageHeight <= 0) {
    return { dx: 0, dy: 0, dw: 0, dh: 0 };
  }

  const canvasRatio = canvasWidth / canvasHeight;
  const imageRatio = imageWidth / imageHeight;

  let dw: number;
  let dh: number;

  if (mode === 'cover') {
    if (canvasRatio > imageRatio) {
      dw = canvasWidth;
      dh = canvasWidth / imageRatio;
    } else {
      dh = canvasHeight;
      dw = canvasHeight * imageRatio;
    }
  } else {
    if (canvasRatio > imageRatio) {
      dh = canvasHeight;
      dw = canvasHeight * imageRatio;
    } else {
      dw = canvasWidth;
      dh = canvasWidth / imageRatio;
    }
  }

  return {
    dx: (canvasWidth - dw) * clamp01(alignX) || 0,
    dy: (canvasHeight - dh) * clamp01(alignY) || 0,
    dw,
    dh,
  };
}

/**
 * Computes the generous foreground cinema band on portrait mobile screens.
 * Keeps the 16:9 artwork ~2x taller than letterboxed contain (~52-58% of
 * viewport height) while reserving balanced sky headroom for the top crest
 * and comfortable bottom space for the scroll affordance cue.
 */
export function computePortraitBandLayout(
  viewportWidth: number,
  viewportHeight: number,
): PortraitBandLayout {
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    return { top: 0, height: 0 };
  }

  const targetHeight = Math.min(
    viewportHeight * 0.56,
    Math.max(viewportWidth * 1.12, viewportHeight * 0.48),
  );
  const height = Math.round(Math.min(viewportHeight, Math.max(240, targetHeight)));
  const remaining = Math.max(0, viewportHeight - height);
  // Position slightly above geometric center so bottom scroll cue has breathing room
  const top = Math.round(remaining * 0.39);

  return { top, height };
}

const PORTRAIT_PAN_KEYFRAMES: readonly { p: number; alignX: number }[] = [
  { p: 0.0, alignX: 0.38 }, // Archer standing with bow + quiver on left-center
  { p: 0.16, alignX: 0.44 }, // Reaching back for arrow from quiver
  { p: 0.27, alignX: 0.58 }, // Turning right as fortress gate emerges
  { p: 0.37, alignX: 0.38 }, // Side-profile bow draw
  { p: 0.49, alignX: 0.4 }, // Full draw tension before release
  { p: 0.59, alignX: 0.62 }, // Arrow released streaking toward fortress gate
  { p: 0.71, alignX: 0.5 }, // Arrow flying dead-center into twin towers
  { p: 1.0, alignX: 0.5 }, // Bolt strike & fortress doors opening center-stage
];

/**
 * Computes smooth horizontal pan-and-scan alignment [0, 1] (CSS object-position X)
 * for portrait mobile viewports so the archer, bow, arrow, and opening fortress
 * gate stay heroically framed across all 240 scrubbed frames.
 */
export function computePortraitAlignX(sequenceProgress: number): number {
  const p = clamp01(sequenceProgress);
  const keys = PORTRAIT_PAN_KEYFRAMES;

  if (p <= keys[0].p) return keys[0].alignX;
  if (p >= keys[keys.length - 1].p) return keys[keys.length - 1].alignX;

  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p >= a.p && p <= b.p) {
      const span = Math.max(0.0001, b.p - a.p);
      const t = clamp01((p - a.p) / span);
      const eased = t * t * (3 - 2 * t);
      return a.alignX + (b.alignX - a.alignX) * eased;
    }
  }

  return 0.5;
}

/**
 * Returns the active chapter index for a given normalized progress [0, 1].
 */
export function getActiveChapterIndex(
  progress: number,
  chapters: readonly ChapterRange[],
): number {
  if (chapters.length === 0) return -1;
  const p = clamp01(progress);

  for (let i = 0; i < chapters.length; i += 1) {
    if (p >= chapters[i].start && p <= chapters[i].end) {
      return i;
    }
  }

  // Fallback to the closest chapter whose start is <= p
  let best = 0;
  for (let i = 0; i < chapters.length; i += 1) {
    if (p >= chapters[i].start) {
      best = i;
    }
  }
  return best;
}

/**
 * Computes smooth [0, 1] opacity for a narrative overlay within `[start, end]`.
 * Chapters starting at 0 are immediately visible at progress 0 (zero-latency hero).
 * Chapters ending at 1 remain visible through progress 1.
 */
export function computeBeatOpacity(
  progress: number,
  start: number,
  end: number,
  fadeSpan = 0.045,
): number {
  const p = clamp01(progress);
  if (p < start || p > end) return 0;

  const span = Math.max(0.001, fadeSpan);

  if (start > 0 && p < start + span) {
    return clamp01((p - start) / span);
  }

  if (end < 1 && p > end - span) {
    return clamp01((end - p) / span);
  }

  return 1;
}

/**
 * Formats a zero-based frame index as a 1-based zero-padded string (e.g. 0 -> "001").
 */
export function formatFrameNumber(frameIndex: number, totalFrames: number): string {
  const digits = Math.max(3, String(Math.max(1, totalFrames)).length);
  const oneBased = Math.max(1, Math.min(totalFrames, Math.round(frameIndex) + 1));
  return String(oneBased).padStart(digits, '0');
}

/**
 * Latches the landing clip transition to dismissed once the user scrolls
 * beyond `thresholdPx`, keeping the scrubbed sequence active on subsequent scrolls.
 */
export function shouldDismissLandingClip(
  scrollY: number,
  alreadyDismissed: boolean,
  thresholdPx = 8,
): boolean {
  if (alreadyDismissed) return true;
  if (!Number.isFinite(scrollY)) return false;
  return scrollY > Math.max(0, thresholdPx);
}

/**
 * Maps full runway scroll progress [0, 1] into frame-sequence progress [0, 1].
 * Holds Frame 1 during `[0, startProgress]` for a crisp landing dissolve, and
 * holds Frame 240 (the opened gate) during `[endProgress, 1]` while the studio
 * title emerges dynamically from the golden portal.
 */
export function mapRunwayToSequenceProgress(
  runwayProgress: number,
  startProgress = 0.035,
  endProgress = 0.85,
): number {
  const p = clamp01(runwayProgress);
  const start = clamp01(startProgress);
  const end = clamp01(endProgress);
  if (end <= start) return p >= end ? 1 : 0;
  if (p <= start) return 0;
  if (p >= end) return 1;
  return clamp01((p - start) / (end - start));
}

/**
 * Computes normalized [0, 1] cinematic title reveal progress as the fortress
 * gate swings open (`revealStart` -> `revealFull`). Uses smoothstep easing so
 * the studio title rises naturally out of the golden doorway.
 */
export function computeGateRevealProgress(
  runwayProgress: number,
  revealStart = 0.79,
  revealFull = 0.95,
): number {
  const p = clamp01(runwayProgress);
  if (p <= revealStart) return 0;
  if (p >= revealFull) return 1;
  const t = clamp01((p - revealStart) / Math.max(0.001, revealFull - revealStart));
  // Cubic smoothstep for cinematic ease-in-out rise
  return t * t * (3 - 2 * t);
}

/**
 * Computes visibility [0, 1] for the opening scroll affordance cue.
 * Fully visible on arrival, fading out smoothly as soon as the user begins scrolling.
 */
export function computeScrollAffordanceOpacity(
  runwayProgress: number,
  fadeEnd = 0.065,
): number {
  const p = clamp01(runwayProgress);
  if (p <= 0.005) return 1;
  if (p >= fadeEnd) return 0;
  return clamp01(1 - (p - 0.005) / Math.max(0.001, fadeEnd - 0.005));
}

/**
 * Computes smooth [0, 1] opacity for the looping post-gate background videos.
 * Remains invisible (0) until the fortress doors swing open, then cross-fades
 * cleanly behind the revealed studio title.
 */
export function computePostGateVideoOpacity(
  gateReveal: number,
  fadeStart = 0.22,
  fadeFull = 0.82,
): number {
  const g = clamp01(gateReveal);
  if (g <= fadeStart) return 0;
  if (g >= fadeFull) return 1;
  const t = clamp01((g - fadeStart) / Math.max(0.001, fadeFull - fadeStart));
  return t * t * (3 - 2 * t);
}

/**
 * Cycles sequentially through the post-gate showcase videos in an endless loop.
 */
export function getNextLoopVideoIndex(
  currentIndex: number,
  totalVideos: number,
): number {
  if (!Number.isFinite(totalVideos) || totalVideos <= 1) return 0;
  const count = Math.floor(totalVideos);
  const normalized = Number.isFinite(currentIndex)
    ? ((Math.floor(currentIndex) % count) + count) % count
    : 0;
  return (normalized + 1) % count;
}

/**
 * Determines whether the post-gate background videos should actively play.
 * Plays only once revealed and while the hero stage remains inside the viewport.
 */
export function shouldPlayPostGateVideos(
  postGateOpacity: number,
  heroScrolledPastViewport: boolean,
  documentHidden = false,
): boolean {
  if (!Number.isFinite(postGateOpacity)) return false;
  if (documentHidden || heroScrolledPastViewport) return false;
  return postGateOpacity > 0.02;
}
