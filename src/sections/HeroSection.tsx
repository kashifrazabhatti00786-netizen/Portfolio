import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { Magnet } from '../components/Magnet';
import { FadeIn } from '../components/FadeIn';
import portraitImage from '../assets/shahzaib.png';

export const HeroSection: React.FC = () => {
  // Smooth scroll handler for links
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen h-screen flex flex-col justify-between overflow-x-hidden bg-[#0C0C0C] select-none">
      {/* Absolute Centered Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30} duration={0.8}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full h-full"
          >
            <img
              src={portraitImage}
              alt="Shahzaib Portrait"
              className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_50px_rgba(119,33,177,0.15)]"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          {['About', 'Price', 'Projects', 'Contact'].map((item) => {
            const sectionId = item.toLowerCase();
            return (
              <button
                key={item}
                onClick={() => scrollToSection(sectionId)}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70 cursor-pointer"
              >
                {item}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Hero Heading Area */}
      <div className="flex-1 flex items-center justify-center -mt-10 sm:-mt-16 md:-mt-24 pointer-events-none z-0">
        <div className="w-full overflow-hidden text-center mt-6 sm:mt-4 md:-mt-5">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m Shahzaib
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end z-20 pointer-events-auto mt-auto">
        {/* Left Intro Text */}
        <FadeIn delay={0.35} y={20} className="w-[160px] sm:w-[220px] md:w-[260px] max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-left" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        {/* Right Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => scrollToSection('contact')} />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
