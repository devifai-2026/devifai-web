import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Logo } from "../shared/logo";

export function Footer() {
  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/devifai22/posts/?feedView=all", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/devifai-2026", label: "GitHub" },
  ];

  return (
    <footer className="bg-card/50 text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Building Intelligent Digital Experiences for the Modern World.
            </p>
             <p className="text-xs text-muted-foreground">
              CIN: U62099WB2025PTC275638
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-3">
            <div>
              <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
                Contact
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="mailto:2022devify@gmail.com" className="hover:text-primary">
                    2022devify@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+918777468277" className="hover:text-primary">
                    +91 87774 68277
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-sm font-semibold uppercase tracking-wider">
                Follow Us
              </h3>
              <div className="mt-4 flex space-x-4">
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    asChild
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:bg-muted"
                  >
                    <a href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DEVIFAI SOFTWARE DEVELOPMENT PVT LTD. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
