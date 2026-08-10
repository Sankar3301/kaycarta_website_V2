import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { Footer } from "@/components/site/Footer";
import { ContactCards } from "@/components/site/ContactCard";
import { ContactForm } from "@/components/site/ContactForm";
import { OfficeMap } from "@/components/site/OfficeMap";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Kaycarta Accountants | Thomastown, Victoria" },
      {
        name: "description",
        content:
          "Contact Kaycarta Accountants: Level 1, 179 B High Street Thomastown VIC 3074, phone 03 9464 1144, email prathyusha@kaycarta.com.au.",
      },
      { property: "og:title", content: "Contact Kaycarta Accountants | Thomastown, Victoria" },
      {
        property: "og:description",
        content: "Book a consultation with a Registered Tax Agent in Thomastown, Melbourne.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mirror-site-builder-96.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mirror-site-builder-96.lovable.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHero
        eyebrow="Get in touch"
        title="Speak With Kaycarta Accountants"
        intro="Send an enquiry or call the office. We will respond during business hours and arrange a time that suits you."
      />

      <section className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
        <ContactCards />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <OfficeMap />
        </div>
      </section>

      <Footer />
    </div>
  );
}
