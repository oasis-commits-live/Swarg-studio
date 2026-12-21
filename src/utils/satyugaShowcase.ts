import { clamp01 } from './scrollScrubber';

/**
 * Computes how many words of the editorial manifesto should illuminate
 * based on normalized scroll visibility [0, 1]. Keeps at least 3 leading
 * words lit so the statement reads clearly even before scrolling deep.
 */
export function computeManifestoLitCount(
  scrollRatio: number,
  totalWords: number,
  minInitialLit = 3,
): number {
  if (!Number.isFinite(totalWords) || totalWords <= 0) return 0;
  const count = Math.floor(totalWords);
  const floorCount = Math.min(count, Math.max(0, Math.floor(minInitialLit)));
  const t = clamp01(scrollRatio);
  return Math.min(count, Math.max(floorCount, Math.round(t * count)));
}

/**
 * Computes continuous [0, 1] kinetic reveal progress for an individual word
 * as the scroll wave sweeps across the inscription. Keeps leading words
 * immediately readable at scrollRatio = 0.
 */
export function computeWordRevealProgress(
  scrollRatio: number,
  wordIndex: number,
  totalWords: number,
  minInitialLit = 3,
): number {
  if (!Number.isFinite(totalWords) || totalWords <= 0) return 0;
  const count = Math.floor(totalWords);
  if (wordIndex < 0 || wordIndex >= count) return 0;
  const initial = Math.min(count, Math.max(0, Math.floor(minInitialLit)));
  if (wordIndex < initial) return 1;
  const t = clamp01(scrollRatio);
  const remaining = Math.max(1, count - initial);
  const waveHead = t * (remaining + 1.5);
  const localPos = wordIndex - initial;
  return clamp01((waveHead - localPos) / 1.5);
}

/**
 * Cycles cleanly forward (+1) or backward (-1) across showcase artifacts,
 * gameplay beats, or realm cards.
 */
export function cycleShowcaseIndex(
  currentIndex: number,
  delta: number,
  totalItems: number,
): number {
  if (!Number.isFinite(totalItems) || totalItems <= 0) return 0;
  const count = Math.floor(totalItems);
  const current = Number.isFinite(currentIndex) ? Math.floor(currentIndex) : 0;
  const step = Number.isFinite(delta) ? Math.trunc(delta) : 0;
  return (((current + step) % count) + count) % count;
}
