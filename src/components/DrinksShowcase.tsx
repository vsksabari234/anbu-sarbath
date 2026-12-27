import { useMemo, useState } from 'react';
import { Citrus } from 'lucide-react';
import { DRINKS_MENU, type DrinkCategory } from '../data/shop';
import { filterDrinks } from '../utils/shopLogic';
import { SpectrumRule } from './BoardArcs';
import { SafeImage } from './SafeImage';

const DRINK_TABS: { id: DrinkCategory; label: string }[] = [
  { id: 'all', label: 'All Drinks' },
  { id: 'lime', label: 'Lime Specials' },
  { id: 'other', label: 'Orange & More' },
];

const DRINK_ACCENTS: Record<string, string> = {
  'lime-sarbath': '#7EE86A',
  'sabja-lime-sarbath': '#1ECAD3',
  'classic-mint-lime': '#F5C71A',
  'orange-refreshment': '#F58B23',
  'other-available-drinks': '#E92B7F',
};

export function DrinksShowcase() {
  const [activeCategory, setActiveCategory] = useState<DrinkCategory>('all');

  const visibleDrinks = useMemo(
    () => filterDrinks(DRINKS_MENU, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="drinks"
      className="relative bg-[#161D20] text-[#FBF8F1] py-20 md:py-28 scroll-mt-16 overflow-hidden"
    >
      {/* Subtle geometric lattice glow echo in top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 bg-lattice-subtle opacity-25 [mask-image:radial-gradient(circle_at_top_left,black_10%,transparent_72%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="w-16 mb-4">
              <SpectrumRule />
            </div>
            <p className="text-sm font-semibold text-[#7EE86A] mb-2">
              Our Drinks Menu
            </p>
            <h2 className="font-display font-bold text-[#FBF8F1] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-tight text-balance">
              Freshly Poured, Served Chilled.
            </h2>
            <p className="mt-3 text-base text-[#FBF8F1]/74 max-w-xl">
              Explore our signature lime sarbath, orange refreshment, and in-store favourites. Ask at the counter for current prices.
            </p>
          </div>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter drinks by category"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#1F282C] border border-[#FBF8F1]/10 self-start md:self-auto shrink-0"
          >
            {DRINK_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A] ${
                    isActive
                      ? 'bg-[#7EE86A] text-[#101618]'
                      : 'text-[#FBF8F1]/80 hover:text-[#FBF8F1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product cards grid with smooth category transition */}
        <div
          key={activeCategory}
          data-testid="drinks-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {visibleDrinks.map((drink, index) => {
            const isWideFeature = activeCategory === 'all' && !drink.image;
            const accent = DRINK_ACCENTS[drink.id] ?? '#7EE86A';
            return (
              <article
                key={drink.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className={`animate-fade-up group h-full flex rounded-2xl overflow-hidden bg-[#1F282C] border border-[#FBF8F1]/10 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FBF8F1]/28 hover:shadow-xl hover:shadow-black/30 ${
                  isWideFeature ? 'sm:col-span-2 lg:col-span-2 flex-col md:flex-row' : 'flex-col'
                }`}
              >
                {drink.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#101618]">
                    <SafeImage
                      src={drink.image}
                      alt={drink.imageAlt}
                      fallbackTitle={drink.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ backgroundColor: accent }}
                    />
                  </div>
                ) : (
                  <div
                    className={`relative bg-[#273237] bg-lattice-subtle flex flex-col items-center justify-center p-8 text-center ${
                      isWideFeature ? 'md:w-[46%] shrink-0 min-h-[220px]' : 'aspect-[4/3]'
                    }`}
                  >
                    <Citrus className="w-12 h-12 text-[#F5C71A] mb-3 transition-transform duration-500 group-hover:rotate-12" strokeWidth={1.6} aria-hidden="true" />
                    <p className="font-display text-xl font-bold text-[#FBF8F1]">
                      Daily Counter Selection
                    </p>
                    <p className="mt-2 text-sm text-[#FBF8F1]/75 max-w-[26ch]">
                      Drop by our Durugam Road counter to see what’s chilled today.
                    </p>
                  </div>
                )}

                <div className={`flex flex-col flex-1 ${isWideFeature ? 'p-7 md:p-9 justify-center' : 'p-6'}`}>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold" style={{ color: accent }}>
                      {drink.categoryLabel}
                    </span>
                    {drink.tamilLabel && (
                      <>
                        <span className="text-[#FBF8F1]/35" aria-hidden="true">·</span>
                        <span className="font-tamil text-[#FBF8F1]/82">{drink.tamilLabel}</span>
                      </>
                    )}
                  </div>

                  <h3 className={`mt-2 font-display font-bold text-[#FBF8F1] leading-snug ${isWideFeature ? 'text-2xl' : 'text-xl'}`}>
                    {drink.name}
                  </h3>

                  <p className="mt-2.5 text-sm md:text-[15px] text-[#FBF8F1]/76 leading-relaxed flex-1">
                    {drink.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#FBF8F1]/10 flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#F5C71A] tabular-nums">
                      {drink.priceLabel}
                    </span>
                    <span className="text-xs font-medium text-[#FBF8F1]/65 whitespace-nowrap">
                      Served in store
                    </span>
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
