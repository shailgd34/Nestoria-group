'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { usePreloader } from '@/components/shared/PreloaderProvider';
import { useSmoothScroll } from '@/components/shared/SmoothScrollProvider';
import { Button } from '@/components/ui/Button';
import { MediaVideo } from '@/components/ui/Media';
import { Modal } from '@/components/ui/Modal';
import { Typography } from '@/components/ui/Typography';
import { heroMotion } from '@/config/animations';
import { heroConfig } from '@/config/hero';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { useSaveDataPreference } from '@/hooks/useSaveDataPreference';
import { getGsap } from '@/lib/gsap';

/**
 * Cinematic Nestoria Group hero combining scroll-controlled HD aerial drone footage,
 * solid white per-letter masked NESTORIA wordmark, and bottom-right project showcase.
 */
export function HeroSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const revealWrapperRef = useRef<HTMLDivElement | null>(null);

  const bgMaskRef = useRef<HTMLDivElement | null>(null);
  const bgDroneRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const topContentParallaxRef = useRef<HTMLDivElement | null>(null);
  const wordmarkParallaxRef = useRef<HTMLDivElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);
  const scrollLineRef = useRef<HTMLSpanElement | null>(null);
  const playRingPulseRef = useRef<HTMLSpanElement | null>(null);

  const hasAnimatedEntranceRef = useRef(false);
  const magneticCtaRef = useMagneticHover<HTMLDivElement>();

  const { isHeroReady } = usePreloader();
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotionPreference();
  const prefersSaveData = useSaveDataPreference();
  const disableVideo = prefersReducedMotion || prefersSaveData;

  // Single coordinated GSAP entrance timeline
  useEffect(() => {
    const wrapper = revealWrapperRef.current;
    if (
      !wrapper ||
      !isHeroReady ||
      prefersReducedMotion ||
      hasAnimatedEntranceRef.current
    ) {
      return;
    }

    hasAnimatedEntranceRef.current = true;
    let ctx: { revert: () => void } | null = null;

    try {
      const { gsap } = getGsap();

      ctx = gsap.context(() => {
        const timeline = gsap.timeline();
        const lines = wrapper.querySelectorAll<HTMLElement>('[data-hero-line]');
        const staggerItems = wrapper.querySelectorAll<HTMLElement>('[data-hero-stagger]');
        const letters = wrapper.querySelectorAll<HTMLElement>('[data-hero-letter]');

        timeline.set(wrapper, { opacity: 1 });

        if (bgMaskRef.current) {
          timeline.fromTo(
            bgMaskRef.current,
            {
              clipPath: 'inset(6% 3% 6% 3%)',
              scale: heroMotion.maskScaleFrom,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: heroMotion.maskDuration,
              ease: heroMotion.ease,
              clearProps: 'clipPath,transform',
            },
            0
          );
        }

        if (lines.length > 0) {
          timeline.fromTo(
            lines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: heroMotion.headlineDuration,
              stagger: heroMotion.headlineLineStagger,
              ease: heroMotion.ease,
              clearProps: 'transform,opacity',
            },
            0.06
          );
        }

        if (staggerItems.length > 0) {
          timeline.fromTo(
            staggerItems,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: heroMotion.contentDuration,
              stagger: heroMotion.contentStagger,
              ease: heroMotion.ease,
              clearProps: 'transform,opacity',
            },
            0.16
          );
        }

        // Per-letter masked upward reveal for solid white NESTORIA wordmark
        if (letters.length > 0) {
          timeline.fromTo(
            letters,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: heroMotion.wordmarkDuration,
              stagger: heroMotion.wordmarkLetterStagger,
              ease: heroMotion.ease,
              clearProps: 'transform,opacity',
            },
            0.18
          );
        }
      }, wrapper);
    } catch {
      wrapper.style.opacity = '1';
    }

    return () => {
      ctx?.revert();
    };
  }, [isHeroReady, prefersReducedMotion]);

  // Scroll-controlled camera parallax, hero text drift, and late wordmark fade-out
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) {
      return;
    }

    let ctx: { revert: () => void } | null = null;
    let scrollTriggerApi: { refresh: () => void } | null = null;

    try {
      const { gsap, ScrollTrigger } = getGsap();
      scrollTriggerApi = ScrollTrigger;

      ctx = gsap.context(() => {
        if (bgDroneRef.current) {
          gsap.fromTo(
            bgDroneRef.current,
            {
              scale: 1,
              yPercent: 0,
              transformOrigin: '50% 42%',
            },
            {
              scale: heroMotion.droneScaleTo,
              yPercent: heroMotion.droneYPercent,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (topContentParallaxRef.current) {
          gsap.to(topContentParallaxRef.current, {
            y: heroMotion.topContentScrollY,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        // Gentle scroll-based parallax and gradual fade-out as user scrolls past the hero
        if (wordmarkParallaxRef.current) {
          gsap.to(wordmarkParallaxRef.current, {
            y: heroMotion.wordmarkScrollY,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          gsap.to(wordmarkParallaxRef.current, {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: '45% top',
              end: '92% top',
              scrub: true,
            },
          });
        }

        if (scrollLineRef.current) {
          gsap.fromTo(
            scrollLineRef.current,
            { yPercent: -100 },
            {
              yPercent: 200,
              duration: 1.6,
              repeat: -1,
              ease: 'power1.inOut',
            }
          );
        }

        if (playRingPulseRef.current) {
          gsap.fromTo(
            playRingPulseRef.current,
            { scale: 1, opacity: 0.45 },
            {
              scale: 1.24,
              opacity: 0,
              duration: 2.1,
              repeat: -1,
              ease: 'power2.out',
            }
          );
        }

        if (scrollIndicatorRef.current) {
          gsap.to(scrollIndicatorRef.current, {
            opacity: 0,
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: `+=${heroMotion.scrollIndicatorFadeDistance}`,
              scrub: true,
            },
          });
        }
      }, section);

      return () => {
        ctx?.revert();
        scrollTriggerApi?.refresh();
      };
    } catch {
      return undefined;
    }
  }, [prefersReducedMotion]);

  const { media } = heroConfig;
  const fallbackImageSrc = media.posterSrc ?? media.mobileImageSrc;
  const hasModalVideo = Boolean(media.modalVideoSrc);

  // Ensure natural muted autoPlay begins without requiring user interaction
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || disableVideo || !media.videoSrc) {
      return;
    }

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore browser autoplay restriction errors cleanly; poster remains visible.
      });
    }
  }, [disableVideo, media.videoSrc]);

  const videoTriggerVisual = (
    <>
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <span
          ref={playRingPulseRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-inverse/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-inverse/55 bg-transparent transition-transform duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)] [@media(hover:hover)]:group-hover/video:scale-110 [@media(hover:hover)]:group-hover/video:border-inverse"
        />
        <Play
          aria-hidden="true"
          className="relative z-10 h-2.5 w-2.5 translate-x-[0.5px] fill-current transition-transform duration-[var(--token-duration-fast)] ease-[var(--token-ease-architectural)] [@media(hover:hover)]:group-hover/video:scale-115"
        />
      </span>
      <span className="text-[0.9375rem] font-medium tracking-[0.01em] whitespace-nowrap">
        {heroConfig.videoCta.label}
      </span>
    </>
  );

  const videoTriggerClassName =
    'group/video inline-flex h-11 items-center gap-3 rounded-[2px] border border-inverse/35 bg-transparent px-5 text-inverse transition-colors duration-[var(--token-duration-base)] ease-[var(--token-ease-architectural)] [@media(hover:hover)]:hover:border-inverse [@media(hover:hover)]:hover:bg-inverse/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse';

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Nestoria Group — Dholera Smart City Hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-foreground text-inverse"
      >
        <div
          ref={revealWrapperRef}
          data-hero-reveal
          className="relative flex flex-1 flex-col justify-between"
        >
          {/* Full-bleed aerial drone video (with static image fallback for reduced-motion) */}
          <div
            ref={bgMaskRef}
            className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
          >
            <div
              ref={bgDroneRef}
              className="relative h-full w-full will-change-transform"
            >
              {media.videoSrc && !disableVideo ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={media.posterSrc}
                  aria-label={media.alt}
                  className="h-full w-full object-cover object-center"
                >
                  <source src={media.videoSrc} type="video/mp4" />
                </video>
              ) : fallbackImageSrc ? (
                <picture className="block h-full w-full">
                  {media.mobileImageSrc && (
                    <source
                      media="(max-width: 767px)"
                      srcSet={media.mobileImageSrc}
                      type="image/webp"
                    />
                  )}
                  {media.avifSrc && (
                    <source srcSet={media.avifSrc} type="image/avif" />
                  )}
                  <img
                    src={fallbackImageSrc}
                    alt={media.alt}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
              ) : (
                <div className="relative h-full w-full bg-foreground" />
              )}
            </div>

            {/* Neutral top/bottom legibility gradient preserving natural footage colors */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/60"
            />
          </div>

          {/* Foreground content offset below the 80px transparent header */}
          <div className="relative z-10 flex flex-1 flex-col justify-between pt-20">
            <Container
              size="wide"
              className="flex flex-1 flex-col justify-between pt-10 sm:pt-14 lg:pt-16 pb-0"
            >
              {/* Asymmetric top editorial grid */}
              <div
                ref={topContentParallaxRef}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 will-change-transform"
              >
                <div className="lg:col-span-7 flex flex-col gap-5">
                  <div data-hero-stagger className="flex flex-wrap items-center gap-3">
                    <span
                      className="h-[1px] w-6 bg-inverse/75"
                      aria-hidden="true"
                    />
                    <Typography variant="overline" tone="inverse-muted">
                      {heroConfig.location}
                    </Typography>
                    <span className="text-inverse/40" aria-hidden="true">
                      ·
                    </span>
                    <Typography variant="caption" tone="inverse-muted" className="tracking-[0.04em]">
                      {heroConfig.tagline}
                    </Typography>
                  </div>

                  <Typography
                    variant="display"
                    as="h1"
                    tone="inverse"
                    style={{ fontSize: 'clamp(1.875rem, 0.95rem + 2.5vw, 3.375rem)' }}
                    className="max-w-4xl font-semibold leading-[1.06] tracking-[-0.025em]"
                  >
                    {heroConfig.headlineLines.map((line) => (
                      <span key={line} className="block overflow-hidden">
                        <span
                          data-hero-line
                          className="block lg:whitespace-nowrap"
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </Typography>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-7">
                  <div data-hero-stagger>
                    <Typography
                      variant="body"
                      tone="inverse"
                      className="max-w-md text-[1.0625rem] lg:text-[1.125rem] leading-[1.55] font-normal text-inverse/95"
                    >
                      {heroConfig.description}
                    </Typography>
                  </div>

                  <div
                    data-hero-stagger
                    className="flex flex-wrap items-center gap-3"
                  >
                    <div ref={magneticCtaRef} className="inline-block">
                      <Button
                        variant="primary"
                        size="md"
                        href={heroConfig.primaryCta.href}
                        rightIcon={<ArrowUpRight className="h-4 w-4" />}
                        className="border-inverse/25"
                      >
                        {heroConfig.primaryCta.label}
                      </Button>
                    </div>

                    {hasModalVideo ? (
                      <button
                        type="button"
                        onClick={() => setVideoModalOpen(true)}
                        className={`${videoTriggerClassName} cursor-pointer`}
                      >
                        {videoTriggerVisual}
                      </button>
                    ) : (
                      <Link
                        href={heroConfig.videoCta.fallbackHref}
                        className={videoTriggerClassName}
                      >
                        {videoTriggerVisual}
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Minimal Scroll Line + Full-Width Oversized NESTORIA Wordmark */}
              <div className="mt-8 flex flex-col gap-4 sm:mt-12">
                <div
                  data-hero-stagger
                  className="flex flex-col items-end"
                >
                  <div
                    ref={scrollIndicatorRef}
                    className="will-change-transform"
                  >
                    <button
                      type="button"
                      onClick={() => scrollTo(heroConfig.nextSectionSelector)}
                      aria-label="Scroll to next section"
                      className="group inline-flex items-center gap-3 cursor-pointer text-inverse-muted transition-colors duration-[var(--token-duration-fast)] hover:text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
                    >
                      <Typography
                        variant="overline"
                        tone="inverse-muted"
                        className="group-hover:text-inverse"
                      >
                        {heroConfig.scrollIndicatorLabel}
                      </Typography>
                      <span
                        aria-hidden="true"
                        className="relative h-9 w-[1px] overflow-hidden bg-inverse/30"
                      >
                        <span
                          ref={scrollLineRef}
                          className="absolute inset-x-0 top-0 h-1/2 bg-inverse will-change-transform"
                        />
                      </span>
                    </button>
                  </div>
                </div>

                {/* Oversized Full-Width NESTORIA Wordmark aligned flush at bottom boundary */}
                <div className="w-full border-t border-inverse-border/45 pt-4 pb-0">
                  <div
                    ref={wordmarkParallaxRef}
                    aria-hidden="true"
                    className="flex w-full justify-center overflow-hidden will-change-transform"
                  >
                    <span className="inline-flex w-[94%] flex-nowrap items-end justify-between font-sans font-semibold leading-[0.74] tracking-[-0.04em] select-none text-[clamp(3.2rem,15.5vw,14.5rem)]">
                      {heroConfig.displayWordmark.split('').map((letter, index) => (
                        <span
                          key={`${letter}-${index}`}
                          className="inline-block overflow-hidden pt-2 pb-0"
                        >
                          <span
                            data-hero-letter
                            className="inline-block bg-gradient-to-b from-white/95 via-white/60 to-white/10 bg-clip-text text-transparent"
                          >
                            {letter}
                          </span>
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </section>

      {hasModalVideo && (
        <Modal
          open={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          title={heroConfig.videoCta.modalTitle}
          description={heroConfig.videoCta.modalDescription}
          size="lg"
        >
          <MediaVideo
            src={media.modalVideoSrc}
            poster={media.posterSrc}
            aspectRatio="16/9"
            caption="Nestoria Group — Dholera Special Investment Region Overview"
          />
        </Modal>
      )}
    </>
  );
}
