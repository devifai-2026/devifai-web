import type { Metadata } from "next";
import { PageSection, PageSectionDescription, PageSectionHeader, PageSectionSubtitle, PageSectionTitle } from "@/components/shared/page-section";
import ContactForm from "@/components/pages/contact/contact-form";
import AiContactHelper from "@/components/pages/contact/ai-contact-helper";
import { Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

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
          <PageSectionSubtitle>Contact Us</PageSectionSubtitle>
          <PageSectionTitle>Let's Build Together</PageSectionTitle>
          <PageSectionDescription>
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </PageSectionDescription>
        </PageSectionHeader>

        <div className="mx-auto mt-12 grid max-w-lg grid-cols-1 gap-8 text-center md:max-w-4xl md:grid-cols-3">
          {contactDetails.map((detail) => (
            <div key={detail.text} className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <detail.icon className="h-6 w-6" />
              </div>
              <a href={detail.href} className="mt-4 font-semibold text-foreground hover:text-primary transition-colors">
                {detail.text}
              </a>
            </div>
          ))}
        </div>
      </PageSection>
      
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 pb-24">
        <div className="space-y-4">
            <h3 className="font-headline text-2xl font-bold">Send a Message</h3>
            <p className="text-muted-foreground">Use the form below to send us a message directly. We'll get back to you as soon as possible.</p>
            <ContactForm />
        </div>
        <div className="space-y-4">
            <h3 className="font-headline text-2xl font-bold">AI-Driven Contact Helper</h3>
            <p className="text-muted-foreground">Not sure where to start? Describe your needs, and our AI assistant will guide you to the right place.</p>
            <AiContactHelper />
        </div>
      </div>
    </>
  );
}
