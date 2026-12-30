'use client';

import { useId, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { motionTransitions, motionVariants } from '@/config/animations';
import { useDialogBehavior } from '@/hooks/useDialogBehavior';
import { cn } from '@/lib/cn';
import { IconButton } from './IconButton';
import { Typography } from './Typography';

export type DrawerPlacement = 'left' | 'right';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

const DRAWER_SIZE_CLASSES: Record<DrawerSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-xl',
};

/**
 * Full-height slide-over drawer used for navigation panels and detailed side sheets.
 */
export function Drawer({
  open,
  onClose,
  title,
  description,
  placement = 'right',
  size = 'md',
  footer,
  children,
  className,
}: DrawerProps) {
  const titleId = useId();
  const descriptionId = useId();
  const { panelRef } = useDialogBehavior({ open, onClose });

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn(
            'fixed inset-0 z-[70] flex',
            placement === 'right' ? 'justify-end' : 'justify-start'
          )}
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
            variants={
              placement === 'right'
                ? motionVariants.drawerRight
                : motionVariants.drawerLeft
            }
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'relative z-10 flex h-full w-full flex-col rounded-none bg-background shadow-[var(--token-shadow-overlay)] focus:outline-none',
              placement === 'right' ? 'border-l border-border' : 'border-r border-border',
              DRAWER_SIZE_CLASSES[size],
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
                aria-label="Close drawer"
                variant="ghost"
                size="sm"
                onClick={onClose}
                icon={<X className="h-4 w-4" />}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>

            {footer && (
              <div className="border-t border-border bg-background-alt px-6 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
