import type { DholeraAdvantageTopic } from '@/types';

/**
 * Verified Dholera SIR infrastructure and investment fundamentals.
 * Language is factual and avoids speculative return guarantees.
 */
export const DHOLERA_ADVANTAGE_TOPICS: readonly DholeraAdvantageTopic[] = [
  {
    id: 'strategic-connectivity',
    indexLabel: '01',
    title: 'Strategic Connectivity',
    summary:
      'Part of the Delhi–Mumbai Industrial Corridor, with planned road and transport connectivity.',
    detail:
      'Anchored by the 109 km 6-lane access-controlled Ahmedabad–Dholera Expressway and the upcoming Dholera International Airport at Navagam, Dholera SIR connects residential and commercial zones directly to western India’s logistics spine.',
    facts: [
      'Delhi–Mumbai Industrial Corridor (DMIC) node',
      '109 km Ahmedabad–Dholera 6-lane express corridor',
      'Upcoming Dholera International Airport (3,200 m runway)',
    ],
    imageSrc: '/images/dholera-topic-connectivity.webp',
    imageAlt:
      'Aerial view of multi-lane expressway interchange infrastructure connecting urban corridors',
    imageCaption: 'Expressway and multi-modal transit corridor connectivity.',
  },
  {
    id: 'semiconductor-hub',
    indexLabel: '02',
    title: 'Semiconductor Hub',
    summary:
      'Major semiconductor and industrial developments are shaping the region’s economic landscape.',
    detail:
      'Tata Electronics’ commercial semiconductor wafer fabrication project in Dholera SIR marks a milestone in India’s high-technology manufacturing ecosystem, drawing supply-chain partners, engineering talent, and ancillary services to Town Planning Scheme 2.',
    facts: [
      'India’s first commercial semiconductor fab in Dholera SIR',
      'Ancillary electronics, chemical, and R&D supply chain',
      'Adjacent residential demand around Town Planning Scheme 2',
    ],
    imageSrc: '/images/dholera-topic-semiconductor.webp',
    imageAlt:
      'Precision silicon semiconductor wafer fabrication facility interior',
    imageCaption: 'High-technology semiconductor manufacturing ecosystem.',
  },
  {
    id: 'growth-potential',
    indexLabel: '03',
    title: 'Growth Potential',
    summary:
      'A developing real estate market supported by planned infrastructure and industrial activity.',
    detail:
      'Dholera’s statutory Town Planning schemes designate separate residential, commercial, and industrial land parcels under single-window governance, helping property buyers acquire NA clear-title plots backed by physical infrastructure progress.',
    facts: [
      '22.5 sq. km Activation Area under active development',
      'Clear-title Non-Agricultural (NA) residential and commercial plots',
      'Integrated trunk infrastructure across TP1 and TP2 sectors',
    ],
    imageSrc: '/images/dholera-topic-growth.webp',
    imageAlt:
      'Wide-angle aerial photograph of developing Indian urban highway corridor and residential sectors',
    imageCaption: 'Planned urban growth across demarcated Town Planning zones.',
  },
  {
    id: 'sustainable-infrastructure',
    indexLabel: '04',
    title: 'Sustainable Infrastructure',
    summary:
      'A planned smart city focused on modern utilities and sustainable urban development.',
    detail:
      'Designed as a greenfield smart city, Dholera SIR incorporates underground utility ducts for water, power, ICT optical fiber, storm-water management, and large-scale solar power generation at the Dholera Ultra Mega Solar Park.',
    facts: [
      'Subterranean utility corridors & SCADA monitoring systems',
      'Dholera Solar Park renewable energy generation zone',
      'Automated water treatment and storm drainage engineering',
    ],
    imageSrc: '/images/dholera-topic-sustainable.webp',
    imageAlt:
      'Aerial view of utility-scale solar photovoltaic arrays supporting clean urban energy',
    imageCaption: 'Clean solar generation and planned subterranean utilities.',
  },
];

export const DHOLERA_ADVANTAGE_COPY = {
  eyebrow: 'The Dholera Advantage',
  heading: 'Why Invest in Dholera SIR?',
} as const;
