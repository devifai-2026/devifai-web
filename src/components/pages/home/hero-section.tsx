import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSection } from "@/components/shared/page-section";
import { ArrowRight, CheckCircle } from "lucide-react";

export function HeroSection() {
  return (
    <PageSection className="relative overflow-hidden">
       <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-20 dark:opacity-30"
      >
        <div className="h-64 bg-gradient-to-br from-primary to-secondary blur-[106px] dark:from-blue-700"></div>
        <div className="h-48 bg-gradient-to-r from-secondary to-accent blur-[106px] dark:to-cyan-600"></div>
      </div>
      <div className="relative mx-auto max-w-5xl text-center py-24 md:py-32">
        <h1 className="font-headline text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Empowering Businesses with{" "}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Next-Gen Software
          </span>{" "}
          Solutions
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
          From mobile apps to AI-driven platforms, DevifAI builds powerful, scalable, and user-focused digital products.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/contact">
              Get a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/projects">Explore Our Projects</Link>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>ISO Certified Company</span>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>CIN: U62099WB2025PTC275638</span>
            </div>
             <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Trusted by Businesses Across India</span>
            </div>
        </div>
      </div>
    </PageSection>
  );
}
