'use client';

import { useEffect, useRef } from 'react';
import { heroMotion } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';

/**
 * Restrained desktop-only magnetic pointer attraction using GSAP quickTo.
 * Automatically disabled on touch devices and when reduced-motion is preferred.
 */
export function useMagneticHover<T extends HTMLElement = HTMLDivElement>(
  strength: number = heroMotion.magneticStrength
) {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion) {
      return;
    }

    const supportsHoverPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    if (!supportsHoverPointer) {
      return;
    }

    const { gsap } = getGsap();
    const moveX = gsap.quickTo(element, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });
    const moveY = gsap.quickTo(element, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });

    const handleMouseMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      moveX(Math.max(-1, Math.min(1, offsetX)) * strength);
      moveY(Math.max(-1, Math.min(1, offsetY)) * strength);
    };

    const handleMouseLeave = () => {
      moveX(0);
      moveY(0);
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: 'transform' });
    };
  }, [prefersReducedMotion, strength]);

  return ref;
}
