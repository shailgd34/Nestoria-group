'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { NestoriaLogo } from '@/components/shared/NestoriaLogo';
import { ProjectCard } from '@/components/shared/ProjectCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { useSmoothScroll } from '@/components/shared/SmoothScrollProvider';
import {
  Accordion,
  Badge,
  Button,
  Drawer,
  EmptyState,
  IconButton,
  Input,
  LoadingState,
  MediaImage,
  MediaVideo,
  Modal,
  Select,
  Skeleton,
  Textarea,
  Typography,
} from '@/components/ui';
import { INQUIRY_TYPES } from '@/constants';
import {
  breakpoints,
  colors,
  containerWidths,
  durations,
  sectionSpacing,
  spacing,
  typography,
} from '@/config/tokens';
import { projectsData } from '@/data/projects';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { AccordionItemData, Project } from '@/types';

const BRAND_SWATCHES = [
  {
    name: 'Primary',
    token: '--token-color-primary',
    hex: colors.primary,
    usage: 'Primary brand accent, focus rings, key highlights',
    darkText: false,
  },
  {
    name: 'Secondary',
    token: '--token-color-secondary',
    hex: colors.secondary,
    usage: 'Deep architectural surfaces, footer, secondary actions',
    darkText: false,
  },
  {
    name: 'Foreground & Button',
    token: '--token-color-foreground',
    hex: colors.foreground,
    usage: 'Primary body typography and primary CTA fill',
    darkText: false,
  },
  {
    name: 'Background',
    token: '--token-color-background',
    hex: colors.background,
    usage: 'Primary canvas and card surfaces',
    darkText: true,
  },
  {
    name: 'Alternate Background',
    token: '--token-color-background-alt',
    hex: colors.backgroundAlt,
    usage: 'Alternating editorial sections, subtle panels',
    darkText: true,
  },
  {
    name: 'Border',
    token: '--token-color-border',
    hex: colors.border,
    usage: '1px architectural hairlines and input outlines',
    darkText: true,
  },
] as const;

const FAQ_ITEMS: readonly AccordionItemData[] = [
  {
    id: 'single-source',
    meta: 'Token Architecture',
    title: 'How does the Single Source of Truth work across CSS and TypeScript?',
    content:
      'All visual tokens are defined once in src/styles/tokens.css and mirrored in src/config/tokens.ts. Tailwind v4 theme utilities map directly to those CSS variables, so modifying one token updates every component automatically.',
  },
  {
    id: 'motion-system',
    meta: 'GSAP · Lenis · Motion',
    title: 'How are scroll reveals and reduced-motion preferences coordinated?',
    content:
      'Lenis smooth scrolling drives ScrollTrigger updates through a single GSAP ticker loop inside SmoothScrollProvider. When prefers-reduced-motion: reduce is active, smooth wheel interpolation and reveal offsets are bypassed immediately.',
  },
  {
    id: 'accessibility',
    meta: 'WCAG 2.2 AA',
    title: 'What accessibility contracts are enforced across interactive components?',
    content:
      'Every interactive control implements visible focus rings, semantic landmark roles, explicit label and error associations, Escape key dismissal, focus restoration on overlays, and high-contrast foreground/background pairings.',
  },
];

const SPACING_KEYS = ['1', '2', '3', '4', '6', '8', '10', '12', '16', '20', '24'] as const;

/**
 * Development-only living Design System showcase composed strictly from production components.
 */
