import React from 'react';
import { FadeIn } from '../components/FadeIn';
import type { ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-0 select-none"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2
            className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 text-[#0C0C0C]"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
        </FadeIn>

        {/* Services Staggered List */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {services.map((srv, i) => (
            <FadeIn
              key={srv.num}
              delay={i * 0.1}
              y={30}
              className="group flex flex-row items-center gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] w-full text-left transition-all duration-300 hover:bg-black/[0.01] px-2 sm:px-4 rounded-lg"
            >
              {/* Service Number on Left */}
              <div
                className="font-black text-[#0C0C0C] leading-none w-[20%] sm:w-[15%] flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
              >
                {srv.num}
              </div>

              {/* Service Details on Right */}
              <div className="flex flex-col gap-1 sm:gap-2 w-[80%] sm:w-[85%]">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {srv.name}
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {srv.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
