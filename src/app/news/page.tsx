import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { MediaImage } from '@/components/ui/Media';
import { Typography } from '@/components/ui/Typography';
import { NEWS_ARTICLES } from '@/data/news';

export const metadata = {
  title: 'News & Insights — Dholera SIR',
  description:
    'Press releases, Dholera Smart City infrastructure milestones, and property investment guides from Nestoria Group.',
};

/**
 * Complete News & Insights editorial archive displaying all verified articles.
 */
export default function NewsPage() {
  return (
    <>
      <Section background="default" spacing="xl" borderBottom>
        <Container size="wide">
          <div className="max-w-3xl space-y-5 pt-12">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 bg-foreground" aria-hidden="true" />
              <Typography
                variant="caption"
                tone="default"
                weight="medium"
                className="tracking-[0.14em] uppercase"
              >
                News &amp; Insights
              </Typography>
            </div>
            <Typography variant="h1" tone="default" weight="semibold">
              The latest from Nestoria.
            </Typography>
            <Typography variant="body-lg" tone="muted">
              Verified media announcements, Dholera SIR infrastructure reports, and
              due-diligence buyer guides.
            </Typography>
          </div>
        </Container>
      </Section>

      <Section background="default" spacing="lg">
        <Container size="wide">
          <div className="divide-y divide-border border-t border-border">
            {NEWS_ARTICLES.map((article) => {
              const isExternal = article.externalUrl.startsWith('http');
              return (
                <article
                  key={article.id}
                  id={article.slug}
                  className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className="overflow-hidden bg-background-alt lg:col-span-5">
                    <MediaImage
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      aspectRatio="16/9"
                      containerClassName="border-0 bg-background-alt"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>

                  <div className="space-y-4 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.12em] text-foreground-muted uppercase">
                      <span className="text-foreground">{article.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <time>{article.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>By {article.author}</span>
                    </div>

                    <Typography variant="h3" as="h2" weight="semibold">
                      {article.title}
                    </Typography>

                    <Typography variant="body" tone="muted" className="leading-relaxed">
                      {article.content}
                    </Typography>

                    {isExternal && (
                      <a
                        href={article.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-75"
                      >
                        <span>Read Original Coverage</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
