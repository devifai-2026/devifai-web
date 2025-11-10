import Image from "next/image";
import {
  PageSection,
  PageSectionDescription,
  PageSectionHeader,
  PageSectionTitle,
  PageSectionSubtitle,
} from "@/components/shared/page-section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  return (
    <PageSection className="bg-secondary/50">
      <PageSectionHeader>
        <PageSectionSubtitle>Client Testimonials</PageSectionSubtitle>
        <PageSectionTitle>What Our Clients Say</PageSectionTitle>
        <PageSectionDescription>
          We've helped businesses of all sizes achieve their goals. Here's what
          they have to say about our work.
        </PageSectionDescription>
      </PageSectionHeader>
      
      {/* Add overflow-hidden container */}
      <div className="overflow-hidden">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {TESTIMONIALS.map((testimonial, index) => {
              const image = PlaceHolderImages.find(
                (p) => p.id === testimonial.image
              );
              return (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
                        <Quote className="h-8 w-8 text-primary/50 mb-4" />
                        <p className="flex-grow text-muted-foreground">
                          "{testimonial.quote}"
                        </p>
                        <div className="mt-6 flex items-center">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={testimonial.name}
                              width={48}
                              height={48}
                              className="rounded-full"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                          <div className="ml-4 text-left">
                            <p className="font-headline font-semibold">
                              {testimonial.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.title}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </PageSection>
  );
}