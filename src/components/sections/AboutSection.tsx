'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { aboutMotion } from '@/config/animations';
import { aboutContent, aboutStatistics } from '@/data/about';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';

function formatStatNumber(
  value: number,
  format: 'en-IN' | 'en-US' = 'en-US',
  suffix = ''
): string {
  return `${new Intl.NumberFormat(format).format(value)}${suffix}`;
}

/**
 * Compact two-row 12-column editorial About Us section:
 * Row 1: "About Us" label + large introductory statement.
 * Row 2: Three edge-aligned statistics + landscape office photograph + footer link.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDListElement | null>(null);
  const introRef = useRef<HTMLParagraphElement | null>(null);
  const imageMaskRef = useRef<HTMLDivElement | null>(null);
  const imageParallaxRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion) {
      return;
    }

    let ctx: { revert: () => void } | null = null;

    try {
      const { gsap, ScrollTrigger } = getGsap();

      ctx = gsap.context(() => {
        // 1. Scroll-driven word-by-word opacity reveal from muted grey to charcoal #111820
        if (introRef.current) {
          const words = introRef.current.querySelectorAll<HTMLElement>('[data-about-word]');
          if (words.length > 0) {
            gsap.set(words, { opacity: aboutMotion.wordStartOpacity });
            gsap.to(words, {
              opacity: aboutMotion.wordEndOpacity,
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: introRef.current,
                start: 'top 84%',
                end: 'bottom 45%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          }
        }

        // 2. Statistics counter animation (runs once upon entering viewport)
        if (statsRef.current) {
          const statNodes = statsRef.current.querySelectorAll<HTMLElement>('[data-stat-index]');
          ScrollTrigger.create({
            trigger: statsRef.current,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              statNodes.forEach((node) => {
                const index = Number(node.dataset.statIndex);
                const stat = aboutStatistics[index];
                if (!stat) {
                  return;
                }
                const proxy = { current: 0 };
                gsap.to(proxy, {
                  current: stat.value,
                  duration: aboutMotion.counterDuration,
                  ease: aboutMotion.ease,
                  onUpdate: () => {
                    node.textContent = formatStatNumber(
                      Math.round(proxy.current),
                      stat.format,
                      stat.suffix
                    );
                  },
                });
              });
            },
          });
        }

        // 3. Image masking reveal + restrained vertical parallax
        if (imageMaskRef.current) {
          gsap.fromTo(
            imageMaskRef.current,
            { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.85 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: aboutMotion.imageMaskDuration,
              ease: aboutMotion.ease,
              clearProps: 'clipPath,opacity',
              scrollTrigger: {
                trigger: imageMaskRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (imageParallaxRef.current && imageMaskRef.current) {
          gsap.fromTo(
            imageParallaxRef.current,
            { yPercent: -aboutMotion.parallaxYPercent, scale: 1.06 },
            {
              yPercent: aboutMotion.parallaxYPercent,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: imageMaskRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        // 4. Footer tagline + link fade-up
        if (footerRef.current) {
          gsap.fromTo(
            footerRef.current,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: aboutMotion.ctaDuration,
              ease: aboutMotion.ease,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top 94%',
                once: true,
              },
            }
          );
        }
      }, root);
    } catch {
      // All text and figures remain readable at SSR defaults if GSAP fails
    }

    return () => {
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  const introWords = aboutContent.introStatement.split(' ');

  return (
    <Section
      id="about"
      background="default"
      spacing="md"
      className="overflow-hidden"
    >
      {/* Preserves hero scroll indicator anchor target */}
      <span
        id="foundation-overview"
        className="pointer-events-none absolute top-0 left-0"
        aria-hidden="true"
      />

      <div ref={sectionRef}>
        <Container size="wide" className="flex flex-col gap-10 lg:gap-12">
          {/* ROW 1: Left 3 cols ("About Us" label + bullet) | Right 9 cols (Introductory statement) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3 pt-1.5">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-foreground"
                  aria-hidden="true"
                />
                <Typography
                  variant="overline"
                  as="h2"
                  tone="default"
                  className="font-medium tracking-[0.1em]"
                >
                  {aboutContent.sectionLabel}
                </Typography>
              </div>
            </div>

            <div className="lg:col-span-9">
              <p
                ref={introRef}
                className="max-w-4xl font-sans font-normal text-foreground text-[clamp(1.5rem,1.1rem+1.6vw,2.375rem)] leading-[1.28] tracking-[-0.02em]"
              >
                {introWords.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    data-about-word
                    className="inline will-change-[opacity]"
                  >
                    {word}
                    {index < introWords.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* ROW 2: Left 3 cols (3 edge-aligned statistics) | Right 9 cols (Sharp landscape photo + tagline & link) */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Three statistics aligned with photograph top & bottom edges */}
            <div className="lg:col-span-3 flex flex-col">
              <dl
                ref={statsRef}
                className="flex flex-1 flex-col justify-between divide-y divide-border border-y border-border"
              >
                {aboutStatistics.map((stat, index) => (
                  <div
                    key={stat.id}
                    className="flex flex-1 flex-col justify-center gap-1 py-4 lg:py-3"
                  >
                    <dd
                      data-stat-index={index}
                      className="font-sans font-medium tabular-nums tracking-[-0.03em] leading-none text-foreground text-[clamp(2rem,1.45rem+1.7vw,2.875rem)]"
                    >
                      {formatStatNumber(stat.value, stat.format, stat.suffix)}
                    </dd>
                    <dt>
                      <Typography variant="body-sm" tone="muted">
                        {stat.label}
                      </Typography>
                    </dt>
                  </div>
                ))}
              </dl>
            </div>

            {/* Sharp landscape photograph aligned to right 9 columns */}
            <div className="lg:col-span-9 flex flex-col">
              <div
                ref={imageMaskRef}
                className="overflow-hidden rounded-none border border-border bg-background will-change-transform"
              >
                <div ref={imageParallaxRef} className="will-change-transform">
                  <MediaImage
                    src={aboutContent.image.src}
                    alt={aboutContent.image.alt}
                    aspectRatio="auto"
                    sizes="(max-width: 1024px) 100vw, 72vw"
                    className="object-center"
                    containerClassName="aspect-[16/9] w-full rounded-none border-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Tagline & subtle text link aligned tightly beneath the photograph column */}
          <div className="-mt-4 grid grid-cols-1 lg:-mt-6 lg:grid-cols-12 lg:gap-12">
            <div
              ref={footerRef}
              className="lg:col-start-4 lg:col-span-9 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4"
            >
              <Typography variant="body-sm" tone="muted">
                {aboutContent.tagline}
              </Typography>

              <Link
                href={aboutContent.cta.href}
                className="group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-foreground transition-colors duration-[var(--token-duration-fast)] hover:text-foreground-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                <span className="border-b border-foreground/40 pb-0.5 transition-colors duration-[var(--token-duration-fast)] group-hover:border-foreground">
                  {aboutContent.cta.label}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[var(--token-duration-fast)] ease-[var(--token-ease-architectural)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
