import React from 'react';
import { Mail, Linkedin, Twitter, Instagram, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface PriceTier {
  service: string;
  price: string;
  timeframe: string;
  features: string[];
}

const PRICE_TIERS: PriceTier[] = [
  {
    service: '3D Modeling & Rendering',
    price: '$1,200+',
    timeframe: '5-7 business days',
    features: ['High-fidelity mesh creation', 'Photorealistic materials', '3 lighting directions', '3 revisions'],
  },
  {
    service: 'Motion Design & Animation',
    price: '$2,500+',
    timeframe: '10-14 business days',
    features: ['Dynamic motion storyboards', 'Full simulation (cloth/fluid)', 'Sound effects integration', 'Source files included'],
  },
  {
    service: 'Full Identity & Interactive Web',
    price: '$5,000+',
    timeframe: '3-4 weeks',
    features: ['Interactive 3D web structure', 'Branding & custom guidelines', 'Vite/Tailwind dev package', 'Priority support'],
  },
];

export const ContactFooterSection: React.FC = () => {
  return (
    <footer className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pb-20 select-none">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-24">
        
        {/* Pricing Area */}
        <div id="price" className="flex flex-col gap-12 pt-16 border-t border-[#D7E2EA]/10">
          <FadeIn delay={0} y={40} className="w-full text-center">
            <h2 className="hero-heading font-black uppercase text-center" style={{ fontSize: 'clamp(2rem, 8vw, 80px)' }}>
              Pricing
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICE_TIERS.map((tier, idx) => (
              <FadeIn
                key={tier.service}
                delay={idx * 0.15}
                y={30}
                className="rounded-3xl border border-[#D7E2EA]/10 bg-[#121212] p-6 sm:p-8 flex flex-col justify-between hover:border-[#D7E2EA]/30 transition-colors duration-300 relative group"
              >
                <div>
                  <h3 className="text-lg font-semibold uppercase tracking-wider text-[#D7E2EA] group-hover:text-white transition-colors">
                    {tier.service}
                  </h3>
                  <p className="text-xs text-[#D7E2EA]/50 uppercase tracking-widest mt-1 mb-6">
                    Est: {tier.timeframe}
                  </p>
                  
                  <div className="text-3xl font-bold mb-6 text-[#D7E2EA] group-hover:scale-105 origin-left transition-transform duration-300">
                    {tier.price}
                  </div>

                  <ul className="flex flex-col gap-3 text-sm text-[#D7E2EA]/70 border-t border-[#D7E2EA]/10 pt-6">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B600A8] flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Contact Area */}
        <div id="contact" className="flex flex-col gap-16 pt-16 border-t border-[#D7E2EA]/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <FadeIn delay={0} y={30} className="max-w-md text-left">
              <h2 className="hero-heading font-black uppercase" style={{ fontSize: 'clamp(2.5rem, 8vw, 80px)' }}>
                Let&apos;s Connect
              </h2>
              <p className="text-[#D7E2EA]/60 font-light mt-2 text-sm sm:text-base leading-relaxed">
                Currently taking client bookings and collaborative projects for late 2026. Get in touch to schedule a project brief.
              </p>
            </FadeIn>

            {/* Email pill */}
            <FadeIn delay={0.2} y={30} className="w-full md:w-auto">
              <a
                href="mailto:jack@example.com"
                className="inline-flex items-center justify-between gap-4 px-6 py-4 rounded-full border border-[#D7E2EA]/20 bg-[#121212] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/40 transition-all duration-300 group w-full md:w-auto"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D7E2EA] group-hover:text-white" />
                  <span className="font-medium text-sm sm:text-base tracking-wider uppercase">jack@3dcreator.com</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </FadeIn>
          </div>

          {/* Social Links Row */}
          <div className="flex flex-wrap justify-between items-center gap-6 border-t border-[#D7E2EA]/10 pt-10 text-sm">
            <div className="flex gap-6 sm:gap-8">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 group"
              >
                <Twitter className="w-4 h-4" />
                <span className="uppercase tracking-wider">Twitter</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 group"
              >
                <Linkedin className="w-4 h-4" />
                <span className="uppercase tracking-wider">LinkedIn</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 group"
              >
                <Instagram className="w-4 h-4" />
                <span className="uppercase tracking-wider">Instagram</span>
              </a>
            </div>

            <div className="text-[#D7E2EA]/40 text-xs tracking-wider uppercase">
              © {new Date().getFullYear()} JACK. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
