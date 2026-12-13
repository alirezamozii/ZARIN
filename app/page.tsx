import dynamic from 'next/dynamic';
import { HeroSection } from '@/components/home/HeroSection';
import { ControlStatementSection } from '@/components/home/ControlStatementSection';
import { FAQ_ITEMS } from '@/lib/site-data';

const PlatformHardwareSection = dynamic(() =>
  import('@/components/home/PlatformHardwareSection').then((m) => m.PlatformHardwareSection)
);
const InventorySecuritySection = dynamic(() =>
  import('@/components/home/InventorySecuritySection').then((m) => m.InventorySecuritySection)
);
const ComparisonSection = dynamic(() =>
  import('@/components/home/ComparisonSection').then((m) => m.ComparisonSection)
);
const WorkflowTimelineSection = dynamic(() =>
  import('@/components/home/WorkflowTimelineSection').then((m) => m.WorkflowTimelineSection)
);
const StaffPricingDemoSection = dynamic(() =>
  import('@/components/home/StaffPricingDemoSection').then((m) => m.StaffPricingDemoSection)
);
const TestimonialsSection = dynamic(() =>
  import('@/components/home/TestimonialsSection').then((m) => m.TestimonialsSection)
);
const FaqSection = dynamic(() =>
  import('@/components/home/FaqSection').then((m) => m.FaqSection)
);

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
