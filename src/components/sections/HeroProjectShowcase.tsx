'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { MediaImage, MediaVideo } from '@/components/ui/Media';
import { Modal } from '@/components/ui/Modal';
import { Typography } from '@/components/ui/Typography';
import { motionTransitions } from '@/config/animations';
import { PROJECT_STATUS_LABELS } from '@/constants';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { Project } from '@/types';

export interface HeroProjectShowcaseProps {
  projects: readonly Project[];
}

/**
 * Compact, minimal bottom-right hero project showcase powered by centralized
 * project data with masked slide transitions, 01/03 counter, and video/details modal.
 */
export function HeroProjectShowcase({ projects }: HeroProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  if (projects.length === 0) {
    return null;
  }

  const activeProject = projects[activeIndex];
  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(projects.length).padStart(2, '0');

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const hasVideo = Boolean(activeProject.videoSrc);

  return (
    <>
      <div
        aria-label="Featured Dholera project showcase"
        className="w-full sm:w-[23.5rem] border border-inverse/25 bg-inverse/12 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] p-2.5 text-inverse"
      >
        <div className="flex items-center gap-3">
          {/* Compact thumbnail + circular play/details trigger */}
          <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-secondary">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0 0 0 100%)' }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, clipPath: 'inset(0 0 0 0%)' }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
                }
                transition={motionTransitions.base}
                className="h-full w-full"
              >
                <MediaImage
                  src={activeProject.imageSrc}
                  alt={activeProject.imageAlt}
                  aspectRatio="auto"
                  sizes="120px"
                  placeholderLabel={activeProject.title}
                  containerClassName="h-full w-full border-0"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={
                hasVideo
                  ? `Play ${activeProject.title} video`
                  : `View ${activeProject.title} details`
              }
              className="absolute inset-0 m-auto flex h-8 w-8 items-center justify-center rounded-full border border-inverse/45 bg-inverse/95 text-foreground cursor-pointer transition-transform duration-[var(--token-duration-fast)] ease-[var(--token-ease-architectural)] [@media(hover:hover)]:hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
            >
              <Play
                aria-hidden="true"
                className="h-3 w-3 translate-x-[0.5px] fill-current"
              />
            </button>
          </div>

          {/* Metadata */}
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={motionTransitions.fast}
                className="flex min-w-0 flex-col gap-0.5"
              >
                <Typography
                  variant="body-sm"
                  weight="medium"
                  tone="inverse"
                  className="truncate text-[0.875rem] leading-tight"
                >
                  {activeProject.title}
                </Typography>
                <div className="flex items-center gap-1 text-inverse/70">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <Typography
                    variant="caption"
                    tone="inverse-muted"
                    className="truncate text-[0.75rem]"
                  >
                    {activeProject.location}
                  </Typography>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide indicator + compact Prev/Next controls */}
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span
              aria-live="polite"
              className="text-[0.6875rem] tabular-nums tracking-[0.06em] text-inverse/75"
            >
              {formattedCurrent} / {formattedTotal}
            </span>
            <div className="flex items-center gap-1">
              <IconButton
                aria-label="Previous project"
                variant="ghost"
                size="sm"
                onClick={handlePrevious}
                icon={<ChevronLeft className="h-3.5 w-3.5" />}
                className="h-6 w-6 border border-inverse/25 text-inverse hover:border-inverse hover:bg-inverse/10 hover:text-inverse"
              />
              <IconButton
                aria-label="Next project"
                variant="ghost"
                size="sm"
                onClick={handleNext}
                icon={<ChevronRight className="h-3.5 w-3.5" />}
                className="h-6 w-6 border border-inverse/25 text-inverse hover:border-inverse hover:bg-inverse/10 hover:text-inverse"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Modal: plays project video if available, otherwise shows full project dossier */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={activeProject.title}
        description={`${activeProject.location}${activeProject.surveyNo ? ` · ${activeProject.surveyNo}` : ''}`}
        size="lg"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              href={`/#${activeProject.slug}`}
              onClick={() => setModalOpen(false)}
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Explore Project
            </Button>
          </>
        }
      >
        {hasVideo ? (
          <MediaVideo
            src={activeProject.videoSrc}
            poster={activeProject.imageSrc}
            aspectRatio="16/9"
            caption={`${activeProject.title} — ${activeProject.corridor}`}
          />
        ) : (
          <div className="flex flex-col gap-5">
            <MediaImage
              src={activeProject.imageSrc}
              alt={activeProject.imageAlt}
              aspectRatio="16/9"
              sizes="(max-width: 768px) 100vw, 720px"
            />
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm">
                {PROJECT_STATUS_LABELS[activeProject.status]}
              </Badge>
              <Badge variant="neutral" size="sm">
                {activeProject.category}
              </Badge>
              <Badge variant="outline" size="sm">
                {activeProject.areaRange}
              </Badge>
            </div>
            <Typography variant="body" tone="muted">
              {activeProject.summary}
            </Typography>
            <div className="flex flex-wrap gap-2 border-t border-border pt-4">
              {activeProject.highlights.map((highlight) => (
                <Badge key={highlight} variant="neutral" size="sm">
                  {highlight}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
