'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motionTransitions } from '@/config/animations';
import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'brand'
  | 'secondary'
  | 'inverse'
  | 'outline'
  | 'glass'
  | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  href?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-foreground text-inverse border border-foreground hover:bg-primary hover:border-primary active:bg-secondary',
  brand:
    'bg-primary text-inverse border border-primary hover:bg-secondary hover:border-secondary active:bg-secondary',
  secondary:
    'bg-secondary text-inverse border border-secondary hover:bg-primary hover:border-primary active:bg-secondary',
  inverse:
    'bg-inverse text-foreground border border-inverse hover:bg-inverse/90 active:bg-inverse/80',
  outline:
    'bg-transparent text-foreground border border-border hover:border-foreground hover:bg-foreground hover:text-inverse active:bg-foreground',
  glass:
    'bg-inverse/14 backdrop-blur-md text-inverse border border-inverse/35 hover:bg-inverse hover:text-foreground hover:border-inverse active:bg-inverse/90',
  ghost:
    'bg-transparent text-foreground border border-transparent hover:bg-background-alt active:bg-border/40',
};

const DIVIDER_CLASSES: Record<ButtonVariant, string> = {
  primary: 'border-inverse/20 group-hover/btn:border-inverse/30',
  brand: 'border-inverse/25 group-hover/btn:border-inverse/30',
  secondary: 'border-inverse/25 group-hover/btn:border-inverse/30',
  inverse: 'border-foreground/15 group-hover/btn:border-foreground/25',
  outline: 'border-border group-hover/btn:border-inverse/25',
  glass: 'border-inverse/30 group-hover/btn:border-border',
  ghost: 'border-border/60',
};

const PLAIN_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[0.875rem] gap-2',
  md: 'h-11 px-6 text-[0.9375rem] gap-2.5',
  lg: 'h-13 px-8 text-[1rem] gap-3',
};

const SPLIT_HEIGHT_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 text-[0.875rem]',
  md: 'h-11 text-[0.9375rem]',
  lg: 'h-13 text-[1rem]',
};

const SPLIT_LABEL_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 gap-2',
  md: 'px-5 gap-2.5',
  lg: 'px-7 gap-3',
};

const SPLIT_ICON_CELL_CLASSES: Record<ButtonSize, string> = {
  sm: 'w-9',
  md: 'w-11',
  lg: 'w-13',
};

/**
 * Architectural split-cell button supporting brand, charcoal, outline, and glass
 * treatments with diagonal-to-horizontal hover arrow rotation and WCAG focus rings.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  disabled = false,
  leftIcon,
  rightIcon,
  href,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const hasSplitCell = Boolean(rightIcon && !isLoading);

  const classes = cn(
    'group/btn inline-flex justify-center rounded-[2px] font-medium tracking-[0.01em] whitespace-nowrap select-none cursor-pointer overflow-hidden',
    'transition-colors duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    'disabled:opacity-45 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    hasSplitCell
      ? cn('items-stretch', SPLIT_HEIGHT_CLASSES[size])
      : cn('items-center', PLAIN_SIZE_CLASSES[size]),
    fullWidth && 'w-full',
    isDisabled && href && 'opacity-45 pointer-events-none',
    className
  );

  const innerContent = hasSplitCell ? (
    <>
      <span
        className={cn(
          'inline-flex flex-1 items-center justify-center',
          SPLIT_LABEL_CLASSES[size]
        )}
      >
        {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center border-l transition-colors duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)]',
          DIVIDER_CLASSES[variant],
          SPLIT_ICON_CELL_CLASSES[size]
        )}
      >
        <span className="inline-flex transition-transform duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)] [@media(hover:hover)]:group-hover/btn:rotate-45">
          {rightIcon}
        </span>
      </span>
    </>
  ) : (
    <>
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link
        href={href}
        onClick={
          props.onClick as unknown as
            | React.MouseEventHandler<HTMLAnchorElement>
            | undefined
        }
        className={classes}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      whileTap={isDisabled ? undefined : { scale: 0.985 }}
      transition={motionTransitions.fast}
      className={classes}
      {...props}
    >
      {innerContent}
    </motion.button>
  );
}
