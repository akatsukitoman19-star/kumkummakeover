import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { BUSINESS_INFO } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-[#080808] overflow-hidden border-b border-[#D6B45C]/15"
    >
      {/* Subtle warm radial gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(214,180,92,0.38) 0%, rgba(8,8,8,0) 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Typographic Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#D6B45C] mb-5">
              {BUSINESS_INFO.name} <span aria-hidden="true" className="mx-2 text-[#B88A32]">·</span>{' '}
              <span className="text-[#B8B1A5]">{BUSINESS_INFO.location}</span>
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.06] font-semibold text-[#F8F2E6] tracking-tight mb-6">
              Beauty That Tells{' '}
              <span className="italic font-normal gold-gradient-text">Your Story.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#B8B1A5] max-w-xl leading-relaxed mb-9">
              Professional makeup artistry for your most special moments. Enhance your beauty,
              reveal your confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#D6B45C] text-[#080808] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#E9D18A] transition-colors duration-200 rounded-[2px] whitespace-nowrap cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                Book Your Appointment
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 border border-[#D6B45C]/45 text-[#F8F2E6] text-xs sm:text-sm font-medium tracking-wider uppercase hover:border-[#D6B45C] hover:text-[#E9D18A] transition-colors duration-200 rounded-[2px] whitespace-nowrap"
              >
                Explore Our Work
                <ArrowDownRight className="w-4 h-4 text-[#D6B45C]" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Dominant Bridal Photography Frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[360px] sm:min-h-[460px] lg:min-h-[540px] p-2 sm:p-3 border border-[#D6B45C]/30 bg-[#111010] rounded-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              <div className="relative w-full h-full overflow-hidden border border-[#D6B45C]/20">
                <SafeImage
                  src={MEDIA_ASSETS.heroBridal}
                  alt="Indian bride wearing traditional crimson and gold lehenga with luminous bridal makeup by Kumkum Make Over"
                  fallbackTitle="Kumkum Make Over Bridal Editorial"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F8F2E6]/90">
                  <span className="font-serif italic text-sm text-[#E9D18A]">
                    Signature Bridal Artistry
                  </span>
                  <span className="text-[#B8B1A5] tracking-wider uppercase text-[11px]">
                    Lucknow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
