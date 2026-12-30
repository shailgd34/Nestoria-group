'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Maximize2, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { EmptyState } from '@/components/ui/States';
import { Typography } from '@/components/ui/Typography';
import {
  EVENTS_GALLERY_COPY,
  EVENTS_GALLERY_ITEMS,
} from '@/data/events';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { EventGalleryItem } from '@/types';

type EventTab = 'past' | 'upcoming';

/**
 * Compact dark bento-style Events & Functions gallery built on the global dark
 * surface token (`background="dark"`). Pairs a 65% featured ceremony image on
 * the left (with gradient-overlaid title, category & CTA) alongside two stacked
 * authentic Nestoria gathering photos on the right.
 */
export function EventsGallerySection() {
  const [activeTab, setActiveTab] = useState<EventTab>('past');
  const [lightboxEvent, setLightboxEvent] = useState<EventGalleryItem | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLDivElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);

  const pastEvents = EVENTS_GALLERY_ITEMS.filter((e) => e.status === 'past');
  const upcomingEvents = EVENTS_GALLERY_ITEMS.filter(
    (e) => e.status === 'upcoming'
  );
  const featuredEvent = pastEvents[0];
  const primaryPhoto = featuredEvent?.photos[0];
  const secondaryPhotos = featuredEvent?.photos.slice(1, 3) ?? [];

  useEffect(() => {
    const containerEl = sectionRef.current;
    const gridEl = bentoGridRef.current;
    if (!containerEl || !gridEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const tiles = gridEl.querySelectorAll('[data-bento-mask]');
      const parallaxImgs = gridEl.querySelectorAll('[data-bento-parallax]');

      gsap.from(tiles, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.95,
        stagger: staggers.base,
        ease: easings.gsap.reveal,
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: gridEl,
          ...scrollTriggerDefaults,
        },
      });

      parallaxImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: easings.gsap.parallax,
            scrollTrigger: {
              trigger: gridEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion, activeTab]);

  const handlePrevLightbox = useCallback(() => {
    if (!lightboxEvent) return;
    setLightboxIndex((prev) =>
      prev === 0 ? lightboxEvent.photos.length - 1 : prev - 1
    );
  }, [lightboxEvent]);

  const handleNextLightbox = useCallback(() => {
    if (!lightboxEvent) return;
    setLightboxIndex((prev) =>
      prev === lightboxEvent.photos.length - 1 ? 0 : prev + 1
    );
  }, [lightboxEvent]);

  useEffect(() => {
    if (!lightboxEvent) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxEvent(null);
      else if (e.key === 'ArrowLeft') handlePrevLightbox();
      else if (e.key === 'ArrowRight') handleNextLightbox();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxEvent, handlePrevLightbox, handleNextLightbox]);

  const openLightbox = (startIndex = 0) => {
    if (!featuredEvent) return;
    setLightboxEvent(featuredEvent);
    setLightboxIndex(startIndex);
  };

  const currentLightboxPhoto = lightboxEvent?.photos[lightboxIndex];

  return (
    <Section id="events-gallery" background="dark" spacing="md">
      <Container size="wide">
        <div ref={sectionRef} className="space-y-8 lg:space-y-10">
          {/* Header & Underline Tabs */}
          <div className="flex flex-col gap-5 border-b border-inverse-border pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-1.5 w-1.5 bg-inverse"
                  aria-hidden="true"
                />
                <Typography
                  variant="caption"
                  tone="inverse"
                  weight="medium"
                  className="tracking-[0.14em] uppercase"
                >
                  {EVENTS_GALLERY_COPY.eyebrow}
                </Typography>
              </div>

              <Typography variant="h2" tone="inverse" weight="semibold">
                {EVENTS_GALLERY_COPY.heading}
              </Typography>

              {/* Minimal Underline Tabs */}
              <div
                role="tablist"
                aria-label="Filter events timeline"
                className="flex items-center gap-8 pt-1"
              >
                {(
                  [
                    { id: 'past', label: 'Past Events' },
                    { id: 'upcoming', label: 'Upcoming Events' },
                  ] as const
                ).map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative cursor-pointer pb-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse ${
                        isSelected
                          ? 'text-inverse'
                          : 'text-inverse-muted hover:text-inverse'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {isSelected && (
                        <motion.span
                          layoutId="events-tab-underline"
                          transition={{
                            duration: durations.fast,
                            ease: easings.architectural,
                          }}
                          className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-inverse"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="shrink-0">
              <Button
                href={EVENTS_GALLERY_COPY.ctaHref}
                variant="inverse"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {EVENTS_GALLERY_COPY.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Bento Photo Composition (~520px desktop height) */}
          {activeTab === 'past' && featuredEvent && primaryPhoto ? (
            <div
              ref={bentoGridRef}
              className="grid grid-cols-1 gap-4 lg:h-[520px] lg:grid-cols-12"
            >
              {/* Left Featured Photo (~65% = 8 cols) with Overlaid Event Details & CTA */}
              <div
                data-bento-mask
                className="relative aspect-[16/10] overflow-hidden bg-foreground-hover lg:col-span-8 lg:aspect-auto lg:h-full"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(0)}
                  aria-label={`Open ${featuredEvent.title} fullscreen photo gallery`}
                  className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-inverse"
                >
                  <div
                    data-bento-parallax
                    className="relative h-[108%] w-full -top-[4%]"
                  >
                    <Image
                      src={primaryPhoto.src}
                      alt={primaryPhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 62vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Subtle Dark Bottom Gradient Overlay for Crisp Contrast */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/35 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Overlaid Bottom Event Title, Category & Gallery CTA */}
                  <div className="absolute right-0 bottom-0 left-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                    <div className="space-y-1.5">
                      <Typography
                        variant="caption"
                        tone="inverse"
                        className="block tracking-[0.14em] text-inverse/80 uppercase"
                      >
                        {featuredEvent.categoryLabel}
                      </Typography>

                      <Typography variant="h3" as="h3" tone="inverse" weight="semibold">
                        {featuredEvent.title}
                      </Typography>
                    </div>

                    <span className="inline-flex w-fit items-center gap-2 border border-inverse/45 bg-foreground/65 px-4 py-2.5 text-xs font-medium tracking-[0.1em] text-inverse uppercase backdrop-blur-xs transition-colors duration-300 group-hover:border-inverse group-hover:bg-inverse group-hover:text-foreground">
                      <span>View Event Gallery</span>
                      <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </div>

              {/* Right Column (~35% = 4 cols): Two Stacked Authentic Event Photographs */}
              {secondaryPhotos.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:h-full lg:grid-cols-1 lg:grid-rows-2">
                  {secondaryPhotos.map((photo, idx) => (
                    <div
                      key={photo.src}
                      data-bento-mask
                      className="relative aspect-[3/2] overflow-hidden bg-foreground-hover lg:aspect-auto lg:h-full"
                    >
                      <button
                        type="button"
                        onClick={() => openLightbox(idx + 1)}
                        aria-label={`View ${photo.caption ?? featuredEvent.title} in fullscreen gallery`}
                        className="group relative block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-inverse"
                      >
                        <div
                          data-bento-parallax
                          className="relative h-[108%] w-full -top-[4%]"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 30vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </div>

                        <div
                          className="pointer-events-none absolute inset-0 bg-foreground/10 transition-colors duration-300 group-hover:bg-transparent"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : activeTab === 'upcoming' && upcomingEvents.length === 0 ? (
            <div className="border border-inverse-border bg-foreground py-14">
              <EmptyState
                icon={<Calendar className="h-6 w-6 text-inverse" strokeWidth={1.5} />}
                title={EVENTS_GALLERY_COPY.emptyUpcomingTitle}
                description={EVENTS_GALLERY_COPY.emptyUpcomingDescription}
                action={
                  <Button
                    variant="inverse"
                    size="sm"
                    onClick={() => setActiveTab('past')}
                  >
                    View Past Events
                  </Button>
                }
              />
            </div>
          ) : null}
        </div>
      </Container>

      {/* Accessible Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxEvent && currentLightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: durations.fast }}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxEvent.title} fullscreen gallery`}
            className="fixed inset-0 z-[80] flex flex-col bg-foreground/95 p-4 sm:p-8"
          >
            <div className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between gap-4 border-b border-inverse-border pb-4">
              <div>
                <Typography variant="h4" as="h3" tone="inverse" weight="semibold">
                  {lightboxEvent.title}
                </Typography>
                <Typography variant="caption" tone="inverse-muted">
                  {currentLightboxPhoto.caption ?? lightboxEvent.categoryLabel} ·{' '}
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(lightboxEvent.photos.length).padStart(2, '0')}
                </Typography>
              </div>

              <button
                type="button"
                onClick={() => setLightboxEvent(null)}
                aria-label="Close photo gallery"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-inverse/25 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevLightbox}
                aria-label="Previous event photo"
                className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-inverse/30 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground sm:flex"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="relative w-full max-w-4xl overflow-hidden bg-foreground">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentLightboxPhoto.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: durations.fast }}
                  >
                    <MediaImage
                      src={currentLightboxPhoto.src}
                      alt={currentLightboxPhoto.alt}
                      aspectRatio="3/2"
                      containerClassName="border-0 bg-foreground"
                      sizes="90vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleNextLightbox}
                aria-label="Next event photo"
                className="hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-inverse/30 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground sm:flex"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mx-auto mt-4 flex items-center justify-center gap-4 sm:hidden">
              <button
                type="button"
                onClick={handlePrevLightbox}
                aria-label="Previous event photo"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-inverse/30 text-inverse"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNextLightbox}
                aria-label="Next event photo"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-inverse/30 text-inverse"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
