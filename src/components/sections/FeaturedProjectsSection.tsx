'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { ProjectImageOverlay } from '@/components/shared/motion';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_COPY,
} from '@/data/projects';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { Project } from '@/types';

const AUTOPLAY_INTERVAL_MS = 5000;

/**
 * Editorial architectural project portfolio presenting 6 Nestoria developments
 * in an auto-advancing horizontal carousel (3 desktop, 2 tablet, 1 mobile) with
 * center-card editorial height offset (50px shorter on desktop), swipe support,
 * and direct inquiry modal.
 */
export function FeaturedProjectsSection() {
  const total = FEATURED_PROJECTS.length;
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inquiryProject, setInquiryProject] = useState<Project | null>(null);
  const [videoProject, setVideoProject] = useState<Project | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const maxIndex = Math.max(0, total - visibleCount);
  const clampedIndex = Math.min(activeIndex, maxIndex);

  // Keep visible column count synchronized on resize and DevTools emulation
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
    if (viewportRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateCount);
      observer.observe(viewportRef.current);
    }

    return () => {
      mqDesktop.removeEventListener('change', updateCount);
      mqTablet.removeEventListener('change', updateCount);
      window.removeEventListener('resize', updateCount);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const containerEl = sectionRef.current;
    if (!containerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 28,
          opacity: 0,
          duration: durations.slow,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headerRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }

      if (viewportRef.current) {
        const masks = viewportRef.current.querySelectorAll('[data-project-mask]');
        gsap.from(masks, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.9,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: viewportRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  // Smooth auto-scroll every 5s (paused on hover, focus, modal open, or reduced motion)
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isHoverPaused ||
      isFocusPaused ||
      inquiryProject !== null ||
      videoProject !== null ||
      maxIndex === 0
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      handleNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [
    prefersReducedMotion,
    isHoverPaused,
    isFocusPaused,
    inquiryProject,
    videoProject,
    maxIndex,
    handleNext,
  ]);

  useEffect(() => {
    const el = videoRef.current;
    if (!videoProject) {
      el?.pause();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      el?.pause();
    };
  }, [videoProject]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const trackWidthPercent = (total / visibleCount) * 100;
  const shiftPercent = -(clampedIndex * (100 / total));

  return (
    <Section id="projects" background="default" spacing="lg" borderTop>
      <Container size="wide">
        <div
          ref={sectionRef}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={() => setIsFocusPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocusPaused(false);
            }
          }}
          className="space-y-10 lg:space-y-14"
        >
          {/* Header Row + Carousel Controls */}
          <div
            ref={headerRef}
            className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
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
                  {FEATURED_PROJECTS_COPY.eyebrow}
                </Typography>
              </div>

              <Typography variant="h2" tone="default" weight="semibold">
                {FEATURED_PROJECTS_COPY.heading}
              </Typography>

              <Typography variant="body-lg" tone="muted">
                {FEATURED_PROJECTS_COPY.description}
              </Typography>
            </div>

            <div className="shrink-0">
              <Button
                href={FEATURED_PROJECTS_COPY.ctaHref}
                variant="outline"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {FEATURED_PROJECTS_COPY.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Horizontal Carousel Viewport with Image-Aligned Prev/Next Controls */}
          <div className="relative">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects"
              className="group absolute top-[190px] left-3 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-foreground/20 bg-background/95 text-foreground backdrop-blur-xs transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background sm:top-[200px] lg:top-[230px] lg:-left-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects"
              className="group absolute top-[190px] right-3 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-foreground/20 bg-background/95 text-foreground backdrop-blur-xs transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background sm:top-[200px] lg:top-[230px] lg:-right-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </button>

            <div ref={viewportRef} className="overflow-hidden">
            <div
              className={`flex items-stretch ${
                prefersReducedMotion
                  ? ''
                  : 'transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                width: `${trackWidthPercent}%`,
                transform: `translate3d(${shiftPercent}%, 0, 0)`,
              }}
            >
              {FEATURED_PROJECTS.map((project, idx) => {
                const isCenterCard =
                  visibleCount === 3 && idx === clampedIndex + 1;

                return (
                <article
                  key={project.id}
                  id={project.slug}
                  style={{ width: `${100 / total}%` }}
                  className="group flex shrink-0 flex-col px-0 sm:px-3.5 first:sm:pl-0 last:sm:pr-0 lg:px-4"
                >
                  {/* Equal height on side images (460px); center card 20px shorter (440px) on desktop */}
                  <div className="relative overflow-hidden bg-background-alt">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                      aria-label={`View details for ${project.title}`}
                    >
                      <div
                        data-project-mask
                        className={`relative h-[380px] overflow-hidden sm:h-[400px] transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCenterCard ? 'lg:h-[440px]' : 'lg:h-[460px]'
                        }`}
                      >
                        <MediaImage
                          src={project.imageSrc}
                          alt={project.imageAlt}
                          aspectRatio="auto"
                          containerClassName="h-full w-full border-0 bg-background-alt"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 31vw"
                          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-within:scale-[1.06]"
                        />
                        <ProjectImageOverlay
                          plotSize={project.areaRange}
                          titleStatus="NA Clear Title"
                        />
                      </div>
                    </Link>

                    {/* Simple Circular Project Video Play Trigger */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVideoProject(project);
                      }}
                      aria-label={`Watch ${project.title} project video`}
                      className="group/play absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-inverse/60 bg-inverse/20 text-inverse backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
                    >
                      <Play
                        className="relative z-10 ml-0.5 h-3.5 w-3.5 fill-current"
                        strokeWidth={1.5}
                      />
                    </button>
                  </div>

                  {/* Minimal Editorial Project Metadata */}
                  <div className="mt-4 flex flex-1 flex-col gap-3">
                    <Typography
                      variant="caption"
                      tone="muted"
                      className="border-b border-border/80 pb-2 tracking-[0.12em] uppercase"
                    >
                      {project.category}
                    </Typography>

                    <div className="space-y-1.5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                      >
                        <Typography
                          variant="h3"
                          as="h3"
                          weight="semibold"
                          className="leading-snug transition-opacity duration-300 group-hover:opacity-75"
                        >
                          {project.title}
                        </Typography>
                      </Link>
                      <Typography variant="body-sm" tone="muted">
                        {project.location}
                      </Typography>
                      <Typography
                        variant="body-sm"
                        tone="default"
                        className="line-clamp-2 pt-1 leading-relaxed text-foreground/80"
                      >
                        {project.summary}
                      </Typography>
                    </div>

                    <div className="mt-auto flex items-center justify-start gap-5 border-t border-border pt-3.5">
                      <button
                        type="button"
                        onClick={() => setInquiryProject(project)}
                        className="cursor-pointer border border-foreground px-4 py-2 text-sm font-medium text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                      >
                        Inquire Now
                      </button>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-opacity hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                      >
                        <span>View Project</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      </Container>

      <ProjectInquiryModal
        open={inquiryProject !== null}
        onClose={() => setInquiryProject(null)}
        defaultProjectTitle={inquiryProject?.title ?? 'Nestoria Atulyam'}
      />

      {videoProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${videoProject.title} project video`}
          className="fixed inset-0 z-[80] flex flex-col bg-foreground/95 p-4 sm:p-8"
        >
          <div className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between gap-4 border-b border-inverse/15 pb-4">
            <div>
              <Typography variant="h4" as="h3" tone="inverse" weight="semibold">
                {videoProject.title} — Walkthrough
              </Typography>
              <Typography variant="caption" tone="inverse-muted">
                {videoProject.location}
              </Typography>
            </div>
            <button
              type="button"
              onClick={() => setVideoProject(null)}
              aria-label="Close project video"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-inverse/25 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              src={videoProject.videoSrc ?? '/videos/atulyam-intro.mp4'}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="max-h-[80vh] w-full bg-foreground object-contain"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
