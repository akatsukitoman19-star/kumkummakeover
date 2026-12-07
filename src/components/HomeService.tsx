import { Home, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteContent';

export function HomeService() {
  const homeServiceWhatsApp = buildWhatsAppUrl(
    'Hello Kumkum Make Over, I would like to enquire about Home Service makeup booking in Lucknow.'
  );

  return (
    <section className="relative bg-[#111010] py-16 sm:py-20 border-b border-[#D6B45C]/15 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(214,180,92,0.16) 0%, rgba(17,16,16,0) 70%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 lg:p-14 bg-[#080808] border border-[#D6B45C]/35 rounded-[2px] text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 border border-[#D6B45C]/40 bg-[#111010] rounded-[2px] mb-6">
            <Home className="w-5 h-5 text-[#D6B45C]" strokeWidth={1.5} aria-hidden="true" />
          </div>

          <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
            On-Location Convenience
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight mb-4">
            Your Special Day. Your Place.{' '}
            <span className="italic font-normal gold-gradient-text">Your Perfect Look.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#B8B1A5] max-w-xl mx-auto mb-8">
            Home service available in {BUSINESS_INFO.serviceArea}. Enjoy calm, unhurried bridal
            and occasion styling in the comfort of your home or venue.
          </p>

          <a
            href={homeServiceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#D6B45C] text-[#080808] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#E9D18A] transition-colors duration-200 rounded-[2px] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            Book Home Service on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
