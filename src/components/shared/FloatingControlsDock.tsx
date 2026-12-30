'use client';

import React from 'react';
import { BackToTop } from '@/components/shared/BackToTop';
import { FloatingWhatsApp } from '@/components/shared/FloatingWhatsApp';
import { NiaAssistant } from '@/components/shared/NiaAssistant';

/**
 * Global floating controls layout ensuring consistent viewport-edge spacing
 * (WhatsApp on bottom-left; BackToTop stacked exactly 12px above Ask NIA on
 * bottom-right) without overlapping header navigation or fullscreen modals.
 */
export function FloatingControlsDock() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      {/* Bottom-Left: Minimal Circular WhatsApp Trigger */}
      <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6">
        <FloatingWhatsApp />
      </div>

      {/* Bottom-Right: BackToTop (above) + 12px gap + Ask NIA Pill */}
      <div className="fixed right-5 bottom-5 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
        <BackToTop thresholdPx={400} />
        <NiaAssistant />
      </div>
    </div>
  );
}
