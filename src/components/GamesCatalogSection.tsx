import { useState } from 'react';
import { STUDIO_PRODUCTS } from '../data/studioData';
import { SectionShareLink } from './SectionShareLink';

interface GamesCatalogSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSatyuga: () => void;
}

export function GamesCatalogSection({
  onNavigateSection,
  onOpenSatyuga,
}: GamesCatalogSectionProps) {
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  return (
    <section
      id="products"
      aria-labelledby="studio-products-heading"
      className="scroll-mt-16 bg-[#F5F4EF] pb-24 sm:pb-32 lg:pb-40 font-[family-name:var(--font-studio)] text-[#141413]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Clear high-contrast editorial section heading */}
        <div className="flex flex-col gap-5 border-t border-[#141413]/15 pt-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[14px] font-semibold tracking-[0.02em] text-[#D93829]">
                Our games
              </p>
              <SectionShareLink route="home" sectionId="products" label="Our Games" />
            </div>
            <h2
              id="studio-products-heading"
              className="mt-3 font-[family-name:var(--font-studio-display)] text-[clamp(2.2rem,4.4vw,3.85rem)] font-normal leading-[1.5] tracking-[0.02em] text-[#141413] text-balance"
            >
              Made for the fun of playing
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-[1.68] text-[#353430]">
            Swarg Studios makes original games from India for players around the
            globe—built simply for the joy of playing them. Handle With Care
            launches first on itch.io soon, with Satyuga also on the way.
          </p>
        </div>

        {/* Staggered asymmetric gallery spreads */}
        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {STUDIO_PRODUCTS.map((product, idx) => {
            const isSatyuga = product.id === 'satyuga';
            const reversed = idx === 1;

            return (
              <article
                key={product.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`lg:col-span-7 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      isSatyuga
                        ? onOpenSatyuga()
                        : onNavigateSection('handle-with-care')
                    }
                    className="group block w-full overflow-hidden rounded-[22px] bg-[#E5E2D8] text-left cursor-pointer sm:rounded-[26px]"
                    aria-label={
                      isSatyuga
                        ? 'Open the official Satyuga website'
                        : 'Jump to Handle With Care showcase'
                    }
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      {brokenIds[product.id] ? (
                        <div className="flex h-full items-center justify-center p-8 text-[15px] text-[#5C5B55]">
                          {product.title}
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenIds((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                  </button>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[13px] text-[#76756E]">
                    <span className="font-[family-name:var(--font-mono)] tabular-nums">
                      {product.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{product.status}</span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-studio-display)] text-[clamp(1.9rem,3.4vw,3rem)] font-normal leading-[1.5] tracking-[0.02em] text-[#141413]">
                    {product.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] font-medium text-[#5C5B55]">
                    {product.subtitle} <span aria-hidden="true">·</span> {product.genre}
                  </p>

                  <p className="mt-6 max-w-md text-[15px] leading-[1.68] text-[#45443F]">
                    {product.summary}
                  </p>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() =>
                        isSatyuga
                          ? onOpenSatyuga()
                          : onNavigateSection('handle-with-care')
                      }
                      className={`inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[14px] font-medium transition-colors cursor-pointer ${
                        isSatyuga
                          ? 'bg-[#141413] text-[#F5F4EF] hover:bg-[#D93829]'
                          : 'border border-[#141413]/20 bg-transparent text-[#141413] hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F4EF]'
                      }`}
                    >
                      <span>
                        {isSatyuga ? 'Visit Satyuga website' : 'Explore Handle With Care'}
                      </span>
                      <span aria-hidden="true">{isSatyuga ? '↗' : '↓'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
