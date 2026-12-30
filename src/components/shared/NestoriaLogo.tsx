import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';

export interface NestoriaLogoProps {
  variant?: 'default' | 'inverse';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  href?: string;
  className?: string;
}

const MARK_HEIGHTS = {
  sm: 22,
  md: 26,
  lg: 32,
  xl: 58,
} as const;

const MARK_SIZE_CLASSES = {
  sm: 'h-[22px] w-auto',
  md: 'h-[26px] w-auto',
  lg: 'h-[32px] w-auto',
  xl: 'h-[58px] w-auto',
} as const;

const LOGO_ASPECT_RATIO = 308 / 204;

const WORDMARK_CLASSES = {
  sm: 'text-[0.9375rem] tracking-[-0.01em]',
  md: 'text-[1.0625rem] tracking-[-0.012em]',
  lg: 'text-[1.25rem] tracking-[-0.015em]',
  xl: 'text-[1.5rem] tracking-[-0.018em]',
} as const;

/**
 * Renders the preserved Nestoria Group emblem without altering its geometry,
 * paired with the Nestoria Group wordmark.
 */
export function NestoriaLogo({
  variant = 'default',
  size = 'md',
  showWordmark = true,
  href = '/',
  className,
}: NestoriaLogoProps) {
  const height = MARK_HEIGHTS[size];
  const width = Math.round(height * LOGO_ASPECT_RATIO);

  const content = (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.logo.markSrc}
        alt={showWordmark ? '' : siteConfig.name}
        width={width}
        height={height}
        aria-hidden={showWordmark ? true : undefined}
        className={cn(
          'shrink-0 object-contain transition-opacity duration-[var(--token-duration-fast)]',
          MARK_SIZE_CLASSES[size],
          variant === 'inverse' && 'brightness-0 invert'
        )}
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-medium',
              WORDMARK_CLASSES[size],
              variant === 'inverse' ? 'text-inverse' : 'text-foreground'
            )}
          >
            {siteConfig.name}
          </span>
        </span>
      )}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} — Home`}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {content}
    </Link>
  );
}
