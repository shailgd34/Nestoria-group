'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { motionSystem } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { cn } from '@/lib/cn';

export interface AnimatedImageProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
  enableHoverZoom?: boolean;
}

/**
 * Reusable image frame providing viewport clipping-mask reveal and controlled
 * 1 -> 1.06 hover scaling while respecting prefers-reduced-motion.
 */
export function AnimatedImage({
  children,
  className,
  innerClassName,
  delay = 0,
  enableHoverZoom = true,
}: AnimatedImageProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { clipPath: 'inset(100% 0% 0% 0%)' }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: prefersReducedMotion ? 0 : motionSystem.duration.scrollRevealSlow,
        delay,
        ease: motionSystem.ease,
      }}
      className={cn('relative overflow-hidden bg-background-alt', className)}
    >
      <div
        className={cn(
          'h-full w-full will-change-transform',
          enableHoverZoom &&
            !prefersReducedMotion &&
            'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]',
          innerClassName
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
