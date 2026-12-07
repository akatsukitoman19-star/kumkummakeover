import { ArrowRight, Crown, Feather, Gem, Moon, Palette, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';

interface ServicesProps {
  onBookService: (serviceTitle: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const iconProps = {
    className: 'w-5 h-5 text-[#D6B45C]',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'crown':
      return <Crown {...iconProps} />;
    case 'gem':
      return <Gem {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'moon':
      return <Moon {...iconProps} />;
    case 'feather':
      return <Feather {...iconProps} />;
    case 'palette':
      return <Palette {...iconProps} />;
  }
}

export function Services({ onBookService }: ServicesProps) {
  return (
    <section id="services" className="bg-[#080808] py-16 sm:py-24 border-b border-[#D6B45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
            Bespoke Offerings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight">
            Makeup <span className="italic font-normal gold-gradient-text">Services</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B8B1A5] leading-relaxed">
            Tailored bridal, occasion, and hairstyling services designed for seamless photography
            and effortless comfort throughout your celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between p-7 sm:p-8 bg-[#111010] border border-[#D6B45C]/22 hover:border-[#D6B45C]/65 transition-all duration-200 hover:-translate-y-0.5 rounded-[2px]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center justify-center w-11 h-11 border border-[#D6B45C]/30 bg-[#080808] rounded-[2px]">
                    <ServiceIcon iconKey={service.iconKey} />
                  </span>
                  <span className="font-serif text-lg text-[#D6B45C]/70 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#F8F2E6] mb-3 group-hover:text-[#E9D18A] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-[#B8B1A5] leading-relaxed mb-7">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D6B45C]/15">
                <button
                  type="button"
                  onClick={() => onBookService(service.title)}
                  className="inline-flex items-center gap-2 min-h-[40px] text-xs font-semibold tracking-wider uppercase text-[#D6B45C] hover:text-[#E9D18A] transition-colors cursor-pointer"
                >
                  Book Now
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
