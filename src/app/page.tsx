import { HeroSection } from "@/components/pages/home/hero-section";
import { ServicesPreview } from "@/components/pages/home/services-preview";
import { WhyChooseUs } from "@/components/pages/home/why-choose-us";
import { WorkShowcase } from "@/components/pages/home/work-showcase";
import { TestimonialsSection } from "@/components/pages/home/testimonials-section";
import { CtaSection } from "@/components/pages/home/cta-section";
import { AboutPreview } from "@/components/pages/home/about-preview";
import { StatsSection } from "@/components/pages/home/stats-section";
import { TechShowcase } from "@/components/pages/home/tech-showcase";
import { BlogPreview } from "@/components/pages/home/blog-preview";


export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <WorkShowcase />
      <TechShowcase />
      <WhyChooseUs />
      <StatsSection />
      <TestimonialsSection />
      <BlogPreview />
      <CtaSection />
    </>
  );
}
