import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSection } from "@/components/shared/page-section";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <PageSection className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ready to Build Something Amazing?
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80">
          Let's turn your idea into a reality. Schedule a free consultation with our experts today.
        </p>
        <Button size="lg" variant="secondary" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90" asChild>
          <Link href="/contact">
            Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </PageSection>
  );
}
