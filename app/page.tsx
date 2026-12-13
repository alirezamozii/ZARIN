import { HeroSection } from '@/components/home/HeroSection';
import { ControlStatementSection } from '@/components/home/ControlStatementSection';
import { PlatformHardwareSection } from '@/components/home/PlatformHardwareSection';
import { InventorySecuritySection } from '@/components/home/InventorySecuritySection';
import { ComparisonSection } from '@/components/home/ComparisonSection';
import { WorkflowTimelineSection } from '@/components/home/WorkflowTimelineSection';
import { StaffPricingDemoSection } from '@/components/home/StaffPricingDemoSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FAQ_ITEMS } from '@/lib/site-data';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.slice(0, 5).map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <ControlStatementSection />
      <PlatformHardwareSection />
      <InventorySecuritySection />
      <ComparisonSection />
      <WorkflowTimelineSection />
      <StaffPricingDemoSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
