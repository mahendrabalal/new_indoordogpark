import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import { createCanonicalUrl } from '@/lib/seo-utils';

export const metadata: Metadata = {
  title: { absolute: 'Indoor Dog Park Prices: Compare Passes & Memberships' },
  description:
    'Compare indoor dog park day passes, visit bundles, and memberships. Use this checklist to compare total cost, limits, and venue rules.',
  alternates: {
    canonical: createCanonicalUrl('/guides/compare-indoor-dog-park-prices'),
  },
  openGraph: {
    title: 'Indoor Dog Park Prices: Compare Passes & Memberships',
    description:
      'A practical checklist for comparing indoor dog park passes and memberships using current venue prices and terms.',
    url: 'https://www.indoordogpark.org/guides/compare-indoor-dog-park-prices',
    type: 'article',
  },
};

const comparisonRows = [
  {
    option: 'Single visit or day pass',
    usefulWhen: 'You are trying a venue or expect occasional visits.',
    ask: 'How long is the visit? Does the fee cover one dog or a household? Is a reservation required?',
  },
  {
    option: 'Visit bundle or punch card',
    usefulWhen: 'You expect to visit repeatedly but want flexibility.',
    ask: 'When does it expire? Can unused visits be transferred? Are peak times excluded?',
  },
  {
    option: 'Membership',
    usefulWhen: 'You expect to visit often and the included access fits your schedule.',
    ask: 'Is there a visit cap, guest fee, setup charge, renewal date, or cancellation notice?',
  },
];

export default function CompareIndoorDogParkPricesPage() {
  return (
    <PageLayout>
      <article className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <header className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-violet-700">
            Indoor dog park visit planning
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            How to Compare Indoor Dog Park Prices
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Venues set their own prices and plan rules, and those details can change. Compare the total cost and what each option includes, then confirm current terms with the venue before paying.
          </p>
        </header>

        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-bold text-slate-900">Compare the plan types</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-700">
                  <th scope="col" className="py-3 pr-4 font-bold">Option</th>
                  <th scope="col" className="py-3 pr-4 font-bold">May fit when</th>
                  <th scope="col" className="py-3 font-bold">Questions to ask</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.option} className="border-b border-slate-100 align-top last:border-0">
                    <th scope="row" className="py-4 pr-4 font-semibold text-slate-900">{row.option}</th>
                    <td className="py-4 pr-4 leading-6 text-slate-600">{row.usefulWhen}</td>
                    <td className="py-4 leading-6 text-slate-600">{row.ask}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">Work out the real cost for your routine</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700">
            <li>Write down how many visits you realistically expect each month.</li>
            <li>Add required registration, reservation, guest, or multi-dog fees.</li>
            <li>For a bundle, divide its full price by the visits you expect to use before it expires.</li>
            <li>For a membership, include the months you will pay for and check its visit limits and renewal terms.</li>
            <li>Compare the result with a single-visit option and the schedule you actually want.</li>
          </ol>
          <p className="mt-4 leading-7 text-slate-700">
            Our <Link className="font-semibold text-violet-700 underline" href="/tools/dog-socialization-cost-calculator">dog care cost calculator</Link> lets you enter your own local prices. Its starting amounts are examples, not current market averages.
          </p>
        </section>

        <section className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
          <h2 className="text-xl font-bold text-amber-950">Check what kind of care you are buying</h2>
          <p className="mt-3 leading-7 text-amber-950/85">
            An indoor dog park visit and dog daycare provide different arrangements. Check whether you must stay and supervise your dog, what staff do, how entry works, and which behavior or vaccination rules apply. Do not compare prices as if the services include the same supervision.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900">Confirm these details before you buy</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
            <li>Current price, taxes, and any first-visit or registration charge.</li>
            <li>Visit length, booking requirements, busy-time restrictions, and capacity limits.</li>
            <li>Dog eligibility, required records, waivers, and whether an assessment is needed.</li>
            <li>Membership renewal, pause, cancellation, and unused-visit expiration terms.</li>
          </ul>
        </section>

        <nav aria-label="Related dog park guides" className="border-t border-slate-200 pt-6">
          <h2 className="text-lg font-bold text-slate-900">Plan the visit</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link className="text-violet-700 underline" href="/parks">Browse dog park listings</Link></li>
            <li><Link className="text-violet-700 underline" href="/guides/what-to-pack">What to pack for a first visit</Link></li>
            <li><Link className="text-violet-700 underline" href="/guides/park-vs-daycare">Indoor dog park vs. daycare</Link></li>
          </ul>
        </nav>
      </article>
    </PageLayout>
  );
}
