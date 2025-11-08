import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/pages/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the DevifAI team. Whether you have a question, a project idea, or want to book a call, we're here to help.",
};

export default function ContactPage() {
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
                <h3 className="font-headline text-2xl font-bold">Our Contact Details</h3>
                <p className="text-muted-foreground">Prefer to talk to a human? No problem. Here's how you can reach us.</p>
                 <div className="space-y-4 rounded-lg border bg-card p-6">
                    <a href="mailto:2022devify@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                        <Mail className="h-5 w-5 text-primary" />
                        <div>
                            <p className="font-semibold text-foreground">Email</p>
                            <p>2022devify@gmail.com</p>
                        </div>
                    </a>
                    <div className="border-t border-border"></div>
                     <a href="tel:+918777468277" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                        <Phone className="h-5 w-5 text-primary" />
                        <div>
                            <p className="font-semibold text-foreground">Phone</p>
                            <p>+91 87774 68277</p>
                        </div>
                    </a>
                </div>
                 <div className="mt-8 space-y-4 rounded-lg border bg-card p-6">
                    <h4 className="font-headline text-lg font-semibold">Company Information</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                        <p><span className="font-semibold text-foreground">Name:</span> DEVIFAI SOFTWARE DEVELOPMENT PVT LTD</p>
                        <p><span className="font-semibold text-foreground">CIN:</span> U62099WB2025PTC275638</p>
                    </div>
                </div>
                 <div className="mt-8 space-y-4 rounded-lg border bg-card p-6">
                    <h4 className="font-headline text-lg font-semibold">Why Choose Us?</h4>
                    <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2">✔️ 100% Confidential Discussion</li>
                        <li className="flex items-center gap-2">✔️ Get a Quote Within 24 Hours</li>
                        <li className="flex items-center gap-2">✔️ No Hidden Charges</li>
                    </ul>
                </div>
            </div>
        </div>
      </PageSection>
    </>
  );
}
