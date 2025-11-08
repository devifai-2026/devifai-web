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
import { SERVICES } from "@/lib/data.tsx";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function ServicesPreview() {
  const displayedServices = SERVICES.slice(0, 4);

  return (
    <PageSection>
      <PageSectionHeader>
        <PageSectionSubtitle>Our Services</PageSectionSubtitle>
        <PageSectionTitle>What We Do Best</PageSectionTitle>
        <PageSectionDescription>
          We offer a wide range of services to help you build and grow your
          digital products.
        </PageSectionDescription>
      </PageSectionHeader>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {displayedServices.map((service) => (
          <Card
            key={service.title}
            className="group flex flex-col justify-between transition-all hover:border-primary hover:shadow-lg"
          >
            <CardHeader>
              <div className="mb-4 flex justify-center">
                <div className="rounded-lg bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-8 w-8" />
                </div>
              </div>
              <CardTitle className="text-center font-headline text-xl">
                {service.title}
              </CardTitle>
              <CardDescription className="text-center">
                {service.description}
              </CardDescription>
            </CardHeader>
            <div className="p-6 pt-0">
               <Link
                href={service.link || "/services"}
                className={cn(buttonVariants({ variant: 'link' }), "w-full group-hover:text-primary")}
              >
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </PageSection>
  );
}
