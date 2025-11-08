import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSection, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutPreview() {
    const image = PlaceHolderImages.find(p => p.id === "about-intro");

  return (
    <PageSection>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
         <div className="relative h-96 lg:h-full">
            {image && (
                <Image
                src={image.imageUrl}
                alt="About DevifAI"
                fill
                className="rounded-xl object-cover shadow-lg"
                data-ai-hint={image.imageHint}
                />
            )}
        </div>
        <div className="space-y-6">
          <PageSectionSubtitle>Who We Are</PageSectionSubtitle>
          <PageSectionTitle>Registered Software Company Delivering Global Solutions</PageSectionTitle>
          <p className="text-muted-foreground">
            DevifAI Software Development Pvt. Ltd. is a registered software company based in India, delivering high-end digital solutions across the globe. We specialize in building web apps, mobile apps, AI-powered platforms, and enterprise software tailored to business needs.
          </p>
          <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">✔️ 50+ Successful Projects</li>
              <li className="flex items-center gap-2">✔️ 20+ Experienced Developers</li>
              <li className="flex items-center gap-2">✔️ Registered under MCA, Govt. of India</li>
          </ul>
          <Button asChild>
            <Link href="/about">Learn More About Us</Link>
          </Button>
        </div>
      </div>
    </PageSection>
  );
}
