import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface PortfolioProps {
  onBookService: (serviceTitle: string) => void;
}

export function Portfolio({ onBookService }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem: PortfolioItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  const handleFilterChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section id="portfolio" className="bg-[#111010] py-16 sm:py-24 border-b border-[#D6B45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
              Our Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight">
              The Art of{' '}
              <span className="italic font-normal gold-gradient-text">Transformation</span>
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter makeup portfolio by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-wider uppercase rounded-[2px] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D6B45C] text-[#080808] border-[#D6B45C] font-semibold'
                      : 'bg-[#080808] text-[#B8B1A5] border-[#D6B45C]/25 hover:border-[#D6B45C]/65 hover:text-[#F8F2E6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View full size image of ${item.title}`}
              className="group relative text-left bg-[#080808] border border-[#D6B45C]/25 hover:border-[#D6B45C]/70 transition-colors duration-200 rounded-[2px] overflow-hidden cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent opacity-90"
              />

              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 bg-[#080808]/75 border border-[#D6B45C]/40 text-[#E9D18A] opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-[2px]"
              >
                <Expand className="w-4 h-4" strokeWidth={1.75} />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6B45C] mb-1">
                  {item.category}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F8F2E6] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#B8B1A5] mt-1">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#B8B1A5]/80 text-center sm:text-left">
          Curated bridal, ceremony, and hairstyling visual showcase · Click any frame to inspect
          in full resolution.
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#111010] border border-[#D6B45C]/40 rounded-[2px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D6B45C]/20">
              <div>
                <span className="text-xs tracking-wider uppercase text-[#D6B45C]">
                  {activeItem.category}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#B88A32]">
                  ·
                </span>
                <span className="font-serif text-lg text-[#F8F2E6]">{activeItem.title}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 text-[#F8F2E6] hover:text-[#D6B45C] border border-[#D6B45C]/25 hover:border-[#D6B45C] rounded-[2px] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#080808] flex items-center justify-center p-4 sm:p-6">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain border border-[#D6B45C]/20"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous look"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#080808]/85 border border-[#D6B45C]/40 text-[#F8F2E6] hover:text-[#D6B45C] hover:border-[#D6B45C] rounded-[2px] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next look"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#080808]/85 border border-[#D6B45C]/40 text-[#F8F2E6] hover:text-[#D6B45C] hover:border-[#D6B45C] rounded-[2px] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-[#D6B45C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#B8B1A5]">{activeItem.subtitle}</p>
              <button
                type="button"
                onClick={() => {
                  const matchedService = activeItem.serviceMatch;
                  setSelectedIndex(null);
                  onBookService(matchedService);
                }}
                className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 bg-[#D6B45C] text-[#080808] text-xs font-semibold tracking-wider uppercase hover:bg-[#E9D18A] transition-colors rounded-[2px] whitespace-nowrap cursor-pointer"
              >
                Enquire for Similar Look
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
