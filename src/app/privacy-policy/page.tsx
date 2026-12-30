import React from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Typography } from '@/components/ui/Typography';
import { siteConfig } from '@/config/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy governing information shared with Nestoria Group.',
};

export default function PrivacyPolicyPage() {
  return (
    <Section background="default" spacing="xl">
      <Container size="narrow">
        <div className="space-y-6 pt-12">
          <Typography variant="h1" tone="default" weight="semibold">
            Privacy Policy
          </Typography>
          <Typography variant="body-lg" tone="muted" className="leading-relaxed">
            {siteConfig.legalName} (“{siteConfig.name}”) respects the privacy of
            prospective buyers and visitors. Information voluntarily shared through our
            inquiry or site-visit scheduling forms—including name, phone number, and
            email address—is used solely to coordinate property consultations and share
            sanctioned documentation requested by you.
          </Typography>
          <Typography variant="body" tone="muted" className="leading-relaxed">
            We do not sell or rent visitor contact information to unaffiliated third-party
            brokers. To update or request deletion of your contact inquiry record, write
            to {siteConfig.contact.email} or reach our Corporate Head Office at{' '}
            {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}.
          </Typography>
        </div>
      </Container>
    </Section>
  );
}
