'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { NestoriaLogo } from '@/components/shared/NestoriaLogo';
import { ProjectInquiryModal } from '@/components/shared/ProjectInquiryModal';
import { Typography } from '@/components/ui/Typography';
import { footerColumns } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import { cn } from '@/lib/cn';

export interface FooterProps {
  className?: string;
}

/**
 * Subtle architectural 3D perspective wireframe grid anchored along the upper
 * edge of the footer, fading smoothly downward into the dark surface.
 */
function FooterPerspectiveGrid() {
  const vx = 720;
  const vy = -260;
  const height = 520;
  const rayOffsets = Array.from({ length: 25 }, (_, i) => (i - 12) * 110);
  const horizontalYs = [12, 34, 62, 98, 144, 202, 274, 362, 468];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[520px] overflow-hidden [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.45)_52%,transparent_100%)]"
    >
      <svg
        viewBox={`0 0 1440 ${height}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <g stroke="rgba(255,255,255,0.085)" strokeWidth="1" fill="none">
          {horizontalYs.map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="1440" y2={y} />
          ))}
          {rayOffsets.map((dx, i) => {
            const bottomX = vx + dx;
            const t = (0 - vy) / (height - vy);
            const topX = vx + dx * t;
            return (
              <line
                key={`v-${i}`}
                x1={topX}
                y1={0}
                x2={bottomX}
                y2={height}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/**
 * Architectural studio luxury footer built on #0B0B0B featuring a subtle
 * perspective wireframe grid, oversized "Let's connect." header with circular
 * rotational arrow trigger, increased body/heading legibility, animated
 * underline links, monochrome arrowed social links, and a full-width clip-masked
 * NESTORIA wordmark.
 */
export function Footer({ className }: FooterProps) {
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  const prefersReducedMotion = useReducedMotionPreference();

  const footerRef = useRef<HTMLElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (columnsRef.current) {
        const cols = columnsRef.current.querySelectorAll('[data-footer-col]');
        gsap.from(cols, {
          y: 22,
          opacity: 0,
          duration: durations.slow,
          stagger: staggers.base,
          ease: easings.gsap.reveal,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: columnsRef.current,
            ...scrollTriggerDefaults,
          },
        });
      }

      if (wordmarkWrapRef.current && wordmarkTextRef.current) {
        gsap.to(wordmarkTextRef.current, {
          yPercent: -6,
          ease: easings.gsap.parallax,
          scrollTrigger: {
            trigger: wordmarkWrapRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    }, footerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className={cn(
        'relative w-full overflow-hidden bg-foreground text-inverse',
        className
      )}
    >
      <FooterPerspectiveGrid />
      <Container size="wide" className="relative z-10 pt-14 pb-8 lg:pt-20">
        {/* Top Connect Band: Oversized "Let's connect." + Circular Rotational Arrow + Prominent Contacts */}
        <div className="flex flex-col justify-between gap-8 border-b border-inverse-border pb-12 lg:flex-row lg:items-end lg:pb-14">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <h2 className="text-[clamp(2.65rem,6.5vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-inverse">
              Let&apos;s connect.
            </h2>

            <button
              type="button"
              onClick={() => setIsConnectOpen(true)}
              aria-label="Open property connection inquiry"
              className="group flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full border border-inverse/35 text-inverse transition-all duration-300 ease-out hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse sm:h-18 sm:w-18"
            >
              <ArrowUpRight
                className="h-6 w-6 transition-transform duration-300 ease-out group-hover:rotate-45 group-hover:scale-110 sm:h-7 sm:w-7"
                strokeWidth={1.35}
              />
            </button>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <a
              href={siteConfig.contact.emailHref}
              className="group relative inline-block text-xl font-normal tracking-[-0.015em] text-inverse transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse sm:text-2xl"
            >
              <span>{siteConfig.contact.email}</span>
              <span
                className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>

            <a
              href={siteConfig.contact.phoneHref}
              className="group relative inline-block text-lg font-normal tracking-[-0.01em] text-inverse/80 transition-colors hover:text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse sm:text-xl"
            >
              <span>{siteConfig.contact.phone}</span>
              <span
                className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Balanced Navigation, Office & Social Columns (First column 40% on desktop) */}
        <div
          ref={columnsRef}
          className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[40%_1fr_1fr_auto] lg:gap-12 lg:py-14"
        >
          {/* Column 1 — Brand & Head Office (40% desktop) */}
          <div
            data-footer-col
            className="space-y-5 sm:col-span-2 lg:col-span-1"
          >
            <NestoriaLogo variant="inverse" size="lg" />

            <div className="space-y-2">
              <Typography
                variant="body"
                tone="inverse"
                weight="medium"
                className="text-base"
              >
                {siteConfig.tagline}
              </Typography>
              <Typography
                variant="body"
                tone="inverse-muted"
                className="max-w-sm text-[15px] leading-relaxed sm:text-base"
              >
                {siteConfig.description}
              </Typography>
            </div>

            <address className="not-italic space-y-1 pt-1 text-[15px] leading-relaxed text-inverse/75 sm:text-base">
              <p>{siteConfig.contact.addressLine1}</p>
              <p>{siteConfig.contact.addressLine2}</p>
            </address>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-[15px] sm:text-base">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-1.5 font-medium text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
              >
                <span>WhatsApp Us</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
                <span
                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={siteConfig.contact.companyProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-1.5 font-medium text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse"
              >
                <span>Company Profile</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
                <span
                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Columns 2 & 3 — Featured Projects & Quick Links */}
          {footerColumns.map((column) => (
            <div
              key={column.title}
              data-footer-col
              className="space-y-4"
            >
              <Typography
                variant="h4"
                as="h3"
                tone="inverse"
                weight="semibold"
                className="text-base tracking-[-0.01em] sm:text-[17px]"
              >
                {column.title}
              </Typography>

              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group relative inline-block text-[15px] text-inverse/75 transition-colors duration-200 hover:text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse sm:text-base"
                    >
                      <span>{link.label}</span>
                      <span
                        className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4 — Monochrome Social Links with Directional Arrows */}
          <div data-footer-col className="space-y-4 lg:pr-4">
            <Typography
              variant="h4"
              as="h3"
              tone="inverse"
              weight="semibold"
              className="text-base tracking-[-0.01em] sm:text-[17px]"
            >
              Follow
            </Typography>

            <ul className="space-y-3">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-2 text-[15px] text-inverse/75 transition-colors duration-200 hover:text-inverse focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse sm:text-base"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-inverse/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-inverse"
                      strokeWidth={1.5}
                    />
                    <span
                      className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full-Width Signature NESTORIA Logo & Wordmark */}
        <div
          ref={wordmarkWrapRef}
          className="w-full overflow-hidden border-t border-inverse-border/60 pt-8 pb-4 lg:pt-10"
          aria-hidden="true"
        >
          <motion.div
            ref={wordmarkTextRef}
            initial={
              prefersReducedMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.18 }
                : { clipPath: 'inset(100% 0% 0% 0%)', y: 20, opacity: 0.14 }
            }
            whileInView={{
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 0.18,
            }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: durations.slow,
              ease: easings.architectural,
            }}
            className="flex w-full items-center justify-center gap-[clamp(0.75rem,2.4vw,2.75rem)] select-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logo.markSrc}
              alt=""
              className="h-[clamp(2.4rem,9.2vw,8.75rem)] w-auto shrink-0 object-contain brightness-0 invert"
            />
            <span className="font-semibold tracking-[-0.04em] leading-[0.82] text-inverse uppercase text-[clamp(2.8rem,13.5vw,13.25rem)]">
              NESTORIA
            </span>
          </motion.div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-4 flex flex-col gap-5 border-t border-inverse-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <Typography variant="body-sm" tone="inverse-muted" className="text-sm sm:text-[15px]">
              Copyright © {currentYear} {siteConfig.name}
            </Typography>
            <div className="flex items-center gap-6 text-sm text-inverse/70 sm:text-[15px]">
              <Link
                href="/privacy-policy"
                className="group relative transition-colors hover:text-inverse"
              >
                <span>Privacy Policy</span>
                <span
                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/terms-and-conditions"
                className="group relative transition-colors hover:text-inverse"
              >
                <span>Terms &amp; Conditions</span>
                <span
                  className="absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-inverse transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center self-start rounded-full border border-inverse/35 text-inverse transition-colors duration-300 hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse sm:self-auto"
          >
            <ArrowUp
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </Container>

      <ProjectInquiryModal
        open={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        defaultProjectTitle="Nestoria Atulyam"
        mode="inquiry"
      />
    </footer>
  );
}
