'use client';

import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '@/components/shared/SmoothScrollProvider';

interface UseDialogBehaviorOptions {
  open: boolean;
  onClose: () => void;
}

/**
 * Shared accessible overlay behavior for Modal and Drawer:
 * Escape key handling, focus restoration, and Lenis/body scroll locking.
 */
export function useDialogBehavior({ open, onClose }: UseDialogBehaviorOptions) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const { stop, start } = useSmoothScroll();

  const onCloseRef = useRef(onClose);
  const startRef = useRef(start);
  const stopRef = useRef(stop);

  useEffect(() => {
    onCloseRef.current = onClose;
    startRef.current = start;
    stopRef.current = stop;
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    previousActiveElementRef.current = document.activeElement as HTMLElement | null;
    stopRef.current();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      startRef.current();
      previousActiveElementRef.current?.focus();
    };
  }, [open]);

  return { panelRef };
}
