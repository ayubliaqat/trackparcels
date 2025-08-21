import HeroSection from '@/components/HeroSection';
import HowItWorks from '@/components/HowItWorks';
import WhyTrackParcel from '@/components/WhyTrackParcel';
import fs from 'fs';
import path from 'path';
import type { ReactNode } from 'react';

interface Courier {
  id: number;
  name: string;
  slug: string;
}

// Server Component (default for App Router)
export default async function HomePage(): Promise<ReactNode> {
  // ✅ Get all courier folders dynamically
  const couriersDir = path.join(process.cwd(), 'app', 'couriers');
  let courierFolders: string[] = [];
  try {
    courierFolders = fs.readdirSync(couriersDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
  } catch (err) {
    console.error('Error reading courier directories:', err);
  }

  // Map to objects
  const couriers: Courier[] = courierFolders.map((slug, index) => ({
    id: index + 1,
    name: slug.replace('-tracking', '').toUpperCase(),
    slug,
  }));

  return (
    <main className="w-full" role="main">
      {/* 🔵 Hero Section with courier data */}
      <HeroSection couriers={couriers} />

      {/* 🔵 How It Works Section */}
      <HowItWorks />

      {/* 🔵 Why TrackParcel Section */}
      <WhyTrackParcel />
    </main>
  );
}
