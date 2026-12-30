import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type SectionBackground =
  | 'default'
  | 'alternate'
  | 'primary'
  | 'secondary'
  | 'dark'
  | 'brand-gradient';
export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: SectionBackground;
  spacing?: SectionSpacing;
  borderTop?: boolean;
  borderBottom?: boolean;
  children: ReactNode;
}

const BACKGROUND_CLASSES: Record<SectionBackground, string> = {
  default: 'bg-background text-foreground',
  alternate: 'bg-background-alt text-foreground',
  primary: 'bg-primary text-inverse',
  secondary: 'bg-secondary text-inverse',
  dark: 'bg-foreground text-inverse',
  'brand-gradient': 'bg-[image:var(--token-gradient-brand)] text-inverse',
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: 'py-0',
  sm: 'py-[var(--token-section-sm)]',
  md: 'py-[var(--token-section-md)]',
  lg: 'py-[var(--token-section-lg)]',
  xl: 'py-[var(--token-section-xl)]',
};

/**
 * Semantic section wrapper applying brand surface backgrounds, editorial vertical
 * rhythm, and optional hairline architectural borders.
 */
export function Section({
  background = 'default',
  spacing = 'lg',
  borderTop = false,
  borderBottom = false,
  className,
  children,
  ...props
}: SectionProps) {
  const isDarkSurface =
    background === 'primary' ||
    background === 'secondary' ||
    background === 'dark' ||
    background === 'brand-gradient';

  return (
    <section
      className={cn(
        'relative w-full',
        BACKGROUND_CLASSES[background],
        SPACING_CLASSES[spacing],
        borderTop && (isDarkSurface ? 'border-t border-inverse-border' : 'border-t border-border'),
        borderBottom &&
          (isDarkSurface ? 'border-b border-inverse-border' : 'border-b border-border'),
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
