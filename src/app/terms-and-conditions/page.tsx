import React from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Typography } from '@/components/ui/Typography';
import { siteConfig } from '@/config/site';

export const metadata = {
  title: 'Terms & Conditions',
  description:
    'Website terms of use and due-diligence notice for Nestoria Group developments.',
};

export default function TermsPage() {
  return (
    <Section background="default" spacing="xl">
      <Container size="narrow">
        <div className="space-y-6 pt-12">
          <Typography variant="h1" tone="default" weight="semibold">
            Terms &amp; Conditions
          </Typography>
          <Typography variant="body-lg" tone="muted" className="leading-relaxed">
            All project layouts, architectural imagery, walkthrough animations, and
            plot descriptions published on {siteConfig.url} are provided for general
            informational reference. Until formal registration and allotment
            agreements are executed at the relevant Sub-Registrar office, website
            material does not constitute a binding contractual offer.
          </Typography>
          <Typography variant="body" tone="muted" className="leading-relaxed">
            Prospective buyers are advised to inspect verified Collector NA Orders,
            Town Planning (TP) sanction maps, and title search certificates directly
            with authorized {siteConfig.legalName} representatives prior to concluding
            any property transaction.
          </Typography>
        </div>
      </Container>
    </Section>
  );
}
