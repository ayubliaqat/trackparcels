// app/contact/page.tsx
import type { Metadata } from "next";
import ContactForm from "@/components/ContactFormClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us - Add Your Courier",
  description:
    "Let us know which courier you're looking for. We'll do our best to add it to our tracking system.",
};

// Enable ISR + SSR
export const revalidate = 60; // Re-generate page every 60s
export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <main className="w-full bg-white py-20 px-4 sm:px-6 lg:px-12 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Heading & Description */}
        <section className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-brand-accent">
            Is Your Courier Company Missing?
          </h1>
          <p className="text-brand-dark text-md leading-relaxed mb-6">
            Let us know which courier you&apos;re looking for and we’ll do our best
            to add it. Your feedback helps us improve and expand our tracking coverage.
          </p>
          <p className="text-brand-dark text-sm">
            Alternatively, check our{" "}
            <Link href="/" className="text-brand-accent underline hover:text-[#46211A] transition">
              home page
            </Link>{" "}
            for existing courier options.
          </p>
        </section>

        {/* Right: Contact Form */}
        <section>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
