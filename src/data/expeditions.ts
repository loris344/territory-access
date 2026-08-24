export interface ExpeditionDay {
  day_number: number;
  title: string;
  description: string;
  latitude?: number;
  longitude?: number;
  image_url?: string;
}

export interface Testimonial {
  name: string;
  detail: string;
  quote: string;
  image_url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ExpeditionDate {
  id: string;
  start_date: string;
  end_date: string;
  capacity_max: number;
  spots_taken: number;
  status: "open" | "limited" | "closed" | "cancelled" | "postponed";
}

export interface Expedition {
  id: string;
  name: string;
  slug: string;
  location: string;
  country: string;
  continent: string;
  coordinates: [number, number]; // [longitude, latitude]
  start_date: string;
  end_date: string;
  duration_days: number;
  capacity_max: number;
  spots_taken: number;
  price_usd: number;
  intensity_level: string;
  intensity_type: string;
  difficulty_level: string;
  category_primary?: string;
  category_secondary?: string[];
  tags?: string[];
  short_description: string;
  long_description: string;
  storytelling?: string;
  status: "open" | "limited" | "closed" | "cancelled" | "postponed";
  cancellation_reason?: string;
  expedition_status: string;
  hero_image_url?: string;
  hero_image_position?: string;
  travelers_count?: number;
  deposit_required?: boolean;
  deposit_amount_usd?: number;
  testimonials?: Testimonial[];
  faqs?: FAQItem[];
  itinerary: ExpeditionDay[];
  inclusions: string[];
  exclusions: string[];
  dates?: ExpeditionDate[];
}

// Empty (2026-08-24): the catalog was wiped to restart under the new
// wildlife/nature category taxonomy (see src/data/categories.ts). New tours
// are seeded via /admin or a migration, then mirrored here for the sitemap /
// static-export fallback — see the "adding-tours-architecture" pattern.
export const expeditions: Expedition[] = [];
