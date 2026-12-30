'use client';

import { useEffect, useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { ArchitecturalIcon } from '@/components/shared/ArchitecturalIcons';
import { Typography } from '@/components/ui/Typography';
import { scrollTriggerDefaults, whyNestoriaMotion } from '@/config/animations';
import { whyNestoriaContent, whyNestoriaPillars } from '@/data/whyNestoria';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';

/**
 * Editorial "Why Nestoria Group?" section featuring four horizontally aligned
 * value pillars with 80×80px charcoal-rimmed circular outline icons and vertical dividers.
 */
export function WhyNestoriaSection() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    let ctx: { revert: () => void } | null = null;

    try {
      const { gsap } = getGsap();

      ctx = gsap.context(() => {
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: whyNestoriaMotion.headingDuration,
              ease: whyNestoriaMotion.ease,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: headingRef.current,
                start: scrollTriggerDefaults.start,
                once: true,
              },
            }
          );
        }

        if (gridRef.current) {
          const items = gridRef.current.querySelectorAll<HTMLElement>('[data-pillar-item]');
          const strokes = gridRef.current.querySelectorAll<SVGGeometryElement>(
            '[data-icon-stroke]'
          );

          strokes.forEach((stroke) => {
            if (typeof stroke.getTotalLength === 'function') {
              const length = stroke.getTotalLength();
              gsap.set(stroke, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });
            }
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: gridRef.current,
              start: scrollTriggerDefaults.start,
              once: true,
            },
          });

          if (items.length > 0) {
            tl.fromTo(
              items,
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: whyNestoriaMotion.itemDuration,
                stagger: whyNestoriaMotion.itemStagger,
                ease: whyNestoriaMotion.ease,
                clearProps: 'transform,opacity',
              },
              0
            );
          }

          if (strokes.length > 0) {
            tl.to(
              strokes,
              {
                strokeDashoffset: 0,
                duration: whyNestoriaMotion.strokeDuration,
                stagger: 0.03,
                ease: whyNestoriaMotion.ease,
                clearProps: 'strokeDasharray,strokeDashoffset',
              },
              0.08
            );
          }
        }
      }, root);
    } catch {
      // Content stays fully visible if GSAP fails
    }

    return () => {
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <Section
      id="why-nestoria"
      background="default"
      spacing="md"
      borderTop
      className="overflow-hidden"
    >
      <div ref={rootRef}>
        <Container size="wide" className="flex flex-col gap-12 lg:gap-16">
          {/* Editorial Section Header */}
          <div
            ref={headingRef}
            className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-baseline lg:gap-12"
          >
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-foreground"
                  aria-hidden="true"
                />
                <Typography
                  variant="overline"
                  as="span"
                  tone="default"
                  className="font-medium tracking-[0.1em]"
                >
                  {whyNestoriaContent.sectionLabel}
                </Typography>
              </div>
            </div>

            <div className="lg:col-span-9">
              <Typography
                variant="h2"
                as="h2"
                tone="default"
                className="max-w-2xl"
              >
                {whyNestoriaContent.heading}
              </Typography>
            </div>
          </div>

          {/* Four Pillars: 4 cols desktop (vertical dividers), 2 cols tablet, 1 col mobile */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-y-0 md:border-y-0 lg:grid-cols-4 lg:divide-x lg:divide-border"
          >
            {whyNestoriaPillars.map((pillar) => (
              <article
                key={pillar.id}
                data-pillar-item
                className="group/pillar flex flex-col gap-7 py-8 md:px-6 md:border-border md:max-lg:odd:border-r md:max-lg:[&:nth-child(n+3)]:border-t lg:py-4 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-foreground bg-background text-foreground transition-colors duration-300 ease-[var(--token-ease-architectural)] [@media(hover:hover)]:group-hover/pillar:bg-foreground [@media(hover:hover)]:group-hover/pillar:text-inverse"
                >
                  <ArchitecturalIcon
                    name={pillar.icon}
                    className="h-9 w-9 transition-transform duration-300 ease-[var(--token-ease-architectural)] [@media(hover:hover)]:group-hover/pillar:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <Typography
                    variant="h4"
                    as="h3"
                    tone="default"
                    className="font-medium"
                  >
                    {pillar.title}
                  </Typography>
                  <Typography
                    variant="body-sm"
                    tone="muted"
                    className="max-w-[28ch] leading-[1.6]"
                  >
                    {pillar.description}
                  </Typography>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
