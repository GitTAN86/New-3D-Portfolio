import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import { ContactButton } from '../components/ContactButton';
import type { HeroData } from '../data/portfolioData';

interface HeroSectionProps {
  data: HeroData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  React.useEffect(() => {
    if (data.titleFontFamily && data.titleFontFamily !== 'inherit') {
      const fontId = 'dynamic-google-font';
      let link = document.getElementById(fontId) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.id = fontId;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
      const fontQuery = data.titleFontFamily.replace(/\s+/g, '+');
      link.href = `https://fonts.googleapis.com/css2?family=${fontQuery}:wght@400;900&display=swap`;
    }
  }, [data.titleFontFamily]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C]">
      {/* Navbar */}
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-20"
      >
        <button
          onClick={() => handleScrollTo('about')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          About
        </button>
        <button
          onClick={() => handleScrollTo('price')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Price
        </button>
        <button
          onClick={() => handleScrollTo('projects')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Projects
        </button>
        <button
          onClick={() => handleScrollTo('contact')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
        >
          Contact
        </button>
      </FadeIn>

      {/* Hero Heading Container */}
      <div className="w-full overflow-hidden flex items-center justify-center z-0 mt-6 sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40} className="w-full text-center">
          <h1 
            className="hero-heading font-black uppercase tracking-tight leading-none w-full select-none break-all text-[12vw] sm:text-[13vw] md:text-[14vw] lg:text-[15vw] xl:text-[16.5vw]"
            style={{
              fontSize: data.titleFontSize || undefined,
              fontFamily: data.titleFontFamily && data.titleFontFamily !== 'inherit' ? `"${data.titleFontFamily}", sans-serif` : undefined,
            }}
          >
            {data.title}
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait - Centered Absolutely */}
      <div
        className="absolute left-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:translate-y-0"
        style={data.portraitSize ? { width: data.portraitSize } : undefined}
      >
        <FadeIn delay={0.6} y={30} className="w-full">
          <Magnet
            padding={250}
            strength={2}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <img
              src={data.portraitImage}
              alt="Portrait"
              className="w-full h-auto object-contain select-none pointer-events-none"
              {...({ fetchPriority: 'high' } as any)}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20 mt-auto">
        <FadeIn delay={0.35} y={20} className="text-left">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] select-none"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {data.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => handleScrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  );
};

