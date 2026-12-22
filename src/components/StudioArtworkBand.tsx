import { useState } from 'react';

const STUDIO_ARTWORK_SRC =
  '/assets/aistudio/Vishnu_Beneath_Shesha_s_Radiant_Halo_f87b8de2.png';
const STUDIO_ARTWORK_ALT =
  'Lord Vishnu beneath Shesha’s radiant halo with chakra, conch, lotus, and a Sanskrit banner reading Om Namo Bhagavate Vasudevaya';

export function StudioArtworkBand() {
  const [imageBroken, setImageBroken] = useState(false);

  if (imageBroken) return null;

  return (
    <section
      id="artwork"
      aria-label="Swarg Studios featured artwork"
      className="scroll-mt-16 bg-[#F5F4EF] pt-12 pb-0 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="overflow-hidden rounded-[16px] sm:rounded-[22px] border border-[#141413]/10 bg-[#140F0B]">
          <img
            src={STUDIO_ARTWORK_SRC}
            alt={STUDIO_ARTWORK_ALT}
            referrerPolicy="no-referrer"
            onError={() => setImageBroken(true)}
            className="block h-auto w-full aspect-[1672/941] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
