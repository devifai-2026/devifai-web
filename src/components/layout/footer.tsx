import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { NAV_LINKS } from "@/lib/data.tsx";
import { Button } from "@/components/ui/button";
import { Logo } from "../shared/logo";

export function Footer() {
  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Innovating Tomorrow’s Technology, Today.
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
                  <a href="mailto:devifai@gmail.com" className="hover:text-primary">
                    devifai@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+911234567890" className="hover:text-primary">
                    +91 12345 67890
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
          <p>&copy; {new Date().getFullYear()} DevifAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
