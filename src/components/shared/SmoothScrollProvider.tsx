'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { lenisDefaults } from '@/config/animations';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

interface SmoothScrollContextValue {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger and wraps the tree
 * in Framer Motion's user-preference reduced-motion provider.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const { gsap, ScrollTrigger } = getGsap();

    const lenis = new Lenis({
      duration: lenisDefaults.duration,
      easing: lenisDefaults.easing,
      smoothWheel: lenisDefaults.smoothWheel,
      wheelMultiplier: lenisDefaults.wheelMultiplier,
      touchMultiplier: lenisDefaults.touchMultiplier,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView();
    } else {
      target.scrollIntoView();
    }
  }, []);

  const value = useMemo(
    () => ({ stop, start, scrollTo }),
    [stop, start, scrollTo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollContext.Provider value={value}>
        {children}
      </SmoothScrollContext.Provider>
    </MotionConfig>
  );
}
