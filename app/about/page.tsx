// app/about/page.tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About TrackParcel",
  description:
    "Learn about TrackParcel, the reliable, fast, and secure parcel tracking platform.",
};

export default function AboutPage() {
  const howWeWork = [
    {
      title: "Manual Verification",
      desc: "We personally verify each courier tracking link to ensure accuracy and safety.",
      icon: "🔎",
    },
    {
      title: "Clean & Simple UI",
      desc: "No clutter. Just a clean interface that gets you where you need to go.",
      icon: "🧼",
    },
    {
      title: "Constantly Updated",
      desc: "Courier links change — and we stay on top of them to keep things working.",
      icon: "🔄",
    },
  ];

  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-12 mt-0 pt-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Heading & Description */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-brand-accent">TrackParcel</span>
            </h1>
            <p className="text-lg text-[#273F4F] leading-relaxed">
              Reliable, fast, and customer-centric logistics solutions. We deliver excellence,
              ensuring timely and secure parcel delivery, exceeding expectations with
              innovative services and a passion for customer satisfaction.
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <Image
              src="/logos/about-banner.png"
              alt="Illustration of TrackParcel parcel delivery"
              width={500}
              height={350}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-brand-dark mb-4">
            Our <span className="text-brand-accent">Mission</span>
          </h2>
          <p className="text-[#273F4F] text-md leading-relaxed">
            We built TrackParcel to eliminate the frustration of searching for official courier
            tracking links. No fake sites. No outdated URLs. Just quick access to the right place —
            so you can find your parcel instantly.
          </p>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">
            How We <span className="text-brand-accent">Work?</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {howWeWork.map((item, i) => (
            <article
              key={i}
              className="bg-white border border-[#A43820] rounded-lg p-6 shadow hover:shadow-md hover:border-[#46211A] transition text-left"
            >
              <div className="text-3xl mb-3 text-[#A43820]" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-brand-accent mb-2">{item.title}</h3>
              <p className="text-[#273F4F] text-sm leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-12 px-4 sm:px-6 lg:px-12 text-center">
        <h2 className="text-2xl font-bold text-brand-dark mb-4">
          Can’t find your <span className="text-brand-accent">courier?</span>
        </h2>
        <p className="text-[#273F4F] mb-6 leading-relaxed">
          Let us know and we’ll add it for you.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-brand-accent text-white px-6 py-3 rounded-full font-medium hover:bg-[#46211A] transition"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
