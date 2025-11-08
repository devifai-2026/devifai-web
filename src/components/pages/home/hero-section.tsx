import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSection } from "@/components/shared/page-section";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <PageSection className="relative overflow-hidden bg-secondary">
       <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-30 dark:opacity-20"
      >
        <div className="h-56 bg-gradient-to-br from-primary to-purple-400 blur-[106px] dark:from-purple-700"></div>
        <div className="h-32 bg-gradient-to-r from-accent to-cyan-400 blur-[106px] dark:to-cyan-600"></div>
      </div>
      <div className="relative mx-auto max-w-4xl text-center py-24 md:py-32">
        <h1 className="font-headline text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Empowering Businesses with{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Intelligent Software
          </span>{" "}
          Solutions
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
          From mobile apps to full-scale web platforms — we build technology
          that transforms.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/contact">
              Get a Free Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/projects">Explore Our Work</Link>
          </Button>
        </div>
      </div>
    </PageSection>
  );
}
