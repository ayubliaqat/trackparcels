'use client';

import type { FC } from 'react';

interface Step {
  id: number;
  title: string;
  desc: string;
  icon: string;
}

const steps: Step[] = [
  {
    id: 1,
    title: 'Search for Your Courier',
    desc: 'Type in your courier company like TCS, DHL, or FedEx.',
    icon: '🔍',
  },
  {
    id: 2,
    title: 'Find the Official Link',
    desc: 'We’ll show you the right company with its verified tracking page.',
    icon: '✅',
  },
  {
    id: 3,
    title: 'Track Instantly',
    desc: 'Click the link and track your parcel — fast and secure.',
    icon: '🚚',
  },
];

const HowItWorks: FC = () => {
  return (
    <section
      className="w-full py-16 px-4 sm:px-6 lg:px-12"
      aria-labelledby="how-it-works-title"
    >
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2
          id="how-it-works-title"
          className="text-3xl md:text-4xl font-bold text-[#273F4F]"
        >
          How It <span className="text-brand-accent">Works?</span>
        </h2>
        <p className="text-brand-dark mt-2">
          A simple 3-step process to track your parcel
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step) => (
          <article
            key={step.id}
            className="bg-brand-dark border border-[#FE7743] rounded-lg p-6 mt-0 shadow hover:shadow-md transition"
            aria-labelledby={`step-title-${step.id}`}
          >
            <div className="text-4xl mb-4" aria-hidden="true">
              {step.icon}
            </div>
            <h3
              id={`step-title-${step.id}`}
              className="text-xl font-semibold text-brand-accent mb-2"
            >
              {step.title}
            </h3>
            <p className="text-white text-sm">{step.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
