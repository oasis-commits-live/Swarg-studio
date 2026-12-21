import { useEffect, useRef } from 'react';
import {
  ARROW_TRANSITION_DURATION_MS,
  REDUCED_TRANSITION_DURATION_MS,
  computeArrowTransitionFrame,
  shouldSwapRoute,
  type TransitionDirection,
} from '../utils/arrowTransition';

interface ArrowRouteTransitionProps {
  /** Unique trigger key — increments for every navigation transition. */
  triggerId: number;
  direction: TransitionDirection;
  onSwap: () => void;
  onComplete: () => void;
}

interface Spark {
  /** Spawn anchor along vertical travel path [0..1]. */
  anchorT: number;
  /** Lateral offset seed in [-1..1]. */
  offsetX: number;
  /** Lateral drift speed factor. */
  driftX: number;
  /** Longitudinal drift factor. */
  driftY: number;
  /** Base radius in CSS px. */
  radius: number;
  /** Twinkle phase. */
  phase: number;
  /** Warm hue tint selector. */
  kind: 'core' | 'amber' | 'ribbon';
}

function createSparks(count: number): Spark[] {
  const sparks: Spark[] = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
    const r3 = s3 - Math.floor(s3);
    const s4 = Math.sin(i * 631.7 + 91.1) * 43758.5453;
    const r4 = s4 - Math.floor(s4);
    sparks.push({
      anchorT: r1 * 0.96,
      offsetX: (r2 - 0.5) * 2,
      driftX: (r3 - 0.5) * 1.4,
      driftY: (r4 - 0.5) * 0.9,
      radius: 1.2 + r2 * 3.1,
      phase: r3 * Math.PI * 2,
      kind: i % 5 === 0 ? 'core' : i % 3 === 0 ? 'ribbon' : 'amber',
    });
  }
  return sparks;
}

const SPARKS = createSparks(68);

function createGlowSprite(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 64,
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const half = size / 2;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.35, midColor);
    grad.addColorStop(1, outerColor);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
  }
  return c;
}

/**
 * Draws the sculpted metallic golden arrow pointing upward at local (0, 0) tip.
 * Flip vertically via ctx.scale(1, -1) for downward transitions.
 */
