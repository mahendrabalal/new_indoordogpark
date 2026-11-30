import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Park Listing Submitted | Indoor Dog Park Directory',
  robots: { index: false, follow: false },
};

export default function ListingSubmittedPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="light" />
      <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <section className="w-full max-w-2xl rounded-lg bg-white p-8 text-center shadow-lg sm:p-12">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700" aria-hidden="true">
            ✓
          </div>
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Your park listing was submitted</h1>
          <p className="mb-8 text-lg text-gray-600">
            Thanks for helping dog owners find your park. We&rsquo;ll contact you if we need any more details.
          </p>
          <Link
            href="/parks"
            className="inline-flex rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition-colors hover:bg-purple-700"
          >
            Browse the directory
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
