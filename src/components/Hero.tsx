import type { CSSProperties } from 'react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { HERO_MEDIA, SHOP_INFO } from '../data/shop';
import { BoardArcs, SpectrumRule } from './BoardArcs';
import { LimeSlice } from './LimeAccent';
import { SafeImage } from './SafeImage';

const FIZZ_BUBBLES = [
  { left: '62%', bottom: '18%', size: 8, duration: '7s', delay: '0s', color: '#7EE86A' },
  { left: '72%', bottom: '10%', size: 6, duration: '8.5s', delay: '1.6s', color: '#1ECAD3' },
  { left: '88%', bottom: '22%', size: 10, duration: '9s', delay: '0.8s', color: '#F5C71A' },
  { left: '54%', bottom: '26%', size: 5, duration: '6.5s', delay: '2.4s', color: '#FBF8F1' },
  { left: '94%', bottom: '14%', size: 7, duration: '8s', delay: '3.2s', color: '#E92B7F' },
  { left: '46%', bottom: '12%', size: 6, duration: '7.5s', delay: '1.1s', color: '#F58B23' },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-[#161D20] text-[#FBF8F1] pt-24 pb-16 md:pt-28 md:pb-20 flex items-center overflow-hidden"
    >
      {/* Subtle geometric lattice accent inspired by the storefront yellow wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[46%] bg-lattice-subtle opacity-45 [mask-image:linear-gradient(to_left,black_15%,transparent_90%)]"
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
        className="pointer-events-none hidden lg:block absolute bottom-10 left-[3%] w-24 h-24 opacity-35 animate-float-alt"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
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

            <h1 className="font-display font-extrabold text-[#FBF8F1] text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.03] tracking-tight text-balance max-w-xl">
              A Refreshing Taste of Happiness.
            </h1>

            <p className="mt-6 text-base md:text-lg text-[#FBF8F1]/80 leading-relaxed max-w-lg">
              Discover refreshing drinks and delightful flavours at Anbu Sarbath.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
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
            <div className="mt-10 pt-6 border-t border-[#FBF8F1]/12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#FBF8F1]/72">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <span>{SHOP_INFO.addressLine1}</span>
                <span aria-hidden="true">·</span>
                <span>{SHOP_INFO.city}, Tamil Nadu – 606202</span>
              </div>
            </div>
          </div>

          {/* Right Hero Photography Column */}
          <div className="lg:col-span-5 relative flex items-stretch justify-center">
            <div className="relative z-10 w-full max-w-md mx-auto lg:max-w-none aspect-[4/4.6] lg:aspect-auto lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#1F282C] shadow-2xl shadow-black/45 ring-1 ring-[#FBF8F1]/10">
              <SpectrumRule className="absolute top-0 inset-x-0 z-20 rounded-none h-[4px]" />
              <SafeImage
                src={HERO_MEDIA.mainImage}
                alt={HERO_MEDIA.mainAlt}
                loading="eager"
                fetchPriority="high"
                fallbackTitle="Anbu Sarbath Lime Sarbath"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
              {/* Subtle measured scrim at bottom for crisp caption readability */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101618]/90 via-[#101618]/40 to-transparent"
              />
              <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#7EE86A]">House Signature</p>
                  <p className="font-display text-lg font-bold text-[#FBF8F1] leading-snug">
                    Chilled Lime Sarbath
                  </p>
                </div>
                <span className="font-tamil text-sm font-semibold text-[#F5C71A] whitespace-nowrap">
                  அன்பு சர்பத்
                </span>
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
    </section>
  );
}
