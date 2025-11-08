import { WHY_CHOOSE_US_PILLARS } from "@/lib/data.tsx";
import { PageSection, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function WhyChooseUs() {
  const image = PlaceHolderImages.find(p => p.id === "about-intro");

  return (
    <PageSection className="bg-secondary">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <PageSectionSubtitle>Why Choose Us</PageSectionSubtitle>
          <PageSectionTitle>Expertise That Drives Results</PageSectionTitle>
          <p className="text-muted-foreground">
            At DevifAI, we combine technical excellence with a deep understanding of business needs to deliver solutions that not only work flawlessly but also drive tangible results and growth for our clients.
          </p>
          <div className="space-y-6 pt-4">
            {WHY_CHOOSE_US_PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-semibold">
                    {pillar.title}
                  </h4>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-96 lg:h-full">
        {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="rounded-xl object-cover shadow-lg"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      </div>
    </PageSection>
  );
}
