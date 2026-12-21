export type TransitionDirection = 'up' | 'down';

export const ARROW_TRANSITION_DURATION_MS = 1280;
export const REDUCED_TRANSITION_DURATION_MS = 240;
export const ARROW_SWAP_PROGRESS = 0.5;

export interface ArrowTransitionFrame {
  /** Normalized overall transition progress [0, 1]. */
  progress: number;
  direction: TransitionDirection;
  /** Vertical position of the arrow tip as a fraction of viewport height. */
  arrowTipYRatio: number;
  /** Vertical position of the curtain leading edge as a fraction of viewport height. */
  curtainEdgeYRatio: number;
  /** Visibility of the physical golden arrow [0, 1]. */
  arrowOpacity: number;
  /** Subtle stretch scale as the arrow accelerates toward zenith. */
  arrowStretch: number;
  /** Intensity of the glowing golden trail behind the arrow [0, 1]. */
  trailOpacity: number;
  /** Progress of the incoming world veil covering the old page [0, 1]. */
  veilCoverage: number;
  /** Opacity of the destination veil overlay (1 while covering, fading to 0 on reveal). */
  veilAlpha: number;
  /** Intensity of the zenith starburst flare & radial god rays [0, 1]. */
  burstIntensity: number;
  /** Spread progress of the twin sweeping silk energy ribbons [0, 1]. */
  ribbonSpread: number;
  /** Opacity of the twin sweeping silk energy ribbons [0, 1]. */
  ribbonOpacity: number;
  /** Whether the transition should block clicks to underlying pages. */
  blockingPointer: boolean;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuart(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

/**
 * Custom launch easing: brisk ignition, surging mid-flight whip, soft arrival into zenith burst.
 */
function easeArrowFlight(t: number): number {
  const x = clamp01(t);
  if (x < 0.28) {
    const local = x / 0.28;
    return local * local * 0.22;
  }
  const rest = (x - 0.28) / 0.72;
  return 0.22 + (1 - Math.pow(1 - rest, 2.6)) * 0.78;
}

/**
 * Returns true strictly once when progress crosses ARROW_SWAP_PROGRESS.
 */
export function shouldSwapRoute(prevProgress: number, nextProgress: number): boolean {
  return prevProgress < ARROW_SWAP_PROGRESS && nextProgress >= ARROW_SWAP_PROGRESS;
}

/**
 * Computes every visual parameter for a single frame of the bidirectional golden arrow transition.
 */
export function computeArrowTransitionFrame(
  rawProgress: number,
  direction: TransitionDirection,
): ArrowTransitionFrame {
  const progress = clamp01(rawProgress);

  // Flight runs from 0.00 -> 0.48
  const flightT = clamp01(progress / 0.48);
  const flightEased = easeArrowFlight(flightT);

  // Start slightly offscreen and arrive near the zenith (16% from opposite edge)
  const arrowTipYRatio =
    direction === 'up'
      ? 1.18 - flightEased * 1.03 // 1.18 -> 0.15
      : -0.18 + flightEased * 1.03; // -0.18 -> 0.85

  // Subtle stretch peaks during highest velocity mid-flight
  const velocityFactor = Math.sin(flightT * Math.PI);
  const arrowStretch = 1 + velocityFactor * 0.22;

  // Arrow fades into the zenith starburst after arrival
  const arrowFadeIn = clamp01(progress / 0.04);
  const arrowFadeOut = 1 - clamp01((progress - 0.38) / 0.14);
  const arrowOpacity = arrowFadeIn * arrowFadeOut;

  // Curtain sweeps slightly behind the arrow tip and seals screen fully before swap at 0.50
  const veilCoverage = easeInOutQuart(clamp01((progress - 0.02) / 0.46));
  const curtainEdgeYRatio =
    direction === 'up'
      ? 1.08 - veilCoverage * 1.16 // 1.08 -> -0.08
      : -0.08 + veilCoverage * 1.16; // -0.08 -> 1.08

  // After swap at 0.50, dissolve veil smoothly to unveil the new route
  const revealT = clamp01((progress - 0.54) / 0.46);
  const veilAlpha = progress <= 0.54 ? 1 : 1 - easeOutCubic(revealT);

  // Trail glows strongly behind arrow and gently lingers as golden mist
  const trailIn = clamp01(progress / 0.08);
  const trailOut = 1 - easeOutCubic(clamp01((progress - 0.44) / 0.42));
  const trailOpacity = trailIn * trailOut;

  // Zenith burst peaks sharply at exact route swap (0.50)
  let burstIntensity = 0;
  if (progress >= 0.32 && progress <= 0.94) {
    if (progress <= 0.5) {
      burstIntensity = easeOutCubic((progress - 0.32) / 0.18);
    } else {
      burstIntensity = 1 - easeOutCubic((progress - 0.5) / 0.44);
    }
  }

  // Sweeping twin golden silk ribbons unfurl right from the zenith arrowhead impact outward
  const ribbonSpread = easeOutCubic(clamp01((progress - 0.36) / 0.5));
  const ribbonIn = clamp01((progress - 0.34) / 0.12);
  const ribbonOut = 1 - easeOutCubic(clamp01((progress - 0.6) / 0.36));
  const ribbonOpacity = ribbonIn * ribbonOut;

  return {
    progress,
    direction,
    arrowTipYRatio: Number(arrowTipYRatio.toFixed(4)),
    curtainEdgeYRatio: Number(curtainEdgeYRatio.toFixed(4)),
    arrowOpacity: Number(arrowOpacity.toFixed(4)),
    arrowStretch: Number(arrowStretch.toFixed(4)),
    trailOpacity: Number(trailOpacity.toFixed(4)),
    veilCoverage: Number(veilCoverage.toFixed(4)),
    veilAlpha: Number(veilAlpha.toFixed(4)),
    burstIntensity: Number(burstIntensity.toFixed(4)),
    ribbonSpread: Number(ribbonSpread.toFixed(4)),
    ribbonOpacity: Number(ribbonOpacity.toFixed(4)),
    blockingPointer: progress < 0.7,
  };
}
