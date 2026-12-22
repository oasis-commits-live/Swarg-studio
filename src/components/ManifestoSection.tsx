import { useEffect, useRef, useState } from 'react';
import {
  MANIFESTO_MEANING_LABEL,
  MANIFESTO_MEANING_WORDS,
  MANIFESTO_WORDS,
} from '../data/agencyData';
import { clamp01, dampProgress } from '../utils/scrollScrubber';
import { computeWordRevealProgress } from '../utils/satyugaShowcase';
import { OrnateCornerFiligree, SacredMandalaBackdrop } from './AncientIcons';

const TOTAL_WORDS = MANIFESTO_WORDS.length + MANIFESTO_MEANING_WORDS.length;

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const targetRatioRef = useRef(0.25);
  const currentRatioRef = useRef(0.25);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const [revealRatio, setRevealRatio] = useState(0.25);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        currentRatioRef.current = 1;
        setRevealRatio(1);
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const step = (ts: number) => {
      const prevTs = lastTsRef.current ?? ts;
      const dt = (ts - prevTs) / 1000;
      lastTsRef.current = ts;

      const next = reducedMotionRef.current
        ? { value: 1, settled: true }
        : dampProgress(currentRatioRef.current, targetRatioRef.current, dt, 10, 0.001);

      currentRatioRef.current = next.value;
      setRevealRatio(next.value);

      if (next.settled) {
        rafRef.current = null;
        lastTsRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      if (reducedMotionRef.current) {
        targetRatioRef.current = 1;
        currentRatioRef.current = 1;
        setRevealRatio(1);
        return;
      }
      const rect = el.getBoundingClientRect();
      const startTop = window.innerHeight * 0.9;
      const endTop = window.innerHeight * 0.28;
      targetRatioRef.current = clamp01(
        (startTop - rect.top) / Math.max(1, startTop - endTop),
      );
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', updateFromScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const meaningProgress = clamp01((revealRatio - 0.32) / 0.45);
  const mandalaScale = 0.88 + revealRatio * 0.16;
  const mandalaRotateDeg = -18 + revealRatio * 42;
  const cornerOpacity = 0.18 + revealRatio * 0.48;

  return (
    <section
      id="satyuga-manifesto"
      ref={sectionRef}
      aria-label="About Satyuga"
      className="scroll-mt-16 relative overflow-hidden bg-[#090705] py-24 sm:py-36"
    >
      <div className="relative mx-auto max-w-[1160px] px-6 py-10 sm:px-14 sm:py-16">
        {/* Scroll-driven animatic mandala & carved corner filigrees */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div
            style={{
              opacity: 0.08 + revealRatio * 0.14,
              transform: `scale(${(0.85 + revealRatio * 0.2).toFixed(3)})`,
            }}
            className="h-[460px] w-[460px] sm:h-[680px] sm:w-[680px] rounded-full bg-[radial-gradient(circle,rgba(230,169,60,0.34)_0%,rgba(230,169,60,0.08)_44%,transparent_72%)]"
          />
          <SacredMandalaBackdrop
            style={{
              opacity: 0.06 + revealRatio * 0.14,
              transform: `rotate(${mandalaRotateDeg.toFixed(2)}deg) scale(${mandalaScale.toFixed(3)})`,
            }}
            className="absolute h-[360px] w-[360px] sm:h-[580px] sm:w-[580px] text-[#E6A93C] will-change-transform"
          />
        </div>

        {/* Architectural sanctuary corner brackets */}
        <OrnateCornerFiligree
          style={{ opacity: cornerOpacity }}
          className="pointer-events-none absolute top-0 left-3 sm:left-6 h-7 w-7 sm:h-9 sm:w-9 text-[#E6A93C] transition-opacity duration-300"
        />
        <OrnateCornerFiligree
          style={{ opacity: cornerOpacity }}
          className="pointer-events-none absolute top-0 right-3 sm:right-6 h-7 w-7 sm:h-9 sm:w-9 rotate-90 text-[#E6A93C] transition-opacity duration-300"
        />
        <OrnateCornerFiligree
          style={{ opacity: cornerOpacity }}
          className="pointer-events-none absolute bottom-0 left-3 sm:left-6 h-7 w-7 sm:h-9 sm:w-9 -rotate-90 text-[#E6A93C] transition-opacity duration-300"
        />
        <OrnateCornerFiligree
          style={{ opacity: cornerOpacity }}
          className="pointer-events-none absolute bottom-0 right-3 sm:right-6 h-7 w-7 sm:h-9 sm:w-9 rotate-180 text-[#E6A93C] transition-opacity duration-300"
        />

        <p className="relative z-10 text-balance">
          <span className="block font-serif text-[clamp(1.36rem,3.9vw,3.15rem)] font-semibold leading-[1.48] tracking-normal">
            {MANIFESTO_WORDS.map((word, idx) => {
              const wordP = computeWordRevealProgress(
                revealRatio,
                idx,
                TOTAL_WORDS,
                3,
              );
              const isWavePeak = wordP > 0.12 && wordP < 0.88;
              const yOffset = (1 - wordP) * 10;
              const scale = 0.96 + wordP * 0.04;
              const colorClass =
                wordP > 0.35
                  ? word.accent || isWavePeak
                    ? 'text-[#F7C664]'
                    : 'text-[#F6E9CE]'
                  : 'text-[#5A4936]';

              return (
                <span key={`shloka-${word.text}-${idx}`}>
                  <span
                    style={{
                      opacity: 0.28 + wordP * 0.72,
                      transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                    }}
                    className={`inline-block mr-[0.28em] will-change-transform transition-colors duration-200 motion-reduce:transform-none ${colorClass}`}
                  >
                    {word.text}
                  </span>
                  {word.text === '।' && <br />}
                </span>
              );
            })}
          </span>

          <span className="mt-8 sm:mt-10 flex items-center gap-4 font-serif text-sm sm:text-base font-semibold tracking-[0.14em] text-[#F7C664]">
            <span
              aria-hidden="true"
              style={{
                transform: `scaleX(${(0.2 + meaningProgress * 0.8).toFixed(3)})`,
                opacity: 0.3 + meaningProgress * 0.7,
              }}
              className="h-[1px] w-10 sm:w-16 origin-left bg-gradient-to-r from-[#E6A93C] to-transparent"
            />
            <span>{MANIFESTO_MEANING_LABEL}</span>
            <span
              aria-hidden="true"
              style={{
                transform: `scaleX(${meaningProgress.toFixed(3)})`,
                opacity: 0.2 + meaningProgress * 0.7,
              }}
              className="h-[1px] flex-1 max-w-[220px] origin-left bg-gradient-to-r from-[#E6A93C]/70 to-transparent"
            />
          </span>

          <span className="mt-4 sm:mt-5 block font-serif text-[clamp(1.38rem,3vw,2.25rem)] font-medium leading-[1.4] tracking-normal">
            {MANIFESTO_MEANING_WORDS.map((word, idx) => {
              const globalIdx = MANIFESTO_WORDS.length + idx;
              const wordP = computeWordRevealProgress(
                revealRatio,
                globalIdx,
                TOTAL_WORDS,
                3,
              );
              const isWavePeak = wordP > 0.12 && wordP < 0.88;
              const yOffset = (1 - wordP) * 12;
              const scale = 0.96 + wordP * 0.04;
              const colorClass =
                wordP > 0.35
                  ? word.accent || isWavePeak
                    ? 'text-[#F7C664]'
                    : 'text-[#E5D6BC]'
                  : 'text-[#5A4936]';

              return (
                <span
                  key={`meaning-${word.text}-${idx}`}
                  style={{
                    opacity: 0.24 + wordP * 0.76,
                    transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                  }}
                  className={`inline-block mr-[0.26em] will-change-transform transition-colors duration-200 motion-reduce:transform-none ${colorClass}`}
                >
                  {word.text}
                </span>
              );
            })}
          </span>
        </p>

        {/* Bottom gilded progress thread */}
        <div
          aria-hidden="true"
          className="mt-10 h-[1px] w-full bg-[#F6E9CE]/10 overflow-hidden"
        >
          <div
            style={{ transform: `scaleX(${revealRatio.toFixed(4)})` }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#A6341B] via-[#E6A93C] to-[#FFF2C6]"
          />
        </div>
      </div>
    </section>
  );
}

