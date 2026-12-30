/**
 * Single source of truth for Nestoria Group design tokens.
 * Mirrors CSS custom properties in src/styles/tokens.css so TypeScript logic,
 * GSAP/Framer Motion utilities, and documentation stay synchronized.
 */

export const colors = {
  primary: '#133C8C',
  secondary: '#091B4A',
  foreground: '#0B0B0B',
  background: '#FFFFFF',
  backgroundAlt: '#F5F6F8',
  border: '#E2E6ED',
  // Derived semantic tokens strictly anchored to the brand palette
  foregroundMuted: 'rgba(11, 11, 11, 0.72)',
  foregroundSubtle: 'rgba(11, 11, 11, 0.56)',
  inverseForeground: '#FFFFFF',
  inverseMuted: 'rgba(255, 255, 255, 0.78)',
  inverseBorder: 'rgba(255, 255, 255, 0.16)',
  primaryHover: '#0E2E6B',
  secondaryHover: '#0D2666',
  foregroundHover: '#1C1C1C',
  focusRing: '#133C8C',
  // Accessible validation token for WCAG 2.2 AA form error feedback
  danger: '#9B1C1C',
} as const;

export const gradients = {
  brand: 'linear-gradient(180deg, #091B4A 0%, #133C8C 100%)',
} as const;

export const typography = {
  fontFamily: {
    sans: 'var(--font-host-grotesk), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  weights: {
    regular: 400,
    medium: 500,
  },
  scale: {
    display: {
      size: 'clamp(2.5rem, 1.8rem + 3vw, 4.5rem)',
      lineHeight: '1.04',
      letterSpacing: '-0.025em',
      weight: 500,
      label: 'Display — 40px to 72px',
    },
    h1: {
      size: 'clamp(2.125rem, 1.65rem + 2.1vw, 3.5rem)',
      lineHeight: '1.08',
      letterSpacing: '-0.02em',
      weight: 500,
      label: 'Heading 1 — 34px to 56px',
    },
    h2: {
      size: 'clamp(1.75rem, 1.4rem + 1.4vw, 2.625rem)',
      lineHeight: '1.14',
      letterSpacing: '-0.018em',
      weight: 500,
      label: 'Heading 2 — 28px to 42px',
    },
    h3: {
      size: 'clamp(1.375rem, 1.2rem + 0.75vw, 1.875rem)',
      lineHeight: '1.22',
      letterSpacing: '-0.012em',
      weight: 500,
      label: 'Heading 3 — 22px to 30px',
    },
    h4: {
      size: 'clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)',
      lineHeight: '1.3',
      letterSpacing: '-0.008em',
      weight: 500,
      label: 'Heading 4 — 18px to 22px',
    },
    'body-lg': {
      size: 'clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)',
      lineHeight: '1.55',
      letterSpacing: '-0.004em',
      weight: 400,
      label: 'Body Large — 17px to 20px',
    },
    body: {
      size: '1rem',
      lineHeight: '1.6',
      letterSpacing: '0em',
      weight: 400,
      label: 'Body — 16px',
    },
    'body-sm': {
      size: '0.875rem',
      lineHeight: '1.55',
      letterSpacing: '0em',
      weight: 400,
      label: 'Body Small — 14px',
    },
    caption: {
      size: '0.75rem',
      lineHeight: '1.45',
      letterSpacing: '0.02em',
      weight: 400,
      label: 'Caption — 12px',
    },
    overline: {
      size: '0.75rem',
      lineHeight: '1.35',
      letterSpacing: '0.12em',
      weight: 500,
      label: 'Overline — 12px Uppercase',
    },
  },
} as const;

export const spacing = {
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
} as const;

export const sectionSpacing = {
  none: '0px',
  sm: 'clamp(2.5rem, 2rem + 2vw, 4rem)',
  md: 'clamp(3.5rem, 2.75rem + 3vw, 6rem)',
  lg: 'clamp(5rem, 3.75rem + 4.5vw, 8.5rem)',
  xl: 'clamp(6.5rem, 4.5rem + 6vw, 11rem)',
} as const;

export const containerWidths = {
  narrow: '48rem',   // 768px
  default: '80rem',  // 1280px
  wide: '90rem',     // 1440px
  full: '100%',
} as const;

export const radii = {
  none: '0px',
  sharp: '0px',
  subtle: '2px',
} as const;

export const shadows = {
  none: 'none',
  hairline: '0 1px 0 0 rgba(11, 11, 11, 0.06)',
  overlay: '0 24px 64px -16px rgba(9, 27, 74, 0.18)',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const durations = {
  fast: 0.18,
  base: 0.42,
  slow: 0.72,
  cinematic: 1.05,
} as const;

export const zIndex = {
  base: 0,
  sticky: 20,
  header: 40,
  overlay: 60,
  modal: 70,
} as const;

export const tokens = {
  colors,
  gradients,
  typography,
  spacing,
  sectionSpacing,
  containerWidths,
  radii,
  shadows,
  breakpoints,
  durations,
  zIndex,
} as const;

export type DesignTokens = typeof tokens;
