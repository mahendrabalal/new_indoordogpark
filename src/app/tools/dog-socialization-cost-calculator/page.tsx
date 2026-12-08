import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DogSocializationCostCalculator from '@/components/DogSocializationCostCalculator';
import { createCanonicalUrl } from '@/lib/seo-utils';

export const metadata: Metadata = {
  title: { absolute: 'Dog Care Cost Calculator: Daycare, Walkers & Park Memberships' },
  description: 'Compare daycare, dog walker, and indoor dog park costs using your own local prices and schedule with this free calculator.',
  keywords: [
    'dog daycare cost calculator',
    'dog walker cost calculator',
    'how much is doggy daycare',
    'cost of indoor dog park',
    'dog socialization cost',
    'cheaper alternative to doggy daycare',
  ],
  alternates: {
    canonical: createCanonicalUrl('/tools/dog-socialization-cost-calculator'),
  },
  openGraph: {
    title: 'Dog Care Cost Calculator: Daycare, Walkers & Park Memberships',
    description: 'Estimate yearly costs using your local daycare, dog walker, and indoor dog park prices.',
    url: 'https://www.indoordogpark.org/tools/dog-socialization-cost-calculator',
    type: 'website',
  },
};

export default function DogSocializationCostCalculatorPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header variant="light" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 px-4" style={{ background: 'linear-gradient(135deg, #059669 0%, #065f46 100%)' }}>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-widest text-emerald-200 mb-4">
              <Link href="/tools" className="hover:text-white transition-colors">Free Tools</Link> / Cost Calculator
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Dog Care Cost Calculator
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 max-w-2xl mx-auto leading-relaxed">
              Estimate yearly costs with your own local prices and schedule. The starting amounts are examples you can edit.
            </p>
          </div>
        </section>

        {/* Calculator and Content */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <DogSocializationCostCalculator />

            {/* SEO Content */}
            <article className="prose prose-lg max-w-none prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-primary bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-3xl font-bold mb-6">How to Compare Dog Care Costs</h2>

              <p>
                Prices depend on the provider, location, visit length, and plan terms. Use the calculator with current quotes from providers near you; its starting values are examples, not national averages.
              </p>

              <h3 className="text-2xl font-bold mt-10 mb-4">Doggy Daycare Costs Explained</h3>
              <p>
                Ask whether the quote is for a full or half day, how late pickup works, and whether assessments, meals, medication, or holiday care cost extra. Enter the per-day amount and the number of days you expect to use it.
              </p>

              <h3 className="text-2xl font-bold mt-10 mb-4">Dog Walker Costs Explained</h3>
              <p>
                Ask whether the rate covers a private or group walk, how long the visit lasts, and what happens when a walk is canceled. The calculator assumes one paid walk on each selected day.
              </p>

              <h3 className="text-2xl font-bold mt-10 mb-4">The Indoor Dog Park Alternative</h3>
              <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl my-6">
                <h4 className="font-bold text-lg m-0 text-emerald-800">Compare the plan terms</h4>
                <p className="text-sm text-emerald-700 mt-2 mb-0">
                  Check what the membership includes: visit limits, reservation rules, guest fees, setup charges, renewal dates, and cancellation terms. A dog park visit is not a substitute for daycare supervision; confirm the venue’s rules and stay responsible for your dog.
                </p>
              </div>

              <p>
                Compare services that meet the same need before choosing by price alone. An indoor dog park may be a fit for accompanied play, while daycare provides a different care arrangement. Check each venue’s current details in our{' '}
                <Link href="/parks">dog park directory</Link> and confirm prices and entry rules with the venue.
              </p>
              
              <p className="mt-8 font-bold">
                Looking for a first-visit checklist? Read <Link href="/guides/what-to-pack">what to pack for an indoor dog park</Link> before you go.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
