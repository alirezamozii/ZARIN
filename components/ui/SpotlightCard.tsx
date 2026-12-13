'use client';

import type { ReactNode, PointerEvent } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Zero-rerender GPU pointer-tracking champagne spotlight surface.
 * Automatically updates CSS variables --mx/--my directly on the element.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn('spotlight-card', className)}
    >
      {children}
    </div>
  );
}
