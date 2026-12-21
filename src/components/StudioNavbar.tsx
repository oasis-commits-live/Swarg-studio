import { useState } from 'react';
import { ChakraWheelIcon } from './AncientIcons';

interface StudioNavbarProps {
  visible: boolean;
  onNavigateSection: (sectionId: string) => void;
  onBackToStudio?: () => void;
}

const NAV_LINKS = [
  { id: 'satyuga', label: 'Satyuga' },
  { id: 'gameplay', label: 'Production' },
  { id: 'art-style', label: 'Art Style' },
  { id: 'realms', label: 'Realms' },
  { id: 'studio', label: 'Studio' },
] as const;

export function StudioNavbar({
  visible,
  onNavigateSection,
  onBackToStudio,
}: StudioNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 left-0 right-0 z-40 border-b border-[#F6E9CE]/10 bg-[#090705]/90 backdrop-blur-md transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line studio wordmark + optional return to studio home */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#gateway"
            tabIndex={visible ? 0 : -1}
            onClick={(e) => handleNav(e, 'gateway')}
            className="inline-flex items-center gap-2.5 font-monument text-2xl sm:text-[1.75rem] font-normal leading-none tracking-normal text-[#F6E9CE] whitespace-nowrap shrink-0 hover:text-[#F7C664] transition-colors"
          >
            <ChakraWheelIcon className="h-5 w-5 text-[#E6A93C] shrink-0" />
            <span>Swarg</span>
          </a>
          {onBackToStudio && (
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={onBackToStudio}
              className="hidden sm:inline-flex items-center gap-1.5 border-l border-[#F6E9CE]/20 pl-4 text-xs font-medium tracking-wide text-[#C8B9A0] whitespace-nowrap shrink-0 hover:text-[#F7C664] transition-colors cursor-pointer"
            >
              <span aria-hidden="true">←</span>
              <span>Swarg Studios</span>
            </button>
          )}
        </div>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C8B9A0]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              tabIndex={visible ? 0 : -1}
              onClick={(e) => handleNav(e, link.id)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F6E9CE] hover:underline underline-offset-8 decoration-[#E6A93C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={(e) => handleNav(e, 'waitlist')}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#F7C664] px-5 py-2 text-xs font-bold tracking-wide text-[#0D0906] whitespace-nowrap shrink-0 hover:bg-[#FFD985] transition-colors cursor-pointer"
          >
            Join Waitlist
          </button>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="swarg-mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F6E9CE]/20 text-[#F7C664] md:hidden hover:bg-[#19130D] transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="h-5 w-5"
            >
              {mobileOpen ? (
                <path d="M5 5L19 19M19 5L5 19" strokeLinecap="round" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="swarg-mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#F6E9CE]/10 bg-[#0D0906] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {onBackToStudio && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBackToStudio();
                }}
                className="flex min-h-[44px] items-center gap-2 border-b border-[#F6E9CE]/10 pb-2 text-left text-sm font-medium text-[#F7C664] hover:text-[#FFD985] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">←</span>
                <span>Back to Swarg Studios</span>
              </button>
            )}
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNav(e, link.id)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#F6E9CE] hover:text-[#F7C664] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={(e) => handleNav(e, 'waitlist')}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#F7C664] px-5 py-2.5 text-sm font-bold text-[#0D0906] cursor-pointer"
            >
              Join Waitlist
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
