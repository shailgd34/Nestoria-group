'use client';

import { useEffect, useRef, useState } from 'react';
import { NestoriaLogo } from '@/components/shared/NestoriaLogo';
import { usePreloader } from '@/components/shared/PreloaderProvider';
import { useSmoothScroll } from '@/components/shared/SmoothScrollProvider';
import { preloaderTiming } from '@/config/animations';
import { BRAND_PRELOADER_TAGLINE, INTRO_SEEN_STORAGE_KEY } from '@/constants';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

export interface BrandPreloaderProps {
  wordmark?: string;
  tagline?: string;
  storageKey?: string;
  className?: string;
}

function clearPendingAttributes() {
  document.documentElement.removeAttribute('data-intro-pending');
  document.documentElement.removeAttribute('data-hero-pending');
}

function readSeenFlag(storageKey: string): boolean {
  try {
    return window.localStorage.getItem(storageKey) !== null;
  } catch {
    return false;
  }
}

function writeSeenFlag(storageKey: string) {
  try {
    window.localStorage.setItem(storageKey, '1');
  } catch {
    // Ignore storage quota or privacy-mode errors so site access is never blocked.
  }
}

/**
 * Architectural perspective wireframe grid matching Nestoria's footer language,
 * adding restrained depth to the full-viewport preloader canvas.
 */
