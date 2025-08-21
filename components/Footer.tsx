"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <footer className="bg-brand-dark text-white mt-12" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm space-y-2">

        {/* 🔵 Navigation Links */}
        <nav aria-label="Footer Navigation" className="flex justify-center space-x-6 text-sm font-medium">
          <Link
            href="/"
            className={`hover:text-brand-accent transition ${isActive("/") ? "text-brand-accent underline" : ""}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`hover:text-brand-accent transition ${isActive("/about") ? "text-brand-accent underline" : ""}`}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className={`hover:text-brand-accent transition ${isActive("/contact") ? "text-brand-accent underline" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* 🔵 Copyright */}
        <p>&copy; {new Date().getFullYear()} TrackParcel. All rights reserved.</p>

        {/* 🔵 Tagline */}
        <p className="text-brand-accent">
          Built to simplify your parcel tracking experience.
        </p>
      </div>
    </footer>
  );
}
