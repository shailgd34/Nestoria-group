'use client';

import { useId, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { motionTransitions, motionVariants } from '@/config/animations';
import { useDialogBehavior } from '@/hooks/useDialogBehavior';
import { cn } from '@/lib/cn';
import { IconButton } from './IconButton';
import { Typography } from './Typography';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

const MODAL_SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
};

/**
 * Sharp architectural dialog modal with WCAG focus management and Escape dismissal.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  footer,
  children,
  className,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const { panelRef } = useDialogBehavior({ open, onClose });

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
        >
          <motion.div
            variants={motionVariants.fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={motionTransitions.fast}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-secondary/55"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            variants={motionVariants.modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'relative z-10 w-full rounded-none bg-background border border-border shadow-[var(--token-shadow-overlay)] focus:outline-none',
              MODAL_SIZE_CLASSES[size],
              className
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div className="flex flex-col gap-1">
                <Typography id={titleId} variant="h4" as="h2">
                  {title}
                </Typography>
                {description && (
                  <Typography id={descriptionId} variant="body-sm" tone="muted">
                    {description}
                  </Typography>
                )}
              </div>
              <IconButton
                aria-label="Close modal"
                variant="ghost"
                size="sm"
                onClick={onClose}
                icon={<X className="h-4 w-4" />}
              />
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-6 py-6">{children}</div>

            {footer && (
              <div className="flex items-center justify-end gap-3 border-t border-border bg-background-alt px-6 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
