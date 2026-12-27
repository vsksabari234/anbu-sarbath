import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/shop';
import { filterGallery } from '../utils/shopLogic';
import { SpectrumRule } from './BoardArcs';
import { Lightbox } from './Lightbox';
import { SafeImage } from './SafeImage';

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'shop', label: 'Shop & Spaces' },
  { id: 'moments', label: 'Moments' },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => filterGallery(GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="bg-[#FBF8F1] text-[#161D20] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="w-16 mb-4">
              <SpectrumRule />
            </div>
            <p className="text-sm font-semibold text-[#1E6B38] mb-2">
              Shop Gallery
            </p>
            <h2 className="font-display font-bold text-[#161D20] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-tight text-balance">
              Inside Anbu Sarbath.
            </h2>
            <p className="mt-3 text-base text-[#161D20]/74 max-w-xl">
              Real snapshots from our Kottaimedu storefront, preparation counter, chilled drinks, and everyday smiles.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F2EDE2] border border-[#161D20]/10 self-start md:self-auto"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161D20] ${
                    isActive
                      ? 'bg-[#161D20] text-[#7EE86A]'
                      : 'text-[#161D20]/75 hover:text-[#161D20]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive real-photo grid with animated category filter transitions */}
        <div
          key={activeCategory}
          data-testid="gallery-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              style={{ animationDelay: `${Math.min(idx * 45, 260)}ms` }}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View photo: ${item.title}`}
              className="animate-fade-up group relative block w-full aspect-square rounded-2xl overflow-hidden bg-[#F2EDE2] text-left shadow-sm ring-1 ring-[#161D20]/8 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-[#161D20]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161D20]"
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07]"
              />
              {/* Hover scrim with title */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101618]/88 via-[#101618]/22 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#161D20]/80 text-[#7EE86A] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 sm:translate-y-1.5 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100 transition-all duration-300">
                <p className="text-[11px] font-semibold text-[#7EE86A]">
                  {item.categoryLabel}
                </p>
                <p className="font-display text-sm font-bold text-[#FBF8F1] leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
