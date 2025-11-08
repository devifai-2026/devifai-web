import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { TECHNOLOGIES } from "@/lib/data.tsx";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Technologies",
  description: "Our tech stack. We use modern and robust technologies like React, Next.js, Node.js, Flutter, and more to build high-quality software.",
};

export default function TechnologiesPage() {
    return (
        <PageSection>
            <PageSectionHeader>
                <PageSectionSubtitle>Our Tech Stack</PageSectionSubtitle>
                <PageSectionTitle>The Tools We Use to Build</PageSectionTitle>
                <PageSectionDescription>
                    We leverage a modern, robust, and scalable technology stack to build high-quality digital products that stand the test of time.
                </PageSectionDescription>
            </PageSectionHeader>

            <div className="space-y-12">
                {TECHNOLOGIES.map(techCategory => (
                    <div key={techCategory.category}>
                        <h3 className="mb-6 text-center font-headline text-2xl font-bold">{techCategory.category}</h3>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {techCategory.items.map(tech => (
                                <Card key={tech.name} className="group flex flex-col items-center justify-center p-6 text-center transition-all hover:bg-secondary hover:shadow-lg">
                                    <div className="flex h-20 w-20 items-center justify-center transition-transform group-hover:scale-110">
                                        {tech.icon}
                                    </div>
                                    <p className="mt-4 font-semibold text-muted-foreground group-hover:text-foreground">{tech.name}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </PageSection>
    );
}
