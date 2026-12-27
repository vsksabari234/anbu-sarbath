import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Drinks', href: '#drinks' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#161D20] border-b border-[#FBF8F1]/10 shadow-md shadow-black/25'
          : 'bg-gradient-to-b from-[#161D20]/90 to-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg md:text-xl font-bold tracking-tight text-[#7EE86A] hover:text-[#FBF8F1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7EE86A]"
        >
          {SHOP_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FBF8F1]/85">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#7EE86A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7EE86A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#location"
            className="btn-sheen hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-[#101618] bg-[#7EE86A] rounded-full hover:bg-[#6BD856] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1]"
          >
            Visit Store
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FBF8F1] hover:text-[#7EE86A] hover:bg-[#FBF8F1]/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A]"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#FBF8F1]/10 bg-[#161D20] px-5 pt-3 pb-6 animate-fade-up"
        >
          <div className="flex flex-col divide-y divide-[#FBF8F1]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#FBF8F1] hover:text-[#7EE86A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#location"
            onClick={() => setMenuOpen(false)}
            className="btn-sheen mt-4 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-bold text-[#101618] bg-[#7EE86A] rounded-full hover:bg-[#6BD856] transition-colors"
          >
            Find Our Store
          </a>
        </nav>
      )}
    </header>
  );
}
