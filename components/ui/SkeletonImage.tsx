'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

interface SkeletonImageProps extends ImageProps {
  skeletonTone?: 'light' | 'dark';
  skeletonClassName?: string;
}

/**
 * Optimized Next.js Image wrapper with a champagne-gold or emerald shimmer skeleton
 * visible until the image finishes decoding, with zero layout shift.
 */
export function SkeletonImage({
  className,
  skeletonTone = 'light',
  skeletonClassName,
  onLoad,
  alt,
  ...props
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-10 overflow-hidden',
            skeletonTone === 'dark'
              ? 'luxury-skeleton-dark bg-[#072b21]'
              : 'luxury-skeleton bg-[#ebe0c6]',
            skeletonClassName
          )}
        />
      )}
      <Image
        {...props}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          'transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
    </>
  );
}
