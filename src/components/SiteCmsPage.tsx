import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SITE_DIRECTORY,
  filterDirectoryEntries,
  type SiteDirectoryEntry,
} from '../data/siteDirectory';
import { copyTextToClipboard, getShareableLink } from '../utils/copyLink';
import {
  COOKIE_NAMES,
  readPreferenceCookie,
  writePreferenceCookie,
} from '../utils/cookies';
import type { StudioRoute } from '../utils/studioRouter';

interface SiteCmsPageProps {
  onOpenTarget: (route: StudioRoute, sectionId: string | null) => void;
  onBackHome: () => void;
  onOpenCookieSettings: () => void;
}

type SiteFilter = 'all' | 'home' | 'satyuga';

export function SiteCmsPage({
  onOpenTarget,
  onBackHome,
  onOpenCookieSettings,
}: SiteCmsPageProps) {
  const [siteFilter, setSiteFilter] = useState<SiteFilter>(() => {
    const saved = readPreferenceCookie(COOKIE_NAMES.cmsFilter);
    return saved === 'home' || saved === 'satyuga' || saved === 'all'
      ? saved
      : 'all';
  });
  const [query, setQuery] = useState('');

  const handleSelectFilter = (next: SiteFilter) => {
    setSiteFilter(next);
    writePreferenceCookie(COOKIE_NAMES.cmsFilter, next);
  };
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const timerRef = useRef<number | null>(null);
  const allTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (allTimerRef.current !== null) window.clearTimeout(allTimerRef.current);
    };
  }, []);

  const homeCount = useMemo(
    () => SITE_DIRECTORY.filter((entry) => entry.site === 'home').length,
    [],
  );
  const satyugaCount = useMemo(
    () => SITE_DIRECTORY.filter((entry) => entry.site === 'satyuga').length,
    [],
  );

  const visibleEntries = useMemo(
    () => filterDirectoryEntries(SITE_DIRECTORY, siteFilter, query),
    [siteFilter, query],
  );

  const groupedSections = useMemo(() => {
    const groups: { key: string; label: string; items: SiteDirectoryEntry[] }[] = [];
    const order: ('home' | 'satyuga' | 'cms')[] = ['home', 'satyuga', 'cms'];
    const labels: Record<'home' | 'satyuga' | 'cms', string> = {
      home: 'Swarg Studios',
      satyuga: 'Satyuga | Yug I',
      cms: 'Tools & Directory',
    };
    for (const key of order) {
      const items = visibleEntries.filter((entry) => entry.site === key);
      if (items.length > 0) {
        groups.push({ key, label: labels[key], items });
      }
    }
    return groups;
  }, [visibleEntries]);

  const handleCopyEntry = async (entry: SiteDirectoryEntry) => {
    const url = getShareableLink(entry.route, entry.sectionId);
    const ok = await copyTextToClipboard(url);
    if (!ok) return;
    setCopiedId(entry.id);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyAll = async () => {
    const lines = visibleEntries.map(
      (entry) =>
        `${entry.siteLabel} — ${entry.title}: ${getShareableLink(entry.route, entry.sectionId)}`,
    );
    const ok = await copyTextToClipboard(lines.join('\n'));
    if (!ok) return;
    setCopiedAll(true);
    if (allTimerRef.current !== null) window.clearTimeout(allTimerRef.current);
    allTimerRef.current = window.setTimeout(() => setCopiedAll(false), 2000);
  };

  const tabs: { key: SiteFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All links', count: SITE_DIRECTORY.length },
    { key: 'home', label: 'Swarg Studios', count: homeCount },
    { key: 'satyuga', label: 'Satyuga', count: satyugaCount },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4EF] font-[family-name:var(--font-studio)] text-[#141413]">
      {/* Minimal top bar */}
      <header className="sticky top-0 z-30 border-b border-[#141413]/10 bg-[#F5F4EF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBackHome}
            className="font-[family-name:var(--font-studio-display)] text-[17px] font-normal tracking-[0.02em] text-[#141413] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity cursor-pointer"
          >
            Swarg Studios
            <span className="font-[family-name:var(--font-studio)] font-bold text-[#D93829]">
              .
            </span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex h-10 items-center rounded-full border border-[#141413]/18 px-5 text-[13px] font-semibold text-[#141413] whitespace-nowrap hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F4EF] transition-colors cursor-pointer"
          >
            ← Back to site
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 pt-14 pb-24 sm:px-10 sm:pt-20 lg:px-14 lg:pb-32">
        {/* Editorial opener */}
        <div className="flex flex-col gap-6 border-b border-[#141413]/14 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[14px] font-semibold tracking-[0.02em] text-[#D93829]">
              Content &amp; link directory
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-studio-display)] text-[clamp(2.25rem,4.6vw,4.1rem)] font-normal leading-[1.48] tracking-[0.02em] text-[#141413]">
              Share any page or section
            </h1>
            <p className="mt-3 max-w-2xl text-[16px] leading-[1.68] text-[#45443F]">
              Every page and section across Swarg Studios and Satyuga has a direct
              hyperlink. Copy any link below to send someone straight to that exact
              spot.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyAll}
            disabled={visibleEntries.length === 0}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#141413] px-6 text-[13px] font-semibold text-[#F5F4EF] whitespace-nowrap hover:bg-[#D93829] disabled:opacity-40 transition-colors cursor-pointer"
          >
            {copiedAll
              ? 'Copied all visible links'
              : `Copy all (${visibleEntries.length})`}
          </button>
        </div>

        {/* Filter tabs & search */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter site links"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const active = siteFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSelectFilter(tab.key)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'border-[#141413] bg-[#141413] text-[#F5F4EF]'
                      : 'border-[#141413]/15 bg-transparent text-[#353430] hover:border-[#141413]/45'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] tabular-nums ${
                      active ? 'text-[#E8B24B]' : 'text-[#76756E]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-full md:max-w-xs">
            <label htmlFor="cms-search" className="sr-only">
              Search pages and sections
            </label>
            <input
              id="cms-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search section or slug..."
              className="h-10 w-full rounded-full border border-[#141413]/18 bg-white/70 px-4 text-[14px] text-[#141413] placeholder:text-[#76756E] focus:border-[#D93829] focus:outline-none"
            />
          </div>
        </div>

        {/* Grouped link directory rows */}
        {groupedSections.length === 0 ? (
          <div className="mt-14 border-t border-[#141413]/14 pt-12 text-center">
            <p className="text-[16px] font-medium text-[#141413]">
              No matching pages or sections found.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleSelectFilter('all');
              }}
              className="mt-4 inline-flex h-10 items-center rounded-full border border-[#141413]/20 px-5 text-[13px] font-semibold text-[#141413] hover:border-[#141413] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-16">
            {groupedSections.map((group) => (
              <section key={group.key} aria-labelledby={`cms-group-${group.key}`}>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#141413]/18 pb-3">
                  <h2
                    id={`cms-group-${group.key}`}
                    className="font-[family-name:var(--font-studio-display)] text-[clamp(1.5rem,2.6vw,2.1rem)] font-normal leading-[1.45] tracking-[0.02em] text-[#141413]"
                  >
                    {group.label}
                  </h2>
                  <span className="font-[family-name:var(--font-mono)] text-[12px] font-medium text-[#6A6860] tabular-nums whitespace-nowrap">
                    {group.items.length}{' '}
                    {group.items.length === 1 ? 'link' : 'links'}
                  </span>
                </div>

                <ul className="divide-y divide-[#141413]/12">
                  {group.items.map((entry) => {
                    const shareUrl = getShareableLink(entry.route, entry.sectionId);
                    const isCopied = copiedId === entry.id;
                    return (
                      <li
                        key={entry.id}
                        className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold text-[#D93829] tabular-nums">
                              {entry.index}
                            </span>
                            <span className="text-[17px] font-semibold text-[#141413]">
                              {entry.title}
                            </span>
                            <span className="text-[12px] font-medium text-[#6A6860]">
                              {entry.kind === 'page' ? 'Page' : 'Section'}
                            </span>
                          </div>
                          <p className="mt-1 text-[14px] leading-[1.55] text-[#45443F]">
                            {entry.description}
                          </p>
                          <p className="mt-2 truncate font-[family-name:var(--font-mono)] text-[12px] text-[#5C5B55] select-all">
                            {shareUrl}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleCopyEntry(entry)}
                            className={`inline-flex h-10 items-center justify-center rounded-full border px-4 text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                              isCopied
                                ? 'border-[#D93829] bg-[#D93829] text-white'
                                : 'border-[#141413]/18 bg-transparent text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F4EF]'
                            }`}
                          >
                            {isCopied ? 'Copied' : 'Copy link'}
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenTarget(entry.route, entry.sectionId)}
                            className="inline-flex h-10 items-center justify-center rounded-full border border-[#141413]/18 bg-white/60 px-4 text-[13px] font-semibold text-[#141413] whitespace-nowrap hover:border-[#141413] hover:bg-white transition-colors cursor-pointer"
                          >
                            Open
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-[#141413]/12 bg-[#F5F4EF]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-5 py-6 text-[13px] text-[#5C5B55] sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <p>© 2026 Swarg Studios. Made in India 🇮🇳</p>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#D93829] transition-colors cursor-pointer"
          >
            Cookie settings
          </button>
        </div>
      </footer>
    </div>
  );
}
