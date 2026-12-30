'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { NEWS_ARTICLES, NEWS_INSIGHTS_COPY } from '@/data/news';
import { easings, scrollTriggerDefaults, staggers } from '@/config/animations';
import { durations } from '@/config/tokens';
import { getGsap } from '@/lib/gsap';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';
import type { NewsArticleItem } from '@/types';

/**
 * Resolves whether an article navigates externally (verified press release)
 * or opens the internal `/news` editorial page.
 */
function ArticleLink({
  article,
  className,
  children,
}: {
  article: NewsArticleItem;
  className?: string;
  children: React.ReactNode;
}) {
  const isExternal = article.externalUrl.startsWith('http');
  if (isExternal) {
    return (
      <a
        href={article.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={article.externalUrl} className={className}>
      {children}
    </Link>
  );
}

/**
 * Editorial News & Insights section presenting one large featured story on the
 * left and two divider-separated stacked articles on the right.
 */
export function NewsInsightsSection() {
  const featured = NEWS_ARTICLES[0];
  const secondary = NEWS_ARTICLES.slice(1, 3);

  const prefersReducedMotion = useReducedMotionPreference();
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerEl = sectionRef.current;
    if (!containerEl || prefersReducedMotion) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      const masks = gridRef.current.querySelectorAll('[data-news-mask]');
      const articles = gridRef.current.querySelectorAll('[data-news-card]');

      gsap.from(masks, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.9,
        stagger: staggers.base,
        ease: easings.gsap.reveal,
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: gridRef.current,
          ...scrollTriggerDefaults,
        },
      });

      gsap.from(articles, {
        y: 22,
        opacity: 0,
        duration: durations.slow,
        stagger: staggers.base,
        ease: easings.gsap.reveal,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          ...scrollTriggerDefaults,
        },
      });
    }, containerEl);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section id="news" background="default" spacing="lg" borderTop>
      <Container size="wide">
        <div ref={sectionRef} className="space-y-12 lg:space-y-14">
          {/* Header Row */}
          <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-4">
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
                  {NEWS_INSIGHTS_COPY.eyebrow}
                </Typography>
              </div>

              <Typography variant="h2" tone="default" weight="semibold">
                {NEWS_INSIGHTS_COPY.heading}
              </Typography>
            </div>

            <div className="shrink-0">
              <Button
                href={NEWS_INSIGHTS_COPY.ctaHref}
                variant="outline"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {NEWS_INSIGHTS_COPY.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Asymmetric 2-Column Editorial News Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Featured Article */}
            {featured && (
              <article data-news-card className="lg:col-span-7">
                <ArticleLink
                  article={featured}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  <div data-news-mask className="overflow-hidden bg-background-alt">
                    <MediaImage
                      src={featured.imageSrc}
                      alt={featured.imageAlt}
                      aspectRatio="16/9"
                      containerClassName="border-0 bg-background-alt"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.12em] text-foreground-muted uppercase">
                      <span className="text-foreground">{featured.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <time>{featured.date}</time>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <Typography
                        variant="h3"
                        as="h3"
                        weight="semibold"
                        className="leading-snug transition-opacity duration-300 group-hover:opacity-75"
                      >
                        {featured.title}
                      </Typography>

                      <span
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background"
                        aria-hidden="true"
                      >
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>

                    <Typography variant="body" tone="muted" className="max-w-2xl">
                      {featured.excerpt}
                    </Typography>
                  </div>
                </ArticleLink>
              </article>
            )}

            {/* Right Stacked Articles Separated by Horizontal Dividers */}
            <div className="flex flex-col divide-y divide-border border-t border-b border-border lg:col-span-5">
              {secondary.map((article) => (
                <article
                  key={article.id}
                  data-news-card
                  className="py-6 first:pt-0 lg:first:pt-6"
                >
                  <ArticleLink
                    article={article}
                    className="group grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <div
                      data-news-mask
                      className="overflow-hidden bg-background-alt sm:col-span-5"
                    >
                      <MediaImage
                        src={article.imageSrc}
                        alt={article.imageAlt}
                        aspectRatio="4/3"
                        containerClassName="border-0 bg-background-alt"
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="space-y-2.5 sm:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-foreground-muted uppercase">
                        <span className="text-foreground">{article.categoryName}</span>
                        <span aria-hidden="true">·</span>
                        <time>{article.date}</time>
                      </div>

                      <Typography
                        variant="h4"
                        as="h3"
                        weight="semibold"
                        className="leading-snug transition-opacity duration-300 group-hover:opacity-75"
                      >
                        {article.title}
                      </Typography>

                      <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium tracking-[0.08em] text-foreground uppercase">
                        <span>Read Article</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </ArticleLink>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
