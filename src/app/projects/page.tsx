'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { ProjectImageOverlay } from '@/components/shared/motion';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import { projectsData } from '@/data/projects';
import type { Project, ProjectCategory } from '@/types';

const FILTER_TABS: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Residential Plots',
  'Commercial Land',
  'Township',
];

/**
 * Full portfolio page listing all verified Nestoria Group residential,
 * commercial, and plotted township developments across Dholera SIR.
 */
export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [inquiryProject, setInquiryProject] = useState<Project | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Section background="default" spacing="xl" borderBottom>
        <Container size="wide">
          <div className="max-w-3xl space-y-5 pt-12">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 bg-foreground" aria-hidden="true" />
              <Typography
                variant="caption"
                tone="default"
                weight="medium"
                className="tracking-[0.14em] uppercase"
              >
                Dholera SIR Developments
              </Typography>
            </div>
            <Typography variant="h1" tone="default" weight="semibold">
              Projects &amp; Master Plans
            </Typography>
            <Typography variant="body-lg" tone="muted">
              Verified residential, commercial, and plotted township developments
              across Town Planning Scheme 2 and primary growth corridors of Dholera Smart City.
            </Typography>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab)}
                  className={`cursor-pointer border px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background text-foreground hover:border-foreground'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section background="default" spacing="lg">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block overflow-hidden bg-background-alt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  <MediaImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    aspectRatio="4/5"
                    containerClassName="border-0 bg-background-alt"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 31vw"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-within:scale-[1.06]"
                  />
                  <ProjectImageOverlay
                    plotSize={project.areaRange}
                    titleStatus="NA Clear Title"
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-border pb-2 text-xs uppercase tracking-[0.12em] text-foreground-muted">
                      <span>{project.category}</span>
                      <span>{project.surveyNo ?? project.status}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/projects/${project.slug}`}>
                          <Typography variant="h3" as="h2" weight="semibold">
                            {project.title}
                          </Typography>
                        </Link>
                        <div className="mt-1 flex items-center gap-1.5 text-sm text-foreground-muted">
                          <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                          <span>{project.location}</span>
                        </div>
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`Open ${project.title}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/40 text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    </div>

                    <Typography variant="body-sm" tone="muted" className="pt-1">
                      {project.summary}
                    </Typography>
                    <Typography variant="body-sm" tone="default">
                      Plot Sizes: {project.areaRange}
                    </Typography>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline underline-offset-4"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setInquiryProject(project)}
                    >
                      Inquire Now
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <ProjectInquiryModal
        open={inquiryProject !== null}
        onClose={() => setInquiryProject(null)}
        defaultProjectTitle={inquiryProject?.title ?? 'Nestoria Atulyam'}
      />
    </>
  );
}
