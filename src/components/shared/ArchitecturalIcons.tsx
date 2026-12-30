import type { SVGProps } from 'react';
import type { WhyNestoriaIconKey } from '@/types';

export interface ArchitecturalIconProps extends SVGProps<SVGSVGElement> {
  name: WhyNestoriaIconKey;
}

const SHARED_SVG_PROPS: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 36 36',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.35,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

/**
 * Monochromatic architectural outline icons for Why Nestoria Group pillars.
 * Each path supports GSAP stroke-reveal via `[data-icon-stroke]`.
 */
export function ArchitecturalIcon({
  name,
  className,
  ...props
}: ArchitecturalIconProps) {
  switch (name) {
    case 'plots':
      return (
        <svg {...SHARED_SVG_PROPS} className={className} {...props}>
          {/* Isometric land parcel boundary & subdivided architectural plots */}
          <polygon
            data-icon-stroke
            points="18,5 32,13 18,21 4,13"
          />
          <polyline
            data-icon-stroke
            points="4,13 4,23 18,31 32,23 32,13"
          />
          <line data-icon-stroke x1="18" y1="21" x2="18" y2="31" />
          <line data-icon-stroke x1="11" y1="9" x2="25" y2="17" />
          <line data-icon-stroke x1="25" y1="9" x2="11" y2="17" />
        </svg>
      );

    case 'locations':
      return (
        <svg {...SHARED_SVG_PROPS} className={className} {...props}>
          {/* Map grid & architectural location pin */}
          <polygon
            data-icon-stroke
            points="4,11 13,7 23,11 32,7 32,25 23,29 13,25 4,29"
          />
          <line data-icon-stroke x1="13" y1="7" x2="13" y2="25" />
          <line data-icon-stroke x1="23" y1="11" x2="23" y2="29" />
          <path
            data-icon-stroke
            d="M18 19.5s4.5-4.1 4.5-7.25a4.5 4.5 0 1 0-9 0c0 3.15 4.5 7.25 4.5 7.25Z"
          />
          <circle data-icon-stroke cx="18" cy="12.25" r="1.4" />
        </svg>
      );

    case 'transparency':
      return (
        <svg {...SHARED_SVG_PROPS} className={className} {...props}>
          {/* Title deed document with overlapping verification shield */}
          <path
            data-icon-stroke
            d="M21 5H9.5A2.5 2.5 0 0 0 7 7.5v21A2.5 2.5 0 0 0 9.5 31h14a2.5 2.5 0 0 0 2.5-2.5V22"
          />
          <line data-icon-stroke x1="12" y1="12" x2="18" y2="12" />
          <line data-icon-stroke x1="12" y1="17" x2="17" y2="17" />
          <line data-icon-stroke x1="12" y1="22" x2="16" y2="22" />
          <path
            data-icon-stroke
            d="M25.5 6.5 31 8.8v4.7c0 3.6-2.3 6.5-5.5 7.7-3.2-1.2-5.5-4.1-5.5-7.7V8.8l5.5-2.3Z"
          />
          <polyline data-icon-stroke points="23.2,13.5 24.9,15.2 28,11.9" />
        </svg>
      );

    case 'guidance':
      return (
        <svg {...SHARED_SVG_PROPS} className={className} {...props}>
          {/* Architectural consultation & handshake */}
          <path
            data-icon-stroke
            d="M4.5 14.5 9.5 9.5h5.2l3.8 3.6"
          />
          <path
            data-icon-stroke
            d="M31.5 14.5 26.5 9.5h-5.8l-3.7 3.7a2.1 2.1 0 0 0 0 3 2.1 2.1 0 0 0 3 0l1.8-1.8 5.2 5.2"
          />
          <path
            data-icon-stroke
            d="M7.5 21.5 14.2 28a2 2 0 0 0 2.8 0l7.5-7.5"
          />
          <path
            data-icon-stroke
            d="M4.5 14.5v7l3 0"
          />
          <path
            data-icon-stroke
            d="M31.5 14.5v7l-4.5 0"
          />
        </svg>
      );
  }
}
