export type BreakpointKey = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export type ProjectCategory =
  | 'Residential Plots'
  | 'Luxury Villas'
  | 'Commercial Land'
  | 'Township';

export type ProjectStatus = 'Active' | 'Pre-Launch' | 'Completed';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: string;
  corridor: string;
  surveyNo?: string;
  areaRange: string;
  legalStatus?: string;
  possession?: string;
  overview?: string;
  summary: string;
  highlights: string[];
  imageSrc?: string;
  imageAlt: string;
  logoSrc?: string;
  isConceptualRender?: boolean;
  videoSrc?: string;
  featuredOnHome?: boolean;
}

export interface MegaMenuCard {
  label: string;
  subtitle: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
  videoSrc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  children?: readonly NavItem[];
  megaMenu?: {
    cards: readonly MegaMenuCard[];
    footerLinks?: readonly NavItem[];
    viewAllLink?: NavItem;
  };
}

export interface HeaderActionItem {
  label: string;
  href: string;
  variant: 'primary' | 'outline';
  showArrow?: boolean;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface AccordionItemData {
  id: string;
  title: string;
  content: string;
  meta?: string;
}

export interface StatisticItem {
  id: string;
  value: number;
  suffix?: string;
  format?: 'en-IN' | 'en-US';
  label: string;
}

export type WhyNestoriaIconKey =
  | 'plots'
  | 'locations'
  | 'transparency'
  | 'guidance';

export interface WhyNestoriaPillar {
  id: string;
  icon: WhyNestoriaIconKey;
  title: string;
  description: string;
}

export interface PropertyOffering {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export interface DholeraAdvantageTopic {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  detail: string;
  facts: readonly string[];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface NewsArticleItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  categoryName: string;
  imageSrc: string;
  imageAlt: string;
  externalUrl: string;
  readTime: string;
}

export interface EventGalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface EventGalleryItem {
  id: string;
  status: 'past' | 'upcoming';
  title: string;
  category: string;
  categoryLabel: string;
  date?: string;
  location?: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  photos: readonly EventGalleryPhoto[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  position: string;
  rating: number;
  quote: string;
}
