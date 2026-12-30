'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Car,
  Cpu,
  FileCheck2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import { siteConfig } from '@/config/site';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

const INVESTOR_BENEFITS = [
  {
    id: 'na-clear-title',
    icon: ShieldCheck,
    title: 'NA Clear Title',
    description: 'Collector-sanctioned plots.',
  },
  {
    id: 'vip-chauffeur',
    icon: Car,
    title: 'Free VIP Chauffeur',
    description: 'Airport and office pickup.',
  },
  {
    id: 'semiconductor-fab',
    icon: Cpu,
    title: 'Near Tata Semiconductor Fab',
    description: 'Strategically located plots.',
  },
  {
    id: 'registry-assistance',
    icon: FileCheck2,
    title: 'Registry Assistance',
    description: 'Simplified property registration.',
  },
] as const;

/**
 * Compact cinematic architectural CTA band restoring investor benefits,
 * three CTAs, and town-planning trust metadata while blending seamlessly
 * into the #0B0B0B Footer.
 */
export function InvestmentCTA() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const headingLinesRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { scale: 1.0, yPercent: -4 },
          {
            scale: 1.07,
            yPercent: 4,
            ease: easings.gsap.parallax,
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (headingLinesRef.current) {
        const lines = headingLinesRef.current.querySelectorAll('[data-cta-line]');
        gsap.from(lines, {
          yPercent: 105,
          duration: 0.8,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionEl,
            ...scrollTriggerDefaults,
          },
        });
      }

      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 18,
          opacity: 0,
          duration: durations.base,
          stagger: staggers.tight,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            ...scrollTriggerDefaults,
          },
        });
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="book-your-property"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-foreground text-inverse"
    >
      {/* Cinematic Architectural Backdrop with Subtle Zoom & Parallax */}
      <div
        ref={bgImageRef}
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/investment-cta-bg.webp"
          alt="Contemporary architectural development illuminated at dusk"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Balanced Charcoal Readability Scrim + Seamless Bottom Transition into #0B0B0B Footer */}
      <div
        className="pointer-events-none absolute inset-0 bg-foreground/62"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-foreground via-foreground/55 to-transparent"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 py-14 sm:py-16 lg:py-20">
        {/* Top Row: Heading + Primary Buttons Left | Description & Explore Link Right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div ref={headingLinesRef}>
              <h2 className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-inverse">
                <span className="block overflow-hidden">
                  <span data-cta-line className="block">
                    Ready to Invest
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span data-cta-line className="block">
                    in Your Future?
                  </span>
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="inverse"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => setIsBookingOpen(true)}
              >
                Book Your Property
              </Button>

              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-inverse/35 bg-transparent px-5 text-[0.9375rem] font-medium whitespace-nowrap text-inverse transition-colors duration-[var(--token-duration-base)] hover:border-inverse hover:bg-inverse/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
              >
                <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Call Hotline: {siteConfig.contact.phone}</span>
              </a>
            </div>
          </div>

          <div ref={contentRef} className="space-y-5 lg:col-span-6">
            <Typography
              variant="body-lg"
              tone="inverse"
              className="max-w-2xl leading-relaxed text-inverse/90"
            >
              Join 8,000+ investors who have chosen Nestoria Group. Get
              personalized plot recommendations, clear title documentation and
              property registration assistance in Dholera Smart City.
            </Typography>

            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-2 py-1 text-[0.9375rem] font-medium text-inverse transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
            >
              <span>Explore Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
              <span
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Four Compact Horizontally Aligned Investor Benefits with Subtle Dividers */}
        <div className="mt-10 grid grid-cols-2 border-t border-inverse/20 pt-7 lg:mt-12 lg:grid-cols-4 lg:divide-x lg:divide-inverse/20 lg:pt-8">
          {INVESTOR_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.id}
                className={`flex flex-col gap-2 py-3 lg:py-0 ${
                  idx % 2 === 0 ? 'pr-4 max-lg:border-r max-lg:border-inverse/20' : 'pl-4'
                } ${
                  idx >= 2 ? 'max-lg:border-t max-lg:border-inverse/20 max-lg:pt-5' : 'max-lg:pb-5'
                } lg:px-6 lg:first:pl-0 lg:last:pr-0`}
              >
                <Icon
                  className="h-5 w-5 text-inverse"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-inverse sm:text-base">
                  {benefit.title}
                </h3>
                <p className="text-xs leading-relaxed text-inverse/75 sm:text-sm">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Information — 3 Separate Spaced Items in Smooth Marquee */}
        <div className="mt-8 overflow-hidden border-t border-inverse/15 pt-5">
          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-xs font-normal tracking-[0.08em] text-inverse/80 uppercase sm:text-[13px]">
              <span>Government-Sanctioned Town Planning</span>
              <span>Legally Registered Projects</span>
              <span>Free Pickup And Drop</span>
            </div>
          ) : (
            <div className="flex w-max animate-[cta-marquee_28s_linear_infinite] items-center hover:[animation-play-state:paused]">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx > 0 ? true : undefined}
                  className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-28 lg:pr-28"
                >
                  <span className="text-xs font-normal tracking-[0.08em] text-inverse/80 uppercase sm:text-[13px]">
                    Government-Sanctioned Town Planning
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-inverse/45" aria-hidden="true" />
                  <span className="text-xs font-normal tracking-[0.08em] text-inverse/80 uppercase sm:text-[13px]">
                    Legally Registered Projects
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-inverse/45" aria-hidden="true" />
                  <span className="text-xs font-normal tracking-[0.08em] text-inverse/80 uppercase sm:text-[13px]">
                    Free Pickup And Drop
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-inverse/45" aria-hidden="true" />
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>

      <style jsx>{`
        @keyframes cta-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      <ProjectInquiryModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultProjectTitle="Nestoria Atulyam"
        mode="inquiry"
      />
    </section>
  );
}
