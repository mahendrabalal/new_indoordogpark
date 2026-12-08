import { Metadata } from 'next';
import { Suspense } from 'react';
import { getAllStaticParks } from '@/lib/parks-data';
import { SITE_URL } from '@/lib/metadata';
import { createCanonicalUrl } from '@/lib/seo-utils';
import { getStateName, normalizeState } from '@/lib/state';
import type { DogPark } from '@/types/dog-park';
import ParksDirectoryClient from './ParksDirectoryClient';

export const revalidate = 86400; // 24 hours

const siteUrl = SITE_URL || 'https://www.indoordogpark.org';

export const metadata: Metadata = {
  title: { absolute: 'Browse All Dog Parks | Indoor Dog Park Directory' },
  description:
    'Browse 500+ indoor dog parks, off-leash areas, and dog-friendly venues across the US. Filter by state, city, type, rating, and price. Find the perfect park for your pup.',
  keywords: [
    'dog parks near me',
    'indoor dog parks',
    'dog park directory',
    'off leash dog parks',
    'dog friendly places',
    'find dog parks',
    'dog park map',
  ],
  alternates: {
    canonical: createCanonicalUrl('/parks'),
  },
  openGraph: {
    title: 'Browse All Dog Parks | Indoor Dog Park Directory',
    description:
      'Browse 500+ indoor dog parks, off-leash areas, and dog-friendly venues across the US.',
    url: `${siteUrl}/parks`,
    type: 'website',
    images: ['/images/hero/hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function ParksPage() {
  const allParks = await getAllStaticParks();
  const stateCounts = new Map<string, number>();
  for (const park of allParks) {
    const state = normalizeState(park.state);
    if (state) stateCounts.set(state, (stateCounts.get(state) || 0) + 1);
  }

  const statesWithParks = Array.from(stateCounts.entries())
    .map(([value, count]) => {
      const stateName = getStateName(value) || value;
      const label = stateName
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return { value, label, count };
    })
    .sort((a, b) => a.label.localeCompare(b.label));

  const initialParks: DogPark[] = [...allParks]
    .sort((a, b) => {
      if (a.listingType === 'featured' && b.listingType !== 'featured') return -1;
      if (a.listingType !== 'featured' && b.listingType === 'featured') return 1;
      return (b.rating || 0) - (a.rating || 0);
    })
    .slice(0, 24);

  // Pre-compute aggregate stats for the hero
  const totalParks = allParks.length;
  const uniqueStates = stateCounts.size;
  const uniqueCities = new Set(allParks.map((p) => p.city)).size;
  const avgRating =
    allParks.length > 0
      ? (allParks.reduce((sum, p) => sum + (p.rating || 0), 0) / allParks.length).toFixed(1)
      : '0';

  const stats = { totalParks, uniqueStates, uniqueCities, avgRating };

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto" />
            <p className="mt-4 text-slate-500">Loading parks directory…</p>
          </div>
        </div>
      }
    >
      <ParksDirectoryClient initialParks={initialParks} statesWithParks={statesWithParks} stats={stats} />
    </Suspense>
  );
}
