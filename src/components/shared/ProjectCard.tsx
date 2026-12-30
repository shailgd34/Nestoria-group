'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { motionTransitions } from '@/config/animations';
import { PROJECT_STATUS_LABELS } from '@/constants';
import { cn } from '@/lib/cn';
import type { Project } from '@/types';

export interface ProjectCardProps {
  project: Project;
  variant?: 'default' | 'featured';
  onInspect?: (project: Project) => void;
  className?: string;
}

/**
 * Architectural real estate project card with sharp borders, structured parcel
 * metadata, and accessible interactive inspect/link controls.
 */
export function ProjectCard({
  project,
  variant = 'default',
  onInspect,
  className,
}: ProjectCardProps) {
  const isFeatured = variant === 'featured';

  const statusBadgeVariant =
    project.status === 'Active'
      ? 'primary'
      : project.status === 'Pre-Launch'
        ? 'secondary'
        : 'neutral';

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={motionTransitions.fast}
      className={cn(
        'group flex flex-col justify-between rounded-none border border-border bg-background',
        isFeatured && 'lg:grid lg:grid-cols-12',
        className
      )}
    >
      <div className={cn(isFeatured && 'lg:col-span-6')}>
        <MediaImage
          src={project.imageSrc}
          alt={project.imageAlt}
          aspectRatio={isFeatured ? '16/9' : '4/3'}
          placeholderLabel={`${project.title} — ${project.corridor}`}
          containerClassName={cn(
            'border-0 border-b border-border',
            isFeatured && 'lg:h-full lg:border-b-0 lg:border-r'
          )}
        />
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8',
          isFeatured && 'lg:col-span-6'
        )}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={statusBadgeVariant} size="sm">
              {PROJECT_STATUS_LABELS[project.status]}
            </Badge>
            <Badge variant="neutral" size="sm">
              {project.category}
            </Badge>
          </div>

          <div className="flex flex-col gap-2">
            <Typography variant="h3" as="h3">
              {project.title}
            </Typography>
            <div className="flex items-center gap-1.5 text-foreground-muted">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
              <Typography variant="body-sm" tone="muted">
                {project.location}
                {project.surveyNo ? ` · ${project.surveyNo}` : ''}
              </Typography>
            </div>
          </div>

          <Typography variant="body-sm" tone="muted">
            {project.summary}
          </Typography>
        </div>

        <div className="flex flex-col gap-5 border-t border-border pt-5">
          <dl className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-0.5">
              <dt>
                <Typography variant="caption" tone="subtle">
                  Corridor
                </Typography>
              </dt>
              <dd>
                <Typography variant="body-sm" weight="medium">
                  {project.corridor}
                </Typography>
              </dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt>
                <Typography variant="caption" tone="subtle">
                  Configuration
                </Typography>
              </dt>
              <dd>
                <Typography variant="body-sm" weight="medium">
                  {project.areaRange}
                </Typography>
              </dd>
            </div>
          </dl>

          <div className="flex items-center justify-between gap-4">
            {onInspect ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onInspect(project)}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                View Details
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                href={`/#${project.slug}`}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Explore Project
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
