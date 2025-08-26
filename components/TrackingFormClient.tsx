'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  courierSlug: string
  courierName?: string // Added to dynamically show courier name
}

export default function TrackingFormClient({ courierSlug, courierName }: Props) {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [progress, setProgress] = useState<number | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (progress === null) return
    if (progress >= 100) {
      // ✅ Redirect to common results page
      router.push(`/results?courier=${courierSlug}&tracking=${trackingNumber}`)
      return
    }

    const timer = setTimeout(() => {
      setProgress(prev => (prev !== null ? Math.min(prev + 10, 100) : null))
    }, 500)

    return () => clearTimeout(timer)
  }, [progress, trackingNumber, courierSlug, router])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!trackingNumber.trim()) {
      alert('Please enter a valid tracking number.')
      return
    }
    setProgress(0)
  }

  const displayName = courierName || 'your'

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 border rounded shadow space-y-4">
      <label htmlFor="trackingNumber" className="block text-sm font-medium">
        Enter {displayName} Tracking Number:
      </label>
      <input
        type="text"
        name="trackingNumber"
        value={trackingNumber}
        onChange={(e) => setTrackingNumber(e.target.value)}
        placeholder={`Enter ${displayName} Tracking Number`} // dynamic placeholder
        required
        className="w-full border border-gray-300 rounded px-4 py-2"
      />

      <button
        type="submit"
        disabled={progress !== null}
        className="w-full bg-brand-accent text-white font-semibold py-2 px-4 rounded hover:bg-brand-dark transition disabled:opacity-60"
      >
        {progress !== null ? 'Tracking...' : 'Track Now'}
      </button>

      {progress !== null && (
        <div className="space-y-2">
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-brand-accent h-4 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-sm font-medium text-brand-dark">{progress}%</p>
        </div>
      )}
    </form>
  )
}
