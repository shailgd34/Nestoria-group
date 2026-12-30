import type { FooterColumn, HeaderActionItem, NavItem } from '@/types';

export const primaryNavItems: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/#about',
    children: [
      { label: 'Company Overview', href: '/#company-overview' },
      { label: 'Leadership & Team', href: '/#leadership-team' },
      { label: 'Key Milestones & Awards', href: '/#milestones-awards' },
      { label: 'Events & Functions Gallery', href: '/#events-gallery' },
      { label: 'Media & Ground Gallery', href: '/#media-gallery' },
      { label: 'Investor Services', href: '/#investor-services' },
      { label: 'Client Testimonials', href: '/#client-testimonials' },
    ],
  },
  {
    label: 'Projects',
    href: '/#projects',
    megaMenu: {
      cards: [
        {
          label: 'Nestoria Atulyam',
          subtitle: '3D-Printed Villas & TP 2 Plots · Dhanala',
          href: '/projects/nestoria-atulyam',
          imageSrc: '/images/project-v2-atulyam.webp',
          imageAlt: 'Contemporary residential villa exterior at twilight',
        },
        {
          label: 'Nestoria Green Vista',
          subtitle: 'NA Residential Plots · Aakru Corridor',
          href: '/projects/nestoria-green-vista',
          imageSrc: '/images/project-v2-green-vista.webp',
          imageAlt: 'Minimalist modern residential architecture and courtyard',
        },
        {
          label: 'Semicon Residency',
          subtitle: 'Plots near Semiconductor Hub · Kanatalav',
          href: '/projects/semicon-residency',
          imageSrc: '/images/project-v2-semicon.webp',
          imageAlt: 'Modern minimalist white residential architecture',
        },
        {
          label: 'Emerald Commercial Hub',
          subtitle: 'Commercial Land & Arterial Plots · Bhangadh',
          href: '/projects/emerald-commercial-hub',
          imageSrc: '/images/project-v2-emerald.webp',
          imageAlt: 'Contemporary geometric glass and aluminum commercial facade',
        },
      ],
      footerLinks: [
        { label: 'Nestoria Homes', href: '/projects/nestoria-homes' },
        { label: 'Skyline Imperia', href: '/projects/skyline-imperia' },
      ],
      viewAllLink: {
        label: 'View All Projects & Master Plans',
        href: '/projects',
      },
    },
    children: [
      { label: 'Nestoria Atulyam', href: '/projects/nestoria-atulyam' },
      { label: 'Nestoria Green Vista', href: '/projects/nestoria-green-vista' },
      { label: 'Semicon Residency', href: '/projects/semicon-residency' },
      { label: 'Emerald Commercial Hub', href: '/projects/emerald-commercial-hub' },
      { label: 'Nestoria Homes', href: '/projects/nestoria-homes' },
      { label: 'Skyline Imperia', href: '/projects/skyline-imperia' },
      { label: 'View All Projects & Master Plans', href: '/projects' },
    ],
  },
  { label: 'Dholera SIR', href: '/#dholera-sir' },
  { label: 'News', href: '/#news' },
];

export const headerActionItems: readonly HeaderActionItem[] = [
  {
    label: 'Book Your Property',
    href: '/#book-your-property',
    variant: 'outline',
  },
  {
    label: 'Contact Us',
    href: '/#contact',
    variant: 'primary',
    showArrow: true,
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Featured Projects',
    links: [
      { label: 'Nestoria Atulyam', href: '/projects/nestoria-atulyam' },
      { label: 'Nestoria Green Vista', href: '/projects/nestoria-green-vista' },
      { label: 'Semicon Residency', href: '/projects/semicon-residency' },
      { label: 'Emerald Commercial Hub', href: '/projects/emerald-commercial-hub' },
      { label: 'Nestoria Homes', href: '/projects/nestoria-homes' },
      { label: 'Skyline Imperia', href: '/projects/skyline-imperia' },
      { label: 'View All Projects', href: '/projects' },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', href: '/#about' },
      { label: 'Dholera SIR', href: '/#dholera-sir' },
      { label: 'Investor Services', href: '/#why-nestoria' },
      { label: 'Blog & Insights', href: '/news' },
      { label: 'Events & Gallery', href: '/events' },
      { label: 'Client Testimonials', href: '/#client-testimonials' },
      { label: 'FAQs', href: '/#dholera-sir' },
    ],
  },
];
