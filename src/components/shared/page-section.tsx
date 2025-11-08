import { cn } from "@/lib/utils";
import type React from "react";

export function PageSection({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("py-16 md:py-24", className)} {...props}>
      <div className="container">{children}</div>
    </section>
  );
}

export function PageSectionHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto mb-12 max-w-3xl text-center",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PageSectionSubtitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return <p className={cn("text-md font-semibold uppercase tracking-wider text-primary", "font-headline", className)} {...props} />;
}

export function PageSectionTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h2 className={cn("mt-2 font-headline text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl", className)} {...props} />;
}

export function PageSectionDescription({
    className,
    ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return <p className={cn("mx-auto mt-4 max-w-2xl text-lg text-muted-foreground", className)} {...props} />;
}
