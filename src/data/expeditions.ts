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

const defaultInclusions = ["All meals", "All drinks (water and soft drinks)", "All ground transport", "English-speaking local tour guide", "Ligne Rouge Tours tour leader", "Visa support documents", "All entry fees to sites", "Airport transfers"];
const defaultExclusions = ["Round-trip airfare", "Travel insurance", "Visa fees", "Tips", "Personal spending money"];

// Only these two remain (2026-08-23): every other tour was removed from the
// catalog, but these two stay so their landing pages (/lp/mongolia,
// /lp/transnistria) keep working — is_hidden gates both a tour's visibility
// AND its landing page, so there's no way to delete the tour without also
// breaking the page. See 20260823181000_delete_new_catalog.sql.
export const expeditions: Expedition[] = [
  {
    id: "6",
    name: "Mongolia – No Roads",
    slug: "altai-mongolia-eagle-hunters",
    location: "Gobi Desert & Central Steppe",
    country: "Mongolia",
    continent: "Central Asia",
    coordinates: [103.5, 43.5],
    start_date: "2026-09-06",
    end_date: "2026-09-17",
    duration_days: 12,
    capacity_max: 10,
    spots_taken: 0,
    price_usd: 3190,
    intensity_level: "Hard",
    intensity_type: "nomadic",
    difficulty_level: "hard",
    short_description: "12 days off-road through the Gobi and the steppe, by 4x4, horse and on foot, sleeping in gers and isolated camps.",
    long_description: "12-day expedition through the Gobi Desert and the central steppe with no fixed roads to follow: long 4x4 days navigating by landmark, stretches on horseback across open grassland, nights in family gers and isolated camps under some of the clearest night skies on Earth. The near-total absence of tourism infrastructure here is exactly the point — this is Mongolia the way herders still live it, not a circuit built for buses.",
    status: "open",
    expedition_status: "upcoming",
    itinerary: [
      { day_number: 1, title: "Arrival Ulaanbaatar", description: "Briefing, gear check, last supplies before leaving the paved road behind." },
      { day_number: 2, title: "Into the Steppe", description: "Long drive south, first ger camp with a nomadic family." },
      { day_number: 3, title: "Baga Gazriin Chuluu", description: "Granite rock formations and hidden temple ruins, off-road navigation practice." },
      { day_number: 4, title: "Deeper into the Gobi", description: "Full driving day with no fixed track, reading the land like the drivers do." },
      { day_number: 5, title: "Yolyn Am Canyon", description: "Walk into a canyon that holds ice well into summer, surrounded by desert." },
      { day_number: 6, title: "Flaming Cliffs", description: "Sunset at the Bayanzag cliffs, where the first dinosaur eggs were ever found." },
      { day_number: 7, title: "Khongoryn Els", description: "Arrival at the singing dunes, on-foot climb to the ridge at sunset." },
      { day_number: 8, title: "Horseback on the Steppe", description: "A full day on horseback across open grassland with a local family." },
      { day_number: 9, title: "Nomadic Life", description: "Helping with herding and daily camp life, a night entirely off any track." },
      { day_number: 10, title: "Orkhon Valley", description: "Long drive north into greener country, waterfalls and ancient burial mounds." },
      { day_number: 11, title: "Kharkhorin", description: "The ruins of the old Mongol capital, monastery visit." },
      { day_number: 12, title: "Return to Ulaanbaatar", description: "Final drive back, debrief. End of expedition." },
    ],
    inclusions: defaultInclusions,
    exclusions: defaultExclusions,
  },
  {
    id: "7",
    name: "Transnistria – A Soviet Time Capsule",
    slug: "transnistria-soviet-ghost-state",
    location: "Chisinau & Tiraspol",
    country: "Moldova & Transnistria",
    continent: "Europe",
    coordinates: [29.7587, 46.8481],
    start_date: "2026-08-14",
    end_date: "2026-08-18",
    duration_days: 5,
    capacity_max: 14,
    spots_taken: 0,
    price_usd: 1160,
    intensity_level: "Easy",
    intensity_type: "political",
    difficulty_level: "easy",
    short_description: "5 days between Chisinau and a Soviet-era time capsule most people don't know exists.",
    long_description: "5 days across Moldova and Transnistria: Chisinau's Soviet-tinged capital and underground wine cellars, then Tiraspol and Bender's Soviet-era streets frozen in time, the historic Bender Fortress, a local distillery, and a guided shooting range session, a fascinating look at how an unrecognized state actually functions day to day.",
    status: "open",
    expedition_status: "upcoming",
    itinerary: [
      { day_number: 1, title: "Arrival in Chisinau", description: "A first walk through Moldova's Soviet-tinged capital: wide boulevards, local markets, and a first taste of the country's food and wine." },
      { day_number: 2, title: "Underground Wine Cellars", description: "A day trip to one of Moldova's famous underground wine cities, dug decades ago and stretching for kilometers, followed by free time back in Chisinau." },
      { day_number: 3, title: "Crossing into Transnistria", description: "A land crossing into Transnistria, with registration handled by our local fixer, and a first walk through Tiraspol, past Soviet statues and government buildings frozen in time." },
      { day_number: 4, title: "Bender & Local Life", description: "The historic Bender Fortress with a local historian, followed by a visit to a local distillery and a guided session at a licensed shooting range." },
      { day_number: 5, title: "Departure", description: "Back to Chisinau for departure, with a final conversation on how this unusual, unrecognized state actually works day to day." },
    ],
    inclusions: defaultInclusions,
    exclusions: defaultExclusions,
  },
];

export function getExpeditionBySlug(slug: string): Expedition | undefined {
  return expeditions.find((e) => e.slug === slug);
}

export function getActiveExpeditions(): Expedition[] {
  return expeditions.filter((e) => e.status !== "closed");
}
