import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LANDING_CLIP_CONFIG,
  POST_GATE_VIDEOS,
  VIDEO_SEQUENCE_CONFIG,
} from '../data/agencyData';
import {
  buildPriorityLoadOrder,
  clamp01,
  computeCanvasDrawRect,
  computeGateRevealProgress,
  computePortraitAlignX,
  computePortraitBandLayout,
  computePostGateVideoOpacity,
  computeScrollAffordanceOpacity,
  computeScrollProgress,
  dampProgress,
  findNearestLoadedFrame,
  getNextLoopVideoIndex,
  mapRunwayToSequenceProgress,
  progressToFrameIndex,
  shouldDismissLandingClip,
  shouldPlayPostGateVideos,
  type PortraitBandLayout,
} from '../utils/scrollScrubber';
import {
  ArrowScrollAffordanceIcon,
  ChakraWheelIcon,
  SacredMandalaBackdrop,
} from './AncientIcons';

interface ScrollVideoHeroProps {
  onGateProgressChange?: (gateOpened: boolean) => void;
}

const TOTAL_FRAMES = VIDEO_SEQUENCE_CONFIG.totalFrames;
const CONCURRENT_PRELOADERS = 10;
const GATE_TITLE_PRIMARY = ['S', 'a', 't', 'y', 'u', 'g', 'a'] as const;
const GATE_TITLE_SERIES = ['Y', 'u', 'g', ' ', 'I'] as const;
const TOTAL_TITLE_CHARS = GATE_TITLE_PRIMARY.length + GATE_TITLE_SERIES.length + 1;
const LANDING_PORTRAIT_ALIGN_X = computePortraitAlignX(0);

