import { useEffect, useState } from 'react';
import {
  COOKIE_CATALOG,
  listActiveCookieNames,
  type CookieConsent,
} from '../utils/cookies';

interface CookiePreferencesModalProps {
  open: boolean;
  tone?: 'studio' | 'satyuga';
  initialConsent: CookieConsent | null;
  onSave: (preferences: boolean, analytics: boolean) => void;
  onClose: () => void;
}

export function CookiePreferencesModal({
  open,
  tone = 'studio',
  initialConsent,
  onSave,
  onClose,
}: CookiePreferencesModalProps) {
  const [preferences, setPreferences] = useState(
    initialConsent?.preferences ?? true,
  );
  const [analytics, setAnalytics] = useState(initialConsent?.analytics ?? false);
  const [activeCookies, setActiveCookies] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    setPreferences(initialConsent?.preferences ?? true);
    setAnalytics(initialConsent?.analytics ?? false);
    setActiveCookies(listActiveCookieNames());

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, initialConsent, onClose]);

  if (!open) return null;

  const isSatyuga = tone === 'satyuga';
  const accentText = isSatyuga ? 'text-[#E6A93C]' : 'text-[#E8B24B]';
  const accentBg = isSatyuga ? 'bg-[#E6A93C]' : 'bg-[#E8B24B]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 font-[family-name:var(--font-studio)] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[22px] border shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)] ${
          isSatyuga
            ? 'border-[#E6A93C]/24 bg-[#120D08] text-[#F6E9CE]'
            : 'border-white/14 bg-[#141311] text-[#F5F4EF]'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-7">
          <div>
            <p className={`text-[12px] font-semibold tracking-[0.02em] ${accentText}`}>
              Privacy &amp; cookies
            </p>
            <h2
              id="cookie-prefs-title"
              className="mt-1 text-[22px] font-semibold tracking-[-0.015em] text-[#FFFBF2]"
            >
              Manage cookie preferences
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close cookie preferences"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/18 text-lg text-[#FFFBF2] hover:border-white/50 transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Scrollable categories & real active cookie list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-7">
          <p className="text-[14px] leading-[1.6] text-[#C8C3B8]">
            Choose which cookies Swarg Studios may save in your browser. You can
            update or withdraw your choice at any time from the footer.
          </p>

          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {/* Strictly Necessary */}
            <div className="flex items-start justify-between gap-4 py-4">
              <div>
                <p className="text-[15px] font-semibold text-[#FFFBF2]">
                  Strictly necessary
                </p>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#A9A499]">
                  Stores your cookie preference choice so the site respects it
                  on future visits.
                </p>
              </div>
              <span className="mt-0.5 shrink-0 text-[12px] font-semibold text-[#E8B24B] whitespace-nowrap">
                Always on
              </span>
            </div>

            {/* Preferences */}
            <div className="flex items-start justify-between gap-4 py-4">
              <div>
                <label
                  htmlFor="cookie-toggle-prefs"
                  className="text-[15px] font-semibold text-[#FFFBF2] cursor-pointer"
                >
                  Preferences
                </label>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#A9A499]">
                  Remembers your Handle With Care gameplay reel playback state
                  and your Site Links &amp; CMS filter tab.
                </p>
              </div>
              <button
                id="cookie-toggle-prefs"
                type="button"
                role="switch"
                aria-checked={preferences}
                aria-label="Toggle preference cookies"
                onClick={() => setPreferences((prev) => !prev)}
                className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  preferences
                    ? `${accentBg} border-transparent`
                    : 'border-white/25 bg-white/10'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-[#111110] transition-transform ${
                    preferences ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Analytics */}
            <div className="flex items-start justify-between gap-4 py-4">
              <div>
                <label
                  htmlFor="cookie-toggle-analytics"
                  className="text-[15px] font-semibold text-[#FFFBF2] cursor-pointer"
                >
                  Analytics
                </label>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#A9A499]">
                  Optional anonymous usage measurement. No third-party analytics
                  scripts are currently active on this site.
                </p>
              </div>
              <button
                id="cookie-toggle-analytics"
                type="button"
                role="switch"
                aria-checked={analytics}
                aria-label="Toggle analytics cookies"
                onClick={() => setAnalytics((prev) => !prev)}
                className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  analytics
                    ? `${accentBg} border-transparent`
                    : 'border-white/25 bg-white/10'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-[#111110] transition-transform ${
                    analytics ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Transparent cookie inventory */}
          <div className="mt-6">
            <p className="text-[12px] font-semibold tracking-[0.02em] text-[#A9A499]">
              Cookies used by this site
            </p>
            <ul className="mt-3 space-y-2.5">
              {COOKIE_CATALOG.map((item) => {
                const isSet = activeCookies.includes(item.name);
                return (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 border-l border-white/12 pl-3 text-[13px]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="font-[family-name:var(--font-mono)] text-[12px] text-[#FFFBF2]">
                        {item.name}
                      </code>
                      <span className="text-[11px] text-[#A9A499]">
                        {item.duration} · {isSet ? 'Active' : 'Not set'}
                      </span>
                    </div>
                    <p className="text-[12px] leading-[1.45] text-[#9A958A]">
                      {item.purpose}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 px-6 py-4 sm:px-7">
          <button
            type="button"
            onClick={() => onSave(false, false)}
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 px-4 text-[13px] font-semibold text-[#FFFBF2] hover:border-white/45 transition-colors cursor-pointer"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => onSave(preferences, analytics)}
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 text-[13px] font-semibold text-[#FFFBF2] hover:bg-white/18 transition-colors cursor-pointer"
          >
            Save choices
          </button>
          <button
            type="button"
            onClick={() => onSave(true, true)}
            className={`inline-flex h-10 items-center justify-center rounded-full px-5 text-[13px] font-semibold transition-colors cursor-pointer ${
              isSatyuga
                ? 'bg-[#E6A93C] text-[#120D08] hover:bg-[#F7C664]'
                : 'bg-[#FFFBF2] text-[#141413] hover:bg-[#E8B24B]'
            }`}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
