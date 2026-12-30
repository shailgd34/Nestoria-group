import type { NewsArticleItem } from '@/types';

/**
 * Verified Nestoria Group press coverage, infrastructure updates, and market insights.
 */
export const NEWS_ARTICLES: readonly NewsArticleItem[] = [
  {
    id: 1,
    slug: '3d-printed-homes-dholera-nestoria-group',
    title:
      'Nestoria Group Welcomes a New Dawn of Intelligent Building with 3D Homes in Dholera',
    excerpt:
      'The Indian real estate market is entering an ambitious new era with Nestoria Group developing large-scale 3D-printed sustainable residential villas in Dholera SIR.',
    content:
      'The Indian real estate market is entering an ambitious new era with Nestoria Group leading the charge in developing large-scale 3D-printed houses in Dholera Smart City. By harnessing additive manufacturing and high-strength eco-concrete mixes, 3D printing enables the construction of structurally superior, thermally insulated, and earthquake-resistant residential villas in a fraction of conventional build times.',
    date: 'March 14, 2026',
    author: 'India CSR',
    category: '3d-construction',
    categoryName: '3D Construction',
    imageSrc: '/images/news-1.webp',
    imageAlt:
      'Robotic 3D construction structure on site in Dholera Smart City by Nestoria Group',
    externalUrl:
      'https://indiacsr.in/nestoria-group-welcomes-a-new-dawn-of-intelligent-building-with-3d-homes-in-dholera/',
    readTime: '4 min read',
  },
  {
    id: 2,
    slug: 'nestoria-group-3d-construction-smart-city',
    title:
      'Nestoria Group Brings 3D Printed Construction to Dholera Smart City',
    excerpt:
      'Nestoria Group has initiated robotic 3D printed construction technology in Dholera, positioning the development as a milestone within India’s smart urban landscape.',
    content:
      'Nestoria Group has initiated 3D printed construction technology in Dholera, positioning the development as a significant benchmark within India’s emerging smart city landscape alongside the growth of Town Planning Scheme 2.',
    date: 'March 2, 2026',
    author: 'Devdarsh Nambiar',
    category: '3d-construction',
    categoryName: '3D Construction',
    imageSrc: '/images/news-2.webp',
    imageAlt: 'Nestoria Group office reception and Dholera regional overview',
    externalUrl:
      'https://www.aurumproptech.in/pulse/media/nestoria-group-brings-3d-printed-construction-to-dholera-smart-city',
    readTime: '5 min read',
  },
  {
    id: 3,
    slug: 'tata-semiconductor-fab-catalyst-dholera-real-estate',
    title:
      'How the ₹91,000 Cr Tata Semiconductor Fab is Shaping Dholera Property Demand',
    excerpt:
      'Why institutional buyers, NRIs, and professionals are securing clear-title residential and commercial parcels surrounding Dholera TP 2.',
    content:
      'The commencement of India’s first commercial semiconductor wafer fabrication plant by Tata Electronics and PSMC in Dholera SIR has catalyzed sustained industrial, supplier, and executive housing demand across Town Planning Scheme 2.',
    date: 'February 22, 2026',
    author: 'Ananya Desai',
    category: 'investment',
    categoryName: 'Market Insights',
    imageSrc: '/images/news-3.webp',
    imageAlt: 'Semiconductor integrated circuit board close-up',
    externalUrl: '/news#tata-semiconductor-fab-catalyst-dholera-real-estate',
    readTime: '6 min read',
  },
  {
    id: 4,
    slug: 'ahmedabad-dholera-expressway-airport-connectivity-guide',
    title:
      'The Golden Transit Triangle: Ahmedabad–Dholera Expressway & International Airport',
    excerpt:
      'With the 109 km 6-lane access-controlled expressway and greenfield international airport progressing, travel time drops under 45 minutes.',
    content:
      'Connectivity anchors long-term real estate utility. Dholera SIR is supported by the 109 km 6-lane Ahmedabad–Dholera Expressway and the upcoming Dholera International Greenfield Airport at Navagam.',
    date: 'February 10, 2026',
    author: 'Vikram Singh',
    category: 'infrastructure',
    categoryName: 'Smart Infrastructure',
    imageSrc: '/images/news-4.webp',
    imageAlt:
      'Aerial view of multi-lane expressway interchange infrastructure',
    externalUrl:
      '/news#ahmedabad-dholera-expressway-airport-connectivity-guide',
    readTime: '5 min read',
  },
  {
    id: 5,
    slug: 'nri-guide-investing-dholera-sir-land-plots',
    title:
      'The Complete NRI Guide to Buying NA Clear-Title Plots in Dholera SIR',
    excerpt:
      'A step-by-step checklist covering NA orders, 30-year title search reports, Sub-Registrar registry, and Town Planning sanctions.',
    content:
      'For Non-Resident Indians across the US, UK, UAE, and Singapore, verifying Non-Agricultural (NA) sanction orders, 30-year title search certificates, and Sub-Registrar sale deeds is essential before acquiring land in Dholera SIR.',
    date: 'January 28, 2026',
    author: 'Sanjay Mehta',
    category: 'guides',
    categoryName: 'Buyer Guides',
    imageSrc: '/images/news-5.webp',
    imageAlt: 'Contemporary plotted residential architecture',
    externalUrl: '/news#nri-guide-investing-dholera-sir-land-plots',
    readTime: '7 min read',
  },
  {
    id: 6,
    slug: 'why-dholera-sir-is-indias-smartest-greenfield-city',
    title:
      'Underground SCADA Utilities: Inside Dholera SIR’s Greenfield Infrastructure',
    excerpt:
      'How underground utility ducts for water, power, ICT fiber, and storm drainage support long-term civic durability.',
    content:
      'Unlike legacy cities requiring frequent road excavation, Dholera SIR incorporates subterranean utility corridors managed via central SCADA sensing across the 22.5 sq. km Activation Area.',
    date: 'January 15, 2026',
    author: 'Deepak Kumar',
    category: 'infrastructure',
    categoryName: 'Smart Infrastructure',
    imageSrc: '/images/news-6.webp',
    imageAlt: 'Modern urban commercial glass building architecture',
    externalUrl: '/news#why-dholera-sir-is-indias-smartest-greenfield-city',
    readTime: '6 min read',
  },
];

export const NEWS_INSIGHTS_COPY = {
  eyebrow: 'News & Insights',
  heading: 'The latest from Nestoria.',
  ctaLabel: 'View All Articles',
  ctaHref: '/news',
} as const;
