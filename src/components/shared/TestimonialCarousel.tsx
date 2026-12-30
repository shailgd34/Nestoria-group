'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Star } from 'lucide-react';
import { Typography } from '@/components/ui/Typography';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { TestimonialItem } from '@/types';

export interface TestimonialCarouselProps {
  items: readonly TestimonialItem[];
  headingSection?: React.ReactNode;
  className?: string;
}

const AUTOPLAY_INTERVAL_MS = 5000;
const EXCERPT_CHAR_LIMIT = 215;

/**
 * Extracts crisp initials from a reviewer name, skipping common honorifics.
 */
function getInitials(name: string): string {
  const cleaned = name.replace(/^(Mr\.?|Mrs\.?|Ms\.?|Miss\.?|Dr\.?)\s+/i, '');
  const parts = cleaned.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

/**
 * Builds a clean word-boundary excerpt for lengthy reviews.
 */
function getExcerpt(text: string, limit: number): { excerpt: string; isLong: boolean } {
  if (text.length <= limit) {
    return { excerpt: text, isLong: false };
  }
  const clipped = text.slice(0, limit);
  const lastSpace = clipped.lastIndexOf(' ');
  const safeSlice = lastSpace > 120 ? clipped.slice(0, lastSpace) : clipped;
  return { excerpt: `${safeSlice.trim()}…`, isLong: true };
}

/**
 * Seamless multi-column architectural testimonial carousel displaying 3 reviews on
 * desktop, 2 on tablet, and 1 on mobile with 5-second auto-advance, pause/play control,
 * hover/focus pause, touch swipe, expandable excerpts, and minimal dividers.
 */
export function TestimonialCarousel({
  items,
  headingSection,
  className = '',
}: TestimonialCarouselProps) {
  const total = items.length;
  const maxClones = Math.min(3, total);
  const extendedItems = [...items, ...items.slice(0, maxClones)];

  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  const isAutoplayActive =
    !prefersReducedMotion &&
    !isManuallyPaused &&
    !isHoverPaused &&
    !isFocusPaused &&
    expandedId === null;

  // Track responsive columns deterministically on resize and DevTools emulation
  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCount(3);
      else if (w >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();

    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqTablet = window.matchMedia('(min-width: 640px)');
    mqDesktop.addEventListener('change', updateCount);
    mqTablet.addEventListener('change', updateCount);
    window.addEventListener('resize', updateCount);

    let observer: ResizeObserver | null = null;
    if (containerRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateCount);
      observer.observe(containerRef.current);
    }

    return () => {
      mqDesktop.removeEventListener('change', updateCount);
      mqTablet.removeEventListener('change', updateCount);
      window.removeEventListener('resize', updateCount);
      observer?.disconnect();
    };
  }, []);

  const stepNext = useCallback(() => {
    if (total <= 1) return;
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      if (prev >= total) return 1;
      return prev + 1;
    });
  }, [total]);

  const stepPrev = useCallback(() => {
    if (total <= 1) return;
    if (trackIndex <= 0) {
      setIsTransitioning(false);
      setTrackIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setTrackIndex(total - 1);
        });
      });
      return;
    }
    setIsTransitioning(true);
    setTrackIndex((prev) => prev - 1);
  }, [total, trackIndex]);

  // Snap cloned tail silently back to real index 0 after slide transition finishes
  const handleTransitionEnd = () => {
    if (trackIndex >= total) {
      setIsTransitioning(false);
      setTrackIndex(0);
    }
  };

  // Auto-advance one testimonial every 5 seconds when active
  useEffect(() => {
    if (!isAutoplayActive || total <= 1) return;
    const timer = window.setInterval(() => {
      stepNext();
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoplayActive, stepNext, total]);

  const handleManualNext = () => {
    setExpandedId(null);
    stepNext();
  };

  const handleManualPrev = () => {
    setExpandedId(null);
    stepPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleManualPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleManualNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) handleManualNext();
      else handleManualPrev();
    }
  };

  const displayIndex = ((trackIndex % total) + total) % total;
  const slideShiftPercent = -(trackIndex * (100 / extendedItems.length));
  const trackWidthPercent = (extendedItems.length / visibleCount) * 100;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Investor testimonials"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`space-y-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${className}`}
    >
      {/* Top Row: Heading/Description Left + Navigation & Autoplay Controls Right */}
      <div className="flex flex-col gap-6 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">{headingSection}</div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setIsManuallyPaused((p) => !p)}
            aria-label={
              isAutoplayActive
                ? 'Pause automatic testimonial rotation'
                : 'Play automatic testimonial rotation'
            }
            aria-pressed={isManuallyPaused}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            {isManuallyPaused || prefersReducedMotion ? (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
            ) : (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={handleManualPrev}
            aria-label="Previous testimonial"
            className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-foreground/35 text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>

          <button
            type="button"
            onClick={handleManualNext}
            aria-label="Next testimonial"
            className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-foreground/35 text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Viewport */}
      <div className="overflow-hidden">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch ${
            isTransitioning && !prefersReducedMotion
              ? 'transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : ''
          }`}
          style={{
            width: `${trackWidthPercent}%`,
            transform: `translate3d(${slideShiftPercent}%, 0, 0)`,
          }}
        >
          {extendedItems.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const { excerpt, isLong } = getExcerpt(item.quote, EXCERPT_CHAR_LIMIT);

            return (
              <article
                key={`${item.id}-${idx}`}
                style={{ width: `${100 / extendedItems.length}%` }}
                className="flex shrink-0 flex-col justify-between border-border py-2 sm:border-r sm:px-7 first:sm:pl-0"
              >
                <div>
                  {/* Star Rating + Subtle Oversized Quote Mark */}
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div
                      className="flex items-center gap-1 pt-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => {
                        const filled = starIdx < item.rating;
                        return (
                          <Star
                            key={starIdx}
                            className={`h-3.5 w-3.5 ${
                              filled
                                ? 'fill-foreground text-foreground'
                                : 'fill-transparent text-border'
                            }`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        );
                      })}
                    </div>

                    <span
                      className="font-sans text-5xl leading-[0.7] font-normal text-foreground/15 select-none"
                      aria-hidden="true"
                    >
                      “
                    </span>
                  </div>

                  {/* Quote + Read More Toggle */}
                  <blockquote className="text-[16px] leading-[1.6] font-normal text-foreground sm:text-[17px]">
                    “{isExpanded || !isLong ? item.quote : excerpt}”
                  </blockquote>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedId(isExpanded ? null : item.id);
                      }}
                      className="mt-3 cursor-pointer text-xs font-medium tracking-[0.08em] text-foreground uppercase underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>

                {/* Aligned Author Footer */}
                <div className="mt-8 flex items-center gap-3.5 border-t border-border/70 pt-5">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/35 text-xs font-medium tracking-[0.06em] text-foreground"
                    aria-hidden="true"
                  >
                    {getInitials(item.name)}
                  </div>

                  <div className="min-w-0">
                    <Typography
                      variant="body"
                      as="p"
                      weight="medium"
                      className="truncate text-[15px] text-foreground"
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      tone="muted"
                      className="line-clamp-2 block text-[13px] leading-snug"
                    >
                      {item.position}
                    </Typography>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Minimal Progress Indicator Row */}
      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <span className="text-xs font-medium tracking-[0.14em] text-foreground tabular-nums">
          {String(displayIndex + 1).padStart(2, '0')} /{' '}
          {String(total).padStart(2, '0')}
        </span>

        <div className="relative h-[1.5px] flex-1 overflow-hidden bg-border">
          <div
            className="h-full bg-foreground transition-[width] duration-300 ease-out"
            style={{ width: `${((displayIndex + 1) / total) * 100}%` }}
          />
          {isAutoplayActive && (
            <span
              key={`${displayIndex}-${isManuallyPaused}`}
              style={{
                animation: `testimonial-progress ${AUTOPLAY_INTERVAL_MS}ms linear forwards`,
              }}
              className="absolute inset-y-0 left-0 bg-foreground/35"
              aria-hidden="true"
            />
          )}
        </div>

        <span className="hidden text-xs text-foreground-muted sm:inline">
          {isManuallyPaused || prefersReducedMotion
            ? 'Autoplay paused'
            : isHoverPaused || isFocusPaused
              ? 'Paused on inspect'
              : 'Advancing every 5s'}
        </span>
      </div>

      <style jsx>{`
        @keyframes testimonial-progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
