// app/couriers/fedex/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TrackingFormClient from "@/components/TrackingFormClient";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "FedEx Courier Tracking",
  description: "Reliable courier with global express services.",
};

export const revalidate = 60; // ISR: re-generate every 60s
export const dynamic = "force-dynamic"; // Force SSR

interface Courier {
  slug: string;
  name: string;
  description: string;
  logo_url: string;
  website: string;
  phone: string;
  email: string;
  address: string;
}

export default async function FedExPage() {
  const courier: Courier = {
    slug: "fedex",
    name: "FedEx",
    description:
      "FedEx provides reliable courier and global express services, ensuring fast delivery and excellent customer support worldwide.",
    logo_url: "/logos/fedex.png",
    website: "https://www.fedex.com",
    phone: "+1-800-463-3339",
    email: "support@fedex.com",
    address: "942 South Shady Grove Road, Memphis, TN, USA",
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
      <section className="max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold">{courier.name} Tracking</h1>
        {courier.logo_url && (
          <Image
            src={courier.logo_url}
            alt={`${courier.name} logo`}
            width={160}
            height={60}
            className="object-contain mb-4"
            priority
          />
        )}
        <p className="text-gray-700">{courier.description}</p>

        <TrackingFormClient courierSlug={courier.slug} />

        <p className="text-sm font-semibold">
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
      </section>

      {/* Contact Information */}
      <section className="overflow-x-auto">
        <div className="bg-white border rounded shadow">
          <h2 className="text-xl font-bold px-4 pt-4">Contact Information</h2>
          <table className="w-full border-collapse mt-2 text-sm">
            <tbody>
              <tr>
                <th className="px-4 py-2 text-left font-medium border border-gray-300">
                  Customer Service
                </th>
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

      {/* Other Couriers */}
      {otherCouriers.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Other Couriers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {otherCouriers.map((c) => (
              <div
                key={c.slug}
                className="border rounded p-3 flex flex-col justify-between items-center hover:shadow hover:border-brand-accent transition"
              >
                <span className="text-sm font-medium text-center">{c.name}</span>
                <Link
                  href={`/couriers/${c.slug}`}
                  className="mt-2 text-[#FE7743] font-semibold hover:underline transition"
                >
                  Track Now
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
