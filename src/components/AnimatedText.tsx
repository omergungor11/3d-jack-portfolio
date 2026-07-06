import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface CharProps {
  key?: React.Key;
  char: string;
  index: number;
  progress: MotionValue<number>;
  total: number;
}

function Char({ char, index, progress, total }: CharProps) {
  // We want a smooth progressive reveal.
  // We can scale the start and end of each character so it transitions smoothly.
  // Let's stretch the animation window so the text transitions naturally.
  const step = 0.8 / total; // Use 80% of the scroll range for reveal
  const start = index * step;
  const end = Math.min(1, start + 0.15); // 15% overlap for buttery smooth fading

  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      {/* Invisible placeholder to reserve layout space */}
      <span className="opacity-0 select-none" aria-hidden="true">
        {char === ' ' ? '\u00A0' : char}
      </span>
      {/* Absolute positioned animated span */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 select-none"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');
  const total = chars.length;

  return (
    <p
      id="animated-scroll-text"
      ref={containerRef}
      className={`text-center leading-relaxed tracking-wide ${className}`}
    >
      {chars.map((char, index) => (
        <Char
          key={index}
          char={char}
          index={index}
          progress={scrollYProgress}
          total={total}
        />
      ))}
    </p>
  );
}
