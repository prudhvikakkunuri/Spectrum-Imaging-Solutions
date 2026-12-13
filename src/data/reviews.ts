export interface GoogleReview {
  id: string;
  author: string;
  badge?: string;
  rating: number;
  timeframe: string;
  quote: string;
}

export const GOOGLE_REVIEWS_SUMMARY = {
  ratingValue: "4.8",
  reviewCount: "17",
  sourceLabel: "Google Maps",
  mapsSearchUrl:
    "https://www.google.com/maps/search/Spectrum+Imaging+Narayanguda+Hyderabad",
} as const;

/**
 * Verbatim public Google Maps reviews observed directly on Spectrum Imaging's
 * Narayanguda, Hyderabad Google Maps listing.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "review-nagender-singh",
    author: "Nagender Singh",
    badge: "Google Local Guide",
    rating: 5,
    timeframe: "7 months ago",
    quote:
      "One stop destination for all large format & offset printing and signage solutions",
  },
  {
    id: "review-anil-sarvaria",
    author: "Anil Sarvaria",
    badge: "Google Local Guide",
    rating: 5,
    timeframe: "7 years ago",
    quote: "Quick service and best price",
  },
  {
    id: "review-rajarajeshwari",
    author: "Rajarajeshwari Construction Co",
    badge: "Google Local Guide",
    rating: 5,
    timeframe: "7 years ago",
    quote: "Quality service with in time deliveries....",
  },
];
