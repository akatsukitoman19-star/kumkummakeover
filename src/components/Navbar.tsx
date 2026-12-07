import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-[#D6B45C]/25'
          : 'bg-[#080808]/85 backdrop-blur-sm border-[#D6B45C]/12'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="inline-flex items-center whitespace-nowrap shrink-0"
          aria-label="Kumkum Make Over Home"
        >
          <BrandLogo compact />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B1A5]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F8F2E6] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#D6B45C] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D6B45C] text-[#080808] hover:bg-[#E9D18A] transition-colors duration-200 rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8F2E6] border border-[#D6B45C]/30 rounded-[2px] hover:border-[#D6B45C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#111010] border-t border-[#D6B45C]/20 px-4 py-5 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#F8F2E6] hover:text-[#D6B45C] border-b border-[#D6B45C]/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={handleMobileBook}
              className="w-full min-h-[46px] px-5 py-3 text-xs font-semibold tracking-wider uppercase bg-[#D6B45C] text-[#080808] hover:bg-[#E9D18A] transition-colors rounded-[2px] cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
