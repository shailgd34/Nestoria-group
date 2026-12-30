import { durations } from './tokens';
import type { Transition, Variants } from 'framer-motion';

/**
 * Centralized animation presets for GSAP + ScrollTrigger and Framer Motion.
 * Every motion curve, duration, and stagger token is managed from this module.
 */

export const easings = {
  architectural: [0.22, 1, 0.36, 1] as const,
  editorial: [0.16, 1, 0.3, 1] as const,
  linear: [0, 0, 1, 1] as const,
  gsap: {
    reveal: 'power3.out',
    smooth: 'power2.out',
    parallax: 'none',
  },
} as const;

export const staggers = {
  tight: 0.06,
  base: 0.1,
  relaxed: 0.14,
} as const;

/**
 * Centralized motion design system tokens for consistent micro-interactions,
 * button transitions, image hovers, and scroll reveals across the website.
 */
export const motionSystem = {
  duration: {
    micro: 0.2,
    button: 0.3,
    imageHover: 0.7,
    scrollReveal: 0.75,
    scrollRevealSlow: 0.9,
  },
  durationMs: {
    micro: 200,
    button: 300,
    imageHover: 700,
    scrollReveal: 750,
  },
  stagger: {
    tight: 0.08,
    base: 0.1,
    relaxed: 0.12,
  },
  ease: [0.22, 1, 0.36, 1] as const,
  gsapEase: 'power3.out',
  imageScaleHover: 1.06,
} as const;

export const scrollTriggerDefaults = {
  start: 'top 95%',
  end: 'bottom 15%',
  once: true,
} as const;

export const preloaderTiming = {
  logoRevealDuration: 0.65,
  counterDuration: 1.2,
  exitStartDelay: 1.22,
  exitDuration: 0.62,
  heroRevealDuration: 0.72,
  heroRevealDelay: 0.08,
  failsafeTimeoutMs: 2600,
  easeReveal: 'power3.out',
  easeCounter: 'power2.inOut',
  easeExit: 'power4.inOut',
} as const;

export const heroMotion = {
  maskScaleFrom: 1.08,
  maskDuration: 0.95,
  headlineDuration: 0.78,
  headlineLineStagger: 0.1,
  contentStagger: 0.08,
  contentDuration: 0.65,
  wordmarkLetterStagger: 0.045,
  wordmarkDuration: 0.75,
  // Scroll-controlled drone camera approach & late wordmark fade-out
  droneScaleTo: 1.12,
  droneYPercent: 6,
  droneXPercent: 0,
  maxScrubVideoSeconds: 11,
  topContentScrollY: -32,
  wordmarkFadeStart: '72% top',
  wordmarkScrollY: -28,
  scrollIndicatorFadeDistance: 140,
  scrollArrowFloatY: 5,
  scrollArrowFloatDuration: 1.15,
  magneticStrength: 5,
  ease: 'power3.out',
} as const;

export const aboutMotion = {
  wordStartOpacity: 0.2,
  wordEndOpacity: 1,
  counterDuration: 1.4,
  imageMaskDuration: 0.9,
  ctaDuration: 0.65,
  parallaxYPercent: 5,
  ease: 'power3.out',
} as const;

export const whyNestoriaMotion = {
  headingDuration: 0.72,
  itemDuration: 0.65,
  itemStagger: 0.1,
  strokeDuration: 0.85,
  ease: 'power3.out',
} as const;

export const lenisDefaults = {
  duration: 1.15,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.4,
} as const;

export const motionTransitions: Record<string, Transition> = {
  fast: {
    duration: durations.fast,
    ease: easings.architectural,
  },
  base: {
    duration: durations.base,
    ease: easings.architectural,
  },
  slow: {
    duration: durations.slow,
    ease: easings.editorial,
  },
  instant: {
    duration: 0,
  },
};

export const motionVariants = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: motionTransitions.base,
    },
  } satisfies Variants,

  fadeInUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: motionTransitions.slow,
    },
  } satisfies Variants,

  modalPanel: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: motionTransitions.base,
    },
    exit: {
      opacity: 0,
      y: 8,
      transition: motionTransitions.fast,
    },
  } satisfies Variants,

  drawerRight: {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: motionTransitions.base,
    },
    exit: {
      x: '100%',
      transition: motionTransitions.fast,
    },
  } satisfies Variants,

  drawerLeft: {
    hidden: { x: '-100%' },
    visible: {
      x: 0,
      transition: motionTransitions.base,
    },
    exit: {
      x: '-100%',
      transition: motionTransitions.fast,
    },
  } satisfies Variants,

  accordionContent: {
    collapsed: {
      height: 0,
      opacity: 0,
      transition: motionTransitions.fast,
    },
    expanded: {
      height: 'auto',
      opacity: 1,
      transition: motionTransitions.base,
    },
  } satisfies Variants,
} as const;
