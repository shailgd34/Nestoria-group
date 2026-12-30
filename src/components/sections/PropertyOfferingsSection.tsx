'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import { propertyOfferingsContent, propertyOfferingsData } from '@/data/offerings';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { getGsap } from '@/lib/gsap';

/**
 * Full-width dark property offerings section with a pinned 30% editorial panel
 * on the left and a ScrollTrigger horizontal gallery on the right (stacking into
 * a swipeable gallery on mobile). Each desktop item is expanded by 100px width
 * while keeping image height unchanged.
 */
export function PropertyOfferingsSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const trackViewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const pinEl = pinSectionRef.current;
    const viewportEl = trackViewportRef.current;
    const trackEl = trackRef.current;

    if (!pinEl || !viewportEl || !trackEl || prefersReducedMotion) {
      return;
    }

    let mm: ReturnType<ReturnType<typeof getGsap>['gsap']['matchMedia']> | null = null;

    try {
      const { gsap } = getGsap();
      mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

        if (getScrollDistance() <= 0) {
          return;
        }

        gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    } catch {
      // Gallery remains horizontally accessible if GSAP fails
    }

    return () => {
      mm?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <Section
      id="property-offerings"
      background="dark"
      spacing="none"
      className="overflow-x-clip"
    >
      <div
        ref={pinSectionRef}
        className="w-full py-16 sm:py-20 lg:min-h-[100svh] lg:flex lg:items-center lg:pt-28 lg:pb-16"
      >
        <Container size="wide">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
            {/* Left 30% Stationary Editorial Panel */}
            <div className="flex flex-col items-start gap-6 lg:w-[30%] shrink-0">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-inverse"
                  aria-hidden="true"
                />
                <Typography
                  variant="overline"
                  as="span"
                  tone="inverse"
                  className="font-medium tracking-[0.1em]"
                >
                  {propertyOfferingsContent.sectionLabel}
                </Typography>
              </div>

              <Typography variant="h2" as="h2" tone="inverse" weight="semibold">
                {propertyOfferingsContent.heading}
              </Typography>

              <Typography variant="body" tone="inverse-muted" className="max-w-sm">
                {propertyOfferingsContent.description}
              </Typography>

              <div className="pt-2">
                <Button
                  variant="glass"
                  size="md"
                  href={propertyOfferingsContent.cta.href}
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  className="border-inverse bg-inverse text-foreground hover:bg-inverse/90 hover:text-foreground hover:border-inverse"
                >
                  {propertyOfferingsContent.cta.label}
                </Button>
              </div>
            </div>

            {/* Right 70% Horizontal Gallery (+100px item width on desktop, height preserved) */}
            <div
              ref={trackViewportRef}
              className="lg:w-[70%] overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div
                ref={trackRef}
                className="flex flex-nowrap gap-6 lg:gap-7 will-change-transform"
              >
                {propertyOfferingsData.map((item) => (
                  <article
                    key={item.id}
                    className="flex w-[80vw] shrink-0 snap-start flex-col sm:w-[48%] lg:w-[calc(41%+100px)]"
                  >
                    <Link
                      href={item.href}
                      className="group block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-foreground lg:aspect-auto lg:h-[470px]">
                        <MediaImage
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          aspectRatio="auto"
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 480px"
                          containerClassName="h-full w-full rounded-none border-0 bg-foreground"
                          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.06]"
                        />
                      </div>
                    </Link>

                    <div className="mt-4 flex flex-1 flex-col gap-2">
                      <Link
                        href={item.href}
                        className="inline-block w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
                      >
                        <Typography
                          variant="h4"
                          as="h3"
                          tone="inverse"
                          weight="semibold"
                          className="tracking-[-0.01em] transition-colors duration-[var(--token-duration-fast)] hover:text-inverse-muted"
                        >
                          {item.title}
                        </Typography>
                      </Link>

                      <Typography
                        variant="caption"
                        tone="inverse"
                        weight="medium"
                        className="text-inverse/80"
                      >
                        {item.subtitle}
                      </Typography>

                      <Typography
                        variant="body-sm"
                        tone="inverse-muted"
                        className="leading-relaxed"
                      >
                        {item.description}
                      </Typography>

                      <div className="mt-2 flex flex-wrap items-center gap-5 pt-2">
                        <Link
                          href={item.href}
                          className="group/spec inline-flex items-center gap-1.5 text-sm font-medium text-inverse underline-offset-4 transition-opacity hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
                        >
                          <span>View Specifications</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/spec:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setIsBookingOpen(true)}
                          className="cursor-pointer border border-inverse/35 px-4 py-1.5 text-sm font-medium text-inverse transition-colors duration-300 hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
                        >
                          Book Your Property
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>

      <ProjectInquiryModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultProjectTitle="Nestoria Atulyam"
        mode="inquiry"
      />
    </Section>
  );
}
