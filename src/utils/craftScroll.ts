export interface CardRevealState {
  /** Horizontal offset in percent (starts positive on the right, settles to 0). */
  translateXPercent: number;
  /** Subtle Y lift in pixels (settles to 0). */
  translateY: number;
  /** Gentle tilt in degrees (settles to 0). */
  rotateDeg: number;
  /** Slight scale settle (0.95 -> 1). */
  scale: number;
  /** Opacity fade (0.12 -> 1). */
  opacity: number;
  /** Whether the card has reached its settled resting position. */
  settled: boolean;
}

/**
 * Clamps a numeric value to [0, 1]. Non-finite values resolve to 0.
 */
export function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Smooth cubic ease-out curve for calm, physical card settling.
 */
export function easeOutCubic(t: number): number {
  const x = clampUnit(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Maps an element's viewport bounds to a normalized [0, 1] scroll progress.
 * Starts when rect.top hits `viewportHeight * startFactor` and completes
 * when rect.top hits `viewportHeight * endFactor` (or bottom passes end).
 */
export function computeBandScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
  startFactor = 0.88,
  endFactor = 0.2,
): number {
  if (!Number.isFinite(rectTop) || !Number.isFinite(viewportHeight) || viewportHeight <= 0) {
    return 0;
  }
  const start = viewportHeight * startFactor;
  const end = viewportHeight * endFactor - Math.max(0, rectHeight) * 0.15;
  const span = start - end;
  if (span <= 0) return 1;
  return clampUnit((start - rectTop) / span);
}

/**
 * Computes staggered right-to-left card reveal transforms across a shared
 * [0, 1] scroll progress so cards enter cleanly one after another from the right.
 */
export function computeRightToLeftCardState(
  progress: number,
  index: number,
  total: number,
  maxShiftPercent = 48,
): CardRevealState {
  const safeTotal = Math.max(1, total);
  const safeIndex = Math.min(Math.max(0, index), safeTotal - 1);
  const p = clampUnit(progress);

  // Overlapping stagger windows so motion feels fluid and continuous.
  const windowSize = safeTotal === 1 ? 1 : 0.44;
  const step = safeTotal === 1 ? 0 : (1 - windowSize) / (safeTotal - 1);
  const start = safeIndex * step;
  const local = clampUnit((p - start) / windowSize);
  const eased = easeOutCubic(local);

  return {
    translateXPercent: Number(((1 - eased) * maxShiftPercent).toFixed(3)),
    translateY: Number(((1 - eased) * 18).toFixed(2)),
    rotateDeg: Number(((1 - eased) * (1.8 + safeIndex * 0.35)).toFixed(3)),
    scale: Number((0.94 + eased * 0.06).toFixed(4)),
    opacity: Number((0.12 + eased * 0.88).toFixed(3)),
    settled: eased >= 0.995,
  };
}

/**
 * Resolves the active step index (0..total-1) along a scroll-driven process line.
 */
export function getActiveProcessStep(progress: number, total: number): number {
  const safeTotal = Math.max(1, total);
  const p = clampUnit(progress);
  if (p <= 0) return 0;
  if (p >= 1) return safeTotal - 1;
  return Math.min(safeTotal - 1, Math.floor(p * safeTotal));
}

export interface StackedDeckCardState {
  translateXPercent: number;
  translateY: number;
  rotateDeg: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isFront: boolean;
}

/**
 * Computes stacked physical card-deck transforms driven by a [0, 1] sticky
 * scroll runway: the front card peels off to the left while the next card
 * rises crisply into center focus.
 */
export function computeStackedDeckCardState(
  progress: number,
  index: number,
  total: number,
): StackedDeckCardState {
  const safeTotal = Math.max(1, total);
  const safeIndex = Math.min(Math.max(0, index), safeTotal - 1);
  const p = clampUnit(progress);
  const activePos = p * (safeTotal - 1);
  const rel = safeIndex - activePos;
  const zIndex = (safeIndex + 1) * 10;

  if (rel <= 0) {
    // Card has arrived in the deck: sit front & center at 0, then tuck behind top edge as newer cards stack on top
    const behind = Math.min(-rel, safeTotal - 1);
    const tiltSign = safeIndex % 2 === 0 ? -1 : 1;
    const isFront = behind < 0.45;
    return {
      translateXPercent: 0,
      translateY: Number((-behind * 24).toFixed(2)),
      rotateDeg: Number((behind === 0 ? 0 : tiltSign * Math.min(behind, 1.4) * 1.1).toFixed(3)),
      scale: Number(Math.max(0.88, 1 - behind * 0.048).toFixed(4)),
      opacity: 1,
      zIndex,
      isFront,
    };
  }

  // Upcoming card waits cleanly below the deck frame and rises smoothly as a solid opaque sheet
  const enter = clampUnit(rel);
  const eased = easeOutCubic(1 - enter);
  const translateY = (1 - eased) * 590;
  return {
    translateXPercent: 0,
    translateY: Number(translateY.toFixed(2)),
    rotateDeg: Number(((1 - eased) * (safeIndex % 2 === 0 ? 2.2 : -2.2)).toFixed(3)),
    scale: Number((0.97 + eased * 0.03).toFixed(4)),
    opacity: enter >= 0.98 ? 0 : 1,
    zIndex,
    isFront: enter < 0.45,
  };
}

