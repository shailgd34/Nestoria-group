'use client';

import { motion } from 'framer-motion';
import { Button, type ButtonProps } from '@/components/ui/Button';
import { motionSystem } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

/**
 * Thin motion wrapper around the reusable Button primitive providing subtle
 * pressed feedback synchronized with centralized motionSystem tokens.
 */
export function AnimatedButton(props: ButtonProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{
        duration: motionSystem.duration.micro,
        ease: motionSystem.ease,
      }}
      className={props.fullWidth ? 'w-full' : 'inline-block'}
    >
      <Button {...props} />
    </motion.div>
  );
}
