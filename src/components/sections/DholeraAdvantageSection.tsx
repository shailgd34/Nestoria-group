'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Typography } from '@/components/ui/Typography';
import { MediaImage } from '@/components/ui/Media';
import {
  DHOLERA_ADVANTAGE_COPY,
  DHOLERA_ADVANTAGE_TOPICS,
} from '@/data/dholeraAdvantage';
import {
  easings,
  scrollTriggerDefaults,
  staggers,
} from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

/**
 * Interactive editorial overview of Dholera SIR fundamentals.
 * Left column displays an authentic masked photograph synchronized with the
 * active single-expand accordion topic on the right.
 */
export function DholeraAdvantageSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotionPreference();
  const baseId = useId();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);

  const activeTopic =
    DHOLERA_ADVANTAGE_TOPICS[activeIndex] ?? DHOLERA_ADVANTAGE_TOPICS[0];

  useEffect(() => {
    const containerEl = sectionRef.current;
    if (!containerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.from(headingRef.current.children, {
          y: 28,
          opacity: 0,
          duration: durations.slow,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headingRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }

      if (rowsRef.current) {
        const items = rowsRef.current.querySelectorAll('[data-advantage-row]');
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: durations.base,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: rowsRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleAccordionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = DHOLERA_ADVANTAGE_TOPICS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const nextBtn = rowsRef.current?.querySelector<HTMLButtonElement>(
        `[data-trigger-index="${nextIndex}"]`
      );
      nextBtn?.focus();
    }
  };

  return (
    <Section
      id="dholera-sir"
      background="default"
      spacing="lg"
      borderTop
    >
      <Container size="wide">
        <div ref={sectionRef} className="space-y-12 lg:space-y-16">
          {/* Editorial Section Header */}
          <div ref={headingRef} className="max-w-3xl">
            <div className="mb-4 flex items-center gap-2.5">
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
                {DHOLERA_ADVANTAGE_COPY.eyebrow}
              </Typography>
            </div>

            <Typography variant="h2" tone="default" weight="semibold">
              {DHOLERA_ADVANTAGE_COPY.heading}
            </Typography>
          </div>

          {/* Two-Column Editorial Split — Equal Height Portrait Image & Accordion */}
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Portrait Photograph Equal Height to Accordion with Overlaid Caption */}
            <div className="lg:col-span-5">
              <div className="group relative aspect-[4/5] w-full overflow-hidden bg-background-alt lg:aspect-auto lg:h-full lg:min-h-[540px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTopic.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, clipPath: 'inset(0 0 100% 0)', scale: 1.04 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, clipPath: 'inset(0 0 0% 0)', scale: 1 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    transition={{
                      duration: durations.slow,
                      ease: easings.architectural,
                    }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <MediaImage
                      src={activeTopic.imageSrc}
                      alt={activeTopic.imageAlt}
                      aspectRatio="auto"
                      containerClassName="h-full w-full border-0"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Bottom Charcoal Scrim + Overlaid Caption & Counter */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-foreground/88 via-foreground/45 to-transparent"
                />
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <Typography
                    variant="body-sm"
                    tone="inverse"
                    className="max-w-[80%] text-inverse/95"
                  >
                    {activeTopic.imageCaption}
                  </Typography>
                  <Typography
                    variant="caption"
                    tone="inverse"
                    className="shrink-0 tabular-nums text-inverse/80"
                  >
                    {activeTopic.indexLabel} / 0{DHOLERA_ADVANTAGE_TOPICS.length}
                  </Typography>
                </div>
              </div>
            </div>

            {/* Right Column: Single-Expand Charcoal Accordion */}
            <div
              ref={rowsRef}
              className="border-t border-border lg:col-span-7"
              role="region"
              aria-label={DHOLERA_ADVANTAGE_COPY.heading}
            >
              {DHOLERA_ADVANTAGE_TOPICS.map((topic, index) => {
                const isOpen = activeIndex === index;
                const triggerId = `${baseId}-trigger-${topic.id}`;
                const panelId = `${baseId}-panel-${topic.id}`;

                return (
                  <div
                    key={topic.id}
                    data-advantage-row
                    className="border-b border-border"
                  >
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        data-trigger-index={index}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(e) => handleAccordionKeyDown(e, index)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:py-7"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="text-xs font-medium tracking-[0.14em] text-foreground-muted tabular-nums transition-colors group-hover:text-foreground">
                            {topic.indexLabel}
                          </span>
                          <span className="text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-2xl">
                            {topic.title}
                          </span>
                        </div>

                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center border border-border text-foreground transition-colors duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          ) : (
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 'auto', opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.36,
                            ease: easings.architectural,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 pl-0 sm:pl-10">
                            <Typography
                              variant="body-lg"
                              tone="default"
                              className="mb-3 leading-relaxed"
                            >
                              {topic.summary}
                            </Typography>
                            <Typography
                              variant="body-sm"
                              tone="muted"
                              className="mb-5 leading-relaxed"
                            >
                              {topic.detail}
                            </Typography>

                            <ul className="space-y-2 border-t border-border/70 pt-4">
                              {topic.facts.map((fact) => (
                                <li
                                  key={fact}
                                  className="flex items-start gap-2.5 text-sm text-foreground/85"
                                >
                                  <span
                                    className="mt-2 inline-block h-1 w-1 shrink-0 bg-foreground"
                                    aria-hidden="true"
                                  />
                                  <span>{fact}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
