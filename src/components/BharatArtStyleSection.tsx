import { useEffect, useState } from 'react';
import { BHARAT_ART_STYLE } from '../data/agencyData';
import { cycleShowcaseIndex } from '../utils/satyugaShowcase';
import { OrnateCornerFiligree, SacredMandalaBackdrop } from './AncientIcons';

export function BharatArtStyleSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const [featuredArt, lotusArt, warriorArt] = BHARAT_ART_STYLE.artworks;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : cycleShowcaseIndex(prev, 1, BHARAT_ART_STYLE.artworks.length),
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : cycleShowcaseIndex(prev, -1, BHARAT_ART_STYLE.artworks.length),
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activeLightboxArt =
    lightboxIndex !== null ? BHARAT_ART_STYLE.artworks[lightboxIndex] : null;

  return (
    <section
      id="art-style"
      aria-labelledby="art-style-heading"
      className="relative scroll-mt-16 overflow-hidden bg-[#090705] py-20 sm:py-28"
    >
      {/* Subtle temple mandala ambiance behind the gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 -z-0 flex items-center justify-center opacity-[0.04]"
      >
        <SacredMandalaBackdrop className="h-[640px] w-[640px] text-[#E6A93C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative Grounded in Vedas, Puranas, and Historical Documents */}
          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F7C664] uppercase">
              {BHARAT_ART_STYLE.kicker}
            </p>
            <h2
              id="art-style-heading"
              className="mt-2 font-editorial text-[clamp(2.35rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.96] tracking-tight text-[#F6E9CE] text-balance"
            >
              {BHARAT_ART_STYLE.titlePrefix}{' '}
              <span className="block text-[#F7C664]">
                {BHARAT_ART_STYLE.titleAccent}
              </span>
            </h2>

            <div className="mt-5 space-y-4 font-serif text-base leading-relaxed text-[#E5D6BC]">
              <p>{BHARAT_ART_STYLE.leadParagraph}</p>
              <p className="text-[#CBB692]">{BHARAT_ART_STYLE.bodyParagraph}</p>
            </div>

            <ul className="mt-8 divide-y divide-[#F6E9CE]/12 border-y border-[#F6E9CE]/12">
              {BHARAT_ART_STYLE.pillars.map((pillar) => (
                <li key={pillar.title} className="py-4">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-serif text-sm leading-relaxed text-[#A8977D]">
                    {pillar.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Creative Proportion-Matched Triptych Gallery */}
          <div className="min-w-0 lg:col-span-7 space-y-5">
            {/* Plate 01: Featured 4:3 Cosmic Earth-Bearing Deity */}
            <figure className="group relative overflow-hidden rounded-2xl border border-[#E6A93C]/25 bg-[#120D08]">
              <button
                type="button"
                aria-label={`Inspect ${featuredArt.title}`}
                onClick={() => setLightboxIndex(0)}
                className="relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C664]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#140E09]">
                  {brokenIds[featuredArt.id] ? (
                    <div className="flex h-full items-center justify-center p-8 text-sm text-[#CBB692]">
                      {featuredArt.title}
                    </div>
                  ) : (
                    <img
                      src={featuredArt.src}
                      alt={featuredArt.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenIds((prev) => ({ ...prev, [featuredArt.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090705]/90 via-[#090705]/35 to-transparent"
                  />
                  <OrnateCornerFiligree className="pointer-events-none absolute top-3 left-3 h-6 w-6 text-[#F7C664]/65" />
                  <OrnateCornerFiligree className="pointer-events-none absolute top-3 right-3 h-6 w-6 rotate-90 text-[#F7C664]/65" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                    <p className="font-mono text-[11px] tracking-widest text-[#F7C664] tabular-nums">
                      {featuredArt.index} · {featuredArt.subtitle}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                      {featuredArt.title}
                    </h3>
                  </div>
                </div>
              </button>
            </figure>

            {/* Plates 02 & 03: Exact Aspect-Matched Portrait Pairing (3:4 + 9:16 = Equal Height) */}
            <div className="flex gap-3 sm:gap-5 items-stretch">
              {/* Plate 02: 3:4 Three-Headed Deity on Lotus Throne */}
              <figure className="group min-w-0 flex-[75] overflow-hidden rounded-2xl border border-[#E6A93C]/20 bg-[#120D08]">
                <button
                  type="button"
                  aria-label={`Inspect ${lotusArt.title}`}
                  onClick={() => setLightboxIndex(1)}
                  className="relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C664]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#140E09]">
                    {brokenIds[lotusArt.id] ? (
                      <div className="flex h-full items-center justify-center p-6 text-sm text-[#CBB692]">
                        {lotusArt.title}
                      </div>
                    ) : (
                      <img
                        src={lotusArt.src}
                        alt={lotusArt.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [lotusArt.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090705]/92 via-[#090705]/40 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                      <p className="font-mono text-[10px] sm:text-[11px] tracking-wider text-[#F7C664] tabular-nums">
                        {lotusArt.index} · Lotus Throne
                      </p>
                      <h3 className="mt-0.5 font-editorial text-base sm:text-xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                        {lotusArt.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </figure>

              {/* Plate 03: 9:16 Upward Strike Warrior */}
              <figure className="group min-w-0 flex-[56.25] overflow-hidden rounded-2xl border border-[#E6A93C]/20 bg-[#120D08]">
                <button
                  type="button"
                  aria-label={`Inspect ${warriorArt.title}`}
                  onClick={() => setLightboxIndex(2)}
                  className="relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7C664]"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#140E09]">
                    {brokenIds[warriorArt.id] ? (
                      <div className="flex h-full items-center justify-center p-6 text-sm text-[#CBB692]">
                        {warriorArt.title}
                      </div>
                    ) : (
                      <img
                        src={warriorArt.src}
                        alt={warriorArt.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [warriorArt.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090705]/92 via-[#090705]/40 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                      <p className="font-mono text-[10px] sm:text-[11px] tracking-wider text-[#F7C664] tabular-nums">
                        {warriorArt.index} · Combat Concept
                      </p>
                      <h3 className="mt-0.5 font-editorial text-base sm:text-xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                        {warriorArt.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </figure>
            </div>
          </div>
        </div>

        {/* Concluding Statement */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#F6E9CE]/12 pt-8 md:flex-row md:items-baseline md:justify-between">
          <p className="font-editorial text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F7C664]">
            {BHARAT_ART_STYLE.concludingHeadline}
          </p>
          <p className="max-w-xl font-serif text-sm sm:text-base leading-relaxed text-[#CBB692]">
            {BHARAT_ART_STYLE.concludingDetail}
          </p>
        </div>
      </div>

      {/* Full-Artwork Study Lightbox Modal */}
      {activeLightboxArt && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="art-lightbox-title"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090705]/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#F6E9CE]/15 bg-[#110D09] p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#F7C664] tabular-nums">
                  {activeLightboxArt.index} · {activeLightboxArt.subtitle}
                </p>
                <h3
                  id="art-lightbox-title"
                  className="mt-1 font-editorial text-2xl sm:text-3xl font-bold uppercase text-[#F6E9CE]"
                >
                  {activeLightboxArt.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close artwork viewer"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6E9CE]/20 text-lg text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="mt-5 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-[#090705] p-2">
              <img
                src={activeLightboxArt.src}
                alt={activeLightboxArt.alt}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    cycleShowcaseIndex(
                      lightboxIndex,
                      -1,
                      BHARAT_ART_STYLE.artworks.length,
                    ),
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F6E9CE]/20 px-4 py-2 text-xs font-semibold text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                ← Previous Artwork
              </button>
              <span className="font-mono text-xs text-[#9C8B72] tabular-nums">
                {lightboxIndex + 1} / {BHARAT_ART_STYLE.artworks.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    cycleShowcaseIndex(
                      lightboxIndex,
                      1,
                      BHARAT_ART_STYLE.artworks.length,
                    ),
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F6E9CE]/20 px-4 py-2 text-xs font-semibold text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                Next Artwork →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
