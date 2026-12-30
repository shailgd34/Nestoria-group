import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { ProjectDetailClientActions } from '@/components/shared/ProjectDetailClientActions';
import { projectsData } from '@/data/projects';

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — ${project.location}`,
    description: project.summary,
  };
}

/**
 * Individual project specification, title verification, and walkthrough page.
 */
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Section background="default" spacing="xl" borderBottom>
        <Container size="wide">
          <div className="pt-12">
            <Link
              href="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>All Projects</span>
            </Link>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="flex items-center gap-3 text-xs font-medium tracking-[0.12em] text-foreground-muted uppercase">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.corridor}</span>
                </div>

                <Typography variant="h1" tone="default" weight="semibold">
                  {project.title}
                </Typography>

                <Typography variant="body-lg" tone="muted" className="leading-relaxed">
                  {project.overview ?? project.summary}
                </Typography>

                <dl className="grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-foreground-muted uppercase">
                      Location
                    </dt>
                    <dd className="mt-1 text-base font-medium text-foreground">
                      {project.location}
                    </dd>
                  </div>
                  {project.surveyNo && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-foreground-muted uppercase">
                        Survey Reference
                      </dt>
                      <dd className="mt-1 text-base font-medium text-foreground">
                        {project.surveyNo}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-xs tracking-[0.1em] text-foreground-muted uppercase">
                      Available Plot Sizes
                    </dt>
                    <dd className="mt-1 text-base font-medium text-foreground">
                      {project.areaRange}
                    </dd>
                  </div>
                  {project.legalStatus && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] text-foreground-muted uppercase">
                        Title &amp; Approval Status
                      </dt>
                      <dd className="mt-1 text-base font-medium text-foreground">
                        {project.legalStatus}
                      </dd>
                    </div>
                  )}
                </dl>

                <ProjectDetailClientActions projectTitle={project.title} />
              </div>

              <div className="lg:col-span-6">
                <MediaImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  aspectRatio="4/5"
                  containerClassName="border-0 bg-background-alt"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                {project.isConceptualRender && (
                  <Typography variant="caption" tone="muted" className="mt-3 block">
                    Architectural visualization shown for design illustration. Final plot
                    boundaries follow sanctioned Collector NA &amp; TP layouts.
                  </Typography>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="default" spacing="lg">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Typography variant="h3" as="h2" weight="semibold">
                Specifications &amp; Legal Verification
              </Typography>
              <Typography variant="body-sm" tone="muted" className="mt-3">
                All survey maps, NA approval orders, and layout demarcation records are
                made available for direct verification during consultation.
              </Typography>
            </div>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-border border-y border-border">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-4 py-5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-foreground"
                      strokeWidth={1.5}
                    />
                    <Typography variant="body" tone="default">
                      {item}
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
