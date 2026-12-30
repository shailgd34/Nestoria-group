import type { StatisticItem } from '@/types';

export const aboutStatistics: readonly StatisticItem[] = [
  {
    id: 'happy-customers',
    value: 8000,
    suffix: '+',
    format: 'en-US',
    label: 'Happy Customers',
  },
  {
    id: 'projects-delivered',
    value: 50,
    suffix: '+',
    format: 'en-US',
    label: 'Projects Delivered',
  },
  {
    id: 'visitors',
    value: 100000,
    suffix: '+',
    format: 'en-IN',
    label: 'Visitors',
  },
  {
    id: 'countries-reached',
    value: 9,
    suffix: '+',
    format: 'en-US',
    label: 'Countries Reached',
  },
];

export const aboutContent = {
  sectionLabel: 'About Us',
  introStatement:
    'Since 2010, Nestoria Group has helped customers find the right property in Dholera through transparent dealings, trusted guidance and thoughtfully planned developments.',
  tagline: 'Dedicated to Dholera',
  cta: {
    label: 'About Nestoria',
    href: '/#company-overview',
  },
  image: {
    src: '/images/about-office-1666.webp',
    alt: 'Nestoria Group office environment and advisory workspace',
  },
} as const;
