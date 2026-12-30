import type { Project } from '@/types';

/**
 * Centralized Nestoria Group project portfolio in Dholera SIR.
 * Plot configurations, survey numbers, and title statuses reflect verified
 * project records; visual thumbnails are clean architectural visuals free of
 * embedded promotional text.
 */
export const projectsData: Project[] = [
  {
    id: 'nestoria-atulyam',
    slug: 'nestoria-atulyam',
    title: 'Nestoria Atulyam',
    category: 'Residential Plots',
    status: 'Active',
    location: 'Dhanala, Dholera SIR',
    corridor: 'TP2 · Dholera Smart City',
    surveyNo: 'Survey No. 714',
    areaRange: '175, 250, 400 & 800 Sq. Yards',
    legalStatus: 'Final NA Order Passed · Clear Title Registered',
    possession: 'Immediate Registry & Possession',
    overview:
      'Nestoria Atulyam is a flagship NA-approved residential plotted and villa community positioned inside Town Planning Scheme 2 (Dhanala) of Dholera SIR. Planned with internal paved avenues, underground utility provisions, landscaped parks, and gated security.',
    summary:
      'NA-approved residential plots and luxury villa avenues in Town Planning Scheme 2 with clear title registry.',
    highlights: [
      'Survey No. 714, Dhanala (TP2), Dholera SIR',
      'Plot sizes: 175, 250, 400 & 800 Sq. Yards (1,575 – 7,200 Sq. Ft.)',
      'Collector NA Order Passed & Immediate Sub-Registrar Registry',
      'Wide internal roads with demarcation and gated boundary planning',
    ],
    imageSrc: '/images/project-atulyam-arch.webp',
    imageAlt: 'Contemporary architectural residential facade for Nestoria Atulyam',
    logoSrc: '/logos/townships/atulyam.png',
    isConceptualRender: true,
    videoSrc: '/videos/atulyam-intro.mp4',
    featuredOnHome: true,
  },
  {
    id: 'nestoria-green-vista',
    slug: 'nestoria-green-vista',
    title: 'Nestoria Green Vista',
    category: 'Residential Plots',
    status: 'Active',
    location: 'Aakru, Dholera SIR',
    corridor: 'TP2 · Aakru Corridor',
    surveyNo: 'Survey No. 258 / NA 258p2',
    areaRange: '150, 200, 300 & 500 Sq. Yards',
    legalStatus: 'Government NA Order & Plan Pass Approved',
    possession: 'Ready for Registration',
    overview:
      'Designed around landscaped green corridors and quiet community living in Aakru (TP2), Nestoria Green Vista provides clear-title residential plots with approved plan pass and direct connectivity to Dholera’s expressway network.',
    summary:
      'Planned greenfield residential plotted township in Aakru featuring approved NA documentation and internal infrastructure.',
    highlights: [
      'Survey No. 258 / NA 258p2, Aakru, Dholera SIR',
      'Plot sizes: 150, 200, 300 & 500 Sq. Yards (1,350 – 4,500 Sq. Ft.)',
      'Government NA Order & Plan Pass Approved',
      'Landscaped open green areas and demarcated residential streets',
    ],
    imageSrc: '/images/project-green-vista-arch.webp',
    imageAlt: 'Minimalist white modern residential residence and courtyard landscape',
    logoSrc: '/logos/townships/green-vista.png',
    isConceptualRender: true,
    featuredOnHome: true,
  },
  {
    id: 'semicon-residency',
    slug: 'semicon-residency',
    title: 'Semicon Residency',
    category: 'Residential Plots',
    status: 'Active',
    location: 'Kanatalav, Dholera SIR',
    corridor: 'TP2 · Semiconductor Hub Vicinity',
    surveyNo: 'Survey No. 120/P1',
    areaRange: '175, 250, 350 & 600 Sq. Yards',
    legalStatus: 'NA Final Order for Residential Purpose · Title Clear',
    possession: 'Immediate Registry Available',
    overview:
      'Strategically located in Kanatalav near Dholera’s semiconductor and industrial corridor, Semicon Residency delivers clear-title NA residential plots with plan pass approval, internal concrete roadways, and modern utility provisions.',
    summary:
      'Residential plotted enclave in Kanatalav positioned near Dholera’s emerging semiconductor ecosystem and arterial roads.',
    highlights: [
      'Survey No. 120/P1, Kanatalav, Dholera SIR',
      'Plot sizes: 175, 250, 350 & 600 Sq. Yards (1,575 – 5,400 Sq. Ft.)',
      '100% Clear Title NA with Plan Pass Approval',
      '12 m & 18 m internal roads and proximity to Expressway interchange',
    ],
    imageSrc: '/images/project-semicon-arch.webp',
    imageAlt: 'Architectural residence nestled in tranquil green surroundings',
    logoSrc: '/logos/townships/semicon-residency.png',
    isConceptualRender: true,
    featuredOnHome: true,
  },
  {
    id: 'emerald-commercial-hub',
    slug: 'emerald-commercial-hub',
    title: 'Emerald Commercial Hub',
    category: 'Commercial Land',
    status: 'Active',
    location: 'Bhangadh, Dholera SIR',
    corridor: 'Commercial Arterial Corridor',
    surveyNo: 'Survey No. 400',
    areaRange: 'Commercial & Showroom Plots',
    legalStatus: 'Clear Title NA Commercial Sanctioned',
    possession: 'Immediate Registry & Possession',
    overview:
      'Positioned along major arterial connectivity in Bhangadh, Emerald Commercial Hub offers commercial plots suited for institutional offices, retail showrooms, hospitality facilities, and business enterprises.',
    summary:
      'Commercial land parcels planned for business headquarters, institutional offices, and retail showrooms.',
    highlights: [
      'Survey No. 400, Bhangadh, Dholera SIR',
      'Frontage along primary Dholera arterial road network',
      'Commercial NA sanctioned with clear title documentation',
    ],
    imageSrc: '/images/project-emerald-arch.webp',
    imageAlt: 'Contemporary glass and aluminum commercial architecture',
    logoSrc: '/logos/townships/emerald-commercial.png',
    isConceptualRender: true,
    featuredOnHome: false,
  },
  {
    id: 'nestoria-homes',
    slug: 'nestoria-homes',
    title: 'Nestoria Homes',
    category: 'Township',
    status: 'Active',
    location: 'Adhelai, Dholera SIR',
    corridor: 'Adhelai Circle Corridor',
    surveyNo: 'Survey No. 74/P1',
    areaRange: 'Residential Township Plots',
    legalStatus: 'NA Approved Clear Title',
    possession: 'Ready for Registration',
    overview:
      'Located near Adhelai Circle along the Ahmedabad–Dholera corridor, Nestoria Homes provides well-connected residential plots designed for families and long-term end-users seeking planned infrastructure.',
    summary:
      'Connected residential township near Adhelai Circle offering clear-title plots along the main express corridor.',
    highlights: [
      'Survey No. 74/P1, Adhelai, Dholera SIR',
      'Direct access via Ahmedabad–Dholera highway corridor',
      'NA Approved & Immediate Sub-Registrar Registry',
    ],
    imageSrc: '/images/project-homes-arch.webp',
    imageAlt: 'Evening residential courtyard villa elevation',
    logoSrc: '/logos/townships/nestoria-homes.png',
    isConceptualRender: true,
    featuredOnHome: false,
  },
  {
    id: 'skyline-imperia',
    slug: 'skyline-imperia',
    title: 'Skyline Imperia',
    category: 'Township',
    status: 'Active',
    location: 'Sodhi, Dholera SIR',
    corridor: 'TP Activation Zone Vicinity',
    surveyNo: 'Survey No. 96 / 96p1',
    areaRange: 'Residential & Mixed-Use Plots',
    legalStatus: 'NA Approved Clear Title',
    possession: 'Ready for Registration',
    overview:
      'Positioned in Sodhi within Dholera’s growth corridor, Skyline Imperia combines spacious plotted layouts with direct access to planned transit and urban civic nodes.',
    summary:
      'Spacious plotted residential development in Sodhi with clear title and access to planned urban corridors.',
    highlights: [
      'Survey No. 96 / 96p1, Sodhi, Dholera SIR',
      'Clear Title NA Status with planned internal road grid',
      'Accessible to Dholera Activation Area & Express Corridor',
    ],
    imageSrc: '/images/project-skyline-arch.webp',
    imageAlt: 'Aerial perspective of developing urban corridor infrastructure',
    logoSrc: '/logos/townships/skyline-imperia.png',
    isConceptualRender: true,
    featuredOnHome: false,
  },
];

export const FEATURED_PROJECTS = projectsData;

export const FEATURED_PROJECTS_COPY = {
  eyebrow: 'Featured Projects',
  heading: 'Discover our developments.',
  description:
    'Explore our residential townships and plotted developments in Dholera SIR.',
  ctaLabel: 'View All Projects',
  ctaHref: '/projects',
} as const;
