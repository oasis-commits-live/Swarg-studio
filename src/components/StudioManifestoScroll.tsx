import { useEffect, useRef } from 'react';

const STATEMENT_WORDS = [
  'Every',
  'game',
  'begins',
  'in',
  'India',
  'before',
  'the',
  'first',
  'line',
  'of',
  'code.',
  'Crafted',
  'from',
  'our',
  'stories,',
  'deep',
  'research,',
  'and',
  'relentless',
  'playthroughs',
  '—',
  'made',
  'to',
  'be',
  'played',
  'across',
  'the',
  'globe.',
];

export function StudioManifestoScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
      return;
    }

    let rafId = 0;
    const updateOpacity = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25 - rect.height * 0.15;
      const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
      const total = STATEMENT_WORDS.length;

      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const threshold = idx / total;
        const windowSize = 1.6 / total;
        const wordProgress = Math.min(
          Math.max((progress - threshold) / windowSize, 0),
          1,
        );
        const opacity = 0.2 + wordProgress * 0.8;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOpacity);
      }
    };

    updateOpacity();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-label="Studio statement"
      className="scroll-mt-16 bg-[#F5F4EF] py-24 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-10">
        <p className="font-[family-name:var(--font-studio)] text-[clamp(1.75rem,3.8vw,3.15rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#141413] text-balance">
          {STATEMENT_WORDS.map((word, index) => (
            <span
              key={`${word}-${index}`}
              ref={(el) => {
                wordRefs.current[index] = el;
              }}
              style={{ opacity: index < 5 ? 1 : 0.2 }}
              className="inline-block mr-[0.26em] transition-opacity duration-150 will-change-[opacity]"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
