// app/couriers/dhl/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TrackingFormClient from "@/components/TrackingFormClient";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Ennore Courier Tracking",
  description: "Ennore Cargo Container Terminal Tracking is a Fast worldwide courier and logistics service.",
};

export const revalidate = 60; // ISR for static parts
export const dynamic = "force-dynamic"; // SSR because form is dynamic

interface Courier {
  slug: string;
  name: string;
  logo_url: string;
  website: string;
  phone: string;
  email: string;
  address: string;
  description: string;
}

export default async function EnnorePage() {
  const courier: Courier = {
    slug: "ennore-tracking",
    name: "Ennore Cargo Container Terminal",
    logo_url: "/logos/ennore-courier-tracking.png",
    website: "https://ecct.co.in/",
    phone: "+91-9884555004, +91-8300099946, +91-8300099947",
    email: "info@ecct.co.in",
    address: "No 144, Near Ashok Leyland Technical Centre Kondakarai Village S R Palayam Post, Minjur, Chennai – 601203",
    description:
      "Ennore Cargo Container Terminal Pvt Ltd is dedicated to providing top-tier terminal facilities that ensure a safe and hassle-free experience for its clients. With state-of-the-art infrastructure and a committed team, the terminal focuses on efficient operations while striving to minimize its environmental impact. <br> Ennore Cargo Container Terminal Pvt Ltd is dedicated to providing top-tier terminal facilities that ensure a safe and hassle-free experience for its clients. With state-of-the-art infrastructure and a committed team, the terminal focuses on efficient operations while striving to minimize its environmental impact.  ",
  };

  // Dynamically read all courier pages
  const couriersDir = path.join(process.cwd(), "app", "couriers");
  let courierPages: { name: string; slug: string }[] = [];

  try {
    const folders = fs
      .readdirSync(couriersDir, { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    courierPages = folders.map((slug) => ({
      slug,
      name: slug.replace("-tracking", "").toUpperCase(),
    }));
  } catch (err) {
    console.error("Error reading courier folders:", err);
  }

  const otherCouriers = courierPages.filter((c) => c.slug !== courier.slug);

  return (
    <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Hero / Tracking Section */}
      <section className="max-w-xl mx-auto space-y-6 text-center" aria-labelledby="tracking-section-heading">
        <h1 id="tracking-section-heading" className="text-3xl md:text-4xl font-bold">
          {courier.name} Tracking
        </h1>

        {courier.logo_url && (
          <Image
            src={courier.logo_url}
            alt={`${courier.name} logo`}
            width={160}
            height={60}
            className="object-contain mb-4 mx-auto"
            priority
          />
        )}

        {/* Form */}
        <div className="mt-8 text-left">
          <TrackingFormClient courierSlug="ennore-cargo" courierName="Ennore Cargo" />
        </div>

        {/* Official Website */}
        <p className="text-sm font-semibold mt-4">
          Official Website:{" "}
          <a
            href={courier.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-accent underline hover:text-brand-dark transition"
          >
            {courier.website}
          </a>
        </p>

        {/* Check also link */}
        <p className="text-sm font-semibold mt-1">
          Check also:{" "}
          <Link
            href="/couriers/fastway-express-tracking"
            className="text-brand-accent underline hover:text-brand-dark transition"
          >
            Fastway Worldwide Express Tracking
          </Link>
        </p>
      </section>

      {/* Contact Information */}
      <section className="overflow-x-auto" aria-labelledby="contact-info-heading">
        <div className="bg-white border rounded shadow">
          <h2 id="contact-info-heading" className="text-xl font-bold px-4 pt-4">
            Contact Information
          </h2>
          <table className="w-full border-collapse mt-2 text-sm" aria-label="Courier contact details">
            <tbody>
              <tr>
                <th className="px-4 py-2 text-left font-medium border border-gray-300">Phone</th>
                <td className="px-4 py-2 border border-gray-300">{courier.phone}</td>
              </tr>
              <tr>
                <th className="px-4 py-2 text-left font-medium border border-gray-300">Email</th>
                <td className="px-4 py-2 border border-gray-300">{courier.email}</td>
              </tr>
              <tr>
                <th className="px-4 py-2 text-left font-medium border border-gray-300">Head Office</th>
                <td className="px-4 py-2 border border-gray-300">{courier.address}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* About Section */}
      <section className="overflow-x-auto" aria-labelledby="about-heading">
        <div className="bg-white mt-4 p-4">
          <h2 id="about-heading" className="text-xl font-bold mb-6">About Ennore Cargo</h2>
          <p className="text-gray-700">{courier.description}</p>
        </div>
      </section>

       {/* Other Couriers */}
      {otherCouriers.length > 0 && (
        <section
          className="text-center"
          aria-labelledby="other-couriers-heading"
        >
          <h2 id="other-couriers-heading" className="text-2xl font-bold mb-6">
            Other Couriers
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 justify-items-center">
            {otherCouriers.map((c) => (
              <div
                key={c.slug}
                className="p-2 flex flex-col items-center hover:shadow transition h-20" // ✅ Reduced height
              >
                <span className="text-sm font-medium text-center">
                  {c.name}
                </span>
                <Link
                  href={`/couriers/${c.slug}`}
                  className="mt-1 text-[#FE7743] text-sm font-semibold hover:underline transition"
                >
                  Track Now ↓
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
