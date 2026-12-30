import { projectsData } from '@/data/projects';
import { siteConfig } from '@/config/site';

export interface NiaQaPair {
  keywords: readonly string[];
  answer: string;
}

export const NIA_QUICK_PROMPTS: readonly string[] = [
  'Tell me about Nestoria Atulyam',
  'Legal approvals & NA status',
  'Book a guided site visit',
  'Dholera airport & expressway',
];

export const NIA_INITIAL_GREETING =
  'Welcome to Nestoria Intelligence Assistant (NIA). Ask me about our Dholera SIR projects, NA clear-title documentation, connectivity milestones, or booking a site visit.';

const NIA_QA_PAIRS: readonly NiaQaPair[] = [
  {
    keywords: ['price', 'cost', 'rate', 'sq yd', 'budget', 'starting price', 'how much'],
    answer:
      'Nestoria Group offers NA clear-title residential, commercial, and township plots across Town Planning zones in Dholera SIR. Availability and pricing vary by zone, plot size, and road frontage. Speak with our advisory team at +91 92130 05611 or via WhatsApp for current layout availability.',
  },
  {
    keywords: ['site visit', 'visit', 'see project', 'tour', 'pickup', 'book visit', 'dholera visit', 'inspect'],
    answer:
      'We arrange complimentary guided site visits to Dholera SIR with pickup from Ahmedabad Airport or our Satellite Road Corporate Head Office, including views of TP2 Activation Zone and Nestoria project sites. Call +91 92130 05611 or use Book Your Property to schedule.',
  },
  {
    keywords: ['legal', 'title', 'approval', 'government', 'auda', 'sirda', 'safe', 'registry', 'na'],
    answer:
      'Nestoria Group developments feature Non-Agricultural (NA) sanction approvals, verified title search documentation, and transparent Sub-Registrar sale deed execution so every buyer holds clear registered ownership.',
  },
  {
    keywords: ['semiconductor', 'tata', 'chip', 'fab', 'industrial'],
    answer:
      'Tata Electronics and PSMC are establishing India’s commercial semiconductor wafer fabrication project in Dholera SIR, alongside ancillary electronics and industrial supply-chain developments near Town Planning Scheme 2.',
  },
  {
    keywords: ['airport', 'international airport', 'flight', 'cargo', 'runway'],
    answer:
      'The upcoming Dholera International Greenfield Airport at Navagam is planned to handle wide-body passenger and cargo aviation with a 3,200 m runway, positioned close to Dholera’s Activation Area.',
  },
  {
    keywords: ['expressway', 'highway', 'road', 'ahmedabad', 'distance', 'reach', 'connectivity'],
    answer:
      'The 109 km 6-lane Ahmedabad–Dholera Expressway connects Ahmedabad to Dholera SIR, anchored within the Delhi–Mumbai Industrial Corridor (DMIC).',
  },
  {
    keywords: ['contact', 'phone', 'number', 'email', 'office', 'address', 'location'],
    answer: `You can reach ${siteConfig.name} at ${siteConfig.contact.phone} or ${siteConfig.contact.email}. Corporate Head Office: ${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}.`,
  },
];

/**
 * Generates an accurate verified response for user queries using centralized
 * project records and NIA Q&A knowledge without speculative return claims.
 */
export function resolveNiaResponse(input: string): string {
  const query = input.trim().toLowerCase();
  if (!query) {
    return NIA_INITIAL_GREETING;
  }

  const matchedProject = projectsData.find((project) => {
    const haystack =
      `${project.title} ${project.slug} ${project.location} ${project.category} ${project.corridor}`.toLowerCase();
    const tokens = query.split(/\W+/).filter((w) => w.length > 2);
    return (
      tokens.length > 0 &&
      tokens.filter((w) => haystack.includes(w)).length >= Math.min(2, tokens.length)
    );
  });

  if (matchedProject) {
    return `${matchedProject.title} (${matchedProject.category}) — ${matchedProject.location}.\n\nPlot Sizes: ${matchedProject.areaRange}\nStatus: ${matchedProject.legalStatus ?? matchedProject.status}\n\n${matchedProject.summary}`;
  }

  const words = query.split(/\W+/).filter(Boolean);
  let bestPair: NiaQaPair | null = null;
  let bestScore = 0;

  for (const pair of NIA_QA_PAIRS) {
    let score = 0;
    for (const kw of pair.keywords) {
      if (query.includes(kw)) {
        score += kw.split(' ').length * 3;
      } else {
        const kwParts = kw.split(' ');
        for (const w of words) {
          if (kwParts.includes(w)) score += 1;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPair = pair;
    }
  }

  if (bestPair && bestScore >= 2) {
    return bestPair.answer;
  }

  return `Thank you for asking about "${input.trim()}". Nestoria Group specializes in clear-title NA residential, commercial, and plotted township developments across Dholera SIR. Ask about a specific project (Nestoria Atulyam, Green Vista, Semicon Residency), NA documentation, or guided site visits.`;
}
