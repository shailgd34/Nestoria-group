'use client';

import { useEffect, useRef } from 'react';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from './useReducedMotionPreference';

interface UseScrollRevealOptions {
  /** Reveal direct children matching `[data-reveal]` in sequence instead of the container itself */
  staggerChildren?: boolean;
  yOffset?: number;
  duration?: number;
  delay?: number;
  disabled?: boolean;
}

/**
 * Centralized GSAP ScrollTrigger reveal hook with automatic context cleanup
 * and full reduced-motion compliance.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const {
    staggerChildren = false,
    yOffset = 24,
    duration = durations.slow,
    delay = 0,
    disabled = false,
  } = options;

  const ref = useRef<T | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const element = ref.current;
    if (!element || disabled || prefersReducedMotion) {
      return;
    }

    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const targets = staggerChildren
        ? element.querySelectorAll<HTMLElement>('[data-reveal]')
        : element;

      if (staggerChildren && targets instanceof NodeList && targets.length === 0) {
        return;
      }

      gsap.from(targets, {
        y: yOffset,
        opacity: 0,
        duration,
        delay,
        ease: easings.gsap.reveal,
        stagger: staggerChildren ? staggers.base : 0,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: element,
          start: scrollTriggerDefaults.start,
          once: scrollTriggerDefaults.once,
        },
      });
    }, element);

    return () => {
      ctx.revert();
    };
  }, [delay, disabled, duration, prefersReducedMotion, staggerChildren, yOffset]);

  return ref;
}