function drawGoldenArrow(
  ctx: CanvasRenderingContext2D,
  scale: number,
  stretchY: number,
  opacity: number,
  elapsedSec: number,
) {
  if (opacity <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.scale(scale, scale * stretchY);

  // Soft radiant halo behind the arrowhead tip
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const tipGlow = ctx.createRadialGradient(0, 14, 0, 0, 14, 118);
  tipGlow.addColorStop(0, 'rgba(255, 250, 224, 0.96)');
  tipGlow.addColorStop(0.18, 'rgba(255, 214, 112, 0.72)');
  tipGlow.addColorStop(0.45, 'rgba(232, 152, 36, 0.28)');
  tipGlow.addColorStop(1, 'rgba(232, 152, 36, 0)');
  ctx.fillStyle = tipGlow;
  ctx.beginPath();
  ctx.arc(0, 14, 118, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal anamorphic gleam cutting across the arrowhead
  const shimmer = 0.85 + Math.sin(elapsedSec * 22) * 0.15;
  const gleam = ctx.createLinearGradient(-150 * shimmer, 16, 150 * shimmer, 16);
  gleam.addColorStop(0, 'rgba(255, 220, 120, 0)');
  gleam.addColorStop(0.45, 'rgba(255, 236, 175, 0.65)');
  gleam.addColorStop(0.5, 'rgba(255, 255, 245, 0.98)');
  gleam.addColorStop(0.55, 'rgba(255, 236, 175, 0.65)');
  gleam.addColorStop(1, 'rgba(255, 220, 120, 0)');
  ctx.fillStyle = gleam;
  ctx.fillRect(-150 * shimmer, 13.5, 300 * shimmer, 5);
  ctx.restore();

  // Shaft with brushed gold gradient
  const shaftGrad = ctx.createLinearGradient(-4, 0, 4, 0);
  shaftGrad.addColorStop(0, '#8A5616');
  shaftGrad.addColorStop(0.35, '#F9DE8A');
  shaftGrad.addColorStop(0.6, '#FFF7DC');
  shaftGrad.addColorStop(1, '#9E6619');
  ctx.fillStyle = shaftGrad;
  ctx.beginPath();
  ctx.roundRect(-3.6, 40, 7.2, 176, 3);
  ctx.fill();

  // Decorative collar ring just below broadhead
  ctx.fillStyle = '#FFE48E';
  ctx.fillRect(-6.5, 52, 13, 5);
  ctx.fillStyle = '#8C5214';
  ctx.fillRect(-6.5, 57, 13, 2);

  // Sculpted split feather fletching at the tail (y: 162 -> 236)
  // Left feather vane
  const leftFletch = ctx.createLinearGradient(-26, 180, -3, 220);
  leftFletch.addColorStop(0, '#B97822');
  leftFletch.addColorStop(0.55, '#F6CF6B');
  leftFletch.addColorStop(1, '#FFF3C4');
  ctx.fillStyle = leftFletch;
  ctx.beginPath();
  ctx.moveTo(-3, 162);
  ctx.lineTo(-22, 184);
  ctx.lineTo(-24, 228);
  ctx.lineTo(-10, 219);
  ctx.lineTo(-3, 232);
  ctx.closePath();
  ctx.fill();

  // Right feather vane (slightly deeper warm shade for crisp 3D bevel)
  const rightFletch = ctx.createLinearGradient(3, 180, 26, 220);
  rightFletch.addColorStop(0, '#FFF1BE');
  rightFletch.addColorStop(0.5, '#D69A32');
  rightFletch.addColorStop(1, '#8F5716');
  ctx.fillStyle = rightFletch;
  ctx.beginPath();
  ctx.moveTo(3, 162);
  ctx.lineTo(22, 184);
  ctx.lineTo(24, 228);
  ctx.lineTo(10, 219);
  ctx.lineTo(3, 232);
  ctx.closePath();
  ctx.fill();

  // Subtle feather barb etching lines
  ctx.strokeStyle = 'rgba(110, 62, 14, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const y0 = 176 + i * 11;
    ctx.beginPath();
    ctx.moveTo(-3.5, y0);
    ctx.lineTo(-20, y0 + 11);
    ctx.moveTo(3.5, y0);
    ctx.lineTo(20, y0 + 11);
    ctx.stroke();
  }

  // Faceted broadhead tip (y: 0 -> 58)
  // Left sunlit bevel
  const leftHead = ctx.createLinearGradient(-24, 0, 0, 56);
  leftHead.addColorStop(0, '#FFFFFF');
  leftHead.addColorStop(0.45, '#FFE89F');
  leftHead.addColorStop(1, '#D19028');
  ctx.fillStyle = leftHead;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-25, 58);
  ctx.lineTo(-7, 47);
  ctx.lineTo(0, 51);
  ctx.closePath();
  ctx.fill();

  // Right warm metallic bevel
  const rightHead = ctx.createLinearGradient(0, 0, 25, 56);
  rightHead.addColorStop(0, '#FFFDF0');
  rightHead.addColorStop(0.4, '#F5C452');
  rightHead.addColorStop(1, '#8D5514');
  ctx.fillStyle = rightHead;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(25, 58);
  ctx.lineTo(7, 47);
  ctx.lineTo(0, 51);
  ctx.closePath();
  ctx.fill();

  // Razor center spine highlight
  ctx.strokeStyle = 'rgba(255, 255, 240, 0.92)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(0, 50);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the braided golden plasma fire wake behind the traveling arrow.
 */
function drawFireTrail(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  tipY: number,
  originY: number,
  direction: TransitionDirection,
  opacity: number,
  elapsedSec: number,
  scale: number,
) {
  if (opacity <= 0.005) return;
  const dirSign = direction === 'up' ? 1 : -1; // points back toward origin
  const wakeStartY = tipY + dirSign * 44 * scale;
  const span = Math.abs(originY - wakeStartY);
  if (span < 12) return;

  ctx.save();
  const isLightBackdrop = direction === 'down';
  ctx.globalCompositeOperation = isLightBackdrop ? 'source-over' : 'lighter';

  // Softly tapered vertical energy plume (never a flat rectangle edge!)
  const beamLen = Math.min(span * 1.05, 860);
  const beamEnd = wakeStartY + dirSign * beamLen;
  const plumeGrad = ctx.createLinearGradient(centerX, wakeStartY, centerX, beamEnd);
  if (isLightBackdrop) {
    plumeGrad.addColorStop(0, `rgba(232, 162, 34, ${0.46 * opacity})`);
    plumeGrad.addColorStop(0.28, `rgba(214, 128, 18, ${0.28 * opacity})`);
    plumeGrad.addColorStop(0.68, `rgba(186, 102, 14, ${0.1 * opacity})`);
    plumeGrad.addColorStop(1, 'rgba(186, 102, 14, 0)');
  } else {
    plumeGrad.addColorStop(0, `rgba(255, 248, 214, ${0.78 * opacity})`);
    plumeGrad.addColorStop(0.22, `rgba(255, 206, 86, ${0.46 * opacity})`);
    plumeGrad.addColorStop(0.62, `rgba(224, 134, 28, ${0.18 * opacity})`);
    plumeGrad.addColorStop(1, 'rgba(224, 134, 28, 0)');
  }
  ctx.fillStyle = plumeGrad;
  ctx.beginPath();
  ctx.moveTo(centerX, wakeStartY - dirSign * 14 * scale);
  ctx.quadraticCurveTo(
    centerX + 34 * scale,
    wakeStartY + dirSign * beamLen * 0.25,
    centerX + 12 * scale,
    beamEnd,
  );
  ctx.lineTo(centerX - 12 * scale, beamEnd);
  ctx.quadraticCurveTo(
    centerX - 34 * scale,
    wakeStartY + dirSign * beamLen * 0.25,
    centerX,
    wakeStartY - dirSign * 14 * scale,
  );
  ctx.closePath();
  ctx.fill();

  // Double braided golden sinusoidal fire ribbons weaving behind the collar
  const segments = 36;
  for (let strand = 0; strand < 2; strand++) {
    const sign = strand === 0 ? 1 : -1;
    ctx.beginPath();
    for (let i = 0; i <= segments; i++) {
      const f = i / segments;
      const y = wakeStartY + dirSign * (f * span * 0.98);
      const envelope = Math.sin(Math.min(1, f * 1.08) * Math.PI * 0.88);
      const wave =
        Math.sin(f * 11 - elapsedSec * 14) * (18 + f * 34) * scale * envelope;
      const x = centerX + sign * wave;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    const rGrad = ctx.createLinearGradient(centerX, wakeStartY, centerX, beamEnd);
    if (isLightBackdrop) {
      rGrad.addColorStop(0, `rgba(218, 138, 22, ${0.85 * opacity})`);
      rGrad.addColorStop(0.35, `rgba(186, 106, 12, ${0.58 * opacity})`);
      rGrad.addColorStop(0.85, `rgba(168, 86, 10, ${0.14 * opacity})`);
      rGrad.addColorStop(1, 'rgba(168, 86, 10, 0)');
    } else {
      rGrad.addColorStop(0, `rgba(255, 246, 206, ${0.88 * opacity})`);
      rGrad.addColorStop(0.32, `rgba(255, 198, 74, ${0.58 * opacity})`);
      rGrad.addColorStop(0.85, `rgba(218, 126, 22, ${0.14 * opacity})`);
      rGrad.addColorStop(1, 'rgba(218, 126, 22, 0)');
    }

    ctx.strokeStyle = rGrad;
    ctx.lineWidth = 12 * scale;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.strokeStyle = isLightBackdrop
      ? `rgba(255, 232, 160, ${0.72 * opacity})`
      : `rgba(255, 252, 232, ${0.58 * opacity})`;
    ctx.lineWidth = 2.2 * scale;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws the sweeping twin golden silk ribbons unfurling from the zenith impact point
 * outward across the viewport (mirroring the reference clip's grand parting ribbons).
 */
function drawPartingRibbons(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  zenithY: number,
  direction: TransitionDirection,
  spread: number,
  opacity: number,
  elapsedSec: number,
) {
  if (opacity <= 0.005 || spread <= 0.01) return;
  const cx = w * 0.5;
  const dirSign = direction === 'up' ? 1 : -1;

  ctx.save();
  const isLightBackdrop = direction === 'down';
  ctx.globalCompositeOperation = isLightBackdrop ? 'source-over' : 'lighter';

  for (const side of [-1, 1]) {
    for (let layer = 0; layer < 2; layer++) {
      const steps = 40;
      const reachX = (w * 0.62) * spread;
      const reachY = (h * (layer === 0 ? 0.94 : 0.78)) * spread;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const curveX = cx + side * Math.pow(t, 0.88) * reachX;
        const wave =
          Math.sin(t * 10.5 - elapsedSec * 6.5 + layer * 1.4) *
          (18 + t * 26) *
          Math.min(1, spread * 1.3);
        const curveY = zenithY + dirSign * (Math.pow(t, 0.72) * reachY + wave * 0.65);
        if (i === 0) ctx.moveTo(curveX, curveY);
        else ctx.lineTo(curveX, curveY);
      }

      const grad = ctx.createLinearGradient(cx, zenithY, cx + side * reachX, zenithY + dirSign * reachY);
      if (isLightBackdrop) {
        grad.addColorStop(0, `rgba(218, 142, 24, ${0.9 * opacity})`);
        grad.addColorStop(0.32, `rgba(196, 114, 14, ${0.58 * opacity})`);
        grad.addColorStop(0.76, `rgba(176, 94, 12, ${0.22 * opacity})`);
        grad.addColorStop(1, 'rgba(176, 94, 12, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 252, 232, ${0.95 * opacity})`);
        grad.addColorStop(0.28, `rgba(255, 212, 102, ${0.65 * opacity})`);
        grad.addColorStop(0.75, `rgba(232, 152, 34, ${0.28 * opacity})`);
        grad.addColorStop(1, 'rgba(232, 152, 34, 0)');
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = layer === 0 ? 22 : 9;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.strokeStyle = isLightBackdrop
        ? `rgba(255, 234, 168, ${0.75 * opacity})`
        : `rgba(255, 252, 235, ${0.68 * opacity})`;
      ctx.lineWidth = layer === 0 ? 3.5 : 1.6;
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Draws the zenith sunburst bloom and radiating golden god rays at impact.
 */
function drawZenithBurst(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  zenithY: number,
  intensity: number,
  elapsedSec: number,
) {
  if (intensity <= 0.005) return;
  const cx = w * 0.5;
  const maxR = Math.hypot(w, h) * 0.68;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Soft enveloping radial golden wash
  const wash = ctx.createRadialGradient(cx, zenithY, 0, cx, zenithY, maxR * (0.45 + intensity * 0.55));
  wash.addColorStop(0, `rgba(255, 253, 240, ${0.98 * intensity})`);
  wash.addColorStop(0.16, `rgba(255, 219, 122, ${0.78 * intensity})`);
  wash.addColorStop(0.42, `rgba(229, 154, 42, ${0.34 * intensity})`);
  wash.addColorStop(1, 'rgba(229, 154, 42, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);

  // Rotating crisp radial god rays
  const rayCount = 18;
  ctx.translate(cx, zenithY);
  ctx.rotate(elapsedSec * 0.06);
  for (let i = 0; i < rayCount; i++) {
    const angle = (i / rayCount) * Math.PI * 2;
    const isMajor = i % 3 === 0;
    const len = maxR * (isMajor ? 0.92 : 0.58) * (0.65 + intensity * 0.35);
    const width = isMajor ? 0.055 : 0.028;
    const alpha = (isMajor ? 0.38 : 0.2) * intensity;

    const rayGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, len);
    rayGrad.addColorStop(0, `rgba(255, 248, 212, ${alpha})`);
    rayGrad.addColorStop(0.55, `rgba(255, 206, 88, ${alpha * 0.45})`);
    rayGrad.addColorStop(1, 'rgba(255, 206, 88, 0)');

    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle - width) * len, Math.sin(angle - width) * len);
    ctx.lineTo(Math.cos(angle + width) * len, Math.sin(angle + width) * len);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export function ArrowRouteTransition({
  triggerId,
  direction,
  onSwap,
  onComplete,
}: ArrowRouteTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onSwapRef = useRef(onSwap);
  const onCompleteRef = useRef(onComplete);
  onSwapRef.current = onSwap;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onSwapRef.current();
      onCompleteRef.current();
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion
      ? REDUCED_TRANSITION_DURATION_MS
      : ARROW_TRANSITION_DURATION_MS;

    const toSatyuga = direction === 'up';
    const veilHex = toSatyuga ? '9, 7, 5' : '245, 244, 239';
    const edgeGlow = toSatyuga
      ? 'rgba(247, 198, 100, 0.78)'
      : 'rgba(232, 168, 52, 0.8)';

    // Pre-rendered reusable spark sprites eliminate per-frame radial gradient allocation
    const coreSprite = createGlowSprite(
      'rgba(255, 255, 242, 1)',
      'rgba(255, 224, 128, 0.55)',
      'rgba(255, 200, 72, 0)',
    );
    const amberSprite = createGlowSprite(
      'rgba(255, 230, 142, 1)',
      'rgba(232, 148, 34, 0.48)',
      'rgba(232, 148, 34, 0)',
    );

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let startTime: number | null = null;
    let prevProgress = 0;
    let swapped = false;

    const render = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = Math.max(0, now - startTime);
      const elapsedSec = elapsed / 1000;
      const progress = Math.min(1, elapsed / duration);

      if (!swapped && shouldSwapRoute(prevProgress, progress)) {
        swapped = true;
        onSwapRef.current();
      }
      prevProgress = progress;

      ctx.clearRect(0, 0, width, height);

      if (reducedMotion) {
        const alpha = progress < 0.5 ? progress * 2 : (1 - progress) * 2;
        ctx.fillStyle = `rgba(${veilHex}, ${alpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
        canvas.style.pointerEvents = progress < 0.65 ? 'auto' : 'none';
      } else {
        const frame = computeArrowTransitionFrame(progress, direction);
        canvas.style.pointerEvents = frame.blockingPointer ? 'auto' : 'none';

        const cx = width * 0.5;
        const scale = Math.max(0.76, Math.min(1.18, Math.min(width, height) / 760));
        const arrowTipY = frame.arrowTipYRatio * height;
        const zenithY = direction === 'up' ? height * 0.15 : height * 0.85;
        const originY = direction === 'up' ? height * 1.1 : -height * 0.1;
        const edgeY = frame.curtainEdgeYRatio * height;

        // 1. Incoming-world curtain veil sweeping smoothly behind the arrow
        if (frame.veilAlpha > 0.005) {
          ctx.save();
          ctx.globalAlpha = frame.veilAlpha;

          if (frame.veilCoverage >= 0.995) {
            ctx.fillStyle = `rgb(${veilHex})`;
            ctx.fillRect(0, 0, width, height);
          } else {
            ctx.fillStyle = `rgb(${veilHex})`;
            ctx.beginPath();
            if (direction === 'up') {
              ctx.moveTo(0, height);
              ctx.lineTo(0, edgeY + 62);
              ctx.quadraticCurveTo(cx, edgeY - 58, width, edgeY + 62);
              ctx.lineTo(width, height);
            } else {
              ctx.moveTo(0, 0);
              ctx.lineTo(0, edgeY - 62);
              ctx.quadraticCurveTo(cx, edgeY + 58, width, edgeY - 62);
              ctx.lineTo(width, 0);
            }
            ctx.closePath();
            ctx.fill();

            // Luminous golden crescent rim along the curtain's leading edge
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = edgeGlow;
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            if (direction === 'up') {
              ctx.moveTo(0, edgeY + 62);
              ctx.quadraticCurveTo(cx, edgeY - 58, width, edgeY + 62);
            } else {
              ctx.moveTo(0, edgeY - 62);
              ctx.quadraticCurveTo(cx, edgeY + 58, width, edgeY - 62);
            }
            ctx.stroke();

            ctx.strokeStyle = 'rgba(255, 250, 224, 0.52)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }

          ctx.restore();
        }

        // 2. Braided golden fire trail following the arrow path
        drawFireTrail(
          ctx,
          cx,
          arrowTipY,
          originY,
          direction,
          frame.trailOpacity,
          elapsedSec,
          scale,
        );

        // 3. Sweeping twin golden silk ribbons parting outward from the zenith flare
        drawPartingRibbons(
          ctx,
          width,
          height,
          zenithY,
          direction,
          frame.ribbonSpread,
          frame.ribbonOpacity,
          elapsedSec,
        );

        // 4. Golden stardust & ember sparks dancing along the wake and ribbons
        const sparkAlpha = Math.max(frame.trailOpacity, frame.ribbonOpacity);
        if (sparkAlpha > 0.02) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (const spark of SPARKS) {
            const age = progress - spark.anchorT * 0.45;
            if (age < 0 || age > 0.55) continue;
            const localFade = Math.sin((age / 0.55) * Math.PI);
            const twinkle = 0.65 + Math.sin(elapsedSec * 16 + spark.phase) * 0.35;

            let sx: number;
            let sy: number;
            if (spark.kind === 'ribbon' && frame.ribbonSpread > 0.05) {
              const side = spark.offsetX >= 0 ? 1 : -1;
              const spreadT = Math.min(1, age * 2.2);
              const dirSign = direction === 'up' ? 1 : -1;
              sx = cx + side * spreadT * width * 0.52 + spark.driftX * 38;
              sy = zenithY + dirSign * (Math.pow(spreadT, 0.72) * height * 0.8 + spark.driftY * 45);
            } else {
              const pathY =
                direction === 'up'
                  ? originY - (originY - arrowTipY) * Math.min(1, spark.anchorT + 0.12)
                  : originY + (arrowTipY - originY) * Math.min(1, spark.anchorT + 0.12);
              sx = cx + spark.offsetX * (26 + age * 140) * scale;
              sy = pathY + (direction === 'up' ? -1 : 1) * age * 95 * spark.driftY;
            }

            const r = spark.radius * scale * (0.65 + twinkle * 0.45);
            const size = r * 5.6;
            ctx.globalAlpha = Math.max(0, Math.min(1, localFade * sparkAlpha * twinkle * 0.92));
            const sprite = spark.kind === 'core' ? coreSprite : amberSprite;
            ctx.drawImage(sprite, sx - size / 2, sy - size / 2, size, size);
          }
          ctx.restore();
        }

        // 5. Zenith starburst lens flare & radiating god rays peaking at the swap
        drawZenithBurst(ctx, width, height, zenithY, frame.burstIntensity, elapsedSec);

        // 6. Sculpted golden Vedic arrow flying cleanly along the midline
        ctx.save();
        ctx.translate(cx, arrowTipY);
        if (direction === 'down') {
          ctx.scale(1, -1);
        }
        drawGoldenArrow(ctx, scale, frame.arrowStretch, frame.arrowOpacity, elapsedSec);
        ctx.restore();
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(render);
      } else {
        if (!swapped) {
          swapped = true;
          onSwapRef.current();
        }
        onCompleteRef.current();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [triggerId, direction]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="arrow-route-transition"
      data-direction={direction}
      className="fixed inset-0 z-[100] h-full w-full pointer-events-auto"
    />
  );
}