export function DesignSystemShowcase() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotionPreference();
  const revealGridRef = useScrollReveal<HTMLDivElement>({ staggerChildren: true });

  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [fullName, setFullName] = useState('');
  const [inquiryType, setInquiryType] = useState('');
  const [notes, setNotes] = useState('');
  const [showErrorPreview, setShowErrorPreview] = useState(false);

  const activeModalProject = selectedProject ?? projectsData[0];

  const handleInspectProject = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <>
      {/* 00. System Overview & Quick Navigation */}
      <Section background="alternate" spacing="md" borderBottom>
        <Container size="wide" className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3 max-w-3xl">
              <Typography variant="overline" tone="primary">
                Development Documentation · /design-system
              </Typography>
              <Typography variant="display" as="h1">
                Nestoria Group Design System
              </Typography>
              <Typography variant="body-lg" tone="muted">
                Architectural tokens, Host Grotesk typography, sharp UI primitives, and
                centralized GSAP, Lenis, and Framer Motion orchestration rendered directly
                with production components.
              </Typography>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-colors')}>
                Colors
              </Button>
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-typography')}>
                Typography
              </Button>
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-buttons')}>
                Buttons
              </Button>
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-forms')}>
                Forms
              </Button>
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-components')}>
                Components
              </Button>
              <Button size="sm" variant="outline" onClick={() => scrollTo('#ds-motion')}>
                Motion
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-border bg-background p-5">
              <Typography variant="caption" tone="subtle">
                Logo Lockup (Light)
              </Typography>
              <div className="mt-4">
                <NestoriaLogo variant="default" size="md" href="" />
              </div>
            </div>
            <div className="border border-secondary bg-secondary p-5">
              <Typography variant="caption" tone="inverse-muted">
                Logo Lockup (Inverse)
              </Typography>
              <div className="mt-4">
                <NestoriaLogo variant="inverse" size="md" href="" />
              </div>
            </div>
            <div className="border border-border bg-background p-5">
              <Typography variant="caption" tone="subtle">
                Typeface Contract
              </Typography>
              <Typography variant="h4" className="mt-2">
                Host Grotesk
              </Typography>
              <Typography variant="caption" tone="muted">
                Weights 400 &amp; 500 · Served via next/font/google
              </Typography>
            </div>
            <div className="border border-border bg-background p-5">
              <Typography variant="caption" tone="subtle">
                Reduced Motion Preference
              </Typography>
              <Typography variant="h4" className="mt-2">
                {prefersReducedMotion ? 'Reduce Active' : 'Standard Motion'}
              </Typography>
              <Typography variant="caption" tone="muted">
                Live OS `prefers-reduced-motion` detection
              </Typography>
            </div>
          </div>
        </Container>
      </Section>

      {/* 01. Brand Colors */}
      <Section id="ds-colors" background="default" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="01 · Brand Palette"
            title="Centralized Color Tokens"
            description="Six core brand tokens govern every surface, border, interactive element, and text hierarchy across the application."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="flex flex-col border border-border bg-background"
              >
                <div
                  className="flex h-32 items-end justify-between border-b border-border p-5"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <Typography
                    variant="overline"
                    tone={swatch.darkText ? 'default' : 'inverse'}
                  >
                    {swatch.hex}
                  </Typography>
                </div>
                <div className="flex flex-col gap-1.5 p-5">
                  <Typography variant="h4" as="h3">
                    {swatch.name}
                  </Typography>
                  <Typography variant="caption" tone="primary">
                    {swatch.token}
                  </Typography>
                  <Typography variant="body-sm" tone="muted" className="pt-1">
                    {swatch.usage}
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 02. Typography Hierarchy */}
      <Section id="ds-typography" background="alternate" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="02 · Typography"
            title="Responsive Host Grotesk Scale"
            description="Fluid clamp() sizing paired strictly with Regular (400) and Medium (500) weights."
          />

          <div className="divide-y divide-border border border-border bg-background">
            {(
              Object.entries(typography.scale) as Array<
                [
                  keyof typeof typography.scale,
                  (typeof typography.scale)[keyof typeof typography.scale],
                ]
              >
            ).map(([variant, spec]) => (
              <div
                key={variant}
                className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <Typography variant="overline" tone="primary">
                    {variant}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    {spec.label} · Weight {spec.weight} · LH {spec.lineHeight}
                  </Typography>
                </div>
                <div className="lg:col-span-8">
                  <Typography variant={variant} as="p">
                    Architectural Land &amp; Smart City Masterplanning in Dholera SIR
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 03. Spacing Scale & Responsive Layout Rules */}
      <Section id="ds-spacing" background="default" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="03 · Spatial Grid"
            title="Spacing Scale & Responsive Rules"
            description="Consistent 4px-based spacing primitives, fluid section cadence, and responsive container limits."
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-4 border border-border p-6">
              <Typography variant="h4" as="h3">
                Spacing Scale (`tokens.spacing`)
              </Typography>
              <div className="divide-y divide-border">
                {SPACING_KEYS.map((key) => (
                  <div key={key} className="flex items-center gap-4 py-3">
                    <span className="w-20 shrink-0 whitespace-nowrap text-[0.75rem] font-medium text-primary">
                      space-{key}
                    </span>
                    <span className="w-20 text-[0.75rem] text-foreground-muted">
                      {spacing[key]}
                    </span>
                    <div
                      className="h-3 bg-primary"
                      style={{ width: spacing[key] }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-4 border border-border p-6">
                <Typography variant="h4" as="h3">
                  Container Widths
                </Typography>
                <div className="divide-y divide-border">
                  {Object.entries(containerWidths).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-3">
                      <Typography variant="body-sm" weight="medium">
                        {key}
                      </Typography>
                      <Typography variant="body-sm" tone="muted">
                        {value}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 border border-border p-6">
                <Typography variant="h4" as="h3">
                  Section Vertical Rhythm &amp; Breakpoints
                </Typography>
                <div className="divide-y divide-border">
                  {Object.entries(sectionSpacing).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2.5">
                      <Typography variant="body-sm" weight="medium">
                        section-{key}
                      </Typography>
                      <Typography variant="caption" tone="muted">
                        {value}
                      </Typography>
                    </div>
                  ))}
                  {Object.entries(breakpoints).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2.5">
                      <Typography variant="body-sm" weight="medium">
                        screen-{key}
                      </Typography>
                      <Typography variant="caption" tone="muted">
                        {value}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 04. Buttons & IconButtons */}
      <Section id="ds-buttons" background="alternate" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="04 · Actions"
            title="Button & IconButton Variants"
            description="Sharp 0px architectural geometry across five semantic variants, three sizes, disabled states, and async loading feedback."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsLoadingDemo((prev) => !prev)}
              >
                {isLoadingDemo ? 'Disable Loading State' : 'Simulate Loading State'}
              </Button>
            }
          />

          <div className="flex flex-col gap-8 border border-border bg-background p-6 sm:p-8">
            <div className="flex flex-col gap-4">
              <Typography variant="overline" tone="primary">
                Variants (Medium Size)
              </Typography>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" isLoading={isLoadingDemo} rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                  Primary (#111820)
                </Button>
                <Button variant="brand" isLoading={isLoadingDemo} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Brand (#133C8C)
                </Button>
                <Button variant="secondary" isLoading={isLoadingDemo}>
                  Secondary (#091B4A)
                </Button>
                <Button variant="outline" isLoading={isLoadingDemo}>
                  Outline
                </Button>
                <Button variant="ghost" isLoading={isLoadingDemo}>
                  Ghost
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-border pt-6">
              <Typography variant="overline" tone="primary">
                Sizes &amp; IconButton Controls
              </Typography>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm" variant="primary">
                  Small (36px)
                </Button>
                <Button size="md" variant="primary">
                  Medium (44px)
                </Button>
                <Button size="lg" variant="primary">
                  Large (52px)
                </Button>
                <IconButton
                  aria-label="Search developments"
                  variant="primary"
                  size="sm"
                  icon={<Search className="h-4 w-4" />}
                />
                <IconButton
                  aria-label="Filter parcels"
                  variant="brand"
                  size="md"
                  icon={<SlidersHorizontal className="h-4 w-4" />}
                />
                <IconButton
                  aria-label="Open project details"
                  variant="outline"
                  size="lg"
                  isLoading={isLoadingDemo}
                  icon={<ArrowUpRight className="h-5 w-5" />}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 05. Form Elements & States */}
      <Section id="ds-forms" background="default" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="05 · Form Controls"
            title="Input, Select & Textarea States"
            description="WCAG 2.2 AA accessible field primitives supporting hints, required markers, error alerts, icons, and disabled states."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowErrorPreview((prev) => !prev)}
              >
                {showErrorPreview ? 'Clear Error Preview' : 'Preview Validation Errors'}
              </Button>
            }
          />

          <div className="grid grid-cols-1 gap-8 border border-border p-6 sm:p-8 lg:grid-cols-2">
            <Input
              label="Full Name"
              placeholder="Enter investor or buyer name"
              required
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              leadingIcon={<Mail className="h-4 w-4" />}
              hint="Used for site visit coordination and documentation."
              error={showErrorPreview ? 'Please enter your full legal name.' : undefined}
            />

            <Select
              label="Development Interest"
              placeholder="Select a parcel category"
              required
              options={INQUIRY_TYPES}
              value={inquiryType}
              onChange={(event) => setInquiryType(event.target.value)}
              hint="Routes your inquiry to the Dholera advisory desk."
              error={showErrorPreview ? 'Select a development category to proceed.' : undefined}
            />

            <Textarea
              label="Project Requirements"
              placeholder="Specify plot size preference, TP corridor, or timeline..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              hint="Optional architectural or investment brief."
              error={
                showErrorPreview
                  ? 'Provide at least 10 characters when submitting a custom inquiry.'
                  : undefined
              }
            />

            <div className="flex flex-col gap-6">
              <Input
                label="Disabled Field State"
                value="Dholera Special Investment Region (Locked)"
                disabled
                leadingIcon={<MapPin className="h-4 w-4" />}
                hint="Read-only regional identifier."
              />
              <Input
                label="Small Control Size"
                size="sm"
                placeholder="Compact filter query..."
                leadingIcon={<Search className="h-4 w-4" />}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 06. Reusable Components */}
      <Section id="ds-components" background="alternate" spacing="lg" borderBottom>
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="06 · Composed Primitives"
            title="Production Components"
            description="Badges, ProjectCards, Accordion disclosures, Modal & Drawer overlays, responsive Media frames, and Loading/Empty states."
            action={
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
                  Open Modal
                </Button>
                <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                  Open Drawer
                </Button>
              </div>
            }
          />

          {/* Badges */}
          <div className="flex flex-col gap-4 border border-border bg-background p-6">
            <Typography variant="overline" tone="primary">
              Badge Variants
            </Typography>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="neutral">Neutral</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="dark">Dark</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="primary" size="md">
                Medium Badge
              </Badge>
            </div>
          </div>

          {/* Featured & Standard ProjectCards */}
          <div className="flex flex-col gap-6">
            <ProjectCard
              project={projectsData[0]}
              variant="featured"
              onInspect={handleInspectProject}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projectsData.slice(1).map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onInspect={handleInspectProject}
                />
              ))}
            </div>
          </div>

          {/* Media & Accordion */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <MediaImage
                alt="Architectural site frame placeholder"
                aspectRatio="4/3"
                placeholderLabel="MediaImage · 4:3 Architectural Frame"
              />
              <MediaVideo
                aspectRatio="16/9"
                placeholderLabel="MediaVideo · 16:9 Reduced-Motion Safe"
                caption="MediaVideo pauses decorative playback automatically when reduced motion is enabled."
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <Typography variant="overline" tone="primary">
                Accordion Disclosure
              </Typography>
              <Accordion items={FAQ_ITEMS} defaultOpenIds={['single-source']} />
            </div>
          </div>

          {/* Loading & Empty States */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4 border border-border bg-background p-6">
              <Typography variant="overline" tone="primary">
                Loading &amp; Skeleton States
              </Typography>
              <LoadingState label="Synchronizing parcel inventory…" variant="block" />
              <div className="flex flex-col gap-2.5 pt-2">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>

            <EmptyState
              icon={<Building2 className="h-6 w-6" />}
              eyebrow="Filtered Portfolio"
              title="No Matching Land Parcels"
              description="Adjust your corridor or configuration filter to review available residential plots and commercial parcels across Dholera SIR."
              action={
                <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                  Review Filter Drawer
                </Button>
              }
            />
          </div>
        </Container>
      </Section>

      {/* 07. Centralized Animation Examples */}
      <Section id="ds-motion" background="default" spacing="lg">
        <Container size="wide" className="flex flex-col gap-12">
          <SectionHeading
            overline="07 · Motion Choreography"
            title="GSAP ScrollTrigger, Lenis & Framer Motion"
            description={`Centralized durations (${durations.fast}s / ${durations.base}s / ${durations.slow}s / ${durations.cinematic}s), architectural easing, and automatic reduced-motion fallbacks.`}
            action={
              <Button variant="outline" size="sm" onClick={() => scrollTo(0)}>
                Lenis Scroll to Top
              </Button>
            }
          />

          <div ref={revealGridRef} className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                index: '01',
                title: 'GSAP ScrollTrigger Stagger',
                copy: 'Each panel animates in sequence via useScrollReveal({ staggerChildren: true }) and cleans up automatically via gsap.context().',
              },
              {
                index: '02',
                title: 'Lenis Smooth Cadence',
                copy: 'Smooth wheel interpolation syncs directly with ScrollTrigger.update inside a unified GSAP ticker loop.',
              },
              {
                index: '03',
                title: 'Framer Motion Micro-Interactions',
                copy: 'Button taps, ProjectCard elevation, Accordion height transitions, and Modal/Drawer entrances obey <MotionConfig reducedMotion="user">.',
              },
            ].map((card) => (
              <div
                key={card.index}
                data-reveal
                className="flex flex-col gap-3 border border-border bg-background-alt p-8"
              >
                <Typography variant="overline" tone="primary">
                  Motion · {card.index}
                </Typography>
                <Typography variant="h4" as="h3">
                  {card.title}
                </Typography>
                <Typography variant="body-sm" tone="muted">
                  {card.copy}
                </Typography>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Production Modal & Drawer Overlays */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={activeModalProject.title}
        description={`${activeModalProject.location} · ${activeModalProject.corridor}`}
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
              Request Dossier
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Typography variant="body" tone="muted">
            {activeModalProject.summary}
          </Typography>
          <div className="flex flex-wrap gap-2">
            {activeModalProject.highlights.map((item) => (
              <Badge key={item} variant="neutral">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </Modal>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Architectural Filter Drawer"
        description="Production Drawer primitive with scroll locking and Escape dismissal."
        placement="right"
        size="sm"
        footer={
          <Button variant="primary" fullWidth onClick={() => setDrawerOpen(false)}>
            Apply Parameters
          </Button>
        }
      >
        <div className="flex flex-col gap-6">
          <Select
            label="Corridor"
            options={[
              { value: 'tp2', label: 'TP 2 Smart City Corridor' },
              { value: 'semicon', label: 'Semiconductor Zone' },
              { value: 'highway', label: '55m TP Highway Corridor' },
            ]}
            defaultValue="tp2"
          />
          <Input label="Minimum Plot Area (Sq. Yds.)" placeholder="e.g. 200" />
        </div>
      </Drawer>
    </>
  );
}
