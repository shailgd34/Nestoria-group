'use client';

import React, { useEffect, useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Typography } from '@/components/ui/Typography';
import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel';
import { TESTIMONIALS_COPY, TESTIMONIALS_DATA } from '@/data/testimonials';
import { easings, scrollTriggerDefaults } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

/**
 * Editorial Investor Testimonials section presenting a full-width 3/2/1
 * horizontal auto-advancing carousel inside the page container on #FFFFFF.
 */
export function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotionPreference();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: durations.slow,
        ease: easings.gsap.reveal,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          ...scrollTriggerDefaults,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section id="client-testimonials" background="default" spacing="md" borderTop>
      <Container size="wide">
        <div ref={wrapperRef}>
          <TestimonialCarousel
            items={TESTIMONIALS_DATA}
            headingSection={
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-1.5 w-1.5 bg-foreground"
                    aria-hidden="true"
                  />
                  <Typography
                    variant="caption"
                    tone="default"
                    weight="medium"
                    className="tracking-[0.14em] uppercase"
                  >
                    {TESTIMONIALS_COPY.eyebrow}
                  </Typography>
                </div>

                <Typography variant="h2" tone="default" weight="semibold">
                  {TESTIMONIALS_COPY.heading}
                </Typography>

                <Typography variant="body" tone="muted" className="leading-relaxed">
                  {TESTIMONIALS_COPY.description}
                </Typography>
              </div>
            }
          />
        </div>
      </Container>
    </Section>
  );
}
