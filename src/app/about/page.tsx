import Image from "next/image";
import type { Metadata } from "next";
import { PageSection, PageSectionHeader, PageSectionSubtitle, PageSectionTitle, PageSectionDescription } from "@/components/shared/page-section";
import { TEAM_MEMBERS, TIMELINE, VALUES } from "@/lib/data.tsx";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import AnimatedCounter from "@/components/shared/animated-counter";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about DevifAI's mission, vision, team, and our journey to becoming a leader in intelligent software solutions.",
};

export default function AboutPage() {
  return (
    <>
      <IntroSection />
      <TimelineSection />
      <TeamSection />
      <ValuesSection />
    </>
  );
}

function IntroSection() {
  const image = PlaceHolderImages.find(p => p.id === "about-intro");
  const stats = [
    { value: 50, label: "Projects Completed" },
    { value: 30, label: "Happy Clients" },
    { value: 15, label: "Team Members" },
    { value: 5, label: "Years of Experience" },
  ];

  return (
    <PageSection>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <PageSectionSubtitle>About DevifAI</PageSectionSubtitle>
          <PageSectionTitle>We are a team of passionate developers, designers, and innovators.</PageSectionTitle>
          <div className="space-y-4 text-muted-foreground">
            <p>
              At DevifAI, we are driven by a single mission: to empower businesses with transformative technology. We believe that well-crafted software is a powerful tool for growth, efficiency, and innovation.
            </p>
            <p>
              Our journey began with a shared vision to bridge the gap between complex business challenges and elegant software solutions. Today, we are a diverse team of experts dedicated to pushing the boundaries of what's possible and delivering exceptional value to our clients worldwide.
            </p>
          </div>
        </div>
        <div className="relative h-80 lg:h-full">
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
      <div className="mt-16 grid grid-cols-2 gap-8 rounded-xl bg-secondary p-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-headline text-4xl font-bold text-primary md:text-5xl">
              <AnimatedCounter to={stat.value} />+
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </PageSection>
  );
}

function TimelineSection() {
  return (
    <PageSection className="bg-secondary">
      <PageSectionHeader>
        <PageSectionSubtitle>Our Journey</PageSectionSubtitle>
        <PageSectionTitle>A Story of Growth and Innovation</PageSectionTitle>
      </PageSectionHeader>
      <div className="relative">
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
        {TIMELINE.map((event, index) => (
          <div key={event.year} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
              <div className="rounded-lg bg-card p-6 shadow-md">
                <p className="font-headline text-xl font-bold text-primary">{event.milestone}</p>
                <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <p className="text-xs font-bold">{event.year}</p>
            </div>
          </div>
        )).reduce((acc, curr, index) => {
            if (index === 0) return [curr];
            return [...acc, <div key={`spacer-${index}`} className="h-16"></div>, curr];
        }, [] as React.ReactNode[])}
      </div>
    </PageSection>
  );
}

function TeamSection() {
    return (
        <PageSection>
            <PageSectionHeader>
                <PageSectionSubtitle>Our Team</PageSectionSubtitle>
                <PageSectionTitle>The Minds Behind the Magic</PageSectionTitle>
            </PageSectionHeader>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {TEAM_MEMBERS.map(member => {
                    const image = PlaceHolderImages.find(p => p.id === member.image);
                    return (
                        <Card key={member.name} className="overflow-hidden text-center transition-shadow hover:shadow-lg">
                            <div className="relative h-64 bg-secondary">
                                {image && (
                                    <Image 
                                      src={image.imageUrl}
                                      alt={member.name}
                                      fill
                                      className="object-cover"
                                      data-ai-hint={image.imageHint}
                                    />
                                )}
                            </div>
                            <CardContent className="p-4">
                                <p className="font-headline text-lg font-semibold">{member.name}</p>
                                <p className="text-sm text-primary">{member.role}</p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </PageSection>
    );
}

function ValuesSection() {
    return (
        <PageSection className="bg-secondary">
            <PageSectionHeader>
                <PageSectionSubtitle>Our Core Values</PageSectionSubtitle>
                <PageSectionTitle>The Principles That Guide Us</PageSectionTitle>
            </PageSectionHeader>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {VALUES.map(value => (
                    <Card key={value.title} className="text-center">
                        <CardHeader>
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <value.icon className="h-8 w-8" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="font-headline text-xl">{value.title}</CardTitle>
                            <p className="mt-2 text-muted-foreground">{value.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </PageSection>
    )
}
