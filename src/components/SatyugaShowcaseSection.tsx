import { useState } from 'react';
import { SATYUGA_HERO_IMAGE } from '../data/agencyData';

export function SatyugaShowcaseSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="satyuga"
      aria-labelledby="satyuga-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#F6E9CE]/10 bg-[#090705]"
    >
      {/* Atmospheric full-bleed world backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        {imageError ? (
          <div className="h-full w-full bg-[radial-gradient(circle_at_60%_30%,#2B1C0E_0%,#090705_75%)]" />
        ) : (
          <img
            src={SATYUGA_HERO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center opacity-70"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0D0906_0%,rgba(9,7,5,0.42)_34%,rgba(9,7,5,0.82)_76%,#090705_100%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[84svh] max-w-[1360px] flex-col justify-end px-5 pt-28 pb-12 sm:px-8 sm:pt-36 sm:pb-16">
        {/* Monumental Flagship Title Block */}
        <div>
          <p className="text-lg sm:text-xl font-medium tracking-wide text-[#F7C664]">
            सत्युग
          </p>
          <h2
            id="satyuga-heading"
            className="mt-2 font-monument text-[clamp(4.2rem,14vw,10.2rem)] font-normal leading-[0.88] tracking-normal text-[#F6E9CE] drop-shadow-[0_10px_32px_rgba(0,0,0,0.75)]"
          >
            Satyuga
          </h2>
        </div>

        {/* Premise */}
        <p className="mt-8 max-w-2xl font-serif text-lg sm:text-xl leading-relaxed text-[#E5D6BC] text-balance">
          An original mythic action-RPG set in ancient Bharat. Carved sandstone
          sanctums, celestial archery, and mythic battles built from the ground up.
        </p>
      </div>
    </section>
  );
}
