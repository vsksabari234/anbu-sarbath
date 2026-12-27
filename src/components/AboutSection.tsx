import { Accessibility, MapPin } from 'lucide-react';
import { ABOUT_MEDIA, SHOP_INFO } from '../data/shop';
import { SpectrumRule } from './BoardArcs';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#FBF8F1] text-[#161D20] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Asymmetric real-photo pairing */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden rounded-2xl bg-[#F2EDE2] aspect-[4/4.6] shadow-lg shadow-[#161D20]/10 ring-1 ring-[#161D20]/8">
                <SafeImage
                  src={ABOUT_MEDIA.exterior}
                  alt={ABOUT_MEDIA.exteriorAlt}
                  fallbackTitle="Anbu Sarbath Storefront"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-2xl bg-[#F2EDE2] aspect-[3/4] shadow-lg shadow-[#161D20]/10 ring-1 ring-[#161D20]/8">
                <SafeImage
                  src={ABOUT_MEDIA.interior}
                  alt={ABOUT_MEDIA.interiorAlt}
                  fallbackTitle="Inside Anbu Sarbath"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#161D20]/65">
              Our real storefront and beverage counter on Durugam Road, Kottaimedu.
            </p>
          </Reveal>

          {/* Warm authentic story column */}
          <Reveal delayMs={90} className="lg:col-span-6 order-1 lg:order-2">
            <div className="w-20 mb-5">
              <SpectrumRule />
            </div>

            <p className="text-sm font-semibold text-[#1E6B38] mb-2.5">
              About Anbu Sarbath · <span className="font-tamil font-semibold">அன்பு சர்பத்</span>
            </p>

            <h2 className="font-display font-bold text-[#161D20] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-tight text-balance">
              A Little Refreshment, A Lot of Happiness.
            </h2>

            <p className="mt-6 text-base md:text-[17px] text-[#161D20]/80 leading-relaxed max-w-prose">
              Right along Durugam Road in Kottaimedu, Anbu Sarbath is a welcoming local stop in
              Kallakurichi to pause, cool down, and enjoy a chilled glass of sarbath. True to the
              message on our signboard—<span className="font-semibold text-[#161D20]">“A sip of love”</span>—we
              keep things simple, friendly, and refreshing.
            </p>

            <p className="mt-4 text-base md:text-[17px] text-[#161D20]/80 leading-relaxed max-w-prose">
              Whether you are dropping by alone after a warm afternoon or sharing drinks with
              family and friends in the evening, our counter is ready to serve you a cool break.
            </p>

            <div className="mt-8 pt-6 border-t border-[#161D20]/12 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E92B7F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#161D20]">
                    Easy to Find
                  </h3>
                  <p className="mt-1 text-sm text-[#161D20]/72 leading-snug">
                    {SHOP_INFO.addressLine1}, Kallakurichi
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Accessibility className="w-5 h-5 text-[#13959C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#161D20]">
                    Comfortable Visit
                  </h3>
                  <p className="mt-1 text-sm text-[#161D20]/72 leading-snug">
                    Wheelchair-accessible seating &amp; toilet
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
