// app/not-found.tsx
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-white text-brand-dark px-4 text-center">
      <h1 className="text-5xl font-bold mb-4 text-red-600">404</h1>
      <p className="text-xl font-semibold mb-2">Page Not Found</p>
      <p className="text-muted mb-6">Sorry, the page you are looking for doesn’t exist or has been moved.</p>

      <Link
        href="/"
        className="flex items-center gap-2 text-brand-accent font-semibold hover:text-brand-dark transition"
      >
        <ArrowLeft size={18} />
        Go back to Home
      </Link>
    </section>
  )
}
