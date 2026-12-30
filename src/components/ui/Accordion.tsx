'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { motionVariants } from '@/config/animations';
import { cn } from '@/lib/cn';
import type { AccordionItemData } from '@/types';
import { Typography } from './Typography';

export interface AccordionProps {
  items: readonly AccordionItemData[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

/**
 * Editorial hairline accordion with single or multi-expand behavior
 * and accessible disclosure ARIA semantics.
 */
export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggleItem = (id: string) => {
    setOpenIds((current) => {
      const isOpen = current.includes(id);
      if (isOpen) {
        return current.filter((entry) => entry !== id);
      }
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={cn('divide-y divide-border border-y border-border', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="bg-background">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer transition-colors duration-[var(--token-duration-fast)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
            >
              <div className="flex flex-col gap-1">
                {item.meta && (
                  <Typography variant="overline" tone="primary">
                    {item.meta}
                  </Typography>
                )}
                <Typography variant="h4" as="span" className="text-inherit">
                  {item.title}
                </Typography>
              </div>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-border text-foreground"
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  variants={motionVariants.accordionContent}
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-12">
                    <Typography variant="body" tone="muted">
                      {item.content}
                    </Typography>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
