import { SHOP_INFO } from '../data/shop';
import { BoardArcs, SpectrumRule } from './BoardArcs';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Drinks', href: '#drinks' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#101618] text-[#FBF8F1]">
      <SpectrumRule className="h-[3px] rounded-none" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#FBF8F1]/10">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 group"
            >
              <BoardArcs side="left" className="w-5 h-7" />
              <span className="font-display text-2xl font-bold tracking-tight text-[#7EE86A] group-hover:text-[#FBF8F1] transition-colors">
                {SHOP_INFO.name}
              </span>
              <BoardArcs side="right" className="w-5 h-7" />
            </a>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#FBF8F1]/72">
              <span className="font-tamil text-[#F5C71A]">{SHOP_INFO.tamilName}</span>
              <span aria-hidden="true">·</span>
              <span className="italic">“{SHOP_INFO.storeSignTagline}”</span>
              <span aria-hidden="true">·</span>
              <span>{SHOP_INFO.city}, Tamil Nadu</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#FBF8F1]/75">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#7EE86A] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FBF8F1]/62">
          <p>
            © {year} {SHOP_INFO.name} · {SHOP_INFO.fullAddress}
          </p>
          <p className="text-[#FBF8F1]/58 whitespace-nowrap">
            {SHOP_INFO.designerCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
