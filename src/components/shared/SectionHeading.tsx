'use client';

import type { ReactNode } from 'react';
import { Typography } from '@/components/ui/Typography';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  tone?: 'default' | 'inverse';
  action?: ReactNode;
  animate?: boolean;
  className?: string;
}

/**
 * Editorial section header combining overline label, fluid heading, optional
 * supporting copy, and optional right-aligned action.
 */
export function SectionHeading({
  overline,
  title,
  description,
  as = 'h2',
  align = 'left',
  tone = 'default',
  action,
  animate = true,
  className,
}: SectionHeadingProps) {
  const revealRef = useScrollReveal<HTMLDivElement>({
    staggerChildren: true,
    disabled: !animate,
  });

  const isCentered = align === 'center';
  const isInverse = tone === 'inverse';

  return (
    <div
      ref={revealRef}
      className={cn(
        'flex flex-col gap-6',
        !isCentered && action && 'lg:flex-row lg:items-end lg:justify-between',
        isCentered && 'items-center text-center mx-auto max-w-3xl',
        className
      )}
    >
      <div className={cn('flex flex-col gap-3', !isCentered && 'max-w-2xl')}>
        {overline && (
          <div data-reveal>
            <Typography
              variant="overline"
              tone={isInverse ? 'inverse-muted' : 'primary'}
            >
              {overline}
            </Typography>
          </div>
        )}
        <div data-reveal>
          <Typography
            variant={as}
            as={as}
            tone={isInverse ? 'inverse' : 'default'}
          >
            {title}
          </Typography>
        </div>
        {description && (
          <div data-reveal>
            <Typography
              variant="body-lg"
              tone={isInverse ? 'inverse-muted' : 'muted'}
            >
              {description}
            </Typography>
          </div>
        )}
      </div>

      {action && (
        <div data-reveal className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
