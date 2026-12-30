import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Typography } from './Typography';

export interface LoadingStateProps {
  label?: string;
  variant?: 'inline' | 'block' | 'fullscreen';
  className?: string;
}

/**
 * Accessible loading state indicator using status role and reduced-motion friendly structure.
 */
export function LoadingState({
  label = 'Loading content…',
  variant = 'block',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center justify-center gap-3 text-foreground-muted',
        variant === 'inline' && 'inline-flex py-1',
        variant === 'block' && 'w-full border border-border bg-background-alt px-6 py-12',
        variant === 'fullscreen' && 'min-h-[50vh] w-full bg-background px-6 py-16',
        className
      )}
    >
      <Loader2 className="h-4 w-4 animate-spin text-primary shrink-0" aria-hidden="true" />
      <Typography variant="body-sm" tone="muted">
        {label}
      </Typography>
    </div>
  );
}

export interface SkeletonProps {
  className?: string;
}

/**
 * Sharp architectural placeholder bar for pending asynchronous content.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-none bg-background-alt border border-border/60 animate-pulse motion-reduce:animate-none',
        className
      )}
    />
  );
}

export interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

/**
 * Editorial empty state for filtered collections or zero-result views.
 */
export function EmptyState({
  eyebrow = 'No Records Available',
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start justify-between gap-6 border border-border bg-background-alt p-8 sm:p-10',
        className
      )}
    >
      <div className="flex flex-col gap-3 max-w-xl">
        {icon && (
          <div className="text-primary" aria-hidden="true">
            {icon}
          </div>
        )}
        <Typography variant="overline" tone="primary">
          {eyebrow}
        </Typography>
        <Typography variant="h3" as="h3">
          {title}
        </Typography>
        <Typography variant="body" tone="muted">
          {description}
        </Typography>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
