interface CookieConsentBannerProps {
  tone?: 'studio' | 'satyuga';
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onManage: () => void;
}

export function CookieConsentBanner({
  tone = 'studio',
  onAcceptAll,
  onEssentialOnly,
  onManage,
}: CookieConsentBannerProps) {
  const isSatyuga = tone === 'satyuga';

  return (
    <aside
      role="region"
      aria-label="Cookie preferences"
      className={`fixed inset-x-3 bottom-3 z-40 rounded-[16px] border p-4 font-[family-name:var(--font-studio)] shadow-[0_20px_48px_-20px_rgba(0,0,0,0.65)] sm:left-auto sm:right-6 sm:bottom-24 sm:w-full sm:max-w-[380px] sm:p-5 ${
        isSatyuga
          ? 'border-[#E6A93C]/28 bg-[#120D08] text-[#F6E9CE]'
          : 'border-white/14 bg-[#141311] text-[#F5F4EF]'
      }`}
    >
      <p className="text-[13px] font-semibold tracking-[0.01em] text-[#FFFBF2] sm:text-[14px]">
        Cookie preferences
      </p>
      <p
        className={`mt-1.5 text-[13px] leading-[1.5] sm:text-[13.5px] sm:leading-[1.55] ${
          isSatyuga ? 'text-[#CBB692]' : 'text-[#C8C3B8]'
        }`}
      >
        We use a few cookies to remember your site preferences. Optional
        analytics stay off unless you allow them.
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-2.5">
        <button
          type="button"
          onClick={onAcceptAll}
          className={`inline-flex h-9 items-center justify-center rounded-full px-4 text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer sm:h-10 sm:px-5 sm:text-[13px] ${
            isSatyuga
              ? 'bg-[#E6A93C] text-[#120D08] hover:bg-[#F7C664]'
              : 'bg-[#FFFBF2] text-[#141413] hover:bg-[#E8B24B]'
          }`}
        >
          Accept all
        </button>

        <button
          type="button"
          onClick={onEssentialOnly}
          className="inline-flex h-9 items-center justify-center rounded-full border border-white/20 bg-transparent px-3.5 text-[12.5px] font-semibold text-[#FFFBF2] whitespace-nowrap hover:border-white/45 transition-colors cursor-pointer sm:h-10 sm:px-4 sm:text-[13px]"
        >
          Essential only
        </button>

        <button
          type="button"
          onClick={onManage}
          className={`inline-flex h-9 items-center px-1.5 text-[12.5px] font-medium underline underline-offset-4 whitespace-nowrap transition-colors cursor-pointer sm:h-10 sm:px-2 sm:text-[13px] ${
            isSatyuga
              ? 'text-[#CBB692] hover:text-[#F7C664]'
              : 'text-[#C8C3B8] hover:text-[#FFFBF2]'
          }`}
        >
          Manage
        </button>
      </div>
    </aside>
  );
}
