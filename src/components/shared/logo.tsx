import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import logo from "../../assets/Header/logo.png"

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
      <div className="rounded-md  p-1.5 text-primary-foreground">
        <Image 
          src={logo} 
          alt="DevifAI Logo" 
        
          className="h-24 w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 object-cover "
        />
      </div>
      
    </Link>
  );
}