/**
 * Township brand portfolio items and exact verified coordinate positions inside
 * the 612x792 Dholera SIR Project Location Map SVG viewBox.
 */
export interface PortfolioBrandItem {
  id: string;
  name: string;
  location: string;
  category: string;
  logoSrc: string;
  href: string;
  mapCoords?: {
    /** Exact SVG X coordinate within 0..612 viewBox */
    x: number;
    /** Exact SVG Y coordinate within 0..792 viewBox */
    y: number;
  };
}

export const PORTFOLIO_MAP_VIEWBOX = {
  width: 612,
  height: 792,
  imageSrc: '/images/dholera-master-map-light.webp',
  imageAlt:
    'Dholera Special Investment Region (SIR) project location map highlighting Nestoria Group townships',
} as const;

export const PORTFOLIO_BRANDS: readonly PortfolioBrandItem[] = [
  {
    id: 'nestoria-atulyam',
    name: 'Nestoria Atulyam',
    location: 'Dhanala · Near Kadipur Junction, TP2',
    category: 'Residential Plots & 3D Villas',
    logoSrc: '/logos/townships/atulyam.png',
    href: '/projects/nestoria-atulyam',
    mapCoords: { x: 297.923, y: 164.763 },
  },
  {
    id: 'nestoria-green-vista',
    name: 'Nestoria Green Vista',
    location: 'Aakru Corridor, Dholera SIR',
    category: 'Residential Plots',
    logoSrc: '/logos/townships/green-vista.png',
    href: '/projects/nestoria-green-vista',
    mapCoords: { x: 128.835, y: 368.219 },
  },
  {
    id: 'semicon-residency',
    name: 'Semicon Residency',
    location: 'Kanatalav · TP2, Dholera SIR',
    category: 'Residential Plots',
    logoSrc: '/logos/townships/semicon-residency.png',
    href: '/projects/semicon-residency',
    mapCoords: { x: 138.491, y: 567.208 },
  },
  {
    id: 'emerald-commercial-hub',
    name: 'Emerald Commercial Hub',
    location: 'Bhangadh Arterial Road, Dholera SIR',
    category: 'Commercial Plots',
    logoSrc: '/logos/townships/emerald-commercial.png',
    href: '/projects/emerald-commercial-hub',
    mapCoords: { x: 454.827, y: 538.82 },
  },
  {
    id: 'nestoria-homes',
    name: 'Nestoria Homes',
    location: 'Adhelai Circle, Dholera SIR',
    category: 'Residential Township',
    logoSrc: '/logos/townships/nestoria-homes.png',
    href: '/projects/nestoria-homes',
    mapCoords: { x: 244.636, y: 631.602 },
  },
  {
    id: 'skyline-imperia',
    name: 'Skyline Imperia',
    location: 'Sodhi Growth Corridor, Dholera SIR',
    category: 'Residential Township',
    logoSrc: '/logos/townships/skyline-imperia.png',
    href: '/projects/skyline-imperia',
    mapCoords: { x: 158.652, y: 454.33 },
  },
  {
    id: 'orchid-river-view',
    name: 'Orchid River View',
    location: 'Dholera SIR Vicinity',
    category: 'Plotted Township',
    logoSrc: '/logos/townships/orchid-river-view.png',
    href: '/projects',
  },
  {
    id: 'sky-rise',
    name: 'Sky Rise',
    location: 'Dholera SIR Corridor',
    category: 'Residential & Plotted Enclave',
    logoSrc: '/logos/townships/sky-rise.png',
    href: '/projects',
  },
  {
    id: 'monito-residency',
    name: 'Monito Residency',
    location: 'Dholera Growth Zone',
    category: 'Residential Plots',
    logoSrc: '/logos/townships/monito-residency.png',
    href: '/projects',
  },
];

export const PORTFOLIO_COPY = {
  eyebrow: 'Our Project Portfolio',
  heading: 'Discover Nestoria across Dholera.',
  description:
    'Explore our township brands and their locations across Dholera SIR.',
} as const;
