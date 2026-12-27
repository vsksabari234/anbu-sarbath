import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowDownRight, ChevronDown, MapPin } from 'lucide-react';
import { DRINKS_MENU, SHOP_INFO } from '../data/shop';
import { BoardArcs } from './BoardArcs';
import { LimeSlice } from './LimeAccent';
import { SafeImage } from './SafeImage';

interface HeroSlide {
  id: string;
  label: string;
  tamil: string;
  eyebrow: string;
  image: string;
  alt: string;
  accent: string;
  glow: string;
  positionClass?: string;
}

const SLIDE_DURATION_MS = 4800;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'lime-sarbath',
    label: 'Chilled Lime Sarbath',
    tamil: 'லெமன் சர்பத்',
    eyebrow: 'House Signature',
    image: DRINKS_MENU[0].image ?? '/src/assets/images/lime_sarbath_sr_1798354720716.jpg',
    alt: 'Chilled Anbu Sarbath lime sarbath glass with fresh lime garnish against evening lights in Kallakurichi',
    accent: '#7EE86A',
    glow: 'rgba(126, 232, 106, 0.22)',
    positionClass: 'object-[50%_10%]',
  },
  {
    id: 'orange-refreshment',
    label: 'Orange Refreshment',
    tamil: 'ஆரஞ்சு குளிர்பானம்',
    eyebrow: 'Citrus Duo',
    image: DRINKS_MENU[3].image ?? '/src/assets/images/orange_refreshment_hq_1798355366717.jpg',
    alt: 'Two glasses of orange refreshment with crossed straws, orange slices, and mint at Anbu Sarbath',
    accent: '#F58B23',
    glow: 'rgba(245, 139, 35, 0.22)',
  },
  {
    id: 'classic-mint-lime',
    label: 'Lime & Mint Sarbath',
    tamil: 'புதினா சர்பத்',
    eyebrow: 'Evening Favourite',
    image: DRINKS_MENU[2].image ?? '/src/assets/images/lime_classic_hq_1798355364022.jpg',
    alt: 'Frosty tall glass of classic lime sarbath with lime slice and mint on a dark slate counter',
    accent: '#F5C71A',
    glow: 'rgba(245, 199, 26, 0.18)',
  },
];

