import React from 'react';

interface ContactButtonProps {
  className?: string;
  onClick?: () => void;
}

export default function ContactButton({ className = '', onClick }: ContactButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    } else {
      // Default behavior: scroll to contact section
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        e.preventDefault();
        contactSec.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Fallback to mailto if no contact section is on screen
        window.location.href = 'mailto:omergungor99@gmail.com?subject=Inquiry from Portfolio';
      }
    }
  };

  return (
    <a
      id="contact-button-anchor"
      href="#contact"
      onClick={handleClick}
      className={`inline-block text-center cursor-pointer rounded-full font-medium uppercase tracking-widest transition-transform hover:scale-[1.03] active:scale-[0.98] ${className}`}
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      <span className="block px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base text-white">
        Contact Me
      </span>
    </a>
  );
}
