'use client';

import type { FC } from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🛡️',
    title: 'Verified & Secure',
    description: 'We redirect only to official courier websites — no middlemen, no scams.',
  },
  {
    icon: '⚡',
    title: 'One-Click Tracking',
    description: 'Just type the courier name and go. Simple and lightning fast.',
  },
  {
    icon: '🌐',
    title: '100+ Couriers',
    description: 'We list the top domestic and international courier companies.',
  },
  {
    icon: '🧭',
    title: 'Always Up-to-Date',
    description: 'We frequently verify and update courier links for accuracy.',
  },
];

const WhyTrackParcel: FC = () => {
  return (
    <section
      className="w-full py-16 px-4 sm:px-6 lg:px-12"
      aria-labelledby="why-trackparcel-title"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2
          id="why-trackparcel-title"
          className="text-3xl md:text-4xl font-bold text-brand-dark"
        >
          Why Choose <span className="text-brand-accent">TrackParcel?</span>
        </h2>
        <p className="text-brand-dark mt-2">
          We simplify parcel tracking while keeping it secure and fast.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <article
            key={index}
            className="bg-white border border-brand-accent rounded-lg p-6 shadow hover:shadow-md hover:border-[#46211A] transition"
            aria-labelledby={`feature-title-${index}`}
          >
            <div className="text-4xl mb-4 text-[#A43820]" aria-hidden="true">
              {item.icon}
            </div>
            <h3
              id={`feature-title-${index}`}
              className="text-lg font-semibold text-brand-accent mb-2"
            >
              {item.title}
            </h3>
            <p className="text-[#273F4F] text-sm leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhyTrackParcel;
