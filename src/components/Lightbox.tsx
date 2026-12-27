import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/shop';
import { getAdjacentIndex } from '../utils/shopLogic';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate(getAdjacentIndex(activeIndex, items.length, 'next'));
      } else if (event.key === 'ArrowLeft') {
        onNavigate(getAdjacentIndex(activeIndex, items.length, 'prev'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || activeIndex === null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo gallery view: ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-[#101618] flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Top toolbar */}
      <div
        className="w-full max-w-4xl flex items-center justify-between gap-4 mb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#FBF8F1]/85">
          <span className="font-semibold text-[#7EE86A]">{activeItem.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo view"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FBF8F1]/12 text-[#FBF8F1] hover:bg-[#7EE86A] hover:text-[#101618] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative w-full max-w-4xl flex items-center justify-between gap-3 sm:gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onNavigate(getAdjacentIndex(activeIndex, items.length, 'prev'))}
          aria-label="Previous photo"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-[#FBF8F1]/12 text-[#FBF8F1] hover:bg-[#7EE86A] hover:text-[#101618] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex-1 flex items-center justify-center min-w-0">
          <div
            key={activeItem.id}
            className="animate-lightbox-in rounded-2xl overflow-hidden shadow-2xl shadow-black/60 ring-1 ring-[#FBF8F1]/12 max-w-full"
          >
            <SafeImage
              src={activeItem.src}
              alt={activeItem.alt}
              loading="eager"
              fallbackTitle={activeItem.title}
              className="block max-w-full max-h-[68vh] w-auto h-auto object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate(getAdjacentIndex(activeIndex, items.length, 'next'))}
          aria-label="Next photo"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-[#FBF8F1]/12 text-[#FBF8F1] hover:bg-[#7EE86A] hover:text-[#101618] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7EE86A]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & mobile prev/next */}
      <div
        className="w-full max-w-4xl mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-display text-lg font-bold text-[#FBF8F1]">
            {activeItem.title}
          </h3>
          <p className="mt-1 text-sm text-[#FBF8F1]/75">
            {activeItem.caption}
          </p>
        </div>

        <div className="flex sm:hidden items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate(getAdjacentIndex(activeIndex, items.length, 'prev'))}
            aria-label="Previous photo"
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-[#FBF8F1]/12 text-sm font-medium text-[#FBF8F1] hover:bg-[#7EE86A] hover:text-[#101618] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(getAdjacentIndex(activeIndex, items.length, 'next'))}
            aria-label="Next photo"
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-[#FBF8F1]/12 text-sm font-medium text-[#FBF8F1] hover:bg-[#7EE86A] hover:text-[#101618] transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
