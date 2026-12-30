'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2, Play, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

export interface ProjectVideoShowcaseProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  videoSrc?: string;
  posterSrc?: string;
  posterAlt?: string;
  videoTitle?: string;
  visualizationLabel?: string;
  ctaLabel?: string;
  projectTitle?: string;
}

/**
 * Full-width charcoal architectural video showcase presenting Nestoria Atulyam
 * with scroll-masked poster, animated play trigger, and accessible fullscreen playback modal.
 */
export function ProjectVideoShowcase({
  eyebrow = 'Virtual Project Tour',
  heading = 'Experience Nestoria Atulyam.',
  description = 'Explore the township, architectural design and planned amenities before your visit.',
  videoSrc = '/videos/atulyam-intro.mp4',
  posterSrc = '/images/atulyam-walkthrough-3952.webp',
  posterAlt = 'Architectural walkthrough preview of Nestoria Atulyam township in Dholera SIR',
  videoTitle = 'Nestoria Atulyam — 3D Walkthrough',
  visualizationLabel = 'Architectural Visualization',
  ctaLabel = 'Book a Site Visit',
  projectTitle = 'Nestoria Atulyam',
}: ProjectVideoShowcaseProps) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const posterWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const containerEl = sectionRef.current;
    if (!containerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 26,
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

      if (posterWrapRef.current) {
        gsap.from(posterWrapRef.current, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.0,
          ease: easings.gsap.reveal,
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: posterWrapRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Pause & reset video playback whenever the modal closes, and lock body scroll while open.
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isPlayerOpen) {
      if (videoEl) {
        videoEl.pause();
      }
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPlayerOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, [isPlayerOpen]);

  const handleRequestFullscreen = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.requestFullscreen) {
      videoEl.requestFullscreen().catch(() => {});
    }
  };

  return (
    <Section id="virtual-tour" background="dark" spacing="lg">
      <Container size="wide">
        <div ref={sectionRef} className="space-y-10 lg:space-y-14">
          {/* Header Row */}
          <div
            ref={headerRef}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl space-y-4">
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
                  {eyebrow}
                </Typography>
              </div>

              <Typography variant="h2" tone="inverse" weight="semibold">
                {heading}
              </Typography>

              <Typography variant="body-lg" tone="inverse-muted">
                {description}
              </Typography>
            </div>

            <div className="shrink-0">
              <Button
                variant="inverse"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => setIsSiteVisitOpen(true)}
              >
                {ctaLabel}
              </Button>
            </div>
          </div>

          {/* Compact Cinematic Architectural Poster Frame */}
          <div ref={posterWrapRef} className="group relative overflow-hidden">
            <button
              type="button"
              onClick={() => setIsPlayerOpen(true)}
              aria-label={`Play ${videoTitle}`}
              className="relative block h-[320px] w-full cursor-pointer overflow-hidden bg-foreground sm:h-[400px] lg:h-[460px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
            >
              <div className="relative h-full w-full overflow-hidden">
                <MediaImage
                  src={posterSrc}
                  alt={posterAlt}
                  aspectRatio="auto"
                  containerClassName="h-full w-full border-0 bg-foreground"
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Subtle bottom editorial scrim for typography contrast */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/15 to-transparent"
                aria-hidden="true"
              />

              {/* Centered Circular White Play Button + Continuous Pulse Ring */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      style={{
                        animation: 'walkthrough-ring-pulse 2.2s ease-in-out infinite',
                      }}
                      className="absolute inset-0 rounded-full border border-inverse/75"
                    />
                  )}
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-inverse text-foreground transition-transform duration-300 ease-out group-hover:scale-105 sm:h-20 sm:w-20">
                    <Play
                      className="ml-1 h-6 w-6 fill-current text-foreground sm:h-7 sm:w-7"
                      strokeWidth={1.5}
                    />
                  </span>
                </span>
              </div>

              {/* Bottom Caption Strip */}
              <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex flex-col gap-1 p-5 text-left sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <div>
                  <Typography variant="h4" as="p" tone="inverse" weight="semibold">
                    {videoTitle}
                  </Typography>
                  <Typography variant="caption" tone="inverse-muted" className="tracking-[0.12em] uppercase">
                    {visualizationLabel}
                  </Typography>
                </div>

                <span className="hidden text-xs font-medium tracking-[0.12em] text-inverse/80 uppercase sm:inline-block">
                  Click to Play Walkthrough
                </span>
              </div>
            </button>
          </div>
        </div>
      </Container>

      {/* Accessible Fullscreen Video Modal */}
      <AnimatePresence>
        {isPlayerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: durations.fast, ease: easings.architectural }}
            role="dialog"
            aria-modal="true"
            aria-label={videoTitle}
            className="fixed inset-0 z-[80] flex flex-col bg-foreground/95 p-4 sm:p-8"
          >
            {/* Modal Top Controls */}
            <div className="mx-auto mb-4 flex w-full max-w-6xl items-center justify-between gap-4 border-b border-inverse/15 pb-4">
              <div>
                <Typography variant="h4" as="h3" tone="inverse" weight="semibold">
                  {videoTitle}
                </Typography>
                <Typography variant="caption" tone="inverse-muted">
                  {visualizationLabel}
                </Typography>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleRequestFullscreen}
                  aria-label="Enter fullscreen playback"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-inverse/25 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
                >
                  <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlayerOpen(false)}
                  aria-label="Close video modal"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-inverse/25 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Responsive Video Viewport with object-contain */}
            <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden">
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="max-h-[80vh] w-full bg-foreground object-contain"
              >
                Your browser does not support embedded walkthrough video playback.
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectInquiryModal
        open={isSiteVisitOpen}
        onClose={() => setIsSiteVisitOpen(false)}
        defaultProjectTitle={projectTitle}
        mode="site-visit"
      />
      <style jsx>{`
        @keyframes walkthrough-ring-pulse {
          0% {
            transform: scale(0.96);
            opacity: 0.85;
          }
          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
      `}</style>
    </Section>
  );
}
