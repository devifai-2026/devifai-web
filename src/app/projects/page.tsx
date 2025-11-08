import Image from "next/image";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data.tsx";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle } from "lucide-react";
import { TestimonialsSection } from "@/components/pages/home/testimonials-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
                        We are proud of the solutions we’ve delivered. Explore our case studies to see the impact we've made for our clients across various domains.
                    </PageSectionDescription>
                </PageSectionHeader>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {PROJECTS.map((project) => {
                        const image = PlaceHolderImages.find(p => p.id === project.image);
                        return (
                            <Card key={project.id} id={project.id} className="group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                                <div className="relative h-64 w-full">
                                    {image && (
                                        <Image
                                            src={image.imageUrl}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.imageHint}
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-6">
                                        <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                                        <h3 className="font-headline text-2xl font-bold text-white">{project.title}</h3>
                                        <p className="text-sm text-white/80">{project.tagline}</p>
                                    </div>
                                </div>
                                <CardContent className="p-6">
                                    <p className="text-muted-foreground">{project.description}</p>
                                    <div className="mt-6">
                                        <h4 className="font-semibold text-foreground">Key Features:</h4>
                                        <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {project.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <CheckCircle className="h-4 w-4 mt-1 flex-shrink-0 text-primary" />
                                                    <span className="text-sm text-muted-foreground">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-6">
                                        <h4 className="font-semibold text-foreground">Technologies Used:</h4>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {project.technologies.map(tech => (
                                                <Badge key={tech} variant="outline">{tech}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </PageSection>
            <TestimonialsSection />
        </>
    );
}