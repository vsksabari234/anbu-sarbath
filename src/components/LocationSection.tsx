import { Accessibility, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';
import { SpectrumRule } from './BoardArcs';
import { Reveal } from './Reveal';

export function LocationSection() {
  return (
    <section
      id="location"
      className="bg-[#161D20] text-[#FBF8F1] py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Location Info */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="w-16 mb-4">
                <SpectrumRule />
              </div>
              <p className="text-sm font-semibold text-[#7EE86A] mb-2">
                Find Our Store
              </p>
              <h2 className="font-display font-bold text-[#FBF8F1] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-tight text-balance">
                Visit Us in Kallakurichi.
              </h2>
              <p className="mt-4 text-base text-[#FBF8F1]/76 leading-relaxed">
                Drop by Anbu Sarbath along Durugam Road in Kottaimedu for a chilled glass whenever you are nearby.
              </p>

              <div className="mt-8 pt-6 border-t border-[#FBF8F1]/12 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F5C71A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#FBF8F1]">
                      {SHOP_INFO.name} · <span className="font-tamil font-semibold text-[#7EE86A]">{SHOP_INFO.tamilName}</span>
                    </h3>
                    <address className="not-italic mt-1 text-sm text-[#FBF8F1]/82 leading-relaxed">
                      {SHOP_INFO.addressLine1},<br />
                      {SHOP_INFO.addressLine2}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Accessibility className="w-5 h-5 text-[#1ECAD3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#FBF8F1]">
                      Amenities
                    </h3>
                    <p className="mt-1 text-sm text-[#FBF8F1]/80 leading-relaxed">
                      {SHOP_INFO.amenities.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={SHOP_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#101618] bg-[#7EE86A] rounded-full hover:bg-[#6BD856] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1]"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Embedded Google Map */}
          <Reveal delayMs={80} className="lg:col-span-7 flex">
            <div className="w-full min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#1F282C] border border-[#FBF8F1]/12 shadow-xl shadow-black/30 relative">
              <SpectrumRule className="h-[3px] rounded-none" />
              <iframe
                title="Anbu Sarbath Location on Google Maps — Durugam Road, Kottaimedu, Kallakurichi"
                src={SHOP_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
