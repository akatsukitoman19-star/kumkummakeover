import { Award, HeartHandshake, Home, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteContent';

const ICONS = [Award, Sparkles, HeartHandshake, Home] as const;

export function WhyChooseUs() {
  return (
    <section className="bg-[#080808] py-16 sm:py-24 border-b border-[#D6B45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
            The Kumkum Standard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight">
            Your Beauty, Our Passion.{' '}
            <span className="italic font-normal gold-gradient-text">Your Trust, Our Pride.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const IconComponent = ICONS[idx];
            return (
              <div
                key={item.number}
                className="p-6 sm:p-7 bg-[#111010] border border-[#D6B45C]/20 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-[#D6B45C]/30 bg-[#080808] rounded-[2px]">
                      <IconComponent
                        className="w-5 h-5 text-[#D6B45C]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-serif text-base text-[#D6B45C]/65 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F8F2E6] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#B8B1A5] leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
