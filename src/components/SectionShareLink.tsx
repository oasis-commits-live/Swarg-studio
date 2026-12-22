import { useEffect, useRef, useState } from 'react';
import { copyTextToClipboard, getShareableLink } from '../utils/copyLink';
import type { StudioRoute } from '../utils/studioRouter';

interface SectionShareLinkProps {
  route: StudioRoute;
  sectionId: string;
  label: string;
  tone?: 'light' | 'dark';
}

export function SectionShareLink({
  route,
  sectionId,
  label,
  tone = 'light',
}: SectionShareLinkProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const url = getShareableLink(route, sectionId);
    const ok = await copyTextToClipboard(url);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const baseColor =
    tone === 'dark'
      ? 'text-[#A9A499] hover:text-[#E8B24B] focus-visible:text-[#E8B24B] border-white/15 hover:border-[#E8B24B]/50'
      : 'text-[#6A6860] hover:text-[#D93829] focus-visible:text-[#D93829] border-[#141413]/15 hover:border-[#D93829]/45';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy direct link to ${label}`}
      title={`Copy direct link to ${label}`}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
        copied
          ? tone === 'dark'
            ? 'border-[#E8B24B] text-[#E8B24B]'
            : 'border-[#D93829] text-[#D93829]'
          : baseColor
      }`}
    >
      <span aria-hidden="true" className="font-[family-name:var(--font-mono)] text-[11px]">
        {copied ? '✓' : '#'}
      </span>
      <span>{copied ? 'Copied' : 'Copy link'}</span>
    </button>
  );
}
