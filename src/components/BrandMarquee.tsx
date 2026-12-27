import { SHOP_INFO } from '../data/shop';

const MARQUEE_ITEMS = [
  { text: SHOP_INFO.tamilName, isTamil: true, accent: 'text-[#7EE86A]' },
  { text: 'A sip of love', isTamil: false, accent: 'text-[#FBF8F1]' },
  { text: 'Lime Sarbath', isTamil: false, accent: 'text-[#F5C71A]' },
  { text: 'Sabja Sarbath', isTamil: false, accent: 'text-[#1ECAD3]' },
  { text: 'Orange Refreshment', isTamil: false, accent: 'text-[#F58B23]' },
  { text: 'Kallakurichi', isTamil: false, accent: 'text-[#E92B7F]' },
  { text: 'Durugam Road, Kottaimedu', isTamil: false, accent: 'text-[#FBF8F1]/85' },
];

export function BrandMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrap relative bg-[#101618] border-y border-[#FBF8F1]/10 py-3.5 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span
                  className={`px-5 text-sm font-semibold tracking-wide whitespace-nowrap ${
                    item.isTamil ? 'font-tamil text-base' : 'font-display'
                  } ${item.accent}`}
                >
                  {item.text}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBF8F1]/25 shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