const FIZZ_BUBBLES = [
  { left: '62%', bottom: '18%', size: 8, duration: '7s', delay: '0s', color: '#7EE86A' },
  { left: '72%', bottom: '10%', size: 6, duration: '8.5s', delay: '1.6s', color: '#1ECAD3' },
  { left: '88%', bottom: '22%', size: 10, duration: '9s', delay: '0.8s', color: '#F5C71A' },
  { left: '54%', bottom: '26%', size: 5, duration: '6.5s', delay: '2.4s', color: '#FBF8F1' },
  { left: '94%', bottom: '14%', size: 7, duration: '8s', delay: '3.2s', color: '#E92B7F' },
  { left: '46%', bottom: '12%', size: 6, duration: '7.5s', delay: '1.1s', color: '#F58B23' },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-[#161D20] text-[#FBF8F1] pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-16 flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle geometric lattice accent inspired by the storefront yellow wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[46%] bg-lattice-subtle opacity-45 [mask-image:linear-gradient(to_left,black_15%,transparent_90%)]"
      />

      {/* Soft ambient studio spotlight synced to the active featured drink */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-8%] lg:right-[4%] -translate-y-1/2 w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeSlide.glow }}
      />

      {/* Lightweight rising effervescent sarbath bubbles */}
      <div aria-hidden="true" className="pointer-events-none hidden md:block absolute inset-0 overflow-hidden">
        {FIZZ_BUBBLES.map((b, i) => (
          <span
            key={i}
            className="absolute rounded-full animate-fizz"
            style={
              {
                left: b.left,
                bottom: b.bottom,
                width: `${b.size}px`,
                height: `${b.size}px`,
                border: `1.5px solid ${b.color}`,
                '--fizz-duration': b.duration,
                '--fizz-delay': b.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Subtle floating botanical lime accents */}
      <LimeSlice
        variant="filled"
        className="pointer-events-none hidden sm:block absolute -top-10 -right-12 w-56 h-56 opacity-40 animate-float-slow"
      />
      <LimeSlice
        variant="outline"
        className="pointer-events-none hidden lg:block absolute bottom-12 left-[3%] w-24 h-24 opacity-35 animate-float-alt"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Iconic signboard arc lockup echoing "அன்பு சர்பத் — A sip of love" */}
            <div className="inline-flex items-center gap-2.5 self-start mb-5 animate-fade-up">
              <BoardArcs side="left" className="w-7 h-9 sm:w-8 sm:h-10 shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-tamil text-xl sm:text-2xl font-bold text-[#7EE86A] tracking-wide">
                  {SHOP_INFO.tamilName}
                </span>
                <span className="text-xs font-medium tracking-wide text-[#FBF8F1]/82">
                  ANBU SARBATH · <span className="italic text-[#F5C71A]">“{SHOP_INFO.storeSignTagline}”</span>
                </span>
              </div>
              <BoardArcs side="right" className="w-7 h-9 sm:w-8 sm:h-10 shrink-0" />
            </div>

            <h1 className="font-display font-extrabold text-[#FBF8F1] text-[clamp(2.45rem,5.1vw,4.3rem)] leading-[1.03] tracking-tight text-balance max-w-xl animate-fade-up" style={{ animationDelay: '60ms' }}>
              A Refreshing Taste of Happiness.
            </h1>

            <p className="mt-5 text-base md:text-lg text-[#FBF8F1]/80 leading-relaxed max-w-lg animate-fade-up" style={{ animationDelay: '120ms' }}>
              Discover refreshing drinks and delightful flavours at Anbu Sarbath.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 animate-fade-up" style={{ animationDelay: '180ms' }}>
              <a
                href="#drinks"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#101618] bg-[#7EE86A] rounded-full hover:bg-[#6BD856] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1]"
              >
                <span>Explore Our Drinks</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#location"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FBF8F1] border border-[#FBF8F1]/28 rounded-full hover:border-[#F5C71A] hover:text-[#F5C71A] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C71A]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Find Our Store</span>
              </a>
            </div>

            {/* Quiet unboxed location line */}
            <div className="mt-9 pt-5 border-t border-[#FBF8F1]/12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#FBF8F1]/72">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-0.5">
                <span>{SHOP_INFO.addressLine1}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{SHOP_INFO.city}, Tamil Nadu – 606202</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Hero Pour Showcase */}
          <div
            className="lg:col-span-5 relative flex flex-col items-center lg:items-stretch"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative z-10 w-full max-w-md mx-auto lg:max-w-none">
              {/* Main Showcase Frame */}
              <div className="relative aspect-[4/4.35] lg:aspect-[4/4.65] lg:max-h-[520px] w-full rounded-2xl overflow-hidden bg-[#101618] shadow-2xl shadow-black/50 ring-1 ring-[#FBF8F1]/12">
                {/* Animated drink-color progress strip across top edge */}
                <div aria-hidden="true" className="absolute top-0 inset-x-0 z-20 h-[3px] bg-[#FBF8F1]/12">
                  <div
                    key={`${activeSlide.id}-${isPaused}`}
                    className={`h-full ${isPaused ? '' : 'animate-hero-progress'}`}
                    style={
                      {
                        backgroundColor: activeSlide.accent,
                        '--hero-duration': `${SLIDE_DURATION_MS}ms`,
                        transform: isPaused ? 'scaleX(1)' : undefined,
                      } as CSSProperties
                    }
                  />
                </div>

                <SafeImage
                  key={activeSlide.id}
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle={activeSlide.label}
                  className={`w-full h-full object-cover animate-hero-img-in ${activeSlide.positionClass ?? 'object-center'}`}
                />

                {/* Subtle bottom scrim for crisp caption readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101618]/92 via-[#101618]/42 to-transparent"
                />

                <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-3">
                  <div>
                    <p
                      className="text-xs font-semibold transition-colors duration-300"
                      style={{ color: activeSlide.accent }}
                    >
                      {activeSlide.eyebrow}
                    </p>
                    <p className="font-display text-lg font-bold text-[#FBF8F1] leading-snug">
                      {activeSlide.label}
                    </p>
                  </div>
                  <span className="font-tamil text-sm font-semibold text-[#F5C71A] whitespace-nowrap">
                    {activeSlide.tamil}
                  </span>
                </div>
              </div>

              {/* Clean thumbnail selector strip below the hero frame */}
              <div
                role="tablist"
                aria-label="Featured drinks preview"
                className="mt-3.5 grid grid-cols-3 gap-2.5"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Preview ${slide.label}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex items-center gap-2 p-1.5 rounded-xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A] ${
                        isActive
                          ? 'bg-[#1F282C] border-[#FBF8F1]/28 shadow-md shadow-black/25'
                          : 'bg-[#1F282C]/45 border-[#FBF8F1]/10 hover:border-[#FBF8F1]/25 hover:bg-[#1F282C]/80'
                      }`}
                    >
                      <span className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 bg-[#101618]">
                        <SafeImage
                          src={slide.image}
                          alt=""
                          loading="eager"
                          className="w-full h-full object-cover object-center"
                        />
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[2.5px]"
                            style={{ backgroundColor: slide.accent }}
                          />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block text-[11px] font-semibold leading-tight truncate transition-colors ${
                            isActive ? 'text-[#FBF8F1]' : 'text-[#FBF8F1]/68 group-hover:text-[#FBF8F1]'
                          }`}
                        >
                          {slide.label.replace('Chilled ', '').replace(' Sarbath', '').replace(' Refreshment', '')}
                        </span>
                        <span
                          className="block font-tamil text-[10px] leading-tight truncate mt-0.5"
                          style={{ color: isActive ? slide.accent : 'rgba(251,248,241,0.45)' }}
                        >
                          {slide.tamil.split(' ')[0]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle lime slice ring tucked behind top-left corner of hero frame */}
            <LimeSlice
              variant="outline"
              className="pointer-events-none hidden sm:block absolute -top-6 -left-7 w-20 h-20 opacity-55 animate-float-slow"
            />
          </div>
        </div>
      </div>

      {/* Subtle desktop scroll cue */}
      <a
        href="#about"
        aria-label="Scroll down to About Anbu Sarbath"
        className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF8F1]/52 hover:text-[#7EE86A] transition-colors absolute bottom-5 left-1/2 -translate-x-1/2 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A]"
      >
        <span>Scroll to explore</span>
        <ChevronDown className="w-3.5 h-3.5 animate-scroll-bob" aria-hidden="true" />
      </a>
    </section>
  );
}
