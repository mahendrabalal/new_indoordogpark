import { MetadataRoute } from 'next'
import { isParkIndexable, SITE_URL } from './metadata'
import { DogPark } from '@/types/dog-park'
import {
  getAllStaticParks,
  getAllCitySlugs,
  getCityContentBySlug,
  mapSubmissionToDogPark,
  type SubmissionRow
} from './parks-data'
import { fetchPosts, fetchCategories, fetchTags } from './sanity-api'
import { getAllStateSlugs, getStateContentBySlug } from './state-page-data'
import { getParkUrl } from './routing'
import { getAllCities } from './cityData'

/**
 * Shared utilities for sitemap generation
 * Used by both API routes and XML route handlers
 */

/**
 * Escapes XML special characters
 */
export function escapeXML(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Generates XML sitemap from MetadataRoute.Sitemap array
 */
export function generateSitemapXML(pages: MetadataRoute.Sitemap): string {
  const urls = pages
    .map((page) => {
      const lastmod = page.lastModified
        ? `<lastmod>${typeof page.lastModified === 'string' ? page.lastModified : page.lastModified.toISOString()}</lastmod>`
        : ''
      const changefreq = page.changeFrequency
        ? `<changefreq>${page.changeFrequency}</changefreq>`
        : ''
      const priority = page.priority !== undefined ? `<priority>${page.priority}</priority>` : ''

      return `  <url>
    <loc>${escapeXML(page.url)}</loc>${lastmod ? `\n    ${lastmod}` : ''}${changefreq ? `\n    ${changefreq}` : ''}${priority ? `\n    ${priority}` : ''}
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}

/**
 * Generates sitemap index XML
 */
export function generateSitemapIndexXML(sitemaps: Array<{ loc: string; lastmod?: Date }>): string {
  const sitemapEntries = sitemaps
    .map((sitemap) => {
      const lastmod = sitemap.lastmod
        ? `\n    <lastmod>${sitemap.lastmod.toISOString()}</lastmod>`
        : ''
      return `  <sitemap>
    <loc>${escapeXML(sitemap.loc)}</loc>${lastmod}
  </sitemap>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</sitemapindex>`
}

/**
 * Gets static pages sitemap data
 */
export async function getStaticPagesSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL

  return [
    {
      url: baseUrl,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/parks-with-bars`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/training-facilities`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/off-leash-dog-park`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/list-your-park`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },

    {
      url: `${baseUrl}/how-it-works`,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/owner-resources`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/partners`,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookie-preferences`,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
    {
      url: `${baseUrl}/tools`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/chocolate-toxicity-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-exercise-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/weather-safety-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-socialization-cost-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-park-packing-list-generator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },

    // Directory hub pages
    {
      url: `${baseUrl}/parks`,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cities`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/states`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },

    // Feature landing pages
    {
      url: `${baseUrl}/indoor-agility-courses`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/indoor-dog-pools`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/small-dog-areas`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reports`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },

    // Guides
    {
      url: `${baseUrl}/guides`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/guides/body-language`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/compare-indoor-dog-park-prices`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/etiquette-checklist`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/first-aid`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/park-vs-daycare`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/safety-assessment`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/guides/what-to-pack`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },

    // Additional tool pages
    {
      url: `${baseUrl}/tools/dog-bmi-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-calorie-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-hydration-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-park-etiquette-quiz`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/dog-space-estimator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/puppy-vaccination-calculator`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
  ]
}
/**
 * Gets parks sitemap data
 */
export async function getParksSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const parkPages: MetadataRoute.Sitemap = []

  try {
    let allParks: DogPark[] = []

    // Use the library function which is now Edge-compatible (imports JSON instead of fs)
    try {
      allParks = await getAllStaticParks()
      console.log(`[sitemap-parks] Successfully loaded ${allParks.length} static parks`)
    } catch (libraryError) {
      console.error('[sitemap-parks] Failed to load static parks:', libraryError)
      allParks = []
    }

    if (!allParks || allParks.length === 0) {
      console.warn('[sitemap-parks] WARNING: No parks loaded - returning empty sitemap')
      return []
    }



    console.log(`[sitemap-parks] Processing ${allParks.length} total parks (static + database) into sitemap`)

    // Add individual park pages (deduplicate by URL)
    let skippedCount = 0
    const seenUrls = new Set<string>()

    for (const park of allParks) {
      if (!isParkIndexable(park)) {
        skippedCount++
        continue
      }

      const slug = park.slug || park.id
      if (!slug) {
        skippedCount++
        continue
      }

      const parkUrl = `${baseUrl}${getParkUrl(park)}`

      // Skip if we've already added this URL (deduplicate)
      if (seenUrls.has(parkUrl)) {
        skippedCount++
        continue
      }

      seenUrls.add(parkUrl)
      const lastUpdated = park.lastUpdated ? new Date(park.lastUpdated) : undefined

      parkPages.push({
        url: parkUrl,
        ...(lastUpdated && !Number.isNaN(lastUpdated.getTime()) ? { lastModified: lastUpdated } : {}),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })
    }

    if (skippedCount > 0) {
      console.warn(`[sitemap-parks] Skipped ${skippedCount} non-indexable, slugless, or duplicate parks`)
    }

    console.log(`[sitemap-parks] Successfully added ${parkPages.length} park pages to sitemap`)
  } catch (error) {
    console.error('[sitemap-parks] CRITICAL: Error building park sitemap entries:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    })
    return []
  }

  return parkPages
}

/**
 * Gets cities sitemap data
 */
export async function getCitiesSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const cityPages: MetadataRoute.Sitemap = []

  try {
    const allParks = await getAllStaticParks()
    const cities = getAllCities(allParks)
    const seenUrls = new Set<string>()

    for (const city of cities) {
      // Must match indexability threshold (>= 3 verified listings)
      if (city.parkCount < 3) {
        continue
      }

      const cityUrl = `${baseUrl}/cities/${city.slug}`
      if (seenUrls.has(cityUrl)) {
        continue
      }
      seenUrls.add(cityUrl)

      cityPages.push({
        url: cityUrl,
        changeFrequency: 'weekly' as const,
        priority: 0.75,
      })
    }

    console.log(`[sitemap-cities] Successfully added ${cityPages.length} city pages to sitemap`)
  } catch (error) {
    console.error('[sitemap-cities] CRITICAL: Error building city sitemap entries:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    })
    return []
  }

  return cityPages
}

/**
 * Gets states sitemap data
 */
export async function getStatesSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const statePages: MetadataRoute.Sitemap = []

  try {
    const stateSlugs = await getAllStateSlugs()
    console.log(`[sitemap-states] Processing ${stateSlugs.length} states`)

    for (const slug of stateSlugs) {
      try {
        const stateContent = await getStateContentBySlug(slug)

        if (!stateContent || !stateContent.indexable) {
          continue
        }

        statePages.push({
          url: `${baseUrl}/states/${stateContent.canonicalSlug}`,
          changeFrequency: 'weekly' as const,
          priority: 0.8,
        })
      } catch (stateError) {
        console.warn(`[sitemap-states] Failed to process state ${slug}:`, {
          error: stateError instanceof Error ? stateError.message : String(stateError),
        })
      }
    }

    console.log(`[sitemap-states] Successfully added ${statePages.length} state pages to sitemap`)
  } catch (error) {
    console.error('[sitemap-states] CRITICAL: Error building state sitemap entries:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    })
    return []
  }

  return statePages
}

/**
 * Gets blog sitemap data (posts, categories, tags)
 */
export async function getBlogSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const blogPages: MetadataRoute.Sitemap = []
  const categoryPages: MetadataRoute.Sitemap = []
  const tagPages: MetadataRoute.Sitemap = []

  try {
    // Fetch all blog posts from Sanity directly (bypassing unstable_cache for sitemaps)
    const blogData = await fetchPosts({ page: 1, perPage: 1000 })
    const posts = blogData.posts || []

    console.log(`[sitemap-blog] Processing ${posts.length} blog posts`)

    for (const post of posts) {
      const sourceDate = post.modified || post.date
      const modifiedDate = sourceDate ? new Date(sourceDate) : undefined

      blogPages.push({
        url: `${baseUrl}/blog/${post.slug}`,
        ...(modifiedDate && !Number.isNaN(modifiedDate.getTime()) ? { lastModified: modifiedDate } : {}),
        changeFrequency: 'monthly' as const,
        priority: 0.65,
      })
    }

    // Fetch categories from Sanity (DISABLED FOR ADSENSE COMPLIANCE)
    /*
    const categories = await getCachedCategories()
    console.log(`[sitemap-blog] Processing ${categories.length} categories`)

    for (const category of categories) {
      // URL-encode category slug to handle spaces and special characters
      const encodedSlug = encodeURIComponent(category.slug)
      categoryPages.push({
        url: `${baseUrl}/blog/category/${encodedSlug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      })
    }

    // Fetch tags from Sanity
    const tags = await getCachedTags()
    console.log(`[sitemap-blog] Processing ${tags.length} tags`)

    for (const tag of tags) {
      tagPages.push({
        url: `${baseUrl}/blog/tag/${tag.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.5,
      })
    }
    */

    console.log(
      `[sitemap-blog] Successfully added ${blogPages.length} blog pages to sitemap:
      - Blog posts: ${blogPages.length}
      - Categories: 0 (Disabled)
      - Tags: 0 (Disabled)`,
    )
  } catch (error) {
    console.error('[sitemap-blog] CRITICAL: Error fetching blog data for sitemap:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    })
    return []
  }

  return [...blogPages]
}
