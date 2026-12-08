import { FAQItem } from '@/types/faq';

export function buildDefaultFAQs(
  cityName: string,
  parkCount: number,
  indoorParkCount?: number,
): FAQItem[] {
  const isNationalDirectory = cityName.toLowerCase() === 'the united states';
  const listingAnswer = isNationalDirectory
    ? 'The directory changes as venues are added and updated. Browse the current listings and use the search filters to find options in your area.'
    : `The directory currently lists ${parkCount} dog-friendly venue${parkCount === 1 ? '' : 's'} in ${cityName}. Listings can include parks, indoor play spaces, training, daycare, and other dog-friendly businesses; use the category filters to narrow the results.`;

  const indoorAnswer =
    indoorParkCount === undefined
      ? 'Use the Indoor Dog Park filter on the directory to see the indoor venues currently listed for this area. Confirm the facility setup and visit policies with the venue before going.'
      : indoorParkCount > 0
        ? `The directory currently lists ${indoorParkCount} venue${indoorParkCount === 1 ? '' : 's'} categorized as an indoor dog park in ${cityName}. Confirm the facility setup and visit policies with the venue before going.`
        : `There are no venues currently categorized as indoor dog parks in ${cityName}. Check nearby city listings or use the submission form to suggest a venue for review.`;

  return [
    {
      question: isNationalDirectory
        ? 'How do I find dog-friendly venues near me?'
        : `How many dog-friendly venues are listed in ${cityName}?`,
      answer: listingAnswer,
      category: 'general',
      popular: true,
    },
    {
      question: `Are indoor dog park listings available in ${cityName}?`,
      answer: indoorAnswer,
      category: 'facilities',
      popular: true,
    },
    {
      question: 'How can I check a venue’s current hours, prices, and rules?',
      answer:
        'Open the venue listing for the details currently available, then confirm hours, admission, and entry requirements with the venue’s own website or phone number. These details can change.',
      category: 'planning',
    },
    {
      question: 'How can I add or update a venue listing?',
      answer:
        'Use the List Your Park form to submit a venue or send updated details. Submissions are reviewed before they appear in the directory.',
      category: 'general',
    },
  ];
}
