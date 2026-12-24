import { useState } from 'react';
import indiaGlobeArtwork from '../assets/images/swarg_india_globe_footer_1797919670410.jpg';

interface StudioCorpFooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSatyuga: () => void;
  onOpenCms?: () => void;
  onOpenCookieSettings?: () => void;
}

export function StudioCorpFooter({
  onNavigateSection,
  onOpenSatyuga,
  onOpenCms,
  onOpenCookieSettings,
}: StudioCorpFooterProps) {
  const [globeBroken, setGlobeBroken] = useState(false);

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    onNavigateSection(sectionId);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="footer-global-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B0A07] pt-20 pb-10 font-[family-name:var(--font-studio)] text-[#F5F4EF] sm:pt-28 lg:pt-32"
    >
      {/* Subtle warm radial ambient glow behind the globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-6%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(217,140,41,0.10)_0%,rgba(217,56,41,0.03)_42%,transparent_72%)] lg:h-[720px] lg:w-[720px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Main India → Globe showcase */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[14px] font-semibold tracking-[0.02em] text-[#E8B24B]">
              From India <span aria-hidden="true">·</span> For the globe
            </p>

            <h2
              id="footer-global-heading"
              className="mt-4 font-[family-name:var(--font-studio-display)] text-[clamp(2.25rem,4.4vw,4rem)] font-normal leading-[1.5] tracking-[0.02em] text-[#FFFBF2] text-balance"
            >
              Made in India
              <span className="font-[family-name:var(--font-studio)] font-semibold text-[#E8B24B]">
                .
              </span>{' '}
              Played across the globe
              <span className="font-[family-name:var(--font-studio)] font-semibold text-[#E8B24B]">
                .
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-[16px] leading-[1.7] text-[#C8C3B8]">
              An independent game studio rooted in India — creating original
              worlds, thoughtful mechanics, and memorable experiences for
              players everywhere.
            </p>

            {/* Clean unboxed origin summary */}
            <div className="mt-10 border-t border-white/12 pt-7">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.02em] text-[#E8B24B]">
                  Origin
                </p>
                <p className="mt-1.5 text-[16px] font-medium text-[#FFFBF2]">
                  India
                </p>
                <p className="mt-1 text-[13px] text-[#9A958A]">
                  Independent game studio
                </p>
              </div>
            </div>
          </div>

          {/* Right focal visual: bespoke gilded globe centered on India */}
          <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
            <div className="relative w-full max-w-[460px] aspect-square overflow-hidden">
              {globeBroken ? (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#E8B24B]/30 bg-[#14100B] p-8 text-center">
                  <p className="font-[family-name:var(--font-studio-display)] text-2xl leading-[1.5] text-[#E8B24B]">
                    India → Globe
                  </p>
                  <p className="mt-2 text-[14px] text-[#A9A499]">
                    Original games crafted in India
                  </p>
                </div>
              ) : (
                <div className="h-full w-full mix-blend-lighten">
                  <img
                    src={indiaGlobeArtwork}
                    alt="Sculpted antique globe with brass meridians centered on a golden India, with luminous arcs reaching outward across continents"
                    referrerPolicy="no-referrer"
                    onError={() => setGlobeBroken(true)}
                    className="h-full w-full object-contain select-none [mask-image:radial-gradient(circle_closest-side_at_center,black_76%,transparent_98%)] [-webkit-mask-image:radial-gradient(circle_closest-side_at_center,black_76%,transparent_98%)]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean navigation & press band */}
        <div className="mt-16 grid gap-10 border-t border-white/12 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[14px] font-semibold text-[#FFFBF2]">
              Say hello
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-[1.6] text-[#A9A499]">
              Press inquiries, playtesting, and publishing conversations from
              anywhere in the world.
            </p>
            <a
              href="mailto:studioswarg@gmail.com"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 border-b border-white/30 pb-1 text-[15px] font-medium text-[#FFFBF2] hover:border-[#E8B24B] hover:text-[#E8B24B] transition-colors"
            >
              studioswarg@gmail.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:pl-16">
            <div>
              <p className="text-[14px] font-semibold text-[#FFFBF2]">Studio</p>
              <nav
                aria-label="Swarg Studios footer navigation"
                className="mt-4 flex flex-col gap-3 text-[15px] text-[#A9A499]"
              >
                <a
                  href="#products"
                  onClick={(e) => handleAnchor(e, 'products')}
                  className="hover:text-[#FFFBF2] transition-colors"
                >
                  Products
                </a>
                <a
                  href="#how-we-build"
                  onClick={(e) => handleAnchor(e, 'how-we-build')}
                  className="hover:text-[#FFFBF2] transition-colors"
                >
                  Craft &amp; research
                </a>
                <a
                  href="#top"
                  onClick={(e) => handleAnchor(e, 'top')}
                  className="hover:text-[#FFFBF2] transition-colors"
                >
                  Back to top
                </a>
                <a
                  href="#/cms"
                  onClick={(e) => {
                    if (onOpenCms) {
                      e.preventDefault();
                      onOpenCms();
                    }
                  }}
                  className="hover:text-[#E8B24B] transition-colors"
                >
                  Site links (CMS)
                </a>
              </nav>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[#FFFBF2]">Games</p>
              <div className="mt-4 flex flex-col items-start gap-3 text-[15px] text-[#A9A499]">
                <button
                  type="button"
                  onClick={() => onNavigateSection('handle-with-care')}
                  className="hover:text-[#FFFBF2] transition-colors cursor-pointer"
                >
                  Handle With Care
                </button>
                <button
                  type="button"
                  onClick={onOpenSatyuga}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFFBF2] hover:text-[#E8B24B] transition-colors cursor-pointer"
                >
                  <span>Satyuga</span>
                  <span aria-hidden="true" className="text-[13px]">
                    ↗
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental editorial wordmark */}
        <div className="mt-16 pb-3 sm:mt-20">
          <p
            aria-hidden="true"
            className="font-[family-name:var(--font-studio-display)] text-[clamp(1.65rem,7.2vw,7.4rem)] font-normal leading-[1.42] tracking-[0.02em] text-[#FFFBF2] select-none whitespace-nowrap"
          >
            Swarg Studios
            <span className="font-[family-name:var(--font-studio)] font-bold text-[#D93829]">
              .
            </span>
          </p>
          <p className="mt-3 text-[15px] font-medium tracking-[0.01em] text-[#C8C3B8] sm:text-[17px]">
            Made in India{' '}
            <span role="img" aria-label="India">
              🇮🇳
            </span>
          </p>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[13px] text-[#8F8B81] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Swarg Studios. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-[#A9A499] hover:text-[#E8B24B] transition-colors cursor-pointer"
              >
                Cookie settings
              </button>
            )}
            <p>Making games from India for the globe</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
