import { ChakraWheelIcon } from './AncientIcons';

interface StudioFooterProps {
  onNavigateSection: (sectionId: string) => void;
  onBackToStudio?: () => void;
  onOpenCms?: () => void;
  onOpenCookieSettings?: () => void;
}

const SATYUGA_FOOTER_LINKS = [
  { id: 'satyuga', label: 'Satyuga', action: 'section' },
  { id: 'gameplay', label: 'Production Status', action: 'section' },
  { id: 'art-style', label: 'Art Style for Bharat', action: 'section' },
  { id: 'realms', label: 'Realms', action: 'section' },
  { id: 'studio', label: 'About Studio', action: 'section' },
  { id: 'careers', label: 'Careers', action: 'section' },
  { id: 'waitlist', label: 'Join Waitlist', action: 'section' },
  { id: 'studio-home', label: '← Back to Swarg Studios', action: 'studio' },
] as const;

export function StudioFooter({
  onNavigateSection,
  onBackToStudio,
  onOpenCms,
  onOpenCookieSettings,
}: StudioFooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    action: 'section' | 'studio',
  ) => {
    event.preventDefault();
    if (action === 'studio') {
      onBackToStudio?.();
      return;
    }
    onNavigateSection(id);
  };

  return (
    <footer className="border-t border-[#F6E9CE]/10 bg-[#070504] py-16">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <a
              href="#gateway"
              onClick={(e) => handleLink(e, 'gateway', 'section')}
              className="inline-flex items-center gap-3 font-monument text-3xl font-normal leading-none tracking-normal text-[#F6E9CE] hover:text-[#F7C664] transition-colors"
            >
              <ChakraWheelIcon className="h-7 w-7 text-[#E6A93C] shrink-0" />
              <span>Swarg</span>
            </a>
            <p className="mt-4 font-serif text-sm leading-relaxed text-[#9C8B72]">
              Satyuga is an original action-RPG set in ancient Bharat, crafted in-house
              by Swarg Studios.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-[#CBB692] sm:gap-x-16"
          >
            {SATYUGA_FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.action === 'studio' ? '#/' : `#${link.id}`}
                onClick={(e) => handleLink(e, link.id, link.action)}
                className={
                  link.action === 'studio'
                    ? 'text-[#E6A93C] hover:text-[#F7C664] transition-colors'
                    : 'hover:text-[#F7C664] transition-colors'
                }
              >
                {link.label}
              </a>
            ))}
            <a
              href="#/cms"
              onClick={(e) => {
                if (onOpenCms) {
                  e.preventDefault();
                  onOpenCms();
                }
              }}
              className="hover:text-[#F7C664] transition-colors"
            >
              Site links (CMS)
            </a>
            <a
              href="mailto:studioswarg@gmail.com"
              className="hover:text-[#F7C664] transition-colors"
            >
              studioswarg@gmail.com
            </a>
          </nav>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#F6E9CE]/10 pt-6 text-xs text-[#786955] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Swarg Studios. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-[#CBB692] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                Cookie settings
              </button>
            )}
            <p>Work in progress · Experience Bharat&apos;s history through gaming.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
