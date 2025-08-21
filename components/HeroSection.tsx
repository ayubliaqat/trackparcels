'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

type Courier = {
  id: number;
  name: string;
  slug: string;
};

type HeroSectionProps = {
  couriers: Courier[];
};

export default function HeroSection({ couriers }: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Courier[]>([]);
  const router = useRouter();

  const handleInputChange = (value: string) => {
    setQuery(value);

    if (value.trim() === '') {
      setSuggestions([]);
      return;
    }

    const matched = couriers.filter((c) =>
      c.name.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(matched);
  };

  const handleSelect = (courier: Courier) => {
    setQuery(courier.name); // fill input
    setSuggestions([]); // hide suggestions
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const matchedCourier = couriers.find(
      (c) => c.name.toLowerCase() === query.trim().toLowerCase()
    );

    if (matchedCourier) {
      router.push(`/couriers/${matchedCourier.slug}`);
    } else {
      alert('Courier not found. Please select from suggestions.');
    }
  };

  return (
    <section className="w-full" aria-label="Hero Section">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 mt-0">
        {/* Left: Text and Search */}
        <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-12 pt-auto mt-none pb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#273F4F] leading-tight">
            One-Click <br />
            <span className="text-[#FE7743]">Tracking.</span>
          </h1>
          <p className="text-lg text-[#447D9B] font-medium mt-2">
            Simple, fast, and convenient parcel tracking <br />
            with just one click
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 mt-16">
            <div className="w-full relative">
              <label htmlFor="courier-search" className="sr-only">Search Courier</label>
              <input
                id="courier-search"
                type="text"
                value={query}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Search courier (e.g., TCS, DHL, FedEx)"
                className="w-full px-2 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FE7743]"
                autoComplete="off"
              />

              {suggestions.length > 0 && (
                <ul className="absolute mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto z-10">
                  {suggestions.map((c) => (
                    <li
                      key={c.id}
                      onClick={() => handleSelect(c)}
                      className="px-4 py-2 hover:bg-[#FE7743] hover:text-white cursor-pointer"
                    >
                      {c.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="submit"
              className="bg-[#FE7743] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#cc5e30] transition"
            >
              Search
            </button>
          </form>
        </div>

        {/* Right: Courier Image */}
        <div className="w-full flex justify-center items-center py-8 pr-4 sm:pr-6 lg:pr-12">
          <Image
            src="/logos/banner.png"
            alt="Courier Delivery Truck"
            width={600}
            height={400}
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
