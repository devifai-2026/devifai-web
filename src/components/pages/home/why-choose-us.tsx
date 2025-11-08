import { WHY_CHOOSE_US_PILLARS } from "@/lib/data";
import { PageSection, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

export function WhyChooseUs() {
  const image = PlaceHolderImages.find(p => p.id === "about-intro");

  return (
    <PageSection className="bg-card/50">
      <PageSectionHeader>
          <PageSectionSubtitle>Why Choose Us</PageSectionSubtitle>
          <PageSectionTitle>Expertise That Drives Results</PageSectionTitle>
      </PageSectionHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US_PILLARS.map((pillar) => (
              <Card key={pillar.title} className="p-6 flex items-start gap-4 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-semibold">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{pillar.description}</p>
                </div>
              </Card>
            ))}
          </div>
    </PageSection>
  );
}
