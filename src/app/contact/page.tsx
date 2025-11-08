import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import ContactForm from "@/components/pages/contact/contact-form";
import { CheckCircle, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the DevifAI team. Whether you have a question, a project idea, or want to book a call, we're here to help.",
};

export default function ContactPage() {
  const contactDetails = [
    { icon: Mail, text: "2022devify@gmail.com", href: "mailto:2022devify@gmail.com" },
    { icon: Phone, text: "+91 87774 68277", href: "tel:+918777468277" },
    { icon: MapPin, text: "Innovation Hub, Tech City", href: "#" },
  ];

  return (
    <>
      <PageSection>
        <PageSectionHeader>
          <PageSectionSubtitle>🚀 Start Your Project with DevifAI</PageSectionSubtitle>
          <PageSectionTitle>Let’s Bring Your Vision to Life</PageSectionTitle>
          <PageSectionDescription>
            Tell us about your project idea and our experts will get back to you with a detailed proposal within 24 hours.
          </PageSectionDescription>
        </PageSectionHeader>
        
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <ContactForm />
            </div>
            <div className="space-y-6">
                <h3 className="font-headline text-2xl font-bold">What to expect</h3>
                <p className="text-muted-foreground">From startups to enterprises, we help brands turn ideas into high-performance digital products.</p>
                <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                        <span><span className="font-semibold text-foreground">100% Confidential Discussion:</span> Your ideas are safe with us. We respect your privacy and intellectual property.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                        <span><span className="font-semibold text-foreground">Get a Quote Within 24 Hours:</span> Our team will analyze your requirements and provide a detailed proposal quickly.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                         <span><span className="font-semibold text-foreground">No Hidden Charges:</span> We believe in complete transparency. Our quotes are straightforward with no surprise fees.</span>
                    </li>
                </ul>
                 <div className="mt-8 space-y-4 rounded-lg border bg-card p-6">
                    <h4 className="font-headline text-lg font-semibold">Prefer a direct chat?</h4>
                    <div className="space-y-2">
                        <a href="mailto:2022devify@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <Mail className="h-4 w-4" />
                            2022devify@gmail.com
                        </a>
                         <a href="tel:+918777468277" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <Phone className="h-4 w-4" />
                           +91 87774 68277
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </PageSection>
    </>
  );
}
