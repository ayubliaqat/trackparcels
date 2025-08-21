'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  return (
    <header className="bg-brand-dark text-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-center px-6 py-6 relative space-x-12">

        {/* 🔵 Logo / Name */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-white" aria-label="TrackParcel Home">
          🚚 Track<span className='text-brand-accent'>Parcel</span>
        </Link>

        {/* 🔵 Nav Links */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium" aria-label="Primary Navigation">
          <Link
            href="/"
            className={`hover:text-brand-accent font-bold transition ${isActive('/') ? 'text-brand-accent underline' : ''}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`hover:text-brand-accent font-bold transition ${isActive('/about') ? 'text-brand-accent underline' : ''}`}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className={`hover:text-brand-accent font-bold transition ${isActive('/contact') ? 'text-brand-accent underline' : ''}`}
          >
            Contact
          </Link>
        </nav>

        {/* 🔵 Mobile menu button */}
        <button
          className="md:hidden text-white absolute right-6"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          ☰
        </button>

        {/* 🔵 Mobile Menu */}
        {isMenuOpen && (
          <nav
            className="absolute top-full left-0 w-full bg-brand-primary px-6 py-4 md:hidden text-sm font-medium space-y-3"
            aria-label="Mobile Navigation"
          >
            <Link
              href="/"
              className={`block hover:text-brand-accent ${isActive('/') ? 'text-brand-accent underline' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`block hover:text-brand-accent ${isActive('/about') ? 'text-brand-accent underline' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className={`block hover:text-brand-accent ${isActive('/contact') ? 'text-brand-accent underline' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
