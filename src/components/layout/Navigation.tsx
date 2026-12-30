'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { motionTransitions } from '@/config/animations';
import { cn } from '@/lib/cn';
import type { NavItem } from '@/types';
import { Container } from './Container';

export interface NavigationProps {
  items: readonly NavItem[];
  orientation?: 'horizontal' | 'vertical';
  tone?: 'default' | 'inverse';
  onDropdownChange?: (isOpen: boolean) => void;
  onNavigate?: () => void;
  className?: string;
}

/**
 * Primary navigation list supporting a full-width 3-column properties mega menu,
 * standard dropdowns, and vertical mobile drawer accordions from one data source.
 */
export function Navigation({
  items,
  orientation = 'horizontal',
  tone = 'default',
  onDropdownChange,
  onNavigate,
  className,
}: NavigationProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const openTriggerRef = useRef<'hover' | 'click' | null>(null);
  const [openDropdownLabel, setOpenDropdownLabel] = useState<string | null>(null);
  const [expandedMobileLabels, setExpandedMobileLabels] = useState<string[]>([]);

  const isInverse = tone === 'inverse' && orientation === 'horizontal';

  const setDesktopDropdown = useCallback(
    (label: string | null) => {
      setOpenDropdownLabel(label);
      onDropdownChange?.(Boolean(label));
    },
    [onDropdownChange]
  );

  const closeDesktopMenu = useCallback(() => {
    openTriggerRef.current = null;
    setDesktopDropdown(null);
  }, [setDesktopDropdown]);

  useEffect(() => {
    if (orientation !== 'horizontal' || !openDropdownLabel) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closeDesktopMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDesktopMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeDesktopMenu, openDropdownLabel, orientation]);

  const toggleMobileSection = (label: string) => {
    setExpandedMobileLabels((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className={cn(
        orientation === 'horizontal'
          ? 'flex items-center gap-6 xl:gap-8'
          : 'flex flex-col divide-y divide-border border-y border-border',
        className
      )}
    >
      {items.map((item) => {
        const hasMegaMenu = Boolean(item.megaMenu);
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isActive =
          item.href === pathname ||
          (item.href !== '/' && !item.href.startsWith('/#') && pathname.startsWith(item.href));

        if (orientation === 'horizontal' && (hasMegaMenu || hasChildren)) {
          const isOpen = openDropdownLabel === item.label;

          return (
            <div
              key={item.label}
              className={cn(!hasMegaMenu && 'relative')}
              onMouseEnter={() => {
                if (openDropdownLabel !== item.label) {
                  openTriggerRef.current = 'hover';
                  setDesktopDropdown(item.label);
                }
              }}
              onMouseLeave={() => {
                if (openTriggerRef.current === 'hover') {
                  closeDesktopMenu();
                }
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (openDropdownLabel === item.label && openTriggerRef.current === 'hover') {
                    openTriggerRef.current = 'click';
                    return;
                  }
                  if (openDropdownLabel === item.label) {
                    closeDesktopMenu();
                    return;
                  }
                  openTriggerRef.current = 'click';
                  setDesktopDropdown(item.label);
                }}
                className={cn(
                  'group relative inline-flex items-center gap-1.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap cursor-pointer',
                  'after:content-[""] after:absolute after:inset-x-0 after:top-full after:h-6',
                  'transition-colors duration-[var(--token-duration-fast)]',
                  isInverse
                    ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse'
                    : 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
                  isInverse
                    ? 'text-inverse/90 hover:text-inverse'
                    : isActive || isOpen
                      ? 'text-primary'
                      : 'text-foreground hover:text-primary'
                )}
              >
                <span>{item.label}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-[var(--token-duration-fast)]',
                    isOpen && 'rotate-180'
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-[1.5px] transition-transform duration-[var(--token-duration-fast)] origin-left',
                    isInverse ? 'bg-inverse' : 'bg-primary',
                    isActive || isOpen
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </button>

              <AnimatePresence>
                {isOpen && hasMegaMenu && item.megaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={motionTransitions.fast}
                    className="absolute inset-x-0 top-full z-[50] w-full border-t border-b border-border bg-background shadow-[var(--token-shadow-overlay)]"
                  >
                    <Container size="wide" className="py-7">
                      <div className="grid grid-cols-4 gap-5">
                        {item.megaMenu.cards.map((card, cardIdx) => (
                          <Link
                            key={card.label}
                            href={card.href}
                            onClick={() => {
                              closeDesktopMenu();
                              onNavigate?.();
                            }}
                            className="group/card flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                          >
                            <div className="relative overflow-hidden bg-background-alt">
                              <MediaImage
                                src={card.imageSrc}
                                alt={card.imageAlt}
                                aspectRatio="4/3"
                                sizes="(max-width: 1024px) 50vw, 24vw"
                                placeholderLabel={card.label}
                                containerClassName="border border-border transition-colors duration-300 group-hover/card:border-foreground/50"
                                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.06] group-focus-visible/card:scale-[1.06]"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
                              >
                                <span className="flex h-8 w-8 translate-y-1.5 items-center justify-center rounded-full bg-inverse text-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-y-0 group-focus-visible/card:translate-y-0">
                                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col gap-1 border-t border-border/70 pt-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <Typography
                                  variant="h4"
                                  as="span"
                                  weight="semibold"
                                  className="text-[1rem] leading-[1.25] text-foreground transition-opacity duration-200 group-hover/card:opacity-75"
                                >
                                  {card.label}
                                </Typography>
                                <span className="text-[11px] font-medium tracking-[0.12em] text-foreground-subtle tabular-nums">
                                  {String(cardIdx + 1).padStart(2, '0')}
                                </span>
                              </div>
                              <Typography
                                variant="body-sm"
                                tone="muted"
                                className="text-[0.8125rem] leading-snug"
                              >
                                {card.subtitle}
                              </Typography>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {(item.megaMenu.footerLinks?.length || item.megaMenu.viewAllLink) && (
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                          <div className="flex flex-wrap items-center gap-6">
                            <span className="text-[11px] font-medium tracking-[0.14em] text-foreground-subtle uppercase">
                              More Developments
                            </span>
                            {item.megaMenu.footerLinks?.map((subLink) => (
                              <Link
                                key={subLink.label}
                                href={subLink.href}
                                onClick={() => {
                                  closeDesktopMenu();
                                  onNavigate?.();
                                }}
                                className="group relative inline-flex items-center gap-1 text-[0.875rem] font-medium text-foreground-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                              >
                                <span>{subLink.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                  strokeWidth={1.5}
                                />
                                <span
                                  aria-hidden="true"
                                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 ease-out group-hover:scale-x-100"
                                />
                              </Link>
                            ))}
                          </div>

                          {item.megaMenu.viewAllLink && (
                            <Button
                              variant="primary"
                              size="sm"
                              href={item.megaMenu.viewAllLink.href}
                              onClick={() => {
                                closeDesktopMenu();
                                onNavigate?.();
                              }}
                              rightIcon={<ArrowUpRight className="h-4 w-4" />}
                            >
                              {item.megaMenu.viewAllLink.label}
                            </Button>
                          )}
                        </div>
                      )}
                    </Container>
                  </motion.div>
                )}

                {isOpen && !hasMegaMenu && hasChildren && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={motionTransitions.fast}
                    className="absolute left-0 top-full z-[50] min-w-[16rem] pt-2"
                  >
                    <ul className="border border-border bg-background/95 backdrop-blur-xl py-2 shadow-[var(--token-shadow-overlay)]">
                      {item.children?.map((child) => (
                        <li key={`${item.label}-${child.label}`}>
                          <Link
                            href={child.href}
                            onClick={() => {
                              closeDesktopMenu();
                              onNavigate?.();
                            }}
                            className="block px-4 py-2.5 text-[0.875rem] font-normal text-foreground transition-colors duration-[var(--token-duration-fast)] hover:bg-background-alt hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        }

        if (orientation === 'vertical' && hasChildren) {
          const isExpanded = expandedMobileLabels.includes(item.label);

          return (
            <div key={item.label} className="flex flex-col">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleMobileSection(item.label)}
                className="flex w-full items-center justify-between py-4 text-left text-[1.125rem] font-medium text-foreground transition-colors duration-[var(--token-duration-fast)] hover:text-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{item.label}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-4 w-4 transition-transform duration-[var(--token-duration-fast)]',
                    isExpanded && 'rotate-180'
                  )}
                />
              </button>

              {isExpanded && (
                <ul className="mb-4 flex flex-col gap-1 border-l border-border pl-4">
                  {item.children?.map((child) => (
                    <li key={`${item.label}-${child.label}`}>
                      <Link
                        href={child.href}
                        onClick={onNavigate}
                        className="block py-2 text-[0.9375rem] font-normal text-foreground-muted transition-colors duration-[var(--token-duration-fast)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        return (
          <Link
            key={`${item.label}-${item.href}`}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'group inline-flex items-center gap-2 font-medium whitespace-nowrap transition-colors duration-[var(--token-duration-fast)]',
              isInverse
                ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse'
                : 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
              orientation === 'horizontal'
                ? 'relative py-2 text-[0.9375rem]'
                : 'justify-between py-4 text-[1.125rem]',
              isInverse
                ? isActive
                  ? 'text-inverse'
                  : 'text-inverse/90 hover:text-inverse'
                : isActive
                  ? 'text-primary'
                  : 'text-foreground hover:text-primary'
            )}
          >
            <span>{item.label}</span>
            {item.badge && (
              <Badge variant="neutral" size="sm">
                {item.badge}
              </Badge>
            )}
            {orientation === 'horizontal' && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 bottom-0 h-[1.5px] transition-transform duration-[var(--token-duration-fast)] origin-left',
                  isInverse ? 'bg-inverse' : 'bg-primary',
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                )}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
