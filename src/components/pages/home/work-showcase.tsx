import Link from "next/link";
import Image from "next/image";
import {
  PageSection,
  PageSectionDescription,
  PageSectionHeader,
  PageSectionTitle,
  PageSectionSubtitle,
} from "@/components/shared/page-section";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { PROJECTS } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function WorkShowcase() {
  const featuredProjects = [
      PROJECTS.find(p => p.id === 'ride-booking-app'),
      PROJECTS.find(p => p.id === 'astrology-app'),
      PROJECTS.find(p => p.id === 'dating-app'),
  ].filter(Boolean) as typeof PROJECTS;

  return (
    <PageSection>
      <PageSectionHeader>
        <PageSectionSubtitle>Our Projects</PageSectionSubtitle>
        <PageSectionTitle>Showcase of Excellence</PageSectionTitle>
        <PageSectionDescription>
          We take pride in our work. Here are some of the projects we've
          passionately built for our clients.
        </PageSectionDescription>
      </PageSectionHeader>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => {
          const image = PlaceHolderImages.find((p) => p.id === project.image);
          return (
            <Card
              key={project.id}
              className="group flex transform flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="relative h-56 w-full">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end">
                   <Badge variant="secondary" className="mb-2 w-fit">{project.category}</Badge>
                   <h3 className="font-headline text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {project.tagline}
                  </p>
                </div>
                <div className="mt-auto">
                    <Link
                        href={`/projects#${project.id}`}
                        className="text-sm font-semibold text-primary transition-colors hover:text-accent"
                    >
                        View Details <ArrowRight className="inline-block h-4 w-4" />
                    </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="mt-12 text-center">
        <Button asChild size="lg" variant="outline">
          <Link href="/projects">Explore All Projects</Link>
        </Button>
      </div>
    </PageSection>
  );
}
