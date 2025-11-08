import Link from "next/link";
import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 text-lg font-bold tracking-tighter text-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        "font-headline",
        className
      )}
    >
      <div className="rounded-md bg-primary p-1.5 text-primary-foreground">
        <Rocket className="h-5 w-5" />
      </div>
      <span>DevifAI</span>
    </Link>
  );
}
