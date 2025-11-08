import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { TECHNOLOGIES } from "@/lib/data";

export function TechShowcase() {
    const allTech = TECHNOLOGIES.flatMap(cat => cat.items);

    return (
        <PageSection>
            <PageSectionHeader>
                <PageSectionSubtitle>Technologies We Use</PageSectionSubtitle>
                <PageSectionTitle>Our Expertise</PageSectionTitle>
                 <PageSectionDescription>
                    We leverage a modern, robust, and scalable technology stack to build high-quality digital products.
                </PageSectionDescription>
            </PageSectionHeader>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                {allTech.map(tech => (
                    <div key={tech.name} className="group flex flex-col items-center justify-center text-center transition-all" title={tech.name}>
                        <div className="flex h-16 w-16 items-center justify-center transition-transform group-hover:scale-110">
                            {tech.icon}
                        </div>
                    </div>
                ))}
            </div>
        </PageSection>
    );
}
