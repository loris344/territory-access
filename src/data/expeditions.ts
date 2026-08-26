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

// Rebuilt (2026-08-26) under the new wildlife/nature category taxonomy (see
// src/data/categories.ts). Mirrors the live Supabase rows for the sitemap /
// static-export fallback — see the "adding-tours-architecture" pattern. Keep
// in sync by hand whenever a tour is added/edited via a migration or /admin.
export const expeditions: Expedition[] = [
  {
    id: "1",
    name: "Primates & Canopy Dynamics",
    slug: "borneo-primates-canopy-dynamics",
    location: "Kinabatangan River & Tabin Wildlife Reserve",
    country: "Malaysia",
    continent: "Asia",
    coordinates: [118.35, 5.5],
    start_date: "2027-03-06",
    end_date: "2027-03-14",
    duration_days: 9,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 4300,
    intensity_level: "Medium",
    intensity_type: "tracking",
    difficulty_level: "medium",
    category_primary: "wildlife",
    category_secondary: ["ecosystems-conservation"],
    tags: ["Tracking", "Wildlife Photography", "Big Mammals", "Forests", "Conservation"],
    short_description:
      "9 days studying 10 sympatric primate species, wild orangutans, proboscis monkeys, Müller's gibbons, Hose's langurs, and pygmy elephants, along Borneo's Kinabatangan River and Tabin forest, by silent electric boat and fixed hide.",
    long_description:
      "9-day behavioral-study expedition through the lower Kinabatangan floodplain and Tabin Wildlife Reserve in Sabah, Malaysian Borneo, tracking one of the densest concentrations of sympatric primates on Earth: wild orangutans, proboscis monkeys, Müller's Bornean gibbons and Hose's langurs, alongside six further species sharing the same canopy, plus Borneo's pygmy elephants moving through Tabin's forest corridors. Movement is by silent electric boat along the Kinabatangan's secondary tributaries and oxbow lakes, where a combustion engine would scatter wildlife before it's ever seen, supplemented by long sessions in fixed hides positioned on known feeding and crossing routes. Days are structured around dawn and dusk activity windows, when primate troops move and vocalize most, with data logged on individual identification, canopy-layer use and interspecies proximity. Led by Dr. Aisyah Rahman, a Sabah-based primatologist and field eco-ethologist with 11 years studying sympatric primate communities along the Kinabatangan, and a research affiliate of the Danau Girang Field Centre.",
    storytelling:
      "Ten primate species share this stretch of forest, which is rare anywhere on Earth, and the question this expedition asks is simple: how do they divide up the same canopy without competing each other out. You'll spend your mornings on a silent electric boat easing along tributaries too narrow for engine traffic, watching a proboscis monkey troop cross the water in front of a gibbon's dawn call, and your afternoons in a fixed hide, still and patient, while pygmy elephants move through Tabin's undergrowth on their own schedule, not yours.\n\nYou won't be a passenger. You'll help log which individuals you're seeing, track canopy-height use between species, and learn to read the forest the way Dr. Rahman's team does after a decade of fieldwork here, orangutan nests, feeding scars, the specific alarm calls that mean something is moving nearby. Sightings are excellent on the Kinabatangan, among the best in Borneo, but this is fieldwork, not a drive-by safari: the reward is understanding how this canopy actually works, not just a checklist of animals seen.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    faqs: [
      {
        question: "Will I actually see all 10 primate species?",
        answer:
          "The lower Kinabatangan has one of the highest densities of sympatric primates anywhere in Borneo, and most groups see the large majority across 9 days, but wild animals are never guaranteed. Orangutans, proboscis monkeys, gibbons and Hose's langurs are the headline four; the other six (macaques, langurs, tarsiers, slow loris) turn up through the boat and hide sessions as the days progress.",
      },
      {
        question: "What are the silent electric boats and fixed hides actually like?",
        answer:
          "The electric boats replace the diesel longtails most river tours use, they're quieter, so wildlife doesn't scatter before you're close enough to observe behavior rather than just a fleeing silhouette. Fixed hides are simple covered platforms positioned on known feeding or crossing routes, sessions typically run 2-3 hours at dawn or dusk when activity peaks.",
      },
      {
        question: "Do I need prior wildlife-tracking or photography experience?",
        answer:
          "No. Dr. Rahman's team briefs every session and teaches identification and behavioral logging as you go. A telephoto lens helps if you want strong photos, but the expedition is built around observation and data-logging, not a guided photo workshop.",
      },
      {
        question: "What permits are needed for Kinabatangan and Tabin?",
        answer:
          "Both sit inside Sabah Wildlife Department-protected reserves requiring entry permits. We handle the full application, all reserve entry fees and boat/hide access as part of your booking.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Sandakan", description: "Airport pickup in Sandakan and transfer to the hotel. Evening mission briefing on the 10-species survey and the study protocol.", latitude: 5.8402, longitude: 118.1179, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sandakan_Sabah_View-from-Harbour-Mall-01.jpg/1280px-Sandakan_Sabah_View-from-Harbour-Mall-01.jpg" },
      { day_number: 2, title: "Into the Kinabatangan floodplain", description: "Drive to Sukau on the lower Kinabatangan River. First silent electric boat session on the main river at dusk, orangutan and proboscis monkey sightings along the fringing forest.", latitude: 5.5088, longitude: 118.3746, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/View_from_our_hut_%2811464992416%29.jpg/1280px-View_from_our_hut_%2811464992416%29.jpg" },
      { day_number: 3, title: "Secondary tributaries: first full tracking day", description: "Dawn and dusk boat sessions on the narrow Menanggul and Resang tributaries, individual identification of proboscis monkey troops and Müller's gibbon call-tracking.", latitude: 5.47, longitude: 118.32, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg/1280px-Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg" },
      { day_number: 4, title: "Oxbow lakes & fixed hides", description: "Full-day fixed hide session on an oxbow lake known for orangutan feeding activity, logging canopy-layer use and interspecies proximity between species sharing the same trees.", latitude: 5.416, longitude: 118.033, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Kutai_Orangutan_2008.jpg/1280px-Kutai_Orangutan_2008.jpg" },
      { day_number: 5, title: "Deep Kinabatangan & night walk", description: "Boat deployment into the deepest accessible tributaries with Dr. Rahman's team, followed by a guided night walk for nocturnal primates: western tarsier and slow loris.", latitude: 5.45, longitude: 118.15, image_url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stavenn_Tarsius_bancanus_00.jpg" },
      { day_number: 6, title: "Transfer to Tabin Wildlife Reserve", description: "Overland transfer to Tabin, Sabah's largest wildlife reserve. Afternoon forest walk to Tabin's mud volcano, a mineral site that draws pygmy elephants and other mammals.", latitude: 5.35, longitude: 118.5, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Tabin_Wildlife_Reserve_%2814839986368%29.jpg/1280px-Tabin_Wildlife_Reserve_%2814839986368%29.jpg" },
      { day_number: 7, title: "Tabin: pygmy elephant tracking", description: "Full day tracking pygmy elephant herds through Tabin's forest corridors on foot with local trackers, reading trail signs, dung analysis and feeding damage to estimate herd movement.", latitude: 5.2, longitude: 118.65, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg/1280px-Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg" },
      { day_number: 8, title: "Tabin: Hose's langur & final data session", description: "Dawn fixed hide session at a known waterhole for Hose's langur and other canopy species, followed by an afternoon data-compilation debrief with Dr. Rahman on the week's sympatric-species findings.", latitude: 5.23, longitude: 118.62, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg/1280px-Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg" },
      { day_number: 9, title: "Departure", description: "Transfer to Sandakan airport. End of expedition.", latitude: 5.8402, longitude: 118.1179, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg/1280px-Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg" },
    ],
    inclusions: [
      "Full-board accommodation (shared twin room), Day 1 to Day 9: riverside lodge in Kinabatangan and Tabin Wildlife Reserve lodge",
      "Lead primatologist Dr. Aisyah Rahman and local boat/tracking spotters",
      "Silent electric boat river sessions and fixed hide access",
      "Private group ground transport for the 8-person group, Sandakan to Kinabatangan to Tabin and return",
      "All Sabah Wildlife Department permits and reserve entry fees",
      "Shared field kit: binoculars and species identification guides",
    ],
    exclusions: [
      "International and domestic flights to Sandakan",
      "Travel insurance",
      "Alcoholic drinks",
      "Personal photography equipment (telephoto lenses)",
      "Tips",
    ],
    dates: [
      { id: "1", start_date: "2027-03-06", end_date: "2027-03-14", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "2",
    name: "Ladakh – Ghost of the Himalaya",
    slug: "ladakh-snow-leopard-quest",
    location: "Leh Valley, Uley, Saspoche & Hemis Shukpachan",
    country: "India",
    continent: "Asia",
    coordinates: [77.6, 34.15],
    start_date: "2027-01-15",
    end_date: "2027-01-22",
    duration_days: 8,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 3250,
    intensity_level: "Extreme",
    intensity_type: "tracking",
    difficulty_level: "hard",
    category_primary: "wildlife",
    category_secondary: ["earth-extreme", "human-wilderness"],
    tags: ["Tracking", "Wildlife Photography", "Big Mammals", "Mountains", "Indigenous Knowledge"],
    short_description:
      "8 days tracking the snow leopard through Ladakh's winter valleys at -25°C, guided by a veteran Ladakhi naturalist and a network of ridge-top spotters.",
    long_description:
      "8-day winter expedition into the high valleys of Ladakh in search of Panthera uncia, the snow leopard. Based out of Leh and the villages of Uley, Saspoche and Hemis Shukpachan, the mission is to identify the cat's travel corridors, read fresh signs in the snow (tracks, scent-marking, kill sites) and document its interaction with the blue sheep, ibex and Ladakh urial that share these slopes. Days are built around long vigils on tripods and spotting scopes, scanning rock faces from fixed observation posts while a network of local spotters relays sightings across the ridgelines. Nights are spent in traditional homestays heated by wood-burning bukhari stoves, with water managed by hand in a landscape that's frozen solid. Led by Rigzen Mingyur, a Ladakhi naturalist and tracker with over 13 years of winter fieldwork in the region, LMGA member and contributor to local conservation and Ice Stupa projects.",
    storytelling:
      "Every winter, as temperatures in Ladakh's high valleys drop past -25°C, the snow leopard becomes easier to find, not because it moves less, but because the snow finally tells you where it's been. This is not a wildlife safari with guaranteed sightings and a vehicle window between you and the animal. It's a tracking mission: reading fresh prints on a rock ledge at 4,000m, scanning a scree slope for hours through a shared spotting scope, learning to recognize scent-marks and kill sites the way Rigzen Mingyur and his spotters do.\n\nYou won't be a passenger. You'll take turns on the scopes, help interpret terrain with the guide team, and live at the pace the mountain and the cold impose: wood-stove evenings in a Ladakhi home, water hauled and managed by hand, layers on layers against the wind. What you're chasing is genuinely elusive. The reward isn't a guarantee, it's the chance to do the work that makes a sighting mean something.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    faqs: [
      {
        question: "How likely am I to actually see a snow leopard?",
        answer:
          "This is real wildlife tracking, not a zoo. Ladakh's winter valleys have one of the highest sighting rates for snow leopards anywhere in the world thanks to snow-driven movement and Rigzen's spotter network, but no sighting is ever guaranteed. Expect long, cold vigils and be honest with yourself about that going in.",
      },
      {
        question: "How cold does it get, and what should I bring?",
        answer:
          "Night temperatures in Uley and the surrounding valleys can drop to -25°C. We provide emergency oxygen and a high-altitude medical kit, but a proper expedition-grade sleeping bag and technical thermal layers are on you, we'll send a detailed packing list once you're confirmed.",
      },
      {
        question: "Do I need mountaineering or photography experience?",
        answer:
          "No technical climbing is required, this is walking and standing at altitude, not scrambling. Photography experience helps if you want to bring a long lens, but the expedition itself is built around patient observation, not a guided photo workshop.",
      },
      {
        question: "What permits are needed for Ladakh?",
        answer:
          "Uley, Saspoche and Hemis Shukpachan sit inside a restricted border zone requiring an Inner Line Permit. We handle the full application, all entry fees and local community taxes as part of your booking.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival & Acclimatization in Leh (3,500m)", description: "Airport pickup in Leh and transfer to the hotel, followed by a strict rest-and-acclimatization protocol for the first day at altitude. Mission briefing in the evening, then a short walk through Leh's old town.", latitude: 34.1526, longitude: 77.5771, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg/1280px-India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg" },
      { day_number: 2, title: "Valley Morphology & Cultural Immersion", description: "Visit to the 17th-century Thiksey Gompa monastery and the Shanti Stupa, alongside a topographic reading of the Ladakh range to understand the leopard's likely corridors. Second day of physiological acclimatization before heading into the field.", latitude: 34.0559, longitude: 77.6837, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Thiksey_Monastery%2C_Ladakh_02.jpg/1280px-Thiksey_Monastery%2C_Ladakh_02.jpg" },
      { day_number: 3, title: "Ascent to the Quest Zone: Uley (4,000m)", description: "Drive into the steep Uley valley, historic territory of the snow leopard, and deployment of the first spotting sessions with the local team. Settling into traditional village homestays, with an evening debrief around the wood-burning bukhari stove.", latitude: 34.23, longitude: 77.28, image_url: "https://upload.wikimedia.org/wikipedia/commons/5/50/Sham_Valley_Ladakh.jpg" },
      { day_number: 4, title: "Uley: First Full Tracking Day", description: "Dawn glassing session on Uley's rock faces, reading fresh tracks and scent-marks in the snow, and observation of the blue sheep herds that graze the corniches the leopard hunts.", latitude: 34.235, longitude: 77.275, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg/1280px-A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg" },
      { day_number: 5, title: "Saspoche Ridge", description: "Move to the neighboring Saspoche valley for an extended vigil from a fixed observation post, with the spotter network relaying sightings by radio along the ridgeline.", latitude: 34.2, longitude: 77.32, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Pseudois_nayaur_137331313.jpg/1280px-Pseudois_nayaur_137331313.jpg" },
      { day_number: 6, title: "Hemis Shukpachan", description: "Trek into the side valleys around Hemis Shukpachan, long tripod-mounted scanning sessions, and analysis of predation remains and territorial markings found along the way.", latitude: 34.28, longitude: 77.15, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chadar_trek_01.jpg/1280px-Chadar_trek_01.jpg" },
      { day_number: 7, title: "Uley: Final Push", description: "Return to Uley's known corridors for one last concentrated search, with an extended dusk-to-dawn watch timed to the leopard's peak activity window.", latitude: 34.232, longitude: 77.278, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Schneeleopardenspur.jpg/1280px-Schneeleopardenspur.jpg" },
      { day_number: 8, title: "Mission Close & Departure", description: "Transfer to Leh airport for the return flight. End of expedition.", latitude: 34.1526, longitude: 77.5771, image_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Leh_Market_Square_%2848975337958%29.jpg/1280px-Leh_Market_Square_%2848975337958%29.jpg" },
    ],
    inclusions: [
      "Full-board accommodation (shared double room), Day 1 to Day 8: all meals, field snacks and tea included",
      "Lead naturalist Rigzen Mingyur and his team of local ridge spotters",
      "Shared observation gear: professional spotting scopes and high-precision binoculars",
      "Private group ground transport for the 8-person group, Day 1 to Day 8",
      "High-altitude medical safety: emergency oxygen bottles and a high-altitude medical kit",
      "All restricted-area permits (Inner Line Permits), entry fees and local community taxes",
    ],
    exclusions: [
      "International and domestic flights to Leh",
      "Mandatory high-altitude travel insurance / medical evacuation cover",
      "Personal porters for heavy photo equipment (available on request)",
      "Personal cold-weather gear: expedition-grade sleeping bag, technical thermal clothing, telephoto lenses >= 400mm",
    ],
    dates: [
      { id: "1", start_date: "2027-01-15", end_date: "2027-01-22", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
];
