import type { EventGalleryItem } from '@/types';

/**
 * Centralized Nestoria Group corporate events and functions gallery data.
 * Contains only genuine Nestoria Group event and office gathering photographs
 * (Noida Office Inauguration ceremony and Nestoria team gathering sessions).
 */
export const EVENTS_GALLERY_ITEMS: readonly EventGalleryItem[] = [
  {
    id: 'noida-office-inauguration',
    status: 'past',
    title: 'Noida Office Inauguration',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    description: 'A moment from our journey together.',
    coverImage: '/images/event-noida-inauguration.webp',
    coverAlt:
      'Nestoria Group leadership and guests at the Noida Office Inauguration ceremony',
    photos: [
      {
        src: '/images/event-noida-inauguration.webp',
        alt: 'Nestoria Group leadership and guests gathered for the Noida Office Inauguration ceremony',
        caption: 'Noida Office Inauguration Ceremony',
      },
      {
        src: '/images/event-team-gathering-1.webp',
        alt: 'Nestoria Group advisory leadership briefing and team gathering at the office',
        caption: 'Office Leadership & Team Briefing',
      },
      {
        src: '/images/event-team-gathering-2.webp',
        alt: 'Nestoria Group team members during an office strategy and investor consultation discussion',
        caption: 'Team Gathering & Consultation Session',
      },
      {
        src: '/images/event-team-celebration.webp',
        alt: 'Nestoria Group team celebration unity huddle inside the office',
        caption: 'Team Celebration — Noida Office',
      },
    ],
  },
];

export const EVENTS_GALLERY_COPY = {
  eyebrow: 'Events & Functions',
  heading: 'Moments that bring us together.',
  ctaLabel: 'View All Events',
  ctaHref: '/events',
  emptyUpcomingTitle: 'No upcoming events scheduled',
  emptyUpcomingDescription:
    'Investor conclaves, site visit briefings, and office announcements will be published here once confirmed.',
} as const;
