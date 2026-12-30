'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { easings } from '@/config/animations';
import { durations } from '@/config/tokens';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export interface BackToTopProps {
  thresholdPx?: number;
  className?: string;
}

const BUTTON_SIZE = 46;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Reusable 46px circular floating Back to Top button with perimeter SVG scroll
 * progress indicator, appearing beyond `thresholdPx` (400px) and reversing cleanly
 * to white-on-charcoal on hover.
 */
export function BackToTop({
  thresholdPx = 400,
  className = '',
}: BackToTopProps) {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setVisible(y > thresholdPx);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [thresholdPx]);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: durations.fast, ease: easings.architectural }}
          style={{ width: BUTTON_SIZE, height: BUTTON_SIZE }}
          className={`pointer-events-auto group relative flex cursor-pointer items-center justify-center rounded-full border border-foreground/20 bg-background text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-inverse focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground ${className}`}
        >
          {/* Circular Scroll Progress Ring */}
          <svg
            width={BUTTON_SIZE}
            height={BUTTON_SIZE}
            viewBox={`0 0 ${BUTTON_SIZE} ${BUTTON_SIZE}`}
            className="pointer-events-none absolute inset-0 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={BUTTON_SIZE / 2}
              cy={BUTTON_SIZE / 2}
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.14}
              strokeWidth={1.25}
            />
            <circle
              cx={BUTTON_SIZE / 2}
              cy={BUTTON_SIZE / 2}
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="transition-[stroke-dashoffset] duration-100 ease-linear"
            />
          </svg>

          <ArrowUp
            className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
