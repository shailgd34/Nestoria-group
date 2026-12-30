'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Maximize2,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Typography } from '@/components/ui/Typography';
import {
  PORTFOLIO_BRANDS,
  PORTFOLIO_COPY,
  PORTFOLIO_MAP_VIEWBOX,
  type PortfolioBrandItem,
} from '@/data/portfolio';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

/**
 * Interactive Nestoria township brand portfolio paired with the Dholera SIR
 * project location map supporting selection, zoom, and fullscreen inspection.
 */
export function ProjectPortfolioSection() {
  const [selectedBrand, setSelectedBrand] = useState<PortfolioBrandItem>(
    PORTFOLIO_BRANDS[0]
  );
  const [zoom, setZoom] = useState(1);
  const [isFullscreenMapOpen, setIsFullscreenMapOpen] = useState(false);

  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLDivElement>(null);
  const logoGridRef = useRef<HTMLDivElement>(null);
  const mapFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerEl = sectionRef.current;
    if (!containerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (logoGridRef.current) {
        const items = logoGridRef.current.querySelectorAll('[data-logo-tile]');
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: durations.base,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: logoGridRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }

      if (mapFrameRef.current) {
        gsap.from(mapFrameRef.current, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.95,
          ease: easings.gsap.reveal,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: mapFrameRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isFullscreenMapOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreenMapOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isFullscreenMapOpen]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.2, +(z + 0.3).toFixed(1)));
  const handleZoomOut = () => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(1)));
  const handleResetZoom = () => setZoom(1);

  const renderMapSurface = (isExpanded: boolean) => (
    <div className="w-full border border-border bg-background-alt">
      {/* Unobstructed Map Header Control Strip */}
      {!isExpanded && (
        <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2.5">
          <Typography
            variant="caption"
            tone="muted"
            className="tracking-[0.12em] uppercase"
          >
            Dholera SIR Master Location Map
          </Typography>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in map"
              disabled={zoom >= 2.2}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out map"
              disabled={zoom <= 1}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                aria-label="Reset map zoom"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsFullscreenMapOpen(true)}
              aria-label="View map fullscreen"
              className="ml-1 flex h-8 w-8 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* Zoomable Map Stage */}
      <div
        className={`relative w-full overflow-hidden bg-background-alt ${
          isExpanded ? 'h-[78vh]' : 'aspect-[612/792]'
        }`}
      >
        <div
          className="relative h-full w-full origin-center transition-transform duration-500 ease-out"
          style={{ transform: `scale(${isExpanded ? 1 : zoom})` }}
        >
          <Image
            src={PORTFOLIO_MAP_VIEWBOX.imageSrc}
            alt={PORTFOLIO_MAP_VIEWBOX.imageAlt}
            fill
            sizes={isExpanded ? '95vw' : '(max-width: 1024px) 100vw, 48vw'}
            className="object-contain"
          />

          {/* Verified Interactive Pin Overlays at Exact SVG ViewBox Coordinates */}
          <svg
            viewBox={`0 0 ${PORTFOLIO_MAP_VIEWBOX.width} ${PORTFOLIO_MAP_VIEWBOX.height}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {PORTFOLIO_BRANDS.filter((b) => b.mapCoords).map((brand) => {
              const isSelected = selectedBrand.id === brand.id;
              const cx = brand.mapCoords!.x;
              const cy = brand.mapCoords!.y;

              return (
                <g
                  key={brand.id}
                  onClick={() => setSelectedBrand(brand)}
                  className="pointer-events-auto cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={22}
                      fill="none"
                      stroke="#0B0B0B"
                      strokeWidth={1.5}
                      strokeOpacity={0.55}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 10 : 6.5}
                    fill={isSelected ? '#0B0B0B' : '#FFFFFF'}
                    stroke="#0B0B0B"
                    strokeWidth={2}
                  />
                  {isSelected && (
                    <circle cx={cx} cy={cy} r={3.5} fill="#FFFFFF" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );

  return (
    <Section id="portfolio" background="default" spacing="lg" borderTop>
      <Container size="wide">
        <div ref={sectionRef} className="space-y-12 lg:space-y-16">
          {/* Editorial Heading */}
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 bg-foreground"
                aria-hidden="true"
              />
              <Typography
                variant="caption"
                tone="default"
                weight="medium"
                className="tracking-[0.14em] uppercase"
              >
                {PORTFOLIO_COPY.eyebrow}
              </Typography>
            </div>

            <Typography variant="h2" tone="default" weight="semibold">
              {PORTFOLIO_COPY.heading}
            </Typography>

            <Typography variant="body-lg" tone="muted">
              {PORTFOLIO_COPY.description}
            </Typography>
          </div>

          {/* Two-Column Aligned Split: 3x3 Logo Grid | High-Res Location Map */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: 3-Column Original Township Brand Logos + Active Selection Info */}
            <div className="space-y-8 lg:col-span-6">
              <div
                ref={logoGridRef}
                className="grid grid-cols-3 border-t border-l border-border"
              >
                {PORTFOLIO_BRANDS.map((brand) => {
                  const isActive = selectedBrand.id === brand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      data-logo-tile
                      onClick={() => setSelectedBrand(brand)}
                      aria-pressed={isActive}
                      className={`group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center border-r border-b border-border p-3 transition-colors duration-300 sm:p-5 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground ${
                        isActive
                          ? 'bg-background-alt outline-1 outline-foreground'
                          : 'bg-background hover:outline-1 hover:outline-foreground'
                      }`}
                    >
                      <div className="relative h-10 w-full sm:h-16">
                        <Image
                          src={brand.logoSrc}
                          alt={`${brand.name} logo`}
                          fill
                          sizes="(max-width: 640px) 30vw, 180px"
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <span
                        className={`mt-1.5 hidden text-center text-[11px] font-medium tracking-[0.06em] text-foreground transition-opacity duration-300 sm:mt-2.5 sm:block ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                        }`}
                      >
                        {brand.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Selected Project Info Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedBrand.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: durations.fast, ease: easings.architectural }}
                  className="flex flex-col justify-between gap-5 border border-border bg-background p-6 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <Typography
                      variant="caption"
                      tone="muted"
                      className="tracking-[0.12em] uppercase"
                    >
                      {selectedBrand.category}
                    </Typography>
                    <Typography variant="h4" as="h3" weight="semibold">
                      {selectedBrand.name}
                    </Typography>
                    <div className="flex items-center gap-1.5 text-sm text-foreground-muted">
                      <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                      <span>{selectedBrand.location}</span>
                    </div>
                  </div>

                  <Link
                    href={selectedBrand.href}
                    className="inline-flex shrink-0 items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-xs font-medium tracking-[0.1em] text-background uppercase transition-colors hover:bg-transparent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Interactive Dholera Location Map */}
            <div ref={mapFrameRef} className="lg:col-span-6">
              {renderMapSurface(false)}
            </div>
          </div>
        </div>
      </Container>

      {/* Fullscreen Map Modal */}
      <AnimatePresence>
        {isFullscreenMapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: durations.fast }}
            role="dialog"
            aria-modal="true"
            aria-label="Dholera SIR Project Location Map Fullscreen"
            className="fixed inset-0 z-[80] flex flex-col bg-background p-4 sm:p-8"
          >
            <div className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between border-b border-border pb-4">
              <div>
                <Typography variant="h4" as="h3" weight="semibold">
                  {selectedBrand.name} — {selectedBrand.location}
                </Typography>
                <Typography variant="caption" tone="muted">
                  Dholera Special Investment Region (SIR) Master Location Map
                </Typography>
              </div>
              <button
                type="button"
                onClick={() => setIsFullscreenMapOpen(false)}
                aria-label="Close fullscreen map"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mx-auto w-full max-w-6xl flex-1">
              {renderMapSurface(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
