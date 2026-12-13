'use client';

import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  x = 0,
  scale = 1,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({ children, delay = 0, className }: MaskedLineProps) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ opacity: 0, y: '105%' }}
        animate={{ opacity: 1, y: '0%' }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className ? `block ${className}` : 'block'}
      >
        {children}
      </motion.span>
    </span>
  );
}
