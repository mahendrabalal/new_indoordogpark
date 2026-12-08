import { DogPark } from '@/types/dog-park';
import { getStateName } from '@/lib/state';

export function formatBusinessTypeName(type?: string): string {
  if (!type) return 'Dog Park & Facility';
  const lower = type.toLowerCase();
  if (lower.includes('training') || lower.includes('trainer')) {
    if (lower.includes('academy')) return 'Dog Training Academy';
    return 'Dog Training Facility';
  }
  if (lower.includes('daycare')) return 'Dog Daycare & Play Park';
  if (lower.includes('indoor')) return 'Indoor Dog Park';
  if (lower.includes('friendly') || lower.includes('establishment')) return 'Dog-Friendly Establishment';
  if (lower.includes('park')) return 'Dog Park';
  return type;
}

export interface ParkHighlight {
  icon: string;
  label: string;
  value: string;
  subtext?: string;
  badgeClass?: string;
}

/**
 * Generates an array of structured highlight cards for the listing
 */
export function getParkHighlights(park: DogPark): ParkHighlight[] {
  const highlights: ParkHighlight[] = [];

  // 1. Service Type
  const typeName = formatBusinessTypeName(park.businessType);
  highlights.push({
    icon: typeName.includes('Training') ? 'bi-mortarboard-fill' : typeName.includes('Indoor') ? 'bi-house-heart-fill' : 'bi-tree-fill',
    label: 'Category',
    value: typeName,
    subtext: park.indoorOutdoor ? `${park.indoorOutdoor.charAt(0).toUpperCase() + park.indoorOutdoor.slice(1)} Environment` : 'Pet Care & Recreation',
    badgeClass: 'text-indigo-600 bg-indigo-50 border-indigo-100',
  });

  // 2. Rating & Reviews
  if (park.rating && park.rating > 0) {
    highlights.push({
      icon: 'bi-star-fill',
      label: 'Rating Score',
      value: `${park.rating.toFixed(1)} / 5.0`,
      subtext: `${park.reviewCount || 0} Google Reviews`,
      badgeClass: 'text-amber-600 bg-amber-50 border-amber-100',
    });
  } else {
    highlights.push({
      icon: 'bi-shield-check',
      label: 'Listing Status',
      value: 'Community Verified',
      subtext: 'Directory Listing',
      badgeClass: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    });
  }

  // 3. Location / City
  const stateName = getStateName(park.state) || park.state || 'CA';
  highlights.push({
    icon: 'bi-geo-alt-fill',
    label: 'Location',
    value: park.city,
    subtext: `${stateName}, USA`,
    badgeClass: 'text-rose-600 bg-rose-50 border-rose-100',
  });

  // 4. Pricing / Access
  if (park.pricing?.isFree) {
    highlights.push({
      icon: 'bi-tag-fill',
      label: 'Admission',
      value: 'Free Access',
      subtext: 'Open to the public',
      badgeClass: 'text-teal-600 bg-teal-50 border-teal-100',
    });
  } else if (park.pricing?.priceRange) {
    highlights.push({
      icon: 'bi-cash-coin',
      label: 'Price Range',
      value: park.pricing.priceRange,
      subtext: park.pricing.pricingType ? `Model: ${park.pricing.pricingType}` : 'Flexible Rates',
      badgeClass: 'text-blue-600 bg-blue-50 border-blue-100',
    });
  } else {
    highlights.push({
      icon: 'bi-clock-history',
      label: 'Availability',
      value: park.hours24x7 ? 'Open 24/7' : 'Standard Hours',
      subtext: 'Call for current schedule',
      badgeClass: 'text-cyan-600 bg-cyan-50 border-cyan-100',
    });
  }

  return highlights;
}

/**
 * Generates natural, comprehensive multi-paragraph description
 * for listings where park.description is empty or very short.
 */
export function generateParkDescriptionParagraphs(park: DogPark): string[] {
  const existingDesc = park.description?.trim();
  if (existingDesc && existingDesc.length >= 120) {
    return existingDesc.split(/\n\s*\n/).filter(Boolean);
  }

  const stateName = getStateName(park.state) || park.state || 'California';
  const typeName = formatBusinessTypeName(park.businessType).toLowerCase();
  const location = park.full_address || `${park.city}, ${stateName}`;
  const paragraphs = [
    `${park.name} is listed in the IndoorDogPark.org directory as a ${typeName} in ${location}. Check the venue’s website or call ahead to confirm current hours, prices, and entry requirements.`,
  ];

  const reportedAmenities = Object.entries(park.amenities || {})
    .filter(([, value]) => value === true)
    .map(([key]) => key.replace(/([A-Z])/g, ' $1').toLowerCase().trim());
  if (park.indoorOutdoor || reportedAmenities.length > 0) {
    const details: string[] = [];
    if (park.indoorOutdoor) {
      details.push(`the listing classifies the environment as ${park.indoorOutdoor}`);
    }
    if (reportedAmenities.length > 0) {
      details.push(`reported amenities include ${reportedAmenities.slice(0, 5).join(', ')}`);
    }
    paragraphs.push(`Listing details: ${details.join('; ')}.`);
  }

  return paragraphs;
}
