'use client';

import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { MediaImage } from '@/components/ui/Media';
import { EmptyState } from '@/components/ui/States';
import { Typography } from '@/components/ui/Typography';
import { EVENTS_GALLERY_COPY, EVENTS_GALLERY_ITEMS } from '@/data/events';

const EVENT_CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'conclaves', label: 'Investor Conclaves' },
  { id: 'ceremonies', label: 'Ceremonies' },
] as const;

/**
 * Full Events & Functions gallery page with category filtering.
 */
export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPhotos =
    selectedCategory === 'all'
      ? EVENTS_GALLERY_ITEMS.flatMap((e) =>
          e.photos.map((p) => ({ ...p, title: e.title, category: e.categoryLabel }))
        )
      : EVENTS_GALLERY_ITEMS.filter((e) => e.category === selectedCategory).flatMap(
          (e) =>
            e.photos.map((p) => ({ ...p, title: e.title, category: e.categoryLabel }))
        );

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
                {EVENTS_GALLERY_COPY.eyebrow}
              </Typography>
            </div>
            <Typography variant="h1" tone="default" weight="semibold">
              {EVENTS_GALLERY_COPY.heading}
            </Typography>
            <Typography variant="body-lg" tone="muted">
              Investor conclaves, office inaugurations, Bhoomi Pujan ceremonies,
              and leadership gatherings across India.
            </Typography>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6"
            role="tablist"
            aria-label="Event categories"
          >
            {EVENT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cursor-pointer border px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background text-foreground hover:border-foreground'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section background="default" spacing="lg">
        <Container size="wide">
          {filteredPhotos.length === 0 ? (
            <EmptyState
              icon={<Calendar className="h-6 w-6" strokeWidth={1.5} />}
              title="No photographs in this category yet"
              description="Additional event coverage will be added as new gatherings are documented."
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, idx) => (
                <figure key={`${photo.src}-${idx}`} className="space-y-3">
                  <MediaImage
                    src={photo.src}
                    alt={photo.alt}
                    aspectRatio="3/2"
                    containerClassName="border-0 bg-background-alt"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 31vw"
                  />
                  <figcaption className="border-t border-border pt-2.5">
                    <Typography variant="caption" tone="muted" className="uppercase tracking-[0.1em]">
                      {photo.category}
                    </Typography>
                    <Typography variant="body-sm" tone="default" className="mt-1">
                      {photo.caption ?? photo.title}
                    </Typography>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
