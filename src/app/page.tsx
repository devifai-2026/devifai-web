import { HeroSection } from "@/components/pages/home/hero-section";
import { ServicesPreview } from "@/components/pages/home/services-preview";
import { WhyChooseUs } from "@/components/pages/home/why-choose-us";
import { WorkShowcase } from "@/components/pages/home/work-showcase";
import { TestimonialsSection } from "@/components/pages/home/testimonials-section";
import { CtaSection } from "@/components/pages/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <WorkShowcase />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
