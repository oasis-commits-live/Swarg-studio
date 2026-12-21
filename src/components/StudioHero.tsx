import { useState } from 'react';

const HERO_BG_IMAGE =
  '/assets/aistudio/Celestial_Palace_Among_the_Clouds_d36d746c.png';
const HERO_BG_ALT =
  'A golden celestial palace rising above sunlit clouds with waterfalls, white elephants, a bridge leading to the palace gate, and classical figures on crimson, teal, and ochre brushwork';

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
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#140F0B] font-[family-name:var(--font-studio)] text-[#F7F4EC]"
    >
      {/* Full-bleed atmospheric painting background */}
      {!imageBroken && (
        <img
          src={HERO_BG_IMAGE}
          alt={HERO_BG_ALT}
          referrerPolicy="no-referrer"
          onError={() => setImageBroken(true)}
          className="absolute inset-0 h-full w-full object-cover object-[54%_42%] select-none"
        />
      )}

      {/* Measured top + bottom atmospheric scrims preserving the sunlit citadel center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/62 via-black/14 to-black/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#120D09]/94 via-[#120D09]/56 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(14,10,7,0.42)_100%)]"
      />

      {/* Grounded editorial hero masthead anchored cleanly along the lower viewport */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-32 pb-10 sm:px-10 sm:pb-12 lg:px-14 lg:pb-14">
        <div className="max-w-4xl">
          <h1 className="font-[family-name:var(--font-studio-display)] font-normal tracking-[0.02em] text-[#FFFBF2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            <span className="block text-[clamp(2.55rem,8vw,7.4rem)] leading-[1.12] text-balance">
              Swarg Studios
            </span>
          </h1>
          <p className="mt-4 max-w-2xl font-[family-name:var(--font-studio)] text-[17px] leading-[1.6] text-[#EFE9DC] sm:mt-6 sm:text-[20px] drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]">
            Making worlds from scratch — rooted in history, shaped by play.
          </p>
        </div>

        {/* Calm unboxed navigation cues pointing straight to the two products */}
        <div className="mt-8 flex flex-col gap-5 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
          <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[15px]">
            <button
              type="button"
              onClick={() => onNavigateSection('handle-with-care')}
              className="group inline-flex min-h-[42px] items-center gap-2.5 font-medium text-[#FFFBF2] hover:text-[#F4C456] transition-colors cursor-pointer"
            >
              <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold text-[#F4C456] tabular-nums">
                01
              </span>
              <span>Handle With Care</span>
            </button>
            <button
              type="button"
              onClick={onOpenSatyuga}
              className="group inline-flex min-h-[42px] items-center gap-2.5 font-medium text-[#FFFBF2] hover:text-[#F4C456] transition-colors cursor-pointer"
            >
              <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold text-[#F4C456] tabular-nums">
                02
              </span>
              <span>Satyuga</span>
              <span
                aria-hidden="true"
                className="text-[13px] text-[#E6DFCE] group-hover:text-[#F4C456] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </button>
          </div>

          <p className="text-[13px] font-medium tracking-[0.01em] text-[#DDD6C7]">
            Handle With Care soon on itch.io · Satyuga under development
          </p>
        </div>
      </div>
    </section>
  );
}
