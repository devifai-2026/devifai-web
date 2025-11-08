import Image from "next/image";
import type { Metadata } from "next";
import { PROJECTS, TESTIMONIALS } from "@/lib/data.tsx";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Quote } from "lucide-react";
import { TestimonialsSection } from "@/components/pages/home/testimonials-section";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse our portfolio of innovative software solutions and successful projects. See how we've helped businesses transform through technology.",
};

export default function ProjectsPage() {
    return (
        <>
            <PageSection>
                <PageSectionHeader>
                    <PageSectionSubtitle>Our Portfolio</PageSectionSubtitle>
                    <PageSectionTitle>A Showcase of Our Finest Work</PageSectionTitle>
                    <PageSectionDescription>
                        We are proud of the solutions we’ve delivered. Explore our case studies to see the impact we've made for our clients.
                    </PageSectionDescription>
                </PageSectionHeader>

                <div className="space-y-24">
                    {PROJECTS.map((project, index) => {
                        const image = PlaceHolderImages.find(p => p.id === project.image);
                        return (
                            <Card key={project.id} id={project.id} className="overflow-hidden">
                                <div className="grid grid-cols-1 md:grid-cols-2">
                                    <div className={`p-8 md:p-10 flex flex-col justify-center ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                                        <p className="mb-2 text-sm font-semibold text-primary">{project.category}</p>
                                        <h3 className="font-headline text-3xl font-bold">{project.title}</h3>
                                        <p className="mt-4 text-muted-foreground">{project.details.problem}</p>
                                        <p className="mt-4 text-muted-foreground"><strong className="text-foreground">Solution:</strong> {project.details.solution}</p>
                                        <div className="mt-6">
                                            <h4 className="font-semibold text-foreground">Key Results:</h4>
                                            <ul className="mt-2 space-y-2">
                                                {project.details.results.map((result, i) => (
                                                    <li key={i} className="flex items-start gap-3">
                                                        <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-green-500" />
                                                        <span className="text-muted-foreground">{result}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {project.technologies.map(tech => (
                                                <Badge key={tech} variant="secondary">{tech}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="relative min-h-[300px] md:min-h-full bg-secondary">
                                        {image && (
                                            <Image 
                                                src={image.imageUrl}
                                                alt={project.title}
                                                fill
                                                className="object-cover"
                                                data-ai-hint={image.imageHint}
                                            />
                                        )}
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </PageSection>
            <TestimonialsSection />
        </>
    );
}
