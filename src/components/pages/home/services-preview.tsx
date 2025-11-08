import Link from "next/link";
import {
  PageSection,
  PageSectionDescription,
  PageSectionHeader,
  PageSectionTitle,
  PageSectionSubtitle
} from "@/components/shared/page-section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SERVICES } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants, Button } from "@/components/ui/button";

export function ServicesPreview() {
  const displayedServices = SERVICES.slice(0, 6);

  return (
    <PageSection className="bg-card/50">
      <PageSectionHeader>
        <PageSectionSubtitle>Our Core Services</PageSectionSubtitle>
        <PageSectionTitle>What We Do Best</PageSectionTitle>
        <PageSectionDescription>
          We offer a wide range of services to help you build and grow your
          digital products.
        </PageSectionDescription>
      </PageSectionHeader>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedServices.map((service) => (
          <Card
            key={service.title}
            className="group flex flex-col justify-between transition-all hover:border-primary hover:shadow-lg"
          >
            <CardHeader>
              <div className="mb-4 flex justify-start">
                <div className="rounded-lg bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-8 w-8" />
                </div>
              </div>
              <CardTitle className="text-left font-headline text-xl">
                {service.title}
              </CardTitle>
              <CardDescription className="text-left">
                {service.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
       <div className="mt-12 text-center">
        <Button asChild size="lg">
          <Link href="/services">View All Services</Link>
        </Button>
      </div>
    </PageSection>
  );
}
