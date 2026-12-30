import { AboutSection } from '@/components/sections/AboutSection';
import { DholeraAdvantageSection } from '@/components/sections/DholeraAdvantageSection';
import { EventsGallerySection } from '@/components/sections/EventsGallerySection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { InvestmentCTA } from '@/components/sections/InvestmentCTA';
import { NewsInsightsSection } from '@/components/sections/NewsInsightsSection';
import { ProjectPortfolioSection } from '@/components/sections/ProjectPortfolioSection';
import { ProjectVideoShowcase } from '@/components/sections/ProjectVideoShowcase';
import { PropertyOfferingsSection } from '@/components/sections/PropertyOfferingsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { WhyNestoriaSection } from '@/components/sections/WhyNestoriaSection';

/**
 * Nestoria Group Homepage.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyNestoriaSection />
      <PropertyOfferingsSection />
      <DholeraAdvantageSection />
      <FeaturedProjectsSection />
      <ProjectVideoShowcase />
      <ProjectPortfolioSection />
      <NewsInsightsSection />
      <EventsGallerySection />
      <TestimonialsSection />
      <InvestmentCTA />
    </>
  );
}
