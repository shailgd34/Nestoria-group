export const INTRO_SEEN_STORAGE_KEY = 'nestoria_intro_seen';
export const BRAND_PRELOADER_TAGLINE = 'Dedicated to Dholera';

export const INQUIRY_TYPES = [
  { value: 'residential-plots', label: 'Residential Plots' },
  { value: 'luxury-villas', label: 'Architectural Villas' },
  { value: 'commercial-land', label: 'Commercial Land Parcels' },
  { value: 'site-visit', label: 'Guided Site Visit' },
] as const;

export const PROJECT_STATUS_LABELS = {
  Active: 'Active Development',
  'Pre-Launch': 'Pre-Launch',
  Completed: 'Completed',
} as const;
