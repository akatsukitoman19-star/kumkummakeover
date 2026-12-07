import { MapPin } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { BUSINESS_INFO } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function About() {
  return (
    <section id="about" className="bg-[#111010] py-16 sm:py-24 border-b border-[#D6B45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Artist Portrait */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:mx-0 p-2.5 border border-[#D6B45C]/30 bg-[#080808] rounded-[2px]">
              <div className="aspect-[3/4] overflow-hidden border border-[#D6B45C]/20">
                <SafeImage
                  src={MEDIA_ASSETS.artistPortrait}
                  alt="Makeup artist portrait for Kumkum Make Over in black attire holding luxury gold brushes"
                  fallbackTitle="Kumkum Make Over"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Editorial Story */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
                About the Artist
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight">
                Meet Your <span className="italic font-normal gold-gradient-text">Makeup Artist</span>
              </h2>
            </div>

            <div className="gold-divider w-24" aria-hidden="true" />

            <p className="text-base sm:text-lg text-[#F8F2E6]/90 leading-relaxed max-w-2xl">
              Every face has its own beauty. Our approach is to enhance your natural features and
              create a look that makes you feel confident, comfortable and beautiful.
            </p>

            <p className="text-sm sm:text-base text-[#B8B1A5] leading-relaxed max-w-2xl">
              At {BUSINESS_INFO.name}, every bridal and occasion look is thoughtfully tailored to
              suit your skin tone, attire, and celebration lighting—serving clients across{' '}
              {BUSINESS_INFO.serviceArea}.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-[#E9D18A]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D6B45C]" strokeWidth={1.75} aria-hidden="true" />
                {BUSINESS_INFO.location}
              </span>
              <span aria-hidden="true" className="text-[#D6B45C]/40">
                ·
              </span>
              <span className="text-[#B8B1A5]">Studio &amp; On-Location Artistry</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
