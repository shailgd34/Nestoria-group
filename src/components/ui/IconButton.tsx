'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motionTransitions } from '@/config/animations';
import { cn } from '@/lib/cn';
import type { ButtonSize, ButtonVariant } from './Button';

export interface IconButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
  > {
  'aria-label': string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-foreground text-inverse border border-foreground hover:bg-foreground-hover hover:border-foreground-hover',
  brand:
    'bg-primary text-inverse border border-primary hover:bg-primary-hover hover:border-primary-hover',
  secondary:
    'bg-secondary text-inverse border border-secondary hover:bg-secondary-hover hover:border-secondary-hover',
  inverse:
    'bg-inverse text-foreground border border-inverse hover:bg-inverse/90',
  outline:
    'bg-transparent text-foreground border border-border hover:border-foreground hover:bg-background-alt',
  glass:
    'bg-inverse/14 backdrop-blur-md text-inverse border border-inverse/35 hover:bg-inverse hover:text-foreground hover:border-inverse',
  ghost:
    'bg-transparent text-foreground border border-transparent hover:bg-background-alt',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-13 w-13',
};

/**
 * Square architectural icon-only control requiring an explicit accessible label.
 */
export function IconButton({
  variant = 'outline',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  icon,
  className,
  ...props
}: IconButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      whileTap={isDisabled ? undefined : { scale: 0.96 }}
      transition={motionTransitions.fast}
      className={cn(
        'inline-flex items-center justify-center rounded-none shrink-0 cursor-pointer',
        'transition-colors duration-[var(--token-duration-fast)] ease-[var(--token-ease-architectural)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:opacity-45 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <span aria-hidden="true" className="inline-flex items-center justify-center">
          {icon}
        </span>
      )}
    </motion.button>
  );
}
