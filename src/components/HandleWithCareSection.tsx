import { useEffect, useRef, useState } from 'react';
import {
  HWC_SCREENSHOTS,
  HWC_SPECS,
} from '../data/studioData';
import { cycleShowcaseIndex } from '../utils/satyugaShowcase';
import {
  COOKIE_NAMES,
  readPreferenceCookie,
  writePreferenceCookie,
} from '../utils/cookies';
import { SectionShareLink } from './SectionShareLink';

export function HandleWithCareSection() {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const [videoPlaying, setVideoPlaying] = useState(() => {
    return readPreferenceCookie(COOKIE_NAMES.hwcAutoplay) !== 'paused';
  });
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeShot = HWC_SCREENSHOTS[activeShotIndex];
  const activeLightbox =
    lightboxIndex !== null ? HWC_SCREENSHOTS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleShowcaseIndex(prev, 1, HWC_SCREENSHOTS.length),
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleShowcaseIndex(prev, -1, HWC_SCREENSHOTS.length),
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!videoPlaying) {
      el.pause();
    }
  }, [videoPlaying]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setVideoPlaying(true);
      writePreferenceCookie(COOKIE_NAMES.hwcAutoplay, 'playing');
    } else {
      el.pause();
      setVideoPlaying(false);
      writePreferenceCookie(COOKIE_NAMES.hwcAutoplay, 'paused');
    }
  };

  return (
    <section
      id="handle-with-care"
      aria-labelledby="hwc-title"
      className="scroll-mt-16 bg-[#111110] py-24 sm:py-32 lg:py-40 font-[family-name:var(--font-studio)] text-[#F5F4EF]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Flashy game-release keynote opener */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[14px] font-semibold tracking-[0.02em] text-[#E8B229]">
                Coming soon on itch.io · Physics-based rage platformer
              </p>
              <SectionShareLink
                route="home"
                sectionId="handle-with-care"
                label="Handle With Care"
                tone="dark"
              />
            </div>
            <h2
              id="hwc-title"
              className="mt-3 font-[family-name:var(--font-studio-display)] text-[clamp(2.5rem,5.8vw,5.2rem)] font-normal leading-[1.48] tracking-[0.02em] text-white"
            >
              Handle With Care<span className="font-[family-name:var(--font-studio)] font-bold text-[#E8B229]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="font-[family-name:var(--font-studio)] text-[22px] font-semibold leading-[1.35] tracking-[-0.015em] text-white sm:text-[24px]">
              One pane of glass. Eleven brutal stages. Zero margin for panic.
            </p>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#C8C6BE]">
              Haul a heavy, fragile sheet of glass across tight doorways, stairs,
              alleyways, and rooftops. Move each hand separately, fight real
              momentum, and try not to shatter the delivery inches from the finish.
            </p>
          </div>
        </div>

        {/* Full-width real gameplay video reel recorded directly from the live build */}
        <div className="relative mt-12 overflow-hidden rounded-[24px] bg-[#0B0B0A] ring-1 ring-white/12 sm:mt-16 sm:rounded-[30px]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <video
              ref={videoRef}
              src="/assets/hwc/hwc-gameplay.mp4"
              poster="/assets/hwc/hwc-gameplay-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Real gameplay footage captured from Handle With Care"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#161614] px-6 py-4 sm:px-8">
            <p className="text-[14px] font-medium text-[#E4E2DA]">
              Live gameplay capture from the current build
            </p>
            <button
              type="button"
              onClick={togglePlayback}
              className="inline-flex h-10 items-center rounded-full border border-white/20 bg-white/6 px-5 text-[13px] font-semibold text-white whitespace-nowrap hover:border-[#E8B229] hover:text-[#E8B229] transition-colors cursor-pointer"
            >
              {videoPlaying ? 'Pause reel' : 'Play reel'}
            </button>
          </div>
        </div>

        {/* Selected dl redesigned as flashy, high-impact game-release cards */}
        <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {HWC_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="flex flex-col justify-between rounded-[22px] border border-white/10 bg-[#181816] p-6 transition-colors hover:border-[#E8B229]/45 sm:p-7"
            >
              <dt className="text-[13px] font-semibold tracking-[0.02em] text-[#A9A79F]">
                {spec.label}
              </dt>
              <dd className="mt-3">
                <span className="block font-[family-name:var(--font-studio)] text-[clamp(1.85rem,2.7vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#E8B229] tabular-nums">
                  {spec.stat}
                </span>
                <span className="mt-2 block text-[15px] leading-snug text-[#EAE8E0]">
                  {spec.detail}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* High-impact screenshot gallery (no 'Expand frame' button) */}
        <div id="hwc-gallery" className="mt-24 scroll-mt-24 lg:mt-32">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[14px] font-semibold tracking-[0.02em] text-[#E8B229]">
                  In-game moments
                </p>
                <SectionShareLink
                  route="home"
                  sectionId="hwc-gallery"
                  label="Handle With Care Screenshots"
                  tone="dark"
                />
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-studio-display)] text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.5] tracking-[0.02em] text-white">
                Captured straight from the run
              </h3>
            </div>
            <p className="font-[family-name:var(--font-mono)] text-[14px] font-semibold text-[#C8C6BE] tabular-nums whitespace-nowrap">
              {activeShot.index} / 0{HWC_SCREENSHOTS.length}
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[24px] bg-[#181816] ring-1 ring-white/10 sm:rounded-[28px]">
            <button
              type="button"
              aria-label={`View screenshot: ${activeShot.title}`}
              onClick={() => setLightboxIndex(activeShotIndex)}
              className="group block w-full bg-[#0D0D0C] text-left cursor-pointer"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0D0D0C]">
                {brokenIds[activeShot.id] ? (
                  <div className="flex h-full items-center justify-center p-8 text-[14px] text-[#9A9890]">
                    {activeShot.title}
                  </div>
                ) : (
                  <img
                    key={activeShot.id}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [activeShot.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                )}
              </div>
            </button>

            <div className="border-t border-white/10 px-6 py-6 sm:px-8">
              <p className="text-[13px] font-semibold text-[#E8B229]">
                {activeShot.index} · {activeShot.contextTag}
              </p>
              <h4 className="mt-1.5 font-[family-name:var(--font-studio)] text-[22px] font-semibold tracking-[-0.015em] text-white sm:text-[25px]">
                {activeShot.title}
              </h4>
              <p className="mt-2 max-w-3xl text-[15px] leading-[1.65] text-[#C8C6BE]">
                {activeShot.caption}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Handle With Care screenshots"
              className="grid grid-cols-2 gap-3 border-t border-white/10 p-4 sm:grid-cols-5 sm:p-5"
            >
              {HWC_SCREENSHOTS.map((shot, idx) => {
                const selected = idx === activeShotIndex;
                return (
                  <button
                    key={shot.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveShotIndex(idx)}
                    className={`group overflow-hidden rounded-[12px] bg-[#111110] text-left transition-all cursor-pointer ${
                      selected
                        ? 'ring-2 ring-[#E8B229]'
                        : 'ring-1 ring-white/10 hover:ring-white/30'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={shot.src}
                        alt={shot.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-opacity duration-200 ${
                          selected ? 'opacity-100' : 'opacity-45 group-hover:opacity-85'
                        }`}
                      />
                    </div>
                    <p
                      className={`truncate px-2.5 py-2 text-[12px] ${
                        selected ? 'font-semibold text-white' : 'text-[#A9A79F]'
                      }`}
                    >
                      {shot.index} · {shot.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox triggered by clicking the image frame */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hwc-lightbox-title"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8 font-[family-name:var(--font-studio)]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] bg-[#161614] p-5 ring-1 ring-white/10 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold text-[#E8B229] tabular-nums">
                  {activeLightbox.index} · {activeLightbox.contextTag}
                </p>
                <h3
                  id="hwc-lightbox-title"
                  className="mt-1 font-[family-name:var(--font-studio)] text-[22px] font-semibold tracking-[-0.015em] text-white sm:text-[26px]"
                >
                  {activeLightbox.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close screenshot viewer"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/18 text-lg text-white hover:bg-white hover:text-[#111110] transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="mt-5 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[14px] bg-black p-2">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full object-contain"
              />
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-[#C8C6BE]">
              {activeLightbox.caption}
            </p>

            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    cycleShowcaseIndex(lightboxIndex, -1, HWC_SCREENSHOTS.length),
                  )
                }
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/18 px-5 text-[13px] font-semibold text-white hover:border-white cursor-pointer"
              >
                ← Previous
              </button>
              <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#A9A79F] tabular-nums">
                {lightboxIndex + 1} / {HWC_SCREENSHOTS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    cycleShowcaseIndex(lightboxIndex, 1, HWC_SCREENSHOTS.length),
                  )
                }
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/18 px-5 text-[13px] font-semibold text-white hover:border-white cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
