import React from 'react';
import { motion } from 'motion/react';
import ContactButton from '../components/ContactButton';
import Magnet from '../components/Magnet';
import FadeIn from '../components/FadeIn';

export default function HeroSection() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C]"
    >
      {/* Editorial Gridlines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white opacity-5 pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white opacity-10 pointer-events-none z-0"></div>

      {/* Navbar */}
      <FadeIn
        id="hero-navbar"
        as="nav"
        delay={0}
        y={-20}
        className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-30"
      >
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, 'about')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
        >
          About
        </a>
        <a
          href="#services"
          onClick={(e) => handleNavClick(e, 'services')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
        >
          Price
        </a>
        <a
          href="#projects"
          onClick={(e) => handleNavClick(e, 'projects')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
        >
          Projects
        </a>
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, 'contact')}
          className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
        >
          Contact
        </a>
      </FadeIn>

      {/* Hero Portrait - Centered absolutely */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30} duration={0.9}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <img
              id="hero-portrait-image"
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="Jack Portrait"
              className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Hero Heading Container */}
      <div className="w-full flex-grow flex items-center justify-center overflow-hidden z-0">
        <div className="w-full overflow-hidden text-center select-none">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1
              id="hero-main-title"
              className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5"
            >
              Hi, i&apos;m jack
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20">
        {/* Left */}
        <FadeIn delay={0.35} y={20} duration={0.7} className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
          <p
            id="hero-desc-text"
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)]"
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        {/* Right - With Contact Button */}
        <div className="flex flex-col items-end gap-4 md:gap-6">
          <FadeIn delay={0.5} y={20} duration={0.7}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
