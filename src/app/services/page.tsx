import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { SERVICES } from "@/lib/data.tsx";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore the wide range of services offered by DevifAI, including web and mobile development, AI solutions, UI/UX design, and digital marketing.",
};

export default function ServicesPage() {
    return (
        <PageSection>
            <PageSectionHeader>
                <PageSectionSubtitle>Our Services</PageSectionSubtitle>
                <PageSectionTitle>Comprehensive Digital Solutions</PageSectionTitle>
                <PageSectionDescription>
                    From initial concept to final product, we provide a full spectrum of services to bring your digital vision to life.
                </PageSectionDescription>
            </PageSectionHeader>

            <div className="space-y-16">
                {SERVICES.map((service, index) => (
                    <Card key={service.title} id={service.link?.replace('/services#', '')} className="overflow-hidden lg:grid lg:grid-cols-2 lg:items-center">
                        <div className={`p-8 lg:p-12 ${index % 2 !== 0 ? 'lg:order-last' : ''}`}>
                            <div className="mb-4 flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                                    <service.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-headline text-2xl font-bold">{service.title}</h3>
                            </div>
                            <p className="text-muted-foreground">{service.longDescription}</p>
                            <Button asChild className="mt-6">
                                <Link href="/contact">
                                    Request This Service
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                        <div className="h-64 lg:h-full">
                            <div className="h-full w-full bg-secondary">
                                {/* Placeholder for an image or illustration */}
                                <div className="flex h-full w-full items-center justify-center">
                                    <service.icon className="h-24 w-24 text-muted" />
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </PageSection>
    );
}
