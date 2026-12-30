'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { motionSystem } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { cn } from '@/lib/cn';

export interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked upward text reveal for headings and supporting copy that respects
 * prefers-reduced-motion and triggers reliably as content enters viewport.
 */
export function RevealText({
  children,
  delay = 0,
  className,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <span className={cn('block overflow-hidden', className)}>
      <motion.span
        initial={
          prefersReducedMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }
        }
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: prefersReducedMotion ? 0 : motionSystem.duration.scrollReveal,
          delay,
          ease: motionSystem.ease,
        }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}
