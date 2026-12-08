import { FAQItem } from '@/types/faq';
import type { DogPark } from '@/types/dog-park';

/** Build FAQs only from details recorded on the listing. */
export function buildParkFAQs(park: DogPark): FAQItem[] {
  const faqs: FAQItem[] = [];
  const recordedHours = Object.entries(park.openingHours || {})
    .filter(([, hours]) => typeof hours === 'string' && hours.trim())
    .map(([day, hours]) => `${day}: ${hours}`);

  if (recordedHours.length > 0) {
    faqs.push({
      question: `What hours are listed for ${park.name}?`,
      answer: `The listing currently records these hours: ${recordedHours.join(', ')}. Confirm the schedule with the venue, especially for holidays or seasonal changes.`,
      category: 'hours',
    });
  }

  const amenities = Object.entries(park.amenities || {})
    .filter(([, value]) => value === true)
    .map(([key]) => formatAmenityForFAQ(key));

  if (amenities.length > 0) {
    faqs.push({
      question: `Which amenities are listed for ${park.name}?`,
      answer: `The directory listing reports: ${amenities.slice(0, 8).join(', ')}. Amenity information may change, so confirm details with the venue before visiting.`,
      category: 'facilities',
    });
  }

  if (park.pricing?.pricingDetails?.trim()) {
    faqs.push({
      question: `What pricing information is listed for ${park.name}?`,
      answer: `The listing reports: ${park.pricing.pricingDetails.trim()}. Check with the venue for current rates, restrictions, and fees.`,
      category: 'pricing',
    });
  }

  const recordedRequirements = [
    park.rules?.vaccinationsRequired && 'vaccinations are required',
    park.rules?.spayNeuterRequired && 'spay/neuter requirements apply',
    park.rules?.temperamentTestRequired && 'a temperament test is required',
  ].filter(Boolean);

  if (recordedRequirements.length > 0) {
    faqs.push({
      question: `What entry requirements are listed for ${park.name}?`,
      answer: `The listing records that ${recordedRequirements.join(', ')}. Contact the venue to confirm its current rules before visiting.`,
      category: 'requirements',
    });
  }

  return faqs;
}

export function getParkFAQs(park: DogPark): FAQItem[] {
  // The static imports include templated FAQ copy that is not sourced from each venue.
  const providedFAQs: FAQItem[] = park.source === 'static'
    ? []
    : (park.faqs || []).map((faq) => ({
        question: faq.question,
        answer: faq.answer,
        category: 'general',
      }));
  return providedFAQs.length > 0 ? providedFAQs : buildParkFAQs(park);
}

function formatAmenityForFAQ(key: string): string {
  const amenityNames: Record<string, string> = {
    parking: 'parking',
    waterFountains: 'water fountains',
    shade: 'shade',
    seating: 'seating',
    smallDogArea: 'a small dog area',
    largeDogArea: 'a large dog area',
    agilityCourse: 'an agility course',
    swimming: 'a swimming area',
    dogWashStation: 'a dog wash station',
    restrooms: 'restrooms',
    handicapAccess: 'accessible facilities',
    lighting: 'lighting',
    fencing: 'fencing',
    grooming: 'grooming',
    daycare: 'daycare',
    training: 'training',
    climateControl: 'climate control',
  };

  return amenityNames[key] || key.replace(/([A-Z])/g, ' $1').toLowerCase().trim();
}
