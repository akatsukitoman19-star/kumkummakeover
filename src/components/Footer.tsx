import { Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D6B45C]/15">
          <div className="md:col-span-5 space-y-3">
            <a href="#home" aria-label="Back to top" className="inline-block">
              <BrandLogo />
            </a>
            <p className="text-sm text-[#B8B1A5] max-w-sm">
              {BUSINESS_INFO.tagline}. Enhancing natural beauty with refined elegance for every
              cherished occasion.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6B45C] mb-4">Quick Links</p>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#B8B1A5] hover:text-[#F8F2E6] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6B45C] mb-4">Contact</p>
            <p className="flex items-center gap-2.5 text-[#B8B1A5]">
              <MapPin className="w-4 h-4 text-[#D6B45C] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D6B45C] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#F8F2E6] hover:text-[#D6B45C] transition-colors tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-[#D6B45C] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F8F2E6] hover:text-[#D6B45C] transition-colors"
              >
                {BUSINESS_INFO.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8B1A5]">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
