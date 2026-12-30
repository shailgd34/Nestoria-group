'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { durations } from '@/config/tokens';
import { easings } from '@/config/animations';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

/**
 * Minimal circular floating WhatsApp contact trigger anchored at the
 * bottom-left edge using the global dark charcoal token (#0B0B0B) and official
 * monochrome WhatsApp silhouette.
 */
export function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <motion.a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nestoria Group on WhatsApp"
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: durations.base, ease: easings.architectural }}
      className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-inverse/20 bg-foreground text-inverse transition-transform duration-300 ease-out hover:scale-105 hover:bg-foreground-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
    >
      {/* Official WhatsApp glyph in crisp monochrome white */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.44 1.34-2 1.42-.51.07-1.17.1-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.12 0-1.48.78-2.21 1.06-2.51.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.76 1.26 1.63 2.04 1.12 1 2.07 1.31 2.37 1.46.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
      </svg>
    </motion.a>
  );
}
