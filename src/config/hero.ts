export interface HeroMediaConfig {
  /** Local compressed aerial drone footage URL */
  videoSrc?: string;
  /** High-resolution AVIF background image URL */
  avifSrc?: string;
  /** Video poster and desktop WebP fallback image URL */
  posterSrc?: string;
  /** Dedicated mobile image fallback to avoid unnecessary mobile bandwidth */
  mobileImageSrc?: string;
  /** Optional modal showcase film URL for "Watch Project Videos" */
  modalVideoSrc?: string;
  alt: string;
  /** Honest disclosure distinguishing illustrative aerial footage from actual Dholera site video */
  illustrativeNotice: string;
  placeholderLabel: string;
}

export interface HeroContentConfig {
  location: string;
  tagline: string;
  headlineLines: readonly [string, string];
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  videoCta: {
    label: string;
    fallbackHref: string;
    modalTitle: string;
    modalDescription: string;
  };
  displayWordmark: string;
  scrollIndicatorLabel: string;
  nextSectionSelector: string;
  media: HeroMediaConfig;
}

/**
 * Centralized Nestoria Group homepage hero content and media configuration.
 * Replace illustrative aerial video with actual Dholera drone footage when available.
 */
export const heroConfig: HeroContentConfig = {
  location: 'Dholera SIR, Gujarat',
  tagline: 'Dedicated to Dholera.',
  headlineLines: ['Leading Real Estate', 'Developer in Dholera SIR'],
  description:
    'Discover residential, commercial and industrial plots in Dholera Smart City.',
  primaryCta: {
    label: 'Explore Projects',
    href: '/#projects',
  },
  secondaryCta: {
    label: 'Book Your Property',
    href: '/#book-your-property',
  },
  videoCta: {
    label: 'See Project Videos',
    fallbackHref: '/#projects',
    modalTitle: 'Nestoria Group — Project Films',
    modalDescription:
      'Development views and infrastructure corridors across Dholera Special Investment Region.',
  },
  displayWordmark: 'NESTORIA',
  scrollIndicatorLabel: 'Scroll',
  nextSectionSelector: '#foundation-overview',
  media: {
    videoSrc: '/videos/heroVideo04.mp4',
    avifSrc: '/images/hero-corridor.avif',
    posterSrc: '/images/chicago-night-panorama.jpg',
    mobileImageSrc: '/images/chicago-night-panorama.jpg',
    modalVideoSrc: undefined,
    alt: 'Illustrative aerial drone footage of a modern high-rise skyline and urban development',
    illustrativeNotice:
      'Illustrative modern urban skyline aerial · Not actual Dholera site footage',
    placeholderLabel: 'Authentic Dholera SIR Aerial Footage Placeholder',
  },
};
