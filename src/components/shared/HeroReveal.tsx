'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePreloader } from '@/components/shared/PreloaderProvider';
import { preloaderTiming } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

export interface HeroRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Synchronizes hero entrance typography with BrandPreloader's upward exit
 * on first-ever visits, and renders immediately without flicker on returning visits.
 */
export function HeroReveal({ children, className }: HeroRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { isHeroReady, shouldAnimateHeroEntrance } = usePreloader();
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const element = ref.current;
    if (!element || !isHeroReady || !shouldAnimateHeroEntrance || prefersReducedMotion) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: preloaderTiming.heroRevealDuration,
          delay: preloaderTiming.heroRevealDelay,
          ease: preloaderTiming.easeReveal,
          clearProps: 'transform,opacity',
        }
      );
    }, element);

    return () => {
      ctx.revert();
    };
  }, [isHeroReady, prefersReducedMotion, shouldAnimateHeroEntrance]);

  return (
    <div ref={ref} data-hero-reveal className={cn(className)}>
      {children}
    </div>
  );
}
