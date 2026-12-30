'use client';

import { useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import { NestoriaLogo } from '@/components/shared/NestoriaLogo';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { IconButton } from '@/components/ui/IconButton';
import { Typography } from '@/components/ui/Typography';
import { headerActionItems, primaryNavItems } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import { Navigation } from './Navigation';

export interface HeaderProps {
  className?: string;
}

function subscribeScroll(callback: () => void): () => void {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

function getScrolledSnapshot(): boolean {
  return window.scrollY > 24;
}

function getServerScrolledSnapshot(): boolean {
  return false;
}

/**
 * Centered single-row architectural header: transparent over the homepage hero
 * at scroll top, transitioning to an iOS-inspired frosted glass bar on scroll.
 */
export function Header({ className }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasOpenDropdown, setHasOpenDropdown] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );

  const isHeroRoute = pathname === '/';
  const isTransparent = isHeroRoute && !isScrolled && !hasOpenDropdown;

  return (
    <header
      className={cn(
        'z-[40] w-full transition-[background-color,border-color,backdrop-filter,box-shadow] duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)]',
        isHeroRoute ? 'fixed top-0 inset-x-0' : 'sticky top-0',
        isTransparent
          ? 'border-b border-inverse/30 bg-gradient-to-b from-black/60 via-black/30 to-transparent'
          : isScrolled
            ? 'border-b border-border/80 bg-background/75 backdrop-blur-xl backdrop-saturate-150 shadow-[0_6px_28px_-12px_rgba(9,27,74,0.14)]'
            : 'border-b border-border bg-background/95 backdrop-blur-md',
        className
      )}
    >
      <Container
        size="wide"
        className="flex h-20 items-center justify-between gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr]"
      >
        <div className="justify-self-start">
          <NestoriaLogo size="md" variant={isTransparent ? 'inverse' : 'default'} />
        </div>

        <div className="hidden xl:flex justify-self-center">
          <Navigation
            items={primaryNavItems}
            orientation="horizontal"
            tone={isTransparent ? 'inverse' : 'default'}
            onDropdownChange={setHasOpenDropdown}
          />
        </div>

        <div className="hidden xl:flex items-center justify-self-end gap-3">
          {headerActionItems.map((action) => (
            <Button
              key={action.label}
              variant={
                isTransparent && action.variant === 'outline' ? 'glass' : action.variant
              }
              size="sm"
              href={action.href}
              rightIcon={
                action.showArrow ? <ArrowUpRight className="h-4 w-4" /> : undefined
              }
              className={cn(
                isTransparent && action.variant === 'primary' &&
                  'border-inverse/25'
              )}
            >
              {action.label}
            </Button>
          ))}
        </div>

        <div className="flex xl:hidden items-center gap-3">
          <IconButton
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            variant="outline"
            size="md"
            onClick={() => setMobileMenuOpen(true)}
            icon={<Menu className="h-5 w-5" />}
            className={cn(
              isTransparent &&
                'border-inverse/35 text-inverse hover:border-inverse hover:bg-inverse/10'
            )}
          />
        </div>
      </Container>

      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title={siteConfig.name}
        description={siteConfig.tagline}
        placement="right"
        size="sm"
        footer={
          <div className="flex flex-col gap-3">
            {headerActionItems.map((action) => (
              <Button
                key={action.label}
                variant={action.variant}
                size="md"
                fullWidth
                href={action.href}
                onClick={() => setMobileMenuOpen(false)}
                rightIcon={
                  action.showArrow ? <ArrowUpRight className="h-4 w-4" /> : undefined
                }
              >
                {action.label}
              </Button>
            ))}
            <Typography variant="caption" tone="muted">
              {siteConfig.contact.phone} · {siteConfig.contact.email}
            </Typography>
          </div>
        }
      >
        <Navigation
          items={primaryNavItems}
          orientation="vertical"
          onNavigate={() => setMobileMenuOpen(false)}
        />
      </Drawer>
    </header>
  );
}