export function ScrollVideoHero({
  onGateProgressChange,
}: ScrollVideoHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const landingVideoRef = useRef<HTMLVideoElement | null>(null);
  const postGateVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const onGateProgressRef = useRef(onGateProgressChange);
  onGateProgressRef.current = onGateProgressChange;

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const loadedMaskRef = useRef<Uint8Array>(new Uint8Array(TOTAL_FRAMES));
  const targetRunwayRef = useRef(0);
  const renderedRunwayRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const drawnAlignXRef = useRef(-1);
  const isPortraitRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const landingDismissedRef = useRef(false);
  const lastGateOpenedRef = useRef(false);

  const [displayRunway, setDisplayRunway] = useState(0);
  const [displayFrame, setDisplayFrame] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [landingDismissed, setLandingDismissed] = useState(false);
  const [landingUnmounted, setLandingUnmounted] = useState(false);
  const [portraitLayout, setPortraitLayout] = useState<PortraitBandLayout | null>(
    null,
  );
  const [activePostGateIndex, setActivePostGateIndex] = useState(0);
  const [heroScrolledPastViewport, setHeroScrolledPastViewport] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(false);

  const drawFrameToCanvas = useCallback(
    (frameIndex: number, sequenceProgress: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const resolvedIndex = findNearestLoadedFrame(frameIndex, loadedMaskRef.current);
      if (resolvedIndex < 0) return;

      const isPortrait = isPortraitRef.current;
      const alignX = isPortrait ? computePortraitAlignX(sequenceProgress) : 0.5;

      if (
        !force &&
        resolvedIndex === drawnFrameRef.current &&
        Math.abs(alignX - drawnAlignXRef.current) < 0.0015
      ) {
        return;
      }

      const image = framesRef.current[resolvedIndex];
      if (!image || !image.complete || image.naturalWidth === 0) return;

      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;
      if (cssWidth === 0 || cssHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const backingWidth = Math.round(cssWidth * dpr);
      const backingHeight = Math.round(cssHeight * dpr);

      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.fillStyle = '#0D0906';
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      const coverRect = computeCanvasDrawRect(
        cssWidth,
        cssHeight,
        image.naturalWidth,
        image.naturalHeight,
        'cover',
        alignX,
        0.5,
      );
      ctx.drawImage(image, coverRect.dx, coverRect.dy, coverRect.dw, coverRect.dh);
      ctx.restore();

      // Paint lightweight low-res full-bleed ambient canvas on portrait screens
      // so the dawn sky and golden gate glow seamlessly fill top & bottom margins.
      const ambientCanvas = ambientCanvasRef.current;
      if (isPortrait && ambientCanvas) {
        const ambW = 72;
        const ambH = 144;
        if (ambientCanvas.width !== ambW || ambientCanvas.height !== ambH) {
          ambientCanvas.width = ambW;
          ambientCanvas.height = ambH;
        }
        const ambCtx = ambientCanvas.getContext('2d', { alpha: false });
        if (ambCtx) {
          ambCtx.imageSmoothingEnabled = true;
          ambCtx.imageSmoothingQuality = 'medium';
          const ambRect = computeCanvasDrawRect(
            ambW,
            ambH,
            image.naturalWidth,
            image.naturalHeight,
            'cover',
            alignX,
            0.5,
          );
          ambCtx.drawImage(image, ambRect.dx, ambRect.dy, ambRect.dw, ambRect.dh);
        }
      }

      drawnFrameRef.current = resolvedIndex;
      drawnAlignXRef.current = alignX;
    },
    [],
  );

  const startRenderLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = (timestamp: number) => {
      const prev = lastTimestampRef.current ?? timestamp;
      const dt = (timestamp - prev) / 1000;
      lastTimestampRef.current = timestamp;

      let nextRunway: number;
      let settled: boolean;

      if (reducedMotionRef.current) {
        nextRunway = targetRunwayRef.current;
        settled = true;
      } else {
        const smoothingLambda = isPortraitRef.current ? 18 : 14;
        const result = dampProgress(
          renderedRunwayRef.current,
          targetRunwayRef.current,
          dt,
          smoothingLambda,
          0.0004,
        );
        nextRunway = result.value;
        settled = result.settled;
      }

      renderedRunwayRef.current = nextRunway;

      const sequenceProgress = mapRunwayToSequenceProgress(
        nextRunway,
        LANDING_CLIP_CONFIG.sequenceStartProgress,
        LANDING_CLIP_CONFIG.sequenceEndProgress,
      );
      const nextFrame = progressToFrameIndex(sequenceProgress, TOTAL_FRAMES);
      drawFrameToCanvas(nextFrame, sequenceProgress);

      const section = sectionRef.current;
      const crossedIntoSanctum = section
        ? section.getBoundingClientRect().bottom <= window.innerHeight + 40
        : nextRunway >= 0.99;
      if (crossedIntoSanctum !== lastGateOpenedRef.current) {
        lastGateOpenedRef.current = crossedIntoSanctum;
        onGateProgressRef.current?.(crossedIntoSanctum);
      }

      setDisplayRunway((prevRunway) =>
        Math.abs(prevRunway - nextRunway) > 0.001 || settled ? nextRunway : prevRunway,
      );
      setDisplayFrame((prevFrame) => (prevFrame !== nextFrame ? nextFrame : prevFrame));

      if (settled) {
        rafIdRef.current = null;
        lastTimestampRef.current = null;
      } else {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [drawFrameToCanvas]);

  // Autoplay landing clip on initial arrival at top of page
  useEffect(() => {
    if (
      shouldDismissLandingClip(
        window.scrollY,
        false,
        LANDING_CLIP_CONFIG.dismissThresholdPx,
      )
    ) {
      landingDismissedRef.current = true;
      setLandingDismissed(true);
      setLandingUnmounted(true);
      return;
    }

    const video = landingVideoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      void video.play().catch(() => {
        // Poster remains visible until scroll if browser blocks autoplay
      });
    }
  }, []);

  // Pause & unmount landing clip cleanly after cross-dissolve finishes
  useEffect(() => {
    if (!landingDismissed || landingUnmounted) return;

    const delay = reducedMotionRef.current
      ? 0
      : LANDING_CLIP_CONFIG.transitionDurationMs + 60;
    const timer = window.setTimeout(() => {
      const video = landingVideoRef.current;
      if (video) {
        video.pause();
      }
      setLandingUnmounted(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [landingDismissed, landingUnmounted]);

  // Ensure canvas repaints after portraitLayout toggles so band dimensions match immediately
  useEffect(() => {
    const seq = mapRunwayToSequenceProgress(
      renderedRunwayRef.current,
      LANDING_CLIP_CONFIG.sequenceStartProgress,
      LANDING_CLIP_CONFIG.sequenceEndProgress,
    );
    const frameIdx = progressToFrameIndex(seq, TOTAL_FRAMES);
    const id = requestAnimationFrame(() => {
      drawFrameToCanvas(frameIdx, seq, true);
    });
    return () => cancelAnimationFrame(id);
  }, [portraitLayout, drawFrameToCanvas]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const syncFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      if (
        !landingDismissedRef.current &&
        shouldDismissLandingClip(
          window.scrollY,
          landingDismissedRef.current,
          LANDING_CLIP_CONFIG.dismissThresholdPx,
        )
      ) {
        landingDismissedRef.current = true;
        setLandingDismissed(true);
      }

      const rect = section.getBoundingClientRect();
      const isPastViewport = rect.bottom <= 0;
      setHeroScrolledPastViewport((prev) =>
        prev === isPastViewport ? prev : isPastViewport,
      );
      const runwayProgress = computeScrollProgress(
        rect.top,
        rect.height,
        window.innerHeight,
      );
      targetRunwayRef.current = runwayProgress;
      startRenderLoop();
    };

    const handleVisibilityChange = () => {
      setDocumentHidden(document.hidden);
    };

    syncFromScroll();
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const updateOrientation = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const nextPortrait = h > w * 1.05;
      isPortraitRef.current = nextPortrait;

      if (nextPortrait) {
        const nextBand = computePortraitBandLayout(w, h);
        setPortraitLayout((prev) =>
          prev && prev.top === nextBand.top && prev.height === nextBand.height
            ? prev
            : nextBand,
        );
      } else {
        setPortraitLayout((prev) => (prev === null ? prev : null));
      }
    };

    updateOrientation();

    const resizeObserver = new ResizeObserver(() => {
      updateOrientation();
      const seq = mapRunwayToSequenceProgress(
        renderedRunwayRef.current,
        LANDING_CLIP_CONFIG.sequenceStartProgress,
        LANDING_CLIP_CONFIG.sequenceEndProgress,
      );
      drawFrameToCanvas(progressToFrameIndex(seq, TOTAL_FRAMES), seq, true);
      syncFromScroll();
    });

    if (stageRef.current) {
      resizeObserver.observe(stageRef.current);
    }

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', syncFromScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [drawFrameToCanvas, startRenderLoop]);

  useEffect(() => {
    let cancelled = false;
    const queue = buildPriorityLoadOrder(TOTAL_FRAMES, 12);
    let cursor = 0;
    let completed = 0;

    const loadSingleFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = VIDEO_SEQUENCE_CONFIG.getFrameUrl(index);

        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          framesRef.current[index] = img;
          loadedMaskRef.current[index] = 1;
          completed += 1;

          if (completed === 1 || completed % 8 === 0 || completed === TOTAL_FRAMES) {
            setLoadedCount(completed);
          }

          const seq = mapRunwayToSequenceProgress(
            renderedRunwayRef.current,
            LANDING_CLIP_CONFIG.sequenceStartProgress,
            LANDING_CLIP_CONFIG.sequenceEndProgress,
          );
          const currentTargetFrame = progressToFrameIndex(seq, TOTAL_FRAMES);
          if (
            index === 0 ||
            drawnFrameRef.current === -1 ||
            Math.abs(index - currentTargetFrame) <
              Math.abs(drawnFrameRef.current - currentTargetFrame)
          ) {
            drawFrameToCanvas(currentTargetFrame, seq, true);
          }
          resolve();
        };

        img.onerror = () => {
          resolve();
        };
      });

    const runWorker = async () => {
      while (!cancelled && cursor < queue.length) {
        const nextIndex = queue[cursor];
        cursor += 1;
        await loadSingleFrame(nextIndex);
      }
    };

    loadSingleFrame(queue[0]).then(() => {
      cursor = 1;
      for (let w = 0; w < CONCURRENT_PRELOADERS; w += 1) {
        void runWorker();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [drawFrameToCanvas]);

  const handleStartScrollNudge = () => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: section.offsetTop + Math.round(scrollable * 0.2),
      behavior: 'smooth',
    });
  };

  const isPortraitViewport = portraitLayout !== null;
  const scrollHintOpacity = computeScrollAffordanceOpacity(displayRunway, 0.065);
  const gateReveal = computeGateRevealProgress(
    displayRunway,
    LANDING_CLIP_CONFIG.gateRevealStart,
    LANDING_CLIP_CONFIG.gateRevealFull,
  );
  const postGateVideoOpacity = computePostGateVideoOpacity(gateReveal);
  const isPostGateActive = shouldPlayPostGateVideos(
    postGateVideoOpacity,
    heroScrolledPastViewport,
    documentHidden,
  );
  const arrowJourneyRatio = mapRunwayToSequenceProgress(
    displayRunway,
    LANDING_CLIP_CONFIG.sequenceStartProgress,
    LANDING_CLIP_CONFIG.sequenceEndProgress,
  );
  const showRevealContent = gateReveal > 0.55;
  const subTitleOpacity = clamp01((gateReveal - 0.36) / 0.48);
  const ctaOpacity = clamp01((gateReveal - 0.58) / 0.42);
  const letterTrackingEm = isPortraitViewport
    ? 0.05 * (1 - gateReveal)
    : 0.08 * (1 - gateReveal);

  // Play the active post-gate video in an endless sequential loop once revealed,
  // and cleanly pause/reset off-screen or pre-gate videos.
  useEffect(() => {
    const timers: number[] = [];

    if (!isPostGateActive && postGateVideoOpacity <= 0.001 && activePostGateIndex !== 0) {
      setActivePostGateIndex(0);
    }

    POST_GATE_VIDEOS.forEach((_, idx) => {
      const video = postGateVideoRefs.current[idx];
      if (!video) return;
      video.defaultMuted = true;
      video.muted = true;

      if (isPostGateActive && idx === activePostGateIndex) {
        if (video.ended || (video.duration && video.currentTime >= video.duration - 0.05)) {
          video.currentTime = 0;
        }
        void video.play().catch(() => {
          // Will retry via onCanPlay once buffered
        });
      } else if (!isPostGateActive) {
        video.pause();
        if (postGateVideoOpacity <= 0.001 && video.currentTime !== 0) {
          video.currentTime = 0;
        }
      } else {
        // Outgoing clip during cross-fade: pause and rewind after fade completes
        const resetTimer = window.setTimeout(() => {
          video.pause();
          if (video.currentTime !== 0) {
            video.currentTime = 0;
          }
        }, 720);
        timers.push(resetTimer);
      }
    });

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [isPostGateActive, activePostGateIndex, postGateVideoOpacity]);

  return (
    <section
      id="gateway"
      ref={sectionRef}
      data-testid="scroll-hero-runway"
      aria-label="Satyuga | Yug I gateway sequence"
      className="relative h-[380svh] sm:h-[460svh] md:h-[620vh] w-full bg-[#0D0906]"
    >
      <div
        ref={stageRef}
        data-testid="scroll-video-stage"
        data-mode={landingDismissed ? 'scrub' : 'landing'}
        data-viewport={isPortraitViewport ? 'portrait' : 'landscape'}
        data-landing-active={landingDismissed ? 'false' : 'true'}
        data-frame={displayFrame + 1}
        data-total-frames={TOTAL_FRAMES}
        data-progress={displayRunway.toFixed(3)}
        data-gate-reveal={gateReveal.toFixed(3)}
        data-post-gate-opacity={postGateVideoOpacity.toFixed(3)}
        data-post-gate-active={isPostGateActive ? 'true' : 'false'}
        data-post-gate-index={activePostGateIndex}
        data-loaded-frames={loadedCount}
        className="sticky top-0 h-[100dvh] min-h-[100svh] w-full overflow-hidden bg-[#0D0906]"
      >
        {/* Portrait-only full-bleed ambient sunrise & sanctuary atmosphere */}
        {isPortraitViewport && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Immediate poster atmosphere before Frame 1 finishes decoding */}
            {!landingUnmounted && (
              <img
                src={LANDING_CLIP_CONFIG.poster}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.68] saturate-[1.18]"
                style={{
                  objectPosition: `${(LANDING_PORTRAIT_ALIGN_X * 100).toFixed(2)}% 50%`,
                }}
              />
            )}
            {/* Live frame-matched ambient canvas extension */}
            <canvas
              ref={ambientCanvasRef}
              className="absolute inset-0 h-full w-full scale-110 blur-2xl brightness-[0.66] saturate-[1.16]"
            />
            {/* Top & bottom temple-obsidian vignette for crest and scroll affordance legibility */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(13,9,6,0.78)_0%,rgba(13,9,6,0.28)_24%,rgba(13,9,6,0.16)_52%,rgba(13,9,6,0.52)_78%,rgba(13,9,6,0.92)_100%)]" />
          </div>
        )}

        {/* Portrait-only arrival ceremonial studio crest in the top golden sky band */}
        {isPortraitViewport && scrollHintOpacity > 0.01 && (
          <div
            data-testid="mobile-top-crest"
            style={{ opacity: scrollHintOpacity }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center px-6 pt-[max(1.35rem,env(safe-area-inset-top))] text-center"
          >
            <div className="flex items-center gap-3 text-[#E6A93C]">
              <span className="h-[1px] w-9 bg-gradient-to-r from-transparent to-[#E6A93C]/85" />
              <ChakraWheelIcon className="h-5 w-5 text-[#E6A93C] drop-shadow-[0_2px_10px_rgba(13,9,6,0.9)]" />
              <span className="h-[1px] w-9 bg-gradient-to-l from-transparent to-[#E6A93C]/85" />
            </div>
            <p className="mt-1 inline-flex items-center font-monument text-[1.45rem] font-normal leading-[1.4] tracking-normal text-[#F6E9CE] py-1 drop-shadow-[0_2px_10px_rgba(13,9,6,0.95)]">
              <span>Satyuga</span>
              <span aria-hidden="true" className="mx-2.5 h-5 w-[1.5px] bg-gradient-to-b from-transparent via-[#E6A93C] to-transparent" />
              <span className="sr-only"> | </span>
              <span>Yug I</span>
            </p>
            <p className="mt-1 font-display text-[10px] tracking-[0.24em] text-[#D9C49F]/90 uppercase drop-shadow-[0_2px_8px_rgba(13,9,6,0.95)]">
              Original-IP Game Studio
            </p>
          </div>
        )}

        {/* Foreground cinema stage: full-bleed on desktop, pan-and-scan feathered band on portrait mobile */}
        <div
          data-testid="cinema-viewport"
          style={
            portraitLayout
              ? { top: `${portraitLayout.top}px`, height: `${portraitLayout.height}px` }
              : undefined
          }
          className={
            portraitLayout
              ? 'kalp-portrait-feather absolute inset-x-0 z-10 overflow-hidden'
              : 'absolute inset-0 z-10 h-full w-full overflow-hidden'
          }
        >
          {/* Scroll-scrubbed 240-frame fortress-gate canvas */}
          <canvas
            ref={canvasRef}
            aria-label="Ancient archer opening the fortress gates"
            role="img"
            className="block h-full w-full"
          />

          {/* Autoplaying dawn-to-sunrise landing clip (pixel-locked to Frame 1 alignment) */}
          {!landingUnmounted && (
            <video
              ref={landingVideoRef}
              data-testid="landing-clip"
              src={LANDING_CLIP_CONFIG.src}
              poster={LANDING_CLIP_CONFIG.poster}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-label="Dawn sunrise landing animation"
              style={
                portraitLayout
                  ? {
                      objectPosition: `${(LANDING_PORTRAIT_ALIGN_X * 100).toFixed(2)}% 50%`,
                    }
                  : undefined
              }
              className={`pointer-events-none absolute inset-0 h-full w-full bg-[#0D0906] object-cover transition-opacity duration-[240ms] ease-out motion-reduce:transition-none ${
                landingDismissed ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}
        </div>

        {/* Post-gate continuous looping game showcase videos (blooms in once the fortress gate opens) */}
        <div
          data-testid="post-gate-video-layer"
          aria-hidden={postGateVideoOpacity <= 0.01}
          style={{ opacity: postGateVideoOpacity }}
          className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
        >
          {POST_GATE_VIDEOS.map((clip, idx) => {
            const isCurrent = idx === activePostGateIndex;
            return (
              <video
                key={clip.id}
                ref={(el) => {
                  postGateVideoRefs.current[idx] = el;
                }}
                data-testid={`post-gate-video-${idx}`}
                data-video-id={clip.id}
                data-active={isCurrent ? 'true' : 'false'}
                src={clip.src}
                poster={clip.poster}
                muted
                playsInline
                preload="auto"
                aria-label={clip.ariaLabel}
                style={{ objectPosition: clip.objectPosition }}
                onCanPlay={(e) => {
                  if (isPostGateActive && isCurrent && e.currentTarget.paused) {
                    e.currentTarget.defaultMuted = true;
                    e.currentTarget.muted = true;
                    void e.currentTarget.play().catch(() => {});
                  }
                }}
                onEnded={() => {
                  if (idx === activePostGateIndex) {
                    setActivePostGateIndex((prev) =>
                      getNextLoopVideoIndex(prev, POST_GATE_VIDEOS.length),
                    );
                  }
                }}
                className={`pointer-events-none absolute inset-0 h-full w-full origin-[36%_4%] scale-[1.34] object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  isCurrent ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              />
            );
          })}
        </div>

        {/* Opening Scroll Affordance — unmistakable ancient scroll cue on arrival */}
        {scrollHintOpacity > 0.01 && (
          <div
            data-testid="scroll-affordance"
            style={{ opacity: scrollHintOpacity }}
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-6 text-center ${
              isPortraitViewport
                ? 'pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-12 bg-gradient-to-t from-[#0D0906]/95 via-[#0D0906]/65 to-transparent'
                : 'pb-8 pt-20 bg-gradient-to-t from-[#0D0906]/92 via-[#0D0906]/58 to-transparent'
            }`}
          >
            <button
              type="button"
              onClick={handleStartScrollNudge}
              className="pointer-events-auto group flex flex-col items-center gap-2 focus-visible:outline-[#E6A93C] cursor-pointer"
            >
              <span className="flex items-center gap-3 text-[#E6A93C]">
                <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#E6A93C]/85" />
                <ChakraWheelIcon className="h-5 w-5 text-[#E6A93C]" />
                <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#E6A93C]/85" />
              </span>

              <span className="font-display text-sm sm:text-base font-semibold tracking-[0.2em] sm:tracking-[0.22em] text-[#F6E9CE] drop-shadow-[0_2px_10px_rgba(13,9,6,0.95)] group-hover:text-[#F7C664] transition-colors">
                {isPortraitViewport
                  ? 'Swipe Up to Unseal the Gate'
                  : 'Scroll to Unseal the Gate'}
              </span>

              <span className="text-xs sm:text-sm italic text-[#D9C49F] drop-shadow-[0_2px_8px_rgba(13,9,6,0.95)]">
                Draw the arrow and reveal what lies beyond
              </span>

              <ArrowScrollAffordanceIcon className="mt-1 h-10 w-6 sm:h-11 text-[#E6A93C] animate-arrow-cue" />
            </button>
          </div>
        )}

        {/* Monumental Dynamic Studio Name Reveal Emerging From the Opened Gate */}
        {gateReveal > 0.01 && (
          <div
            data-testid="gate-title-reveal"
            aria-hidden={!showRevealContent}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center"
          >
            {/* Measured sanctuary vignette framing the opened golden doorway for legible lettering over bright video */}
            <div
              aria-hidden="true"
              style={{ opacity: gateReveal }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,10,4,0.34)_0%,rgba(13,9,6,0.54)_55%,rgba(13,9,6,0.82)_100%)]"
            />

            {/* Golden portal halo blooming out of the open fortress doors */}
            <div
              aria-hidden="true"
              style={{
                opacity: gateReveal * 0.78,
                transform: `scale(${(0.55 + gateReveal * 0.48).toFixed(3)})`,
              }}
              className="pointer-events-none absolute flex items-center justify-center"
            >
              <div className="h-[320px] w-[320px] sm:h-[520px] sm:w-[520px] rounded-full bg-[radial-gradient(circle,rgba(247,198,100,0.34)_0%,rgba(214,147,41,0.12)_45%,transparent_72%)]" />
              <SacredMandalaBackdrop className="absolute h-[320px] w-[320px] sm:h-[520px] sm:w-[520px] text-[#E6A93C] animate-chakra-slow" />
            </div>

            {/* Foreground Sculpted Monumental Title */}
            <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
              {/* Studio Emblem Crest */}
              <div
                style={{
                  opacity: clamp01(gateReveal * 1.25),
                  transform: `translate3d(0, ${((1 - gateReveal) * 28).toFixed(1)}px, 0) scale(${(0.76 + gateReveal * 0.24).toFixed(3)})`,
                }}
                className="flex items-center gap-4 text-[#E6A93C]"
              >
                <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#E6A93C]" />
                <ChakraWheelIcon className="h-9 w-9 sm:h-12 sm:w-12 drop-shadow-[0_4px_16px_rgba(13,9,6,0.9)]" />
                <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#E6A93C]" />
              </div>

              {/* Dynamic Per-Letter Sculpted Emergence of Satyuga | Yug I */}
              <h1
                aria-label="Satyuga | Yug I"
                className="mt-3 -mb-2 flex flex-col items-center justify-center sm:mt-4 sm:flex-row sm:items-center sm:gap-x-6 overflow-visible"
              >
                <span
                  aria-hidden="true"
                  style={{
                    letterSpacing: `${letterTrackingEm.toFixed(3)}em`,
                    paddingLeft: `${letterTrackingEm.toFixed(3)}em`,
                  }}
                  className="inline-flex items-baseline justify-center font-monument text-[clamp(2.6rem,6.4vw,5.4rem)] font-normal leading-[1.35] whitespace-nowrap overflow-visible"
                >
                  {GATE_TITLE_PRIMARY.map((letter, idx) => {
                    const startOffset = idx * (0.28 / Math.max(1, TOTAL_TITLE_CHARS - 1));
                    const letterProgress = clamp01(
                      (gateReveal - startOffset) / 0.62,
                    );
                    const yOffset = (1 - letterProgress) * 34;
                    const scale = 0.82 + letterProgress * 0.18;
                    return (
                      <span
                        key={`p-${letter}-${idx}`}
                        style={{
                          opacity: letterProgress,
                          transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                        }}
                        className="kalp-gold-text inline-block pt-[0.14em] pb-[0.38em] -mt-[0.14em] -mb-[0.38em] leading-[1.35] will-change-transform"
                      >
                        {letter}
                      </span>
                    );
                  })}
                </span>

                <span
                  aria-hidden="true"
                  style={{
                    opacity: clamp01(
                      (gateReveal -
                        GATE_TITLE_PRIMARY.length *
                          (0.28 / Math.max(1, TOTAL_TITLE_CHARS - 1))) /
                        0.62,
                    ),
                    transform: `scaleY(${(0.4 + gateReveal * 0.6).toFixed(3)})`,
                  }}
                  className="hidden sm:inline-block h-[clamp(2.2rem,4.8vw,4.1rem)] w-[2.5px] bg-gradient-to-b from-transparent via-[#F5CC74] to-transparent shrink-0 drop-shadow-[0_0_12px_rgba(230,169,60,0.5)]"
                />

                <span
                  aria-hidden="true"
                  style={{
                    letterSpacing: `${letterTrackingEm.toFixed(3)}em`,
                    paddingLeft: `${letterTrackingEm.toFixed(3)}em`,
                  }}
                  className="mt-1 sm:mt-0 inline-flex items-baseline justify-center font-monument text-[clamp(2.35rem,6.4vw,5.4rem)] font-normal leading-[1.35] whitespace-nowrap overflow-visible"
                >
                  {GATE_TITLE_SERIES.map((letter, idx) => {
                    const globalIdx = GATE_TITLE_PRIMARY.length + 1 + idx;
                    const startOffset =
                      globalIdx * (0.28 / Math.max(1, TOTAL_TITLE_CHARS - 1));
                    const letterProgress = clamp01(
                      (gateReveal - startOffset) / 0.62,
                    );
                    const yOffset = (1 - letterProgress) * 34;
                    const scale = 0.82 + letterProgress * 0.18;
                    if (letter === ' ') {
                      return (
                        <span
                          key={`s-space-${idx}`}
                          className="inline-block w-[0.34em]"
                        >
                          &nbsp;
                        </span>
                      );
                    }
                    return (
                      <span
                        key={`s-${letter}-${idx}`}
                        style={{
                          opacity: letterProgress,
                          transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                        }}
                        className="kalp-gold-text inline-block pt-[0.14em] pb-[0.38em] -mt-[0.14em] -mb-[0.38em] leading-[1.35] will-change-transform"
                      >
                        {letter}
                      </span>
                    );
                  })}
                </span>
              </h1>

              {/* Ceremonial Inscription Subtitle */}
              <p
                style={{
                  opacity: subTitleOpacity,
                  transform: `translate3d(0, ${((1 - subTitleOpacity) * 14).toFixed(1)}px, 0)`,
                }}
                className="mt-4 sm:mt-5 max-w-[320px] sm:max-w-xl font-serif text-base sm:text-xl leading-relaxed text-[#E9D7B7] drop-shadow-[0_2px_12px_rgba(13,9,6,0.95)] text-balance"
              >
                Experience Bharat&apos;s history through gaming
              </p>

              {/* Subtle Scroll Continuation Cue */}
              <div
                style={{
                  opacity: ctaOpacity,
                  transform: `translate3d(0, ${((1 - ctaOpacity) * 14).toFixed(1)}px, 0)`,
                }}
                className="mt-7 sm:mt-8 flex flex-col items-center"
              >
                <span className="font-display text-xs tracking-[0.22em] text-[#D9C49F]">
                  Continue scrolling below
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quiet Gilded Bronze Arrow Progress Thread while scrubbing toward the gate */}
        {displayRunway > 0.02 && displayRunway < 0.96 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-[#F6E9CE]/10"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[#A6341B] via-[#E6A93C] to-[#FFF2C6]"
              style={{
                transform: `scaleX(${arrowJourneyRatio.toFixed(4)})`,
                width: '100%',
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
