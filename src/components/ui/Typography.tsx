import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body-lg'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'overline';

export type TypographyWeight = 'regular' | 'medium' | 'semibold';
export type TypographyTone = 'default' | 'muted' | 'subtle' | 'primary' | 'secondary' | 'inverse' | 'inverse-muted' | 'danger';

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  tone?: TypographyTone;
  as?: ElementType;
  children: ReactNode;
}

const DEFAULT_ELEMENT_MAP: Record<TypographyVariant, ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  'body-lg': 'p',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  overline: 'span',
};

const VARIANT_CLASS_MAP: Record<TypographyVariant, string> = {
  display:
    'text-[length:var(--token-text-display-size)] leading-[var(--token-text-display-lh)] tracking-[var(--token-text-display-ls)] font-semibold',
  h1: 'text-[length:var(--token-text-h1-size)] leading-[var(--token-text-h1-lh)] tracking-[var(--token-text-h1-ls)] font-semibold',
  h2: 'text-[length:var(--token-text-h2-size)] leading-[var(--token-text-h2-lh)] tracking-[var(--token-text-h2-ls)] font-semibold',
  h3: 'text-[length:var(--token-text-h3-size)] leading-[var(--token-text-h3-lh)] tracking-[var(--token-text-h3-ls)] font-semibold',
  h4: 'text-[length:var(--token-text-h4-size)] leading-[var(--token-text-h4-lh)] tracking-[var(--token-text-h4-ls)] font-semibold',
  'body-lg':
    'text-[length:var(--token-text-body-lg-size)] leading-[var(--token-text-body-lg-lh)] tracking-[var(--token-text-body-lg-ls)] font-normal',
  body: 'text-[length:var(--token-text-body-size)] leading-[var(--token-text-body-lh)] tracking-[var(--token-text-body-ls)] font-normal',
  'body-sm':
    'text-[length:var(--token-text-body-sm-size)] leading-[var(--token-text-body-sm-lh)] tracking-[var(--token-text-body-sm-ls)] font-normal',
  caption:
    'text-[length:var(--token-text-caption-size)] leading-[var(--token-text-caption-lh)] tracking-[var(--token-text-caption-ls)] font-normal',
  overline:
    'text-[length:var(--token-text-overline-size)] leading-[var(--token-text-overline-lh)] tracking-[var(--token-text-overline-ls)] uppercase font-medium',
};

const WEIGHT_CLASS_MAP: Record<TypographyWeight, string> = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
};

const TONE_CLASS_MAP: Record<TypographyTone, string> = {
  default: 'text-foreground',
  muted: 'text-foreground-muted',
  subtle: 'text-foreground-subtle',
  primary: 'text-primary',
  secondary: 'text-secondary',
  inverse: 'text-inverse',
  'inverse-muted': 'text-inverse-muted',
  danger: 'text-danger',
};

/**
 * Editorial typography primitive bound strictly to Host Grotesk weights (400/500)
 * and the centralized fluid typography tokens.
 */
export function Typography({
  variant = 'body',
  weight,
  tone = 'default',
  as,
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = as ?? DEFAULT_ELEMENT_MAP[variant];

  return (
    <Component
      className={cn(
        VARIANT_CLASS_MAP[variant],
        weight ? WEIGHT_CLASS_MAP[weight] : '',
        TONE_CLASS_MAP[tone],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
