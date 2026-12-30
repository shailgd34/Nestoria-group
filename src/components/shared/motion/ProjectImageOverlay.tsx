'use client';

import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface ProjectImageOverlayProps {
  plotSize?: string;
  titleStatus?: string;
  className?: string;
}

/**
 * Charcoal hover and keyboard-focus overlay showing Title status and Plot Size
 * alongside an animated circular arrow over a subtle bottom gradient.
 */
export function ProjectImageOverlay({
  plotSize,
  titleStatus = 'NA Clear Title',
  className,
}: ProjectImageOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/90 via-foreground/45 to-transparent p-5 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-within:opacity-100',
        className
      )}
    >
      <div className="flex translate-y-3 items-end justify-between gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
        <div className="min-w-0 space-y-2.5 text-left">
          <div>
            <p className="text-[10px] font-medium tracking-[0.14em] text-inverse/70 uppercase">
              Title
            </p>
            <p className="mt-0.5 text-sm font-medium text-inverse">
              {titleStatus}
            </p>
          </div>

          {plotSize && (
            <div>
              <p className="text-[10px] font-medium tracking-[0.14em] text-inverse/70 uppercase">
                Plot Size
              </p>
              <p className="mt-0.5 text-sm font-medium text-inverse">
                {plotSize}
              </p>
            </div>
          )}
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-inverse/60 bg-inverse text-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </span>
      </div>
    </div>
  );
}
