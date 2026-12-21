import { useState } from 'react';
import { STUDIO_HERO_ASSETS } from '../data/studioData';

interface StudioHeroProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSatyuga: () => void;
}

export function StudioHero({
  onNavigateSection,
  onOpenSatyuga,
}: StudioHeroProps) {
  const [imageBroken, setImageBroken] = useState(false);

  return (
    <section
      id="top"
      aria-label="Swarg Studios introduction"
      className="relative bg-[#F5F4EF] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 font-[family-name:var(--font-studio)] text-[#141413]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Clear, unmistakable game-studio brand headline */}
        <h1 className="font-[family-name:var(--font-studio-display)] font-normal tracking-[0.015em] text-[#141413]">
          <span className="block text-[clamp(2.25rem,7.4vw,6.8rem)] leading-[1.18] text-balance">
            Swarg Studios
          </span>
        </h1>
        <p className="mt-5 max-w-xl font-[family-name:var(--font-studio)] text-[16px] leading-[1.6] text-[#5C5B55] sm:mt-7 sm:text-[18px]">
          Making worlds from scratch — rooted in history, shaped by play.
        </p>

        {/* Calm unboxed navigation cues pointing straight to the two products */}
        <div className="mt-8 flex flex-col gap-5 border-t border-[#141413]/10 pt-4 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px]">
            <button
              type="button"
              onClick={() => onNavigateSection('handle-with-care')}
              className="group inline-flex min-h-[40px] items-center gap-2 font-medium text-[#141413] hover:text-[#D93829] transition-colors cursor-pointer"
            >
              <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#76756E] tabular-nums">
                01
              </span>
              <span>Handle With Care</span>
            </button>
            <button
              type="button"
              onClick={onOpenSatyuga}
              className="group inline-flex min-h-[40px] items-center gap-2 font-medium text-[#141413] hover:text-[#D93829] transition-colors cursor-pointer"
            >
              <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#76756E] tabular-nums">
                02
              </span>
              <span>Satyuga</span>
              <span aria-hidden="true" className="text-[12px] text-[#76756E] group-hover:text-[#D93829]">
                ↗
              </span>
            </button>
          </div>
          <p className="text-[13px] text-[#76756E]">
            Handle With Care soon on itch.io · Satyuga under development
          </p>
        </div>

        {/* Full-width rounded frame sized to the artwork's native 16:9 ratio so nothing crops */}
        <div className="mt-8 overflow-hidden rounded-[22px] bg-[#140F0B] sm:mt-10 sm:rounded-[28px]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            {imageBroken ? (
              <div className="flex h-full w-full items-center justify-center p-10 text-center font-[family-name:var(--font-studio-display)] text-2xl text-[#F5F4EF]">
                Swarg Studios
              </div>
            ) : (
              <img
                src={STUDIO_HERO_ASSETS.atelierImage}
                alt={STUDIO_HERO_ASSETS.atelierAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageBroken(true)}
                className="h-full w-full object-contain object-center"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
