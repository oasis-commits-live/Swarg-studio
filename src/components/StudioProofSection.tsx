import { STUDIO_PROOF_METRICS } from '../data/agencyData';

export function StudioProofSection() {
  return (
    <section
      id="satyuga-proof"
      aria-labelledby="proof-heading"
      className="scroll-mt-16 bg-[#090705] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#F7C664] uppercase">
            Built in India
          </p>
          <h2
            id="proof-heading"
            className="mt-2 font-editorial text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.98] tracking-tight text-[#F6E9CE] text-balance"
          >
            Ancient Bharat.{' '}
            <span className="text-[#F7C664]">Next-gen craft.</span>
          </h2>
          <p className="mt-5 font-serif text-base sm:text-lg leading-relaxed text-[#CBB692]">
            Swarg builds original Indian video games with complete creative
            conviction—uniting monumental temple architecture, kinetic combat, and
            mythic storytelling in Satyuga.
          </p>
        </div>

        {/* Hairline 4-Column Proof Strip */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-[#F6E9CE]/12 border-y border-[#F6E9CE]/12 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {STUDIO_PROOF_METRICS.map((item) => (
            <div key={item.value} className="px-0 py-7 sm:px-6 lg:first:pl-0">
              <strong className="block font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#F7C664] tabular-nums">
                {item.value}
              </strong>
              <p className="mt-2 font-serif text-xs sm:text-sm text-[#CBB692]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
