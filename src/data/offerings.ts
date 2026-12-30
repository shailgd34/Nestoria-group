import type { PropertyOffering } from '@/types';

export const propertyOfferingsContent = {
  sectionLabel: 'Property Offerings',
  heading: 'Land assets across every growth corridor.',
  description:
    'Thoughtfully planned, clear-title parcels positioned across Dholera SIR residential zones, commercial avenues and industrial corridors.',
  cta: {
    label: 'Explore Projects',
    href: '/projects',
  },
} as const;

export const propertyOfferingsData: readonly PropertyOffering[] = [
  {
    id: 'residential-plots-villas',
    title: 'Residential Plots & Villas',
    subtitle: '100 sq. yards onwards',
    description:
      'Planned gated townships with paved roads, dedicated clubhouses, landscaped gardens and clearly marked plot boundaries.',
    href: '/projects',
    imageSrc: '/images/offering-residential.webp',
    imageAlt:
      'Aerial view of master-planned residential villas and landscaped streets',
  },
  {
    id: 'commercial-plots',
    title: 'Commercial Plots',
    subtitle: 'Main TP Corridors',
    description:
      'Commercial plots along 55m and 70m planned roads, suitable for retail plazas and corporate offices.',
    href: '/projects',
    imageSrc: '/images/offering-commercial.webp',
    imageAlt:
      'Commercial land parcel overlooking emerging mid-rise urban development',
  },
  {
    id: 'industrial-logistics-plots',
    title: 'Industrial & Logistics Plots',
    subtitle: 'Near Tata Fab & DMIC',
    description:
      'Industrial plots with planned power infrastructure near the Dedicated Freight Corridor, expressways and manufacturing hubs.',
    href: '/projects',
    imageSrc: '/images/offering-industrial.webp',
    imageAlt:
      'Industrial and logistics land corridor bordering port and warehouse infrastructure',
  },
];
