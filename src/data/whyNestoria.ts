import type { WhyNestoriaPillar } from '@/types';

export const whyNestoriaContent = {
  sectionLabel: 'Why Nestoria Group?',
  heading: 'Built on trust. Focused on your future.',
} as const;

export const whyNestoriaPillars: readonly WhyNestoriaPillar[] = [
  {
    id: 'premium-plots',
    icon: 'plots',
    title: 'Premium Plots',
    description: 'Residential, commercial and villa plots in Dholera SIR.',
  },
  {
    id: 'prime-locations',
    icon: 'locations',
    title: 'Prime Locations',
    description: 'Well-connected locations near major infrastructure developments.',
  },
  {
    id: 'legal-transparency',
    icon: 'transparency',
    title: 'Legal Transparency',
    description: 'Clear documentation and property title verification.',
  },
  {
    id: 'expert-guidance',
    icon: 'guidance',
    title: 'Expert Guidance',
    description: 'Dedicated support throughout your property purchase journey.',
  },
];
