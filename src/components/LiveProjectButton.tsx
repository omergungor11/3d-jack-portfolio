import React from 'react';

interface LiveProjectButtonProps {
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function LiveProjectButton({ className = '', onClick, href }: LiveProjectButtonProps) {
  if (href) {
    return (
      <a
        id="live-project-button-link"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-base px-8 py-3 sm:px-10 sm:py-3.5 transition-colors hover:bg-[#D7E2EA]/10 text-center ${className}`}
      >
        Live Project
      </a>
    );
  }

  return (
    <button
      id="live-project-button-action"
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-base px-8 py-3 sm:px-10 sm:py-3.5 transition-colors hover:bg-[#D7E2EA]/10 cursor-pointer ${className}`}
    >
      Live Project
    </button>
  );
}