function PreloaderBlueprintGrid() {
  const vx = 720;
  const vy = 450;
  const rayOffsets = Array.from({ length: 19 }, (_, i) => (i - 9) * 140);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <g stroke="rgba(255,255,255,0.09)" strokeWidth="1" fill="none">
          {/* Concentric architectural datum frames */}
          <rect x="420" y="260" width="600" height="380" />
          <rect x="240" y="150" width="960" height="600" />
          <rect x="60" y="40" width="1320" height="820" />
          {/* Subtle vanishing rays */}
          {rayOffsets.map((dx, i) => (
            <line
              key={i}
              x1={vx}
              y1={vy}
              x2={vx + dx}
              y2={dx === 0 ? 0 : i % 2 === 0 ? 0 : 900}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

/**
 * Full-viewport (w-screen h-[100dvh]) creative architectural preloader:
 * - Subtle perspective blueprint grid over charcoal #0B0B0B
 * - Edge-to-edge progressive wordmark fill (00% -> 100%)
 * - Preserved white Nestoria emblem with scale + opacity reveal
 * - Dual horizontal datum lines & large lightweight percentage counter
 * - Smooth upward curtain exit synchronized with the hero entrance
 * - sessionStorage once-per-session gating & reduced-motion support
 */
export function BrandPreloader({
  wordmark = 'NESTORIA',
  tagline = BRAND_PRELOADER_TAGLINE,
  storageKey = INTRO_SEEN_STORAGE_KEY,
  className,
}: BrandPreloaderProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const wordmarkFillRef = useRef<HTMLSpanElement | null>(null);
  const taglineRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const centerLineRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useReducedMotionPreference();
  const { stop, start } = useSmoothScroll();
  const { markHeroReady } = usePreloader();

  useEffect(() => {
    let completed = false;
    let heroTriggered = false;
    let ctx: { revert: () => void } | null = null;
    let rafId = 0;

    const triggerHero = (animateHero: boolean) => {
      if (heroTriggered) return;
      heroTriggered = true;
      document.documentElement.removeAttribute('data-hero-pending');
      markHeroReady(animateHero);
    };

    const finishPreloader = (animateHero: boolean) => {
      if (completed) return;
      completed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      writeSeenFlag(storageKey);
      clearPendingAttributes();
      triggerHero(animateHero);
      start();
      queueMicrotask(() => {
        setIsDismissed(true);
      });
    };

    const alreadySeen = readSeenFlag(storageKey);

    if (alreadySeen || prefersReducedMotion) {
      if (prefersReducedMotion && !alreadySeen) {
        writeSeenFlag(storageKey);
      }
      finishPreloader(false);
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      finishPreloader(false);
      return;
    }

    stop();

    const startTime = performance.now();
    const minDisplayMs = 1000;
    const targetMaxMs = 1850;
    let targetProgress = 24;
    let displayedProgress = 0;
    let exitStarted = false;

    const assetStatus = {
      fonts: false,
      windowLoad: document.readyState === 'complete',
      heroVideo: false,
    };

    const recomputeTarget = () => {
      let score = 20;
      if (assetStatus.fonts) score += 25;
      if (assetStatus.windowLoad) score += 30;
      if (assetStatus.heroVideo) score += 25;
      targetProgress = Math.max(targetProgress, Math.min(100, score));
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          assetStatus.fonts = true;
          recomputeTarget();
        })
        .catch(() => {
          assetStatus.fonts = true;
          recomputeTarget();
        });
    } else {
      assetStatus.fonts = true;
    }

    const onWindowLoad = () => {
      assetStatus.windowLoad = true;
      recomputeTarget();
    };
    if (!assetStatus.windowLoad) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    const heroVideoEl = document.querySelector<HTMLVideoElement>('section video');
    const markVideoReady = () => {
      assetStatus.heroVideo = true;
      recomputeTarget();
    };

    if (!heroVideoEl || heroVideoEl.readyState >= 2) {
      assetStatus.heroVideo = true;
    } else {
      heroVideoEl.addEventListener('loadeddata', markVideoReady, { once: true });
      heroVideoEl.addEventListener('canplay', markVideoReady, { once: true });
      heroVideoEl.addEventListener('error', markVideoReady, { once: true });
    }

    recomputeTarget();

    const failsafeTimer = window.setTimeout(() => {
      targetProgress = 100;
      assetStatus.fonts = true;
      assetStatus.windowLoad = true;
      assetStatus.heroVideo = true;
    }, targetMaxMs - 400);

    const hardStopTimer = window.setTimeout(() => {
      finishPreloader(false);
    }, 2600);

    const runCurtainExit = () => {
      if (exitStarted || completed) return;
      exitStarted = true;
      window.clearTimeout(failsafeTimer);

      try {
        const { gsap } = getGsap();
        gsap.to(overlay, {
          yPercent: -100,
          duration: preloaderTiming.exitDuration,
          ease: preloaderTiming.easeExit,
          onStart: () => {
            overlay.style.pointerEvents = 'none';
            triggerHero(true);
          },
          onComplete: () => {
            window.clearTimeout(hardStopTimer);
            finishPreloader(true);
          },
        });

        if (contentRef.current) {
          gsap.to(contentRef.current, {
            y: -36,
            opacity: 0.25,
            duration: preloaderTiming.exitDuration * 0.85,
            ease: preloaderTiming.easeExit,
          });
        }
      } catch {
        window.clearTimeout(hardStopTimer);
        finishPreloader(false);
      }
    };

    try {
      const { gsap } = getGsap();
      ctx = gsap.context(() => {
        if (logoRef.current) {
          gsap.fromTo(
            logoRef.current,
            { scale: 0.86, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: preloaderTiming.easeReveal,
            }
          );
        }

        if (taglineRef.current) {
          gsap.fromTo(
            taglineRef.current,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: 0.16,
              ease: preloaderTiming.easeReveal,
            }
          );
        }
      }, overlay);
    } catch {
      // Non-blocking fallback
    }

    // Smoothly pace percentage & wordmark fill across 1–2s
    const tick = (now: number) => {
      if (completed) return;
      const elapsed = now - startTime;

      const allReady =
        assetStatus.fonts && assetStatus.windowLoad && assetStatus.heroVideo;

      const timeProgress = Math.min(100, (elapsed / minDisplayMs) * 100);
      const effectiveTarget =
        allReady && elapsed >= minDisplayMs
          ? 100
          : Math.max(targetProgress, Math.min(96, timeProgress));

      displayedProgress += (effectiveTarget - displayedProgress) * 0.16;
      if (effectiveTarget === 100 && displayedProgress > 98.5) {
        displayedProgress = 100;
      }

      const ratio = displayedProgress / 100;
      const rounded = Math.round(displayedProgress);

      if (percentRef.current) {
        percentRef.current.textContent = `${String(rounded).padStart(2, '0')}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (centerLineRef.current) {
        centerLineRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (wordmarkFillRef.current) {
        wordmarkFillRef.current.style.clipPath = `inset(0 ${100 - displayedProgress}% 0 0)`;
      }

      if (rounded >= 100 && (allReady || elapsed >= targetMaxMs)) {
        runCurtainExit();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(failsafeTimer);
      window.clearTimeout(hardStopTimer);
      window.removeEventListener('load', onWindowLoad);
      if (heroVideoEl) {
        heroVideoEl.removeEventListener('loadeddata', markVideoReady);
        heroVideoEl.removeEventListener('canplay', markVideoReady);
        heroVideoEl.removeEventListener('error', markVideoReady);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx?.revert();
      start();
    };
  }, [markHeroReady, prefersReducedMotion, start, stop, storageKey]);

  if (isDismissed) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Nestoria Group"
      className={cn(
        'brand-preloader-overlay fixed inset-0 z-[100] h-[100dvh] w-screen flex-col justify-between overflow-hidden bg-foreground text-inverse select-none',
        className
      )}
    >
      {/* Subtle architectural perspective blueprint wireframe */}
      <PreloaderBlueprintGrid />

      {/* Center datum hairline expanding edge-to-edge with progress */}
      <div
        ref={centerLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 h-px origin-left bg-inverse/18 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-10 lg:px-14"
      >
        {/* Top Metadata Rail */}
        <div className="flex items-center justify-between gap-4 border-b border-inverse/12 pb-4 text-[11px] font-medium tracking-[0.16em] text-inverse/60 uppercase">
          <span>Dholera SIR · Gujarat</span>
          <span>Est. 2010</span>
        </div>

        {/* Centerpiece: Preserved Emblem + Full-Width Progressive Fill NESTORIA Wordmark */}
        <div className="flex w-full flex-col items-center justify-center gap-6 sm:gap-8">
          <div ref={logoRef} className="will-change-transform">
            <NestoriaLogo
              variant="inverse"
              size="xl"
              showWordmark={false}
              href=""
            />
          </div>

          <div
            aria-hidden="true"
            className="relative text-center font-sans font-semibold uppercase tracking-[0.04em] leading-[0.9] text-[clamp(1.75rem,4.5vw,3.75rem)]"
          >
            {/* Base ghosted architectural wordmark */}
            <span className="block text-inverse/14">{wordmark}</span>
            {/* Progressive white fill sweeping left-to-right with loading progress */}
            <span
              ref={wordmarkFillRef}
              className="pointer-events-none absolute inset-0 block text-inverse will-change-[clip-path]"
              style={{ clipPath: 'inset(0 100% 0 0)' }}
            >
              {wordmark}
            </span>
          </div>
        </div>

        {/* Bottom Editorial Rail: Tagline (left) & Large Lightweight Counter (right) */}
        <div className="flex items-end justify-between gap-6 border-t border-inverse/12 pt-5">
          <div ref={taglineRef} className="flex items-center gap-3 pb-1">
            <span className="h-px w-6 bg-inverse/50" aria-hidden="true" />
            <span className="text-sm font-normal tracking-[0.04em] text-inverse/80 sm:text-base">
              {tagline}
            </span>
          </div>

          <span
            ref={percentRef}
            className="font-normal tabular-nums leading-[0.86] tracking-[-0.03em] text-inverse text-[clamp(2.75rem,2rem+4vw,5.5rem)]"
          >
            00%
          </span>
        </div>
      </div>

      {/* Edge-to-Edge Bottom Hairline Progress Line */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] w-full bg-inverse/15">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-inverse will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
