import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'neutral' | 'primary' | 'secondary' | 'dark' | 'outline';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-background-alt text-foreground border border-border',
  primary: 'bg-primary text-inverse border border-primary',
  secondary: 'bg-secondary text-inverse border border-secondary',
  dark: 'bg-foreground text-inverse border border-foreground',
  outline: 'bg-transparent text-foreground border border-foreground',
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-1 text-[0.6875rem] tracking-[0.08em]',
  md: 'px-3 py-1.5 text-[0.75rem] tracking-[0.08em]',
};

/**
 * Sharp architectural status and category indicator.
 */
export function Badge({
  variant = 'neutral',
  size = 'sm',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-none uppercase font-medium leading-none whitespace-nowrap',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
