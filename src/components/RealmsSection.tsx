import { useRef, useState } from 'react';
import { REALM_LANDMARKS } from '../data/agencyData';

export function RealmsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="realms"
      aria-labelledby="realms-heading"
      className="scroll-mt-16 bg-[#090705] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column (Sticky on Desktop) */}
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-24">
            <h2
              id="realms-heading"
              className="font-editorial text-[clamp(2.6rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.95] tracking-tight text-[#F6E9CE] text-balance"
            >
              Ancient Bharat,{' '}
              <span className="block text-[#F7C664]">to scale.</span>
            </h2>

            <p className="mt-5 font-serif text-base leading-relaxed text-[#CBB692]">
              Every citadel, forest gorge, stepwell, and royal courtyard in Satyuga
              is grounded in classical Indian architecture—built for exploration
              and vertical traversal.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                aria-label="Scroll realms left"
                onClick={() => scrollTrack(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6E9CE]/20 text-base text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Scroll realms right"
                onClick={() => scrollTrack(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6E9CE]/20 text-base text-[#F6E9CE] hover:border-[#F7C664] hover:text-[#F7C664] transition-colors cursor-pointer"
              >
                →
              </button>
              <span className="ml-2 text-xs tracking-wider text-[#8C7B63]">
                Scroll across realms
              </span>
            </div>
          </div>

          {/* Right Horizontal Gallery Rail */}
          <div className="min-w-0 lg:col-span-8">
            <div
              ref={trackRef}
              tabIndex={0}
              aria-label="Sacred realms of Satyuga"
              className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus-visible:outline-[#F7C664]"
            >
              {REALM_LANDMARKS.map((realm) => (
                <figure
                  key={realm.id}
                  className="w-[82vw] max-w-[460px] shrink-0 snap-start sm:w-[420px]"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#F6E9CE]/10 bg-[#14100B]">
                    {brokenIds[realm.id] ? (
                      <div className="flex h-full items-center justify-center p-6 text-sm text-[#B6A58B]">
                        {realm.title}
                      </div>
                    ) : (
                      <img
                        src={realm.image}
                        alt={realm.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [realm.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <figcaption className="mt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-editorial text-2xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                        {realm.title}
                      </span>
                      <span className="text-sm font-medium text-[#F7C664] shrink-0">
                        {realm.devanagari}
                      </span>
                    </div>
                    <p className="mt-1.5 font-serif text-sm leading-relaxed text-[#A8977D]">
                      {realm.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
