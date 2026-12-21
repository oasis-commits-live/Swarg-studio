import { COMING_SOON_SECTIONS } from '../data/agencyData';

export function ProductionNoticeSection() {
  return (
    <section
      id="gameplay"
      aria-labelledby="production-notice-heading"
      className="scroll-mt-16 border-y border-[#F6E9CE]/10 bg-[#090705] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F7C664] uppercase">
              In Production · Satyuga
            </p>
            <h2
              id="production-notice-heading"
              className="mt-2 font-editorial text-[clamp(2rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.0] tracking-tight text-[#F6E9CE] text-balance"
            >
              Gameplay &amp; <span className="text-[#F7C664]">Straight out of Satyuga</span>
            </h2>
          </div>
          <p className="max-w-md font-serif text-sm sm:text-base text-[#CBB692]">
            Full showcases are held back while core systems and visual craft are shaped inside the studio.
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-[#F6E9CE]/12 border-y border-[#F6E9CE]/12 md:grid-cols-2 md:divide-y-0 md:divide-x">
          {COMING_SOON_SECTIONS.map((item) => (
            <div
              key={item.id}
              id={item.id === 'arsenal' ? 'arsenal' : undefined}
              className="scroll-mt-20 py-8 md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-mono text-xs tracking-wider text-[#9C8B72] tabular-nums">
                {item.label}
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F6E9CE]">
                {item.title}
              </h3>
              <p className="mt-3 font-serif text-base sm:text-lg leading-relaxed text-[#F7C664]">
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
