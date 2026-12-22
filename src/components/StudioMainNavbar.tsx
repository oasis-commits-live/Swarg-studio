import { useEffect, useState } from 'react';

interface StudioMainNavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSatyuga: () => void;
}

export function StudioMainNavbar({
  onNavigateSection,
  onOpenSatyuga,
}: StudioMainNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDarkSection, setActiveDarkSection] = useState<'hwc' | 'footer' | null>(null);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const heroEl = document.getElementById('top');
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        setOverHero(heroRect.bottom > 72);
      } else {
        setOverHero(false);
      }
      const darkHwc = document.getElementById('handle-with-care');
      const darkFooter = document.getElementById('contact');
      const isOverHwc = darkHwc
        ? (() => {
            const rect = darkHwc.getBoundingClientRect();
            return rect.top <= 48 && rect.bottom >= 48;
          })()
        : false;
      const isOverFooter = darkFooter
        ? (() => {
            const rect = darkFooter.getBoundingClientRect();
            return rect.top <= 48 && rect.bottom >= 48;
          })()
        : false;
      setActiveDarkSection(isOverFooter ? 'footer' : isOverHwc ? 'hwc' : null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleSatyuga = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    onOpenSatyuga();
  };

  const overDark = activeDarkSection !== null;
  const useDarkChrome = (overHero || overDark) && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 font-[family-name:var(--font-studio)] ${
        overDark && !mobileOpen
          ? 'bg-[#0B0A07]/85 backdrop-blur-md border-b border-white/10'
          : overHero && !mobileOpen
            ? scrolled
              ? 'bg-[#120D09]/55 backdrop-blur-sm border-b border-white/10'
              : 'bg-transparent border-b border-transparent'
            : scrolled || mobileOpen
              ? 'bg-[#F5F4EF]/90 backdrop-blur-md border-b border-[#141413]/8'
              : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-10 lg:px-14">
        {/* Zone 1: Single-line studio wordmark */}
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, 'top')}
          className={`font-[family-name:var(--font-studio-display)] text-[17px] font-normal tracking-[0.015em] whitespace-nowrap shrink-0 hover:opacity-75 transition-all ${
            useDarkChrome ? 'text-[#FFFBF2]' : 'text-[#141413]'
          }`}
        >
          Swarg Studios<span className={`font-[family-name:var(--font-studio)] font-bold ${useDarkChrome ? 'text-[#F4C456]' : 'text-[#D93829]'}`}>.</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Swarg Studios primary navigation"
          className={`hidden md:flex items-center gap-8 text-[14px] font-medium transition-colors ${
            overHero && !mobileOpen
              ? 'text-[#EFE9DC]'
              : useDarkChrome
                ? 'text-[#A9A79F]'
                : 'text-[#5C5B55]'
          }`}
        >
          <a
            href="#products"
            onClick={(e) => handleAnchor(e, 'products')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              useDarkChrome ? 'hover:text-white' : 'hover:text-[#141413]'
            }`}
          >
            Products
          </a>
          <a
            href="#how-we-build"
            onClick={(e) => handleAnchor(e, 'how-we-build')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              useDarkChrome ? 'hover:text-white' : 'hover:text-[#141413]'
            }`}
          >
            Craft
          </a>
          <a
            href="#handle-with-care"
            onClick={(e) => handleAnchor(e, 'handle-with-care')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeDarkSection === 'hwc' && !mobileOpen
                ? 'text-white'
                : useDarkChrome
                  ? 'hover:text-white'
                  : 'hover:text-[#141413]'
            }`}
          >
            Handle With Care
          </a>
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, 'contact')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeDarkSection === 'footer' && !mobileOpen
                ? 'text-white'
                : useDarkChrome
                  ? 'hover:text-white'
                  : 'hover:text-[#141413]'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary redirect action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/satyuga"
            onClick={handleSatyuga}
            className={`hidden md:inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              useDarkChrome
                ? 'bg-[#FFFBF2] text-[#120D09] hover:bg-[#F4C456]'
                : 'bg-[#141413] text-[#F5F4EF] hover:bg-[#D93829]'
            }`}
          >
            <span>Satyuga</span>
            <span aria-hidden="true" className="text-[12px] opacity-80">
              ↗
            </span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="swarg-studio-mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden transition-colors cursor-pointer ${
              useDarkChrome
                ? 'border-white/35 bg-black/20 text-[#FFFBF2] hover:border-white/70'
                : 'border-[#141413]/15 text-[#141413] hover:border-[#141413]/40'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
              className="h-4 w-4"
            >
              {mobileOpen ? (
                <path d="M6 6L18 18M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 8H20M4 16H20" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="swarg-studio-mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#141413]/8 bg-[#F5F4EF] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#141413]/8 text-[15px] font-medium">
            <a
              href="#products"
              onClick={(e) => handleAnchor(e, 'products')}
              className="flex min-h-[48px] items-center text-[#141413]"
            >
              Products
            </a>
            <a
              href="#how-we-build"
              onClick={(e) => handleAnchor(e, 'how-we-build')}
              className="flex min-h-[48px] items-center text-[#141413]"
            >
              Craft
            </a>
            <a
              href="#handle-with-care"
              onClick={(e) => handleAnchor(e, 'handle-with-care')}
              className="flex min-h-[48px] items-center text-[#141413]"
            >
              Handle With Care
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              className="flex min-h-[48px] items-center text-[#141413]"
            >
              Contact
            </a>
            <a
              href="#/satyuga"
              onClick={handleSatyuga}
              className="flex min-h-[52px] items-center justify-between text-[#D93829]"
            >
              <span>Visit Satyuga</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
