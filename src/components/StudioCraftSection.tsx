import { useEffect, useRef, useState } from 'react';
import {
  STUDIO_CRAFT_PILLARS,
  STUDIO_HERO_ASSETS,
  STUDIO_PIPELINE_STEPS,
} from '../data/studioData';
import {
  clampUnit,
  computeStackedDeckCardState,
} from '../utils/craftScroll';
import { SectionShareLink } from './SectionShareLink';

export function StudioCraftSection() {
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const [deckProgress, setDeckProgress] = useState(0);
  const [activeFlowIndex, setActiveFlowIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const deckRunwayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (mq?.matches) {
      setReducedMotion(true);
      setDeckProgress(0);
      return;
    }

    let rafId = 0;
    const updateDeck = () => {
      rafId = 0;
      const runway = deckRunwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = clampUnit(-rect.top / scrollable);
      setDeckProgress(progress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateDeck);
      }
    };

    updateDeck();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const totalCards = STUDIO_CRAFT_PILLARS.length;

  return (
    <section
      id="how-we-build"
      aria-labelledby="studio-craft-heading"
      className="scroll-mt-16 overflow-x-clip bg-[#EAE8E0] py-24 sm:py-32 lg:py-36 font-[family-name:var(--font-studio)] text-[#141413]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Bold, unmistakable section header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[14px] font-semibold tracking-[0.02em] text-[#D93829]">
                Craft and process
              </p>
              <SectionShareLink
                route="home"
                sectionId="how-we-build"
                label="Craft & Process"
              />
            </div>
            <h2
              id="studio-craft-heading"
              className="mt-3 font-[family-name:var(--font-studio-display)] text-[clamp(2.2rem,4.3vw,3.75rem)] font-normal leading-[1.52] tracking-[0.02em] text-[#141413] text-balance"
            >
              Original art styles and mechanics earned through research
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-[16px] leading-[1.68] text-[#353430]">
              We build every game from first principles—studying real materials,
              historical references, and physical behavior, then pressure-testing
              every level through repeated blind playthroughs until it feels honest
              and fun in your hands.
            </p>
          </div>
        </div>

        {/* Two editorial documentary photographs */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mt-20 lg:gap-10">
          <figure>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#DFDDD4]">
              {brokenIds.materials ? (
                <div className="flex h-full items-center justify-center p-8 text-[14px] text-[#353430]">
                  Material &amp; pigment research
                </div>
              ) : (
                <img
                  src={STUDIO_HERO_ASSETS.materialsImage}
                  alt={STUDIO_HERO_ASSETS.materialsAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, materials: true }))
                  }
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#141413]/14 pt-3">
              <span className="text-[15px] font-semibold text-[#141413]">
                Visual research before final assets
              </span>
              <span className="text-[13px] font-medium text-[#5C5B55] whitespace-nowrap">
                Art direction
              </span>
            </figcaption>
          </figure>

          <figure>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#DFDDD4]">
              {brokenIds.playtest ? (
                <div className="flex h-full items-center justify-center p-8 text-[14px] text-[#353430]">
                  Controller &amp; level pacing studies
                </div>
              ) : (
                <img
                  src={STUDIO_HERO_ASSETS.playtestImage}
                  alt={STUDIO_HERO_ASSETS.playtestAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, playtest: true }))
                  }
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#141413]/14 pt-3">
              <span className="text-[15px] font-semibold text-[#141413]">
                Every system validated by blind playthroughs
              </span>
              <span className="text-[13px] font-medium text-[#5C5B55] whitespace-nowrap">
                Mechanics
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Selected div 3: Physical Stacked Card Deck revealed sequentially through scroll */}
        <div className="mt-24 lg:mt-32">
          {/* Desktop / Tablet Sticky Scroll-Stack Runway */}
          <div
            ref={deckRunwayRef}
            className={`hidden md:block ${reducedMotion ? '' : 'min-h-[215vh]'}`}
          >
            <div
              className={`${
                reducedMotion
                  ? 'py-8'
                  : 'sticky top-16 flex min-h-[calc(100vh-4rem)] flex-col justify-center py-8'
              }`}
            >
              <div className="flex justify-center">
                {/* Physical stacked card deck */}
                <div className="relative z-10 isolate w-full max-w-[680px]">
                  <div className="relative mx-auto w-full overflow-hidden px-6 pt-16 pb-12 lg:px-8">
                    <div className="relative h-[510px] w-full lg:h-[530px]">
                      {STUDIO_CRAFT_PILLARS.map((pillar, idx) => {
                        const state = reducedMotion
                          ? computeStackedDeckCardState(0, idx, totalCards)
                          : computeStackedDeckCardState(
                              deckProgress,
                              idx,
                              totalCards,
                            );
                        const isTuckedBehind =
                          !state.isFront && state.translateY < -4;

                        return (
                          <article
                            key={pillar.index}
                            aria-hidden={state.opacity <= 0.05}
                            style={{
                              transform: `translate3d(${state.translateXPercent}%, ${state.translateY}px, 0) rotate(${state.rotateDeg}deg) scale(${state.scale})`,
                              opacity: state.opacity,
                              zIndex: state.zIndex,
                              pointerEvents: state.opacity <= 0.1 ? 'none' : 'auto',
                            }}
                            className={`absolute inset-0 flex flex-col justify-between rounded-[28px] border p-8 transition-colors duration-300 will-change-transform lg:p-9 ${
                              isTuckedBehind
                                ? 'border-[#141413]/14 bg-[#E5E2D7] shadow-[0_18px_36px_-24px_rgba(20,20,19,0.22)]'
                                : 'border-[#141413]/18 bg-[#F5F4EF] shadow-[0_30px_56px_-28px_rgba(20,20,19,0.3)]'
                            }`}
                          >
                          <div>
                            <div className="flex items-center justify-between border-b border-[#141413]/12 pb-4">
                              <span className="font-[family-name:var(--font-mono)] text-[14px] font-semibold text-[#D93829] tabular-nums">
                                {pillar.index}
                              </span>
                              <span className="text-[14px] font-semibold text-[#353430]">
                                {pillar.label}
                              </span>
                            </div>

                            <h4 className="mt-7 font-[family-name:var(--font-studio-display)] text-[22px] font-normal leading-[1.52] tracking-[0.02em] text-[#141413] lg:text-[25px]">
                              {pillar.title}
                            </h4>

                            <p className="mt-5 text-[15px] leading-[1.68] text-[#353430] lg:text-[16px]">
                              {pillar.description}
                            </p>
                          </div>

                          <ul className="mt-6 space-y-3 border-t border-[#141413]/12 pt-5 text-[14px] font-medium leading-snug text-[#141413]">
                            {pillar.principles.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D93829]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile sticky stacked card sequence */}
          <div className="md:hidden">
            <p className="text-[14px] font-semibold tracking-[0.02em] text-[#D93829]">
              How we think
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-studio-display)] text-[2rem] font-normal leading-[1.5] tracking-[0.02em] text-[#141413]">
              What drives every build
            </h3>

            <div className="mt-8 space-y-6 pb-4">
              {STUDIO_CRAFT_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.index}
                  style={{ top: `${80 + idx * 14}px` }}
                  className="sticky rounded-[24px] border border-[#141413]/15 bg-[#F5F4EF] p-6 shadow-[0_20px_40px_-24px_rgba(20,20,19,0.28)]"
                >
                  <div className="flex items-center justify-between border-b border-[#141413]/12 pb-3">
                    <span className="font-[family-name:var(--font-mono)] text-[13px] font-semibold text-[#D93829] tabular-nums">
                      {pillar.index}
                    </span>
                    <span className="text-[13px] font-semibold text-[#353430]">
                      {pillar.label}
                    </span>
                  </div>
                  <h4 className="mt-5 font-[family-name:var(--font-studio-display)] text-[20px] font-normal leading-[1.52] tracking-[0.02em] text-[#141413]">
                    {pillar.title}
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.64] text-[#353430]">
                    {pillar.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#141413]/12 pt-4 text-[14px] font-medium text-[#141413]">
                    {pillar.principles.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D93829]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical Expanding Hover-Accordion Production Flow */}
        <div
          id="production-flow"
          className="mt-24 scroll-mt-20 border-t border-[#141413]/15 pt-14 lg:mt-28 lg:pt-16"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[14px] font-semibold tracking-[0.02em] text-[#D93829]">
                  Production flow
                </p>
                <SectionShareLink
                  route="home"
                  sectionId="production-flow"
                  label="Production Flow"
                />
              </div>
              <h3 className="mt-2.5 font-[family-name:var(--font-studio-display)] text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.5] tracking-[0.02em] text-[#141413]">
                From spark to final build
              </h3>
            </div>
            <p className="max-w-sm text-[15px] font-medium text-[#353430]">
              Hover or select any card to expand a stage and see how we take an
              idea all the way into players&apos; hands.
            </p>
          </div>

          {/* Desktop: Side-by-side vertical cards expanding smoothly on hover */}
          <ol
            aria-label="Production flow stages"
            className="mt-10 hidden h-[500px] gap-3 lg:flex lg:h-[540px]"
          >
            {STUDIO_PIPELINE_STEPS.map((phase, idx) => {
              const isOpen = idx === activeFlowIndex;
              return (
                <li
                  key={phase.step}
                  className={`relative overflow-hidden rounded-[24px] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'flex-[3.8]' : 'flex-[1] min-w-[82px]'
                  }`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveFlowIndex(idx)}
                    onFocus={() => setActiveFlowIndex(idx)}
                    onClick={() => setActiveFlowIndex(idx)}
                    aria-expanded={isOpen}
                    className="group relative h-full w-full overflow-hidden bg-[#141413] text-left cursor-pointer"
                  >
                    {brokenIds[`flow-${phase.step}`] ? (
                      <div className="h-full w-full bg-[#24221F]" />
                    ) : (
                      <img
                        src={phase.image}
                        alt={phase.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({
                            ...prev,
                            [`flow-${phase.step}`]: true,
                          }))
                        }
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                          isOpen
                            ? 'scale-[1.03]'
                            : 'scale-[1.08] brightness-[0.65] group-hover:brightness-[0.8]'
                        }`}
                      />
                    )}

                    {/* Measured scrim for crisp WCAG AA readability */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isOpen
                          ? 'bg-gradient-to-t from-black/88 via-black/42 to-black/15'
                          : 'bg-gradient-to-t from-black/82 via-black/38 to-black/35'
                      }`}
                    />

                    {/* Collapsed vertical strip label */}
                    <div
                      aria-hidden={isOpen}
                      className={`absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
                        isOpen
                          ? 'pointer-events-none opacity-0'
                          : 'opacity-100 delay-150'
                      }`}
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[13px] font-semibold text-[#E8B229] tabular-nums">
                        {phase.step}
                      </span>
                      <span className="font-[family-name:var(--font-studio-display)] text-[17px] tracking-[0.04em] text-white whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                        {phase.name}
                      </span>
                    </div>

                    {/* Expanded full card content */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-8 transition-all duration-400 ${
                        isOpen
                          ? 'translate-y-0 opacity-100 delay-150'
                          : 'pointer-events-none translate-y-4 opacity-0'
                      }`}
                    >
                      <p className="font-[family-name:var(--font-mono)] text-[13px] font-semibold text-[#E8B229] tabular-nums">
                        Stage {phase.step} / 0{STUDIO_PIPELINE_STEPS.length}
                      </p>
                      <h4 className="mt-2 font-[family-name:var(--font-studio-display)] text-[clamp(1.6rem,2.4vw,2.2rem)] font-normal leading-[1.48] tracking-[0.02em] text-white whitespace-nowrap">
                        {phase.name}
                      </h4>
                      <p className="mt-2 text-[15px] font-semibold text-[#EAE8E0]">
                        {phase.detail}
                      </p>
                      <p className="mt-3 max-w-md text-[15px] leading-[1.62] text-[#D4D2CA]">
                        {phase.focus}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Mobile / Tablet Vertical Expanding Cards */}
          <ol
            aria-label="Production flow stages"
            className="mt-8 space-y-3 lg:hidden"
          >
            {STUDIO_PIPELINE_STEPS.map((phase, idx) => {
              const isOpen = idx === activeFlowIndex;
              return (
                <li
                  key={phase.step}
                  className="overflow-hidden rounded-[22px] bg-[#141413]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFlowIndex(idx)}
                    aria-expanded={isOpen}
                    className="relative block w-full overflow-hidden text-left cursor-pointer"
                  >
                    <div
                      className={`relative w-full transition-[height] duration-400 ease-out ${
                        isOpen ? 'h-[320px]' : 'h-[112px]'
                      }`}
                    >
                      <img
                        src={phase.image}
                        alt={phase.imageAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          isOpen ? 'brightness-[0.9]' : 'brightness-[0.5]'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/25"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold text-[#E8B229] tabular-nums">
                            {phase.step}
                          </span>
                          <span className="text-[12px] font-medium text-[#EAE8E0]">
                            {isOpen ? 'Open' : 'Tap to expand'}
                          </span>
                        </div>
                        <p className="mt-1 font-[family-name:var(--font-studio-display)] text-[19px] font-normal leading-[1.5] tracking-[0.02em] text-white">
                          {phase.name}
                        </p>
                        {isOpen && (
                          <div className="mt-2.5">
                            <p className="text-[14px] font-semibold text-[#EAE8E0]">
                              {phase.detail}
                            </p>
                            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#D4D2CA]">
                              {phase.focus}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
