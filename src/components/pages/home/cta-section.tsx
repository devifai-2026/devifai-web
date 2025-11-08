import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSection } from "@/components/shared/page-section";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <PageSection className="bg-secondary/50 text-secondary-foreground">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
          Let’s Build Something Extraordinary Together.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Whether it’s an app, website, or AI solution — we’ll make it happen.
        </p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <a href="mailto:2022devify@gmail.com" className="text-lg text-accent font-semibold">2022devify@gmail.com</a>
            <span className="text-muted-foreground">or</span>
             <a href="tel:+918777468277" className="text-lg text-accent font-semibold">+91 87774 68277</a>
        </div>
        <Button size="lg" className="mt-8" asChild>
          <Link href="/contact">
            Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </PageSection>
  );
}
