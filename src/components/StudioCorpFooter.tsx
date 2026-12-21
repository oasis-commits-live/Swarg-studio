interface StudioCorpFooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSatyuga: () => void;
}

export function StudioCorpFooter({
  onNavigateSection,
  onOpenSatyuga,
}: StudioCorpFooterProps) {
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
      className="bg-[#F5F4EF] pt-24 pb-10 font-[family-name:var(--font-studio)] text-[#141413] sm:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="grid gap-12 border-t border-[#141413]/12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-studio)] text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.02em] text-[#141413]">
              Building original worlds with patience, research, and craft.
            </p>
            <a
              href="mailto:press@swarg.studio"
              className="mt-6 inline-flex min-h-[40px] items-center gap-2 border-b border-[#141413]/25 pb-1 text-[15px] font-medium text-[#141413] hover:border-[#D93829] hover:text-[#D93829] transition-colors"
            >
              press@swarg.studio
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-7 lg:pl-16">
            <div>
              <p className="text-[14px] font-semibold text-[#141413]">Studio</p>
              <nav
                aria-label="Swarg Studios footer navigation"
                className="mt-4 flex flex-col gap-3 text-[15px] text-[#353430]"
              >
                <a
                  href="#products"
                  onClick={(e) => handleAnchor(e, 'products')}
                  className="hover:text-[#141413] transition-colors"
                >
                  Products
                </a>
                <a
                  href="#how-we-build"
                  onClick={(e) => handleAnchor(e, 'how-we-build')}
                  className="hover:text-[#141413] transition-colors"
                >
                  Craft &amp; research
                </a>
                <a
                  href="#top"
                  onClick={(e) => handleAnchor(e, 'top')}
                  className="hover:text-[#141413] transition-colors"
                >
                  Back to top
                </a>
              </nav>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[#141413]">Titles</p>
              <div className="mt-4 flex flex-col items-start gap-3 text-[15px] text-[#353430]">
                <button
                  type="button"
                  onClick={() => onNavigateSection('handle-with-care')}
                  className="hover:text-[#141413] transition-colors cursor-pointer"
                >
                  Handle With Care
                </button>
                <button
                  type="button"
                  onClick={onOpenSatyuga}
                  className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#D93829] transition-colors cursor-pointer"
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

        {/* Monumental calm editorial wordmark */}
        <div className="mt-20 pb-3 sm:mt-28">
          <p
            aria-hidden="true"
            className="font-[family-name:var(--font-studio-display)] text-[clamp(1.5rem,7.2vw,7.4rem)] font-normal leading-[1.18] tracking-[0.015em] text-[#141413] select-none whitespace-nowrap"
          >
            Swarg Studios<span className="font-[family-name:var(--font-studio)] font-bold text-[#D93829]">.</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#141413]/10 pt-6 text-[13px] text-[#76756E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Swarg Studios. All rights reserved.</p>
          <p>Original games · Independent production</p>
        </div>
      </div>
    </footer>
  );
}
