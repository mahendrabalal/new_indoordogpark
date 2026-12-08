import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CityCard from '@/components/CityCard';
import { getAllParksForStateAggregation } from '@/lib/state-page-data';
import { getAllCities } from '@/lib/cityData';
import { ABBR_TO_NAME } from '@/lib/stateData';
import { USStateAbbr } from '@/lib/state';
import { getAllCityContent } from '@/lib/sanity-content';
import CitiesPageStyles from './CitiesPageStyles';
import CityDirectory from '@/components/CityDirectory';
import { generateBreadcrumbSchema, SITE_URL } from '@/lib/metadata';
import { createCanonicalUrl } from '@/lib/seo-utils';

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
    title: 'Dog Parks & Pet Services by City | Indoor Dog Park',
    description: 'Browse dog parks and pet services by city across the United States. Compare local parks, indoor-play listings, daycare, training, grooming, and other services.',
    alternates: {
        canonical: createCanonicalUrl('/cities'),
    },
};

export default async function CitiesPage() {
    const allParks = await getAllParksForStateAggregation();
    const cityContent = await getAllCityContent();
    const allCities = getAllCities(allParks, cityContent);

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Cities Directory', url: '/cities' },
    ]);

    const collectionPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Dog Parks and Pet Services by City',
        description: 'Browse city directories of dog parks and pet services across the United States.',
        url: `${SITE_URL}/cities`,
    };

    // Identify priority cities
    const prioritySlugs = new Set(cityContent.map(c => c.slug));
    const featuredCities = allCities
        .filter(city => prioritySlugs.has(city.slug))
        .sort((a, b) => b.parkCount - a.parkCount)
        .slice(0, 12);

    // Group all cities by state for the directory
    const citiesByState: Record<string, typeof allCities> = {};
    allCities.forEach(city => {
        // Ensure we work with normalized state abbreviations
        const stateKey = city.state;
        if (!citiesByState[stateKey]) {
            citiesByState[stateKey] = [];
        }
        citiesByState[stateKey].push(city);
    });

    // Sort states alphabetically by their full name
    const sortedStateKeys = Object.keys(citiesByState).sort((a, b) => {
        const nameA = ABBR_TO_NAME[a as USStateAbbr] || a;
        const nameB = ABBR_TO_NAME[b as USStateAbbr] || b;
        return nameA.localeCompare(nameB);
    });

    return (
        <>
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
            />
            <Header variant="light" />
            <CitiesPageStyles />
            <main className="cities-page-layout">
                <section className="cities-hero">
                    <div className="section-shell">
                        <div className="section-eyebrow">Directory</div>
                        <h1 className="text-4xl md:text-6xl font-semibold text-slate-800 mb-6" style={{ fontSize: 'clamp(32px, 5vw, 60px)', lineHeight: 1.1 }}>
                            Dog Parks & Pet Services by City
                        </h1>
                        <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                            Browse dog parks and pet services by city, including indoor-play listings, daycare, training, grooming, and more. Check each venue’s profile to confirm current amenities and access.
                        </p>
                    </div>
                </section>



                {/* Featured Cities Row */}
                <section className="state-section">
                    <div className="section-shell">
                        <div className="section-heading">
                            <div className="section-eyebrow">Featured hubs</div>
                            <h2>High-coverage hotspots</h2>
                            <p>Explore city pages with local listings, maps, categories, and venue details.</p>
                        </div>
                        <div className="cities-grid">
                            {featuredCities.map((city, index) => (
                                <CityCard key={city.slug} city={city} priority={index < 6} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Browse by State Directory */}
                <section className="state-section alt">
                    <div className="section-shell">
                        <div className="section-heading">
                            <div className="section-eyebrow">Browse by state</div>
                            <h2>City directory by region</h2>
                            <p>Browse dog parks and pet-service listings in {allCities.length} cities across {sortedStateKeys.length} states.</p>
                        </div>


                        <CityDirectory
                            citiesByState={citiesByState}
                            sortedStateKeys={sortedStateKeys}
                            abbrToName={ABBR_TO_NAME}
                        />

                    </div>
                </section>

                {/* Contribute CTA */}
                <section className="state-section">
                    <div className="section-shell">
                        <div className="cta-band">
                            <div>
                                <h3>Don&apos;t see your city?</h3>
                                <p>We&apos;re expanding fast. Help us cover your neighborhood by submitting a local dog park today.</p>
                            </div>
                            <Link href="/list-your-park" className="hero-cta primary">
                                <i className="bi bi-plus-circle"></i>
                                Submit a park
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
