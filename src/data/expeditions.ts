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
  {
    id: "3",
    name: "Carpathians – Wolf Country",
    slug: "carpathian-wolf-tracking",
    location: "Piatra Craiului & Făgăraș foothills, Zărnești",
    country: "Romania",
    continent: "Europe",
    coordinates: [25.29, 45.53],
    start_date: "2027-02-05",
    end_date: "2027-02-11",
    duration_days: 7,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 2400,
    intensity_level: "Hard",
    intensity_type: "tracking",
    difficulty_level: "medium",
    category_primary: "wildlife",
    category_secondary: ["human-wilderness", "earth-extreme"],
    tags: ["Tracking", "Big Mammals", "Wildlife Photography", "Mountains", "Field Techniques"],
    short_description:
      "7 days on foot in the snowbound foothills of the Piatra Craiului and Făgăraș ranges, reading fresh wolf sign with a Romanian field biologist who has followed these packs for 15 years.",
    long_description:
      "7-day winter tracking expedition through the forested foothills of the southern Carpathians, home to one of Europe's largest surviving wolf populations. Based out of Zărnești, the mission is to locate the territorial boundaries of two known packs, read tracks, scat, and scent-marking posts in fresh snow, and set up trail cameras along the game corridors linking the Piatra Craiului and Făgăraș massifs. Days are spent moving quietly through beech and spruce forest on snowshoes, checking camera traps placed on prior visits, and building a picture of pack movement from sign alone, no baiting, no playback calls. Evenings are spent in a mountain guesthouse reviewing the day's camera trap footage and GPS tracks. Led by Andrei Comșa, a Romanian wildlife biologist and field tracker with 15 years documenting wolf, lynx, and brown bear movement in this range, and a long-standing field contact of the local carnivore monitoring network.",
    storytelling:
      "Romania holds more wild wolves than almost anywhere else in Europe, and almost none of them are ever seen. What you can see, if you know how to look, is everything they leave behind: a print pressed into fresh snow before the wind fills it in, a scent post scratched into the base of a fir tree, a deer carcass picked over and abandoned in a streambed. Andrei Comșa has spent fifteen winters reading exactly this kind of evidence, and for a week you'll learn to read it with him.\n\nThis isn't a hide-and-wait wildlife watch. You'll be moving on snowshoes for hours at a stretch, checking trail cameras placed weeks earlier, cross-referencing fresh sign against known territory maps, and helping decide where the pack has likely moved next. The forest is cold, the pace is real, and a sighting is never promised. What is certain is that you'll leave understanding a landscape most visitors only drive past, and knowing exactly what a healthy wolf population's fingerprint looks like on snow.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/carpathian-wolves-hero.jpg",
    faqs: [
      {
        question: "Will I actually see a wolf?",
        answer:
          "Direct sightings are rare and never guaranteed, wolves in this region are shy and mostly nocturnal. What is near-certain is fresh tracks, scat, scent posts, and trail camera footage. Some groups do get a distant visual, treat it as a bonus, not the goal.",
      },
      {
        question: "How physically demanding is this?",
        answer:
          "You will snowshoe 8-12km on most days over uneven forest terrain at moderate elevation (up to 1,600m). No technical climbing, but you should be comfortable being on your feet in the cold for a full day.",
      },
      {
        question: "What is the coldest it gets?",
        answer:
          "Daytime temperatures in the foothills typically sit between -5 and -12°C in February, colder at higher elevation. A detailed cold-weather packing list is sent once you are confirmed.",
      },
      {
        question: "Do you use bait or calls to attract the wolves?",
        answer:
          "No. This is sign-based tracking and passive trail camera monitoring only, consistent with the local conservation network's field protocols. We do not use bait, calls, or scent lures.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Brașov & Transfer to Zărnești", description: "Airport pickup in Brașov and transfer to the mountain guesthouse in Zărnești, gateway to the Piatra Craiului range. Evening mission briefing with Andrei Comșa and gear check for snowshoes and cold-weather layers.", latitude: 45.6427, longitude: 25.5887, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Piata_Sfatului_Brasov_Ro.jpg?width=1280" },
      { day_number: 2, title: "Tracking Fundamentals & First Sign", description: "Field session on identifying wolf, lynx, and fox tracks in snow, followed by a first outing along known travel corridors on the valley floor to find fresh sign and place the trip's first trail cameras.", latitude: 45.5333, longitude: 25.2833, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/La_Zaplaz,_Piatra_Craiului.jpg?width=1280" },
      { day_number: 3, title: "Piatra Craiului Foothills", description: "Full day snowshoeing the forested foothills of Piatra Craiului, checking trail cameras placed on prior surveys and mapping territorial scent-marking posts found along the route.", latitude: 45.5, longitude: 25.22, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/01_Magura,_Romania_-_Piatra_Craiului_mountains.jpg?width=1280" },
      { day_number: 4, title: "Reading a Kill Site", description: "Investigation of a recent predation site reported by local shepherds, assessing species, timing, and pack size from remains and surrounding tracks. Afternoon camera trap retrieval and footage review.", latitude: 45.48, longitude: 25.26, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Piatra_Craiului_-_La_Om_1.jpg?width=1280" },
      { day_number: 5, title: "Făgăraș Corridor", description: "Move to the wildlife corridor linking Piatra Craiului to the Făgăraș range, historically used by dispersing wolves, and a full day of sign-based survey along the connecting ridgeline.", latitude: 45.4, longitude: 24.7, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/F%C4%83g%C4%83ra%C8%99_Mountains,_Romania_-_Panoramic_view_(cropped).jpg?width=1280" },
      { day_number: 6, title: "Final Push & Camera Retrieval", description: "Return to the two most active camera sites for final footage retrieval and a last full day tracking, followed by an evening review of the week's complete sign map with Andrei.", latitude: 45.51, longitude: 25.24, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Wolves_walk_in_the_beautiful_autumn_landscape_and_light_in_Kuhmo,_Finland._4K_HDR_01.png?width=1280" },
      { day_number: 7, title: "Departure", description: "Transfer to Brașov airport for the return flight. End of expedition.", latitude: 45.6427, longitude: 25.5887, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Piata_Sfatului_Brasov_Ro.jpg?width=1280" },
    ],
    inclusions: [
      "Full-board accommodation (shared double room) in a Zărnești mountain guesthouse, Day 1 to Day 7",
      "Lead field biologist Andrei Comșa for the full expedition",
      "Snowshoes, trail cameras, and GPS tracking equipment",
      "Private ground transport for the 8-person group, Day 1 to Day 7",
      "All local carnivore monitoring network access and field permits",
    ],
    exclusions: [
      "International flights to Brașov / Bucharest",
      "Travel insurance",
      "Personal cold-weather gear and telephoto camera equipment",
    ],
    dates: [
      { id: "1", start_date: "2027-02-05", end_date: "2027-02-11", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "4",
    name: "Nyae Nyae – The Last Trackers",
    slug: "kalahari-ancestral-tracking",
    location: "Nyae Nyae Conservancy, Tsumkwe",
    country: "Namibia",
    continent: "Africa",
    coordinates: [20.58, -19.6],
    start_date: "2027-08-10",
    end_date: "2027-08-17",
    duration_days: 8,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 3600,
    intensity_level: "Medium",
    intensity_type: "ancestral",
    difficulty_level: "medium",
    category_primary: "human-wilderness",
    category_secondary: ["wildlife", "earth-extreme"],
    tags: ["Indigenous Knowledge", "Tracking", "Field Techniques", "Deserts", "Big Mammals"],
    short_description:
      "8 days learning persistence tracking on foot with Ju/'hoansi trackers in the Nyae Nyae Conservancy, one of the last places this skill is still taught and practiced daily.",
    long_description:
      "8-day immersion into persistence tracking with Ju/'hoansi trackers of the Nyae Nyae Conservancy in Namibia's eastern Kalahari, among the last communities where this skill is still transmitted from elder to child rather than reconstructed from books. Based out of a bush camp near Tsumkwe, days are spent on foot in the dry Kalahari scrubland, following kudu, gemsbok, and porcupine spoor across sand that holds a track for hours, and learning to read gait, age, and direction of travel the way the trackers themselves were taught as children. The trip is built around Gao Xontae, a Ju/'hoansi master tracker and certified CyberTracker evaluator who has spent over 20 years both practicing and formally teaching this tradition to visiting researchers and conservation staff. Nights are spent around a fire at the community-run camp, with translated conversation about the tracking tradition and its place in Ju/'hoansi life today.",
    storytelling:
      "A track in dry Kalahari sand tells a Ju/'hoansi tracker almost everything: what animal, how long ago, how fast it was moving, whether it was alarmed. This is not folklore, it's a rigorous, testable skill, formal enough that international conservation programs now certify trackers through the CyberTracker system, and Gao Xontae is one of the people doing the certifying.\n\nFor eight days you'll walk with him and his fellow trackers across the Nyae Nyae Conservancy's communal land, not as a spectator on a game drive but as someone learning to actually see what they see: the difference between a walking and a running gait, how wind and heat age a print, how to guess an animal's next move from the shape of the ground ahead. It's slow, precise, physically real work, done on foot in Kalahari heat, and it puts you inside a knowledge system that very few outsiders ever get access to on its own terms.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/kalahari-san-tracking-hero.jpg",
    faqs: [
      {
        question: "Is this trip run with the consent and benefit of the Ju/'hoansi community?",
        answer:
          "Yes. The Nyae Nyae Conservancy is community-owned and community-run land, the trackers are conservancy members working in their professional capacity, and camp fees and guiding fees are paid directly into the conservancy structure.",
      },
      {
        question: "How much walking is involved, and in what conditions?",
        answer:
          "Expect 10-15km of walking most days on sand and light scrub, in dry-season daytime heat that can reach 30°C plus. Early starts keep the hardest walking in the cooler morning hours.",
      },
      {
        question: "Do I need prior tracking experience?",
        answer:
          "No. The trip is designed to teach tracking from the ground up. You will start by learning to identify basic prints and gaits and build from there over the week.",
      },
      {
        question: "What language do the trackers speak, and how does communication work?",
        answer:
          "Ju/'hoansi trackers speak Ju/'hoan, a language with distinctive click consonants. A conservancy-employed translator accompanies the group throughout to translate tracking commentary and evening conversation.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Windhoek", description: "Arrival and overnight in Windhoek, briefing on the Nyae Nyae Conservancy and the week ahead.", latitude: -22.5609, longitude: 17.0658, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Downtown_Windhoek,_Independence_Avenue.jpg?width=1280" },
      { day_number: 2, title: "Transfer to Tsumkwe & Bush Camp", description: "Full-day drive east to Tsumkwe and the Nyae Nyae Conservancy, arriving at the community-run bush camp by evening. Welcome and introductions with Gao Xontae and the tracking team.", latitude: -19.6, longitude: 20.5, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/116_Sunset_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg?width=1280" },
      { day_number: 3, title: "Reading Ground: The Basics", description: "Foundational field session on gait, print anatomy, and aging tracks in Kalahari sand, practicing on known local animal trails near camp.", latitude: -19.61, longitude: 20.53, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_hunting.jpg?width=1280" },
      { day_number: 4, title: "First Follow: Kudu & Gemsbok", description: "First full tracking follow of kudu and gemsbok spoor across open scrubland, working in pairs with a tracker to interpret direction, speed, and likely destination.", latitude: -19.65, longitude: 20.6, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Gemsbok_(Oryx_gazella)_(6526128233).jpg?width=1280" },
      { day_number: 5, title: "Persistence Tracking Technique", description: "Extended session on persistence tracking, the technique of following an animal over hours by continuously re-reading sign, applied to a live follow through mixed terrain.", latitude: -19.7, longitude: 20.55, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_demostrating_bow_hunting,_Northern_Cape_(6252672423).jpg?width=1280" },
      { day_number: 6, title: "Porcupine & Small Game Sign", description: "Focus on smaller, more subtle sign: porcupine, honey badger, and ground-nesting bird tracks, sharpening the group's eye for detail before the harder tracks ahead.", latitude: -19.58, longitude: 20.48, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/South_African_Cape_Porcupine,_Hystrix_africaeaustralis;_porcupine_quills_close_up.JPG?width=1280" },
      { day_number: 7, title: "Full-Day Independent Follow", description: "Groups attempt an extended follow with minimal guidance from the trackers, applying the week's technique before a debrief comparing the group's read against the trackers' own.", latitude: -19.63, longitude: 20.56, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bushmen_hunters.jpg?width=1280" },
      { day_number: 8, title: "Departure", description: "Transfer back to Windhoek for the return flight. End of expedition.", latitude: -22.5609, longitude: 17.0658, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Downtown_Windhoek,_Independence_Avenue.jpg?width=1280" },
    ],
    inclusions: [
      "Full-board accommodation at the Nyae Nyae community bush camp, Day 2 to Day 8",
      "Lead tracker Gao Xontae and conservancy tracking team for the full field program",
      "Dedicated Ju/'hoan-English translator throughout",
      "Private ground transport including the Windhoek to Tsumkwe transfer",
      "All Nyae Nyae Conservancy access and community guiding fees",
    ],
    exclusions: [
      "International flights to Windhoek",
      "Travel insurance",
      "Personal sun protection, hydration gear, and camera equipment",
    ],
    dates: [
      { id: "1", start_date: "2027-08-10", end_date: "2027-08-17", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "5",
    name: "Lapland – The Magnetic Storm",
    slug: "lapland-magnetic-storm",
    location: "Kilpisjärvi, Finnish Lapland",
    country: "Finland",
    continent: "Europe",
    coordinates: [20.79, 69.05],
    start_date: "2027-03-10",
    end_date: "2027-03-15",
    duration_days: 6,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 2800,
    intensity_level: "Medium",
    intensity_type: "celestial",
    difficulty_level: "medium",
    category_primary: "natural-phenomena",
    category_secondary: ["earth-extreme"],
    tags: ["Auroras", "Rare Phenomena", "Ice & Glaciers", "Field Science"],
    short_description:
      "6 days in Kilpisjärvi at the peak of the equinox storm season, forecasting and chasing the aurora with a Finnish geophysicist who has tracked geomagnetic activity in this sky for over a decade.",
    long_description:
      "6-day expedition to Kilpisjärvi, a village at the northwestern tip of Finland ringed by fells and sitting directly under the auroral oval, timed to the March equinox when geomagnetic storm activity peaks. Days are built around real space-weather forecasting: reading solar wind data, Kp-index forecasts, and magnetometer readings each afternoon to decide where and when to position for the night's activity, then moving by snowmobile-supported convoy to the clearest vantage point, often the slopes of Saana fell. The group works alongside Elina Räisänen, an aurora forecaster and geophysicist who has monitored geomagnetic storm activity across Finnish Lapland for over a decade, learning to distinguish a minor substorm from the kind of major geomagnetic event that turns the whole sky green and red. Days off-shift are spent snowshoeing the fells and visiting the regional geophysical observatory.",
    storytelling:
      "Most aurora trips sell you a lucky evening and a heated glass igloo. This one teaches you to read the data that tells you a storm is coming hours before the sky does anything at all: solar wind speed, interplanetary magnetic field orientation, the Kp index climbing on a screen while Elina Räisänen decides whether tonight is worth the drive out to Saana fell.\n\nYou'll be part of that decision-making, not just along for it, checking forecasts, watching the magnetometer trace in real time, and helping the group choose where to be positioned when, or if, the sky opens up. Nights are long and cold, camped out on a fell slope waiting on a storm with no guaranteed schedule. When it comes, and Kilpisjärvi's position under the auroral oval gives it some of the best odds in Europe, you'll understand exactly why it's happening over your head.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/lapland-aurora-hero.jpg",
    faqs: [
      {
        question: "What are my actual odds of seeing a strong aurora?",
        answer:
          "Kilpisjärvi sits directly under the auroral oval, one of the highest-probability locations in Europe, and March equinox storms tend to run stronger than midwinter ones. Multiple viewing nights and mobile positioning maximize your odds, but geomagnetic activity is never guaranteed on any single night.",
      },
      {
        question: "How cold will it be at night?",
        answer:
          "Expect -10 to -20°C on clear viewing nights, colder with wind chill on the fells. Full expedition-grade cold weather gear is required, a packing list is sent after booking.",
      },
      {
        question: "Do I need any science background?",
        answer:
          "No. Elina walks the group through the forecasting basics from scratch, no physics or astronomy background is assumed.",
      },
      {
        question: "What happens if a whole trip has weak geomagnetic activity?",
        answer:
          "It happens occasionally, space weather is genuinely unpredictable. On quieter nights the group still reviews real forecast data and may catch a fainter display; there is no guarantee or refund tied to storm strength, this is real field science, not a staged show.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Kilpisjärvi", description: "Transfer from Kittilä or Tromsø to Kilpisjärvi and check-in. Evening briefing on space weather basics and the week's forecasting routine with Elina Räisänen.", latitude: 69.05, longitude: 20.79, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Kilpisj%C3%A4rvi,_Finland_(51491978021).jpg?width=1280" },
      { day_number: 2, title: "Forecasting Fundamentals", description: "Introduction to solar wind data, the Kp index, and magnetometer readings, followed by the first night's positioning decision and viewing session on the slopes of Saana fell.", latitude: 69.027, longitude: 20.842, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Saana_at_Kilpisj%C3%A4rvi,_2012_March.jpg?width=1280" },
      { day_number: 3, title: "Geophysical Observatory Visit", description: "Daytime visit to the regional geophysical observatory to see live magnetometer instrumentation, followed by snowshoeing on the fells and a second night's forecast-driven viewing session.", latitude: 69.0558, longitude: 20.7908, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Wahlgren_Kilpisj%C3%A4rvi_Biological_Station.jpg?width=1280" },
      { day_number: 4, title: "Mobile Positioning Night", description: "Full afternoon forecast review followed by snowmobile-supported convoy to reposition toward the clearest forecast sector for that night's viewing.", latitude: 69.07, longitude: 20.7, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Finnish_national_road_21_%26_Saana,_Ala-Kilpisj%C3%A4rvi.JPG?width=1280" },
      { day_number: 5, title: "Peak Window Night", description: "Final full forecasting and viewing cycle timed to the strongest predicted activity window of the week, with the group leading the go/no-go call themselves.", latitude: 69.027, longitude: 20.842, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Aurora_borealis_over_Saana_fell.jpg?width=1280" },
      { day_number: 6, title: "Departure", description: "Transfer back to Kittilä or Tromsø for the return flight. End of expedition.", latitude: 67.6535, longitude: 24.8996, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Europe_road_8_in_Kilpisj%C3%A4rvi.JPG?width=1280" },
    ],
    inclusions: [
      "Full-board accommodation in Kilpisjärvi, Day 1 to Day 6",
      "Lead forecaster Elina Räisänen for the full expedition",
      "Snowmobile-supported positioning for all night viewing sessions",
      "Geophysical observatory visit and access to live magnetometer data",
      "Full expedition-grade cold weather outer layers (jacket, salopettes, boots)",
    ],
    exclusions: [
      "International flights to Kittilä or Tromsø",
      "Travel insurance",
      "Personal camera equipment and tripods for aurora photography",
    ],
    dates: [
      { id: "1", start_date: "2027-03-10", end_date: "2027-03-15", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "6",
    name: "Sud Lípez – The Silent Crossing",
    slug: "sud-lipez-blind-crossing",
    location: "Sud Lípez Province, Eduardo Avaroa Reserve",
    country: "Bolivia",
    continent: "South America",
    coordinates: [-67.78, -22.2],
    start_date: "2027-09-05",
    end_date: "2027-09-13",
    duration_days: 9,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 3200,
    intensity_level: "Extreme",
    intensity_type: "navigation",
    difficulty_level: "hard",
    category_primary: "human-wilderness",
    category_secondary: ["earth-extreme"],
    tags: ["Expedition Skills", "Field Techniques", "Deserts", "Mountains"],
    short_description:
      "9 days crossing the high-altitude Sud Lípez desert on map, compass, and altimeter alone, no GPS, navigating between the Dalí Desert's rock formations and the coloured lagoons of the Eduardo Avaroa reserve.",
    long_description:
      "9-day self-sufficient traverse of the Sud Lípez desert in southwestern Bolivia, a 4,000 to 5,000m high-altitude plateau of volcanic cones, mineral lagoons, and wind-carved rock. The mission is dead-reckoning navigation: each day the group is handed a paper map, a target waypoint, and a compass bearing, and must plan and walk the route itself, cross-checking progress against terrain features and altimeter readings, GPS units are carried sealed for emergency use only. The route runs from the Salvador Dalí Desert's isolated rock formations to the mineral-stained shores of Laguna Colorada and Laguna Verde. Led by Freddy Mamani, a Bolivian high-altitude guide based in Uyuni who has led self-sufficient navigation crossings of this desert for over a decade, with a support vehicle carrying water, fuel, and emergency supplies shadowing the route at a distance.",
    storytelling:
      "At 4,500m in the Sud Lípez, the horizon does the same trick every day: it looks featureless until you actually have to walk across it with only a compass bearing to trust. That's the whole exercise. Freddy Mamani hands the group a map and a target each morning, and from there the navigation, the pacing, the decision to detour around a ridge or push straight over it, is yours.\n\nThe terrain does the teaching. A volcanic cone that looked close on the map turns out to be three hours away. A bearing that felt right drifts you off course if you don't correct for it. You'll make real navigation mistakes here, in a landscape empty enough that a mistake costs you hours, not your safety, with a support vehicle never far off. By the time you reach Laguna Colorada's red mineral shoreline on the last stretch, you'll have actually earned the read of that map, not just followed someone who already had.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/sud-lipez-hero.jpg",
    faqs: [
      {
        question: "Is this genuinely without GPS, or is that just marketing?",
        answer:
          "The navigation itself is done by map, compass, and altimeter. GPS units are carried by the guide team sealed for genuine emergencies only, and are not used to check or correct the group's route-finding during the day.",
      },
      {
        question: "What happens with altitude? Is acclimatization built in?",
        answer:
          "Yes. The first two days are spent at a lower staging altitude around Uyuni before moving up onto the Sud Lípez plateau, with a conservative daily altitude gain after that. A high-altitude medical kit and oxygen are carried by the support vehicle.",
      },
      {
        question: "Do I need prior navigation experience?",
        answer:
          "Basic map and compass literacy helps but isn't required, Freddy teaches the core technique on day one on easy terrain before the real navigation legs begin. You do need to be comfortable making decisions under uncertainty.",
      },
      {
        question: "How physically hard is the walking?",
        answer:
          "Daily legs run 12-18km at 4,000-5,000m altitude over uneven volcanic and desert terrain. This is the hardest trip in our catalog physically, a good base level of hiking fitness at altitude is expected.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Uyuni & Staging", description: "Arrival in Uyuni and transfer to the staging lodge for altitude acclimatization. Gear check and issue of maps, compasses, and altimeters.", latitude: -20.4597, longitude: -66.825, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Town_Centre_Uyuni_Bolivia.jpg?width=1280" },
      { day_number: 2, title: "Navigation Fundamentals", description: "Full day of map and compass training on gentle terrain near Uyuni: bearing-taking, pacing, and terrain association, plus a second acclimatization night.", latitude: -20.5, longitude: -66.9, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_44.JPG?width=1280" },
      { day_number: 3, title: "Ascent to the Sud Lípez Plateau", description: "Drive up onto the Sud Lípez plateau (4,200m) and the first self-navigated leg of the crossing toward the Salvador Dalí Desert.", latitude: -21.5, longitude: -67.3, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_31-33_HDR.JPG?width=1280" },
      { day_number: 4, title: "The Dalí Desert", description: "Full navigation day across the Dalí Desert's isolated volcanic rock formations, group-led route-finding between waypoints with the support vehicle shadowing at a distance.", latitude: -22.15, longitude: -67.75, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Desierto_de_Dal%C3%AD,_Bolivia,_2016-02-02,_DD_107.JPG?width=1280" },
      { day_number: 5, title: "High Plateau Traverse", description: "Longest navigation leg of the crossing across open high-altitude plateau, testing pacing and bearing accuracy over featureless terrain.", latitude: -22.0, longitude: -67.6, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_del_Pescado,_Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_39.JPG?width=1280" },
      { day_number: 6, title: "Approach to Laguna Colorada", description: "Navigation leg descending toward Laguna Colorada, correcting for a full day's accumulated drift and confirming position against the lagoon's mineral-red shoreline.", latitude: -22.2, longitude: -67.78, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Flamingos_en_la_Laguna_Colorada,_Uyuni,_Bolivia.jpg?width=1280" },
      { day_number: 7, title: "Laguna Colorada to Laguna Verde", description: "Final long navigation leg linking Laguna Colorada to Laguna Verde at the foot of Licancabur volcano, the hardest terrain day of the crossing.", latitude: -22.7833, longitude: -67.8333, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde_from_Licancabur.jpg?width=1280" },
      { day_number: 8, title: "Debrief & Rest Day", description: "Rest day at Laguna Verde with a full route debrief comparing each day's actual GPS track (sealed until now) against the group's navigated path.", latitude: -22.7833, longitude: -67.8333, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde,_Bolivia,_2016-02-02,_DD_79-82_PAN.JPG?width=1280" },
      { day_number: 9, title: "Departure", description: "Transfer back to Uyuni for the return flight. End of expedition.", latitude: -20.4597, longitude: -66.825, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Town_Centre_Uyuni_Bolivia.jpg?width=1280" },
    ],
    inclusions: [
      "Full-board accommodation and camping, Day 1 to Day 9",
      "Lead guide Freddy Mamani for the full crossing",
      "Maps, compasses, and altimeters for all participants",
      "Support vehicle carrying water, fuel, and emergency supplies",
      "High-altitude medical kit and emergency oxygen",
      "All Eduardo Avaroa Reserve entry fees",
    ],
    exclusions: [
      "International flights to Uyuni / La Paz",
      "Mandatory high-altitude travel insurance / medical evacuation cover",
      "Personal cold-weather gear: expedition-grade sleeping bag, technical layers",
    ],
    dates: [
      { id: "1", start_date: "2027-09-05", end_date: "2027-09-13", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "7",
    name: "Torres del Paine – Puma Vigil",
    slug: "patagonia-puma-vigil",
    location: "Torres del Paine National Park",
    country: "Chile",
    continent: "South America",
    coordinates: [-72.98, -50.98],
    start_date: "2027-10-03",
    end_date: "2027-10-09",
    duration_days: 7,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 3900,
    intensity_level: "Hard",
    intensity_type: "tracking",
    difficulty_level: "medium",
    category_primary: "wildlife",
    category_secondary: ["earth-extreme"],
    tags: ["Tracking", "Big Mammals", "Wildlife Photography", "Mountains"],
    short_description:
      "7 days of dawn and dusk vigils tracking Torres del Paine's puma population with a Chilean field biologist, timed to the spring guanaco calving season when puma activity peaks.",
    long_description:
      "7-day wildlife monitoring expedition into Torres del Paine, home to what researchers believe is the highest density of wild pumas anywhere on Earth. Timed to the austral spring guanaco calving season, when puma hunting activity is at its most visible, the mission is to locate and follow known female pumas and their territories across the park's steppe and lenga forest edges, working from a shared radio network with local trackers who monitor the cats daily. Days are structured around dawn and dusk vigils from fixed glassing points, when pumas are most active, with midday spent analyzing kill sites, scat, and scent-marking trees to update the group's understanding of each cat's territory. Led by Rodrigo Silva, a Chilean field biologist who has monitored the Torres del Paine puma population for over a decade and contributes sighting and behavior data to regional big-cat research.",
    storytelling:
      "Torres del Paine has more wild pumas per square kilometer than almost anywhere on the planet, and the local trackers who watch them daily know most of the resident females by sight, their territories, their cubs, their habits. For a week you plug into that network, radios crackling at dawn with another team's sighting, guanacos suddenly going still on a ridge line that tells you a cat is near before anyone spots it.\n\nThis isn't a static hide with a guaranteed photo op. You'll hike into position before first light, glass steppe and scrubland for hours with Rodrigo Silva and the local tracking team, and adjust position through the day as reports come in. Spring calving season means real hunting pressure and real puma activity, which also means real patience: some vigils turn up nothing but wind and guanaco alarm calls. When it does come together, watching a wild puma work a herd in open Patagonian light is unlike anything a zoo enclosure or a nature documentary can give you.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/patagonia-puma-hero.jpg",
    faqs: [
      {
        question: "What are the actual odds of seeing a puma?",
        answer:
          "Torres del Paine has an unusually high puma density and an active local tracker network, sighting odds here are among the best in the world for wild big cats, but no individual vigil is guaranteed a sighting. Most groups get multiple sightings over the week.",
      },
      {
        question: "How does the shared tracker network work?",
        answer:
          "Local trackers who monitor the park's resident pumas daily share real-time radio updates with the group, so vigils can reposition toward recent activity rather than waiting blind at a single spot.",
      },
      {
        question: "How much hiking and how cold does it get?",
        answer:
          "Daily hikes run 8-14km over steppe and forest-edge terrain, with pre-dawn starts. October spring weather in Torres del Paine is highly changeable, expect anywhere from near freezing to mild, and strong Patagonian wind.",
      },
      {
        question: "Is this trip disruptive to the pumas or their hunting?",
        answer:
          "No. Vigils are conducted from a distance with binoculars and spotting scopes following the park's wildlife viewing protocols, there is no baiting, calling, or close approach to hunting animals.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Puerto Natales", description: "Arrival in Puerto Natales and transfer into Torres del Paine National Park. Evening briefing with Rodrigo Silva and the local tracker network.", latitude: -51.7236, longitude: -72.4875, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_Natales_-_Patagonia_Chile.jpg?width=1280" },
      { day_number: 2, title: "First Dawn Vigil", description: "Pre-dawn hike to a fixed glassing point for the first vigil, followed by a midday session reading a known territory's scent-marking trees and scat.", latitude: -50.98, longitude: -72.95, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Torres_del_Paine,_Laguna_Azul_14.jpg?width=1280" },
      { day_number: 3, title: "Steppe Territories", description: "Full day following radio updates from the tracker network across open steppe territory, repositioning as guanaco alarm behavior signals possible puma activity.", latitude: -51.05, longitude: -72.8, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Guanaco_Patagonico.jpg?width=1280" },
      { day_number: 4, title: "Lenga Forest Edge", description: "Dawn and dusk vigils along the lenga forest edge, a preferred ambush zone, with midday analysis of a recent kill site.", latitude: -50.9, longitude: -73.05, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Nothofagus_pumilio.jpg?width=1280" },
      { day_number: 5, title: "Known Female Territory", description: "Full day focused on the range of a known resident female and her cubs, working closely with the tracker who has monitored her for several seasons.", latitude: -50.95, longitude: -72.9, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Puma_(Puma_concolor).jpg?width=1280" },
      { day_number: 6, title: "Final Vigils", description: "Last dawn and dusk vigils at the week's most productive locations, with a closing session reviewing the group's sighting log and territory map with Rodrigo.", latitude: -51.0, longitude: -73.0, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cerro_Fortaleza_and_Cerro_Escudo_-_east_face_-_Torres_del_Paine_massif_-_01.jpg?width=1280" },
      { day_number: 7, title: "Departure", description: "Transfer back to Puerto Natales for the return flight. End of expedition.", latitude: -51.7236, longitude: -72.4875, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_Natales_-_Patagonia_Chile.jpg?width=1280" },
    ],
    inclusions: [
      "Full-board accommodation (shared double room) in and around Torres del Paine, Day 1 to Day 7",
      "Lead field biologist Rodrigo Silva and access to the local tracker radio network",
      "Shared observation gear: spotting scopes and high-precision binoculars",
      "Private ground transport for the 8-person group, Day 1 to Day 7",
      "All Torres del Paine National Park entry fees",
    ],
    exclusions: [
      "International flights to Punta Arenas / Puerto Natales",
      "Travel insurance",
      "Personal telephoto camera equipment (lenses >= 400mm)",
    ],
    dates: [
      { id: "1", start_date: "2027-10-03", end_date: "2027-10-09", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
  {
    id: "8",
    name: "Gobi – Bones of the Flaming Cliffs",
    slug: "gobi-fossil-prospecting",
    location: "Bayanzag (Flaming Cliffs), Ömnögovi Province",
    country: "Mongolia",
    continent: "Asia",
    coordinates: [100.13, 44.13],
    start_date: "2027-06-12",
    end_date: "2027-06-20",
    duration_days: 9,
    capacity_max: 8,
    spots_taken: 0,
    price_usd: 3100,
    intensity_level: "Hard",
    intensity_type: "paleontology",
    difficulty_level: "medium",
    category_primary: "ecosystems-conservation",
    category_secondary: ["earth-extreme"],
    tags: ["Field Science", "Deserts", "Conservation"],
    short_description:
      "9 days of surface fossil prospecting across the Flaming Cliffs and surrounding Gobi badlands with a Mongolian paleontology field technician, in the formation that produced the first dinosaur eggs ever found.",
    long_description:
      "9-day paleontological fieldwork expedition to Bayanzag, the Flaming Cliffs, and the surrounding red badlands of the Gobi Desert's Djadokhta Formation, the site where the first confirmed dinosaur eggs were discovered in 1923 and still one of the most productive fossil-bearing formations on Earth. Days are spent walking survey grids across eroding cliff faces and dry riverbeds, learning to distinguish fossil bone and eggshell fragments from ordinary rock, GPS-logging every find, and photographing in-situ material for the field record before anything is collected under permit. The group works under Bat-Erdene Dorj, a Mongolian paleontology field technician who has worked seasonal excavations at Bayanzag for over a decade under the Mongolian Academy of Sciences, and camps in gers set up near the formation, with a support vehicle for water and supply runs across the surrounding desert track.",
    storytelling:
      "Every rainy season strips a little more sand off the Flaming Cliffs and exposes something that has been buried since the Cretaceous. Bat-Erdene Dorj has spent ten field seasons here, and he can still find something new most mornings: a curve of eggshell catching the light differently than the rock around it, a fragment of bone with the wrong texture for stone. That eye is what you're here to borrow.\n\nYou'll walk survey lines across the same red badlands where Roy Chapman Andrews's 1923 expedition found the first dinosaur eggs ever confirmed, learning to read texture and weathering the way Bat-Erdene does, logging GPS coordinates and photographs on anything promising before it's ever touched. All fieldwork runs under official permit alongside Mongolian Academy of Sciences protocols, nothing leaves the site without authorization. It's slow, exposed, sun-and-wind work. It's also as close as most people will ever get to the actual discipline of paleontology, not a museum case, but the desert floor it came out of.",
    status: "open",
    expedition_status: "upcoming",
    travelers_count: 0,
    deposit_required: true,
    deposit_amount_usd: 420,
    hero_image_url: "https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/gobi-fossils-hero.jpg",
    faqs: [
      {
        question: "Can I keep a fossil if I find one?",
        answer:
          "No. All fossil finds are logged, photographed in-situ, and handled under official permit and Mongolian Academy of Sciences protocol. Fossils are Mongolian national heritage and cannot legally be removed or kept by participants.",
      },
      {
        question: "Do I need any paleontology background?",
        answer:
          "No. Bat-Erdene trains the group on-site in how to visually identify bone and eggshell fragments against surrounding rock, most participants start with zero field experience.",
      },
      {
        question: "What are conditions like in the Gobi in June?",
        answer:
          "Daytime temperatures typically run 25-32°C with intense sun and little shade, nights can drop close to freezing. Wind and occasional dust are common; a detailed desert-specific packing list is sent after booking.",
      },
      {
        question: "Where do we sleep?",
        answer:
          "In traditional gers set up in a fixed camp near Bayanzag for the duration of the fieldwork, with a support vehicle handling water and supply runs from the nearest town.",
      },
    ],
    itinerary: [
      { day_number: 1, title: "Arrival in Ulaanbaatar", description: "Arrival in Ulaanbaatar, briefing on fieldwork protocol and permit requirements for the week ahead.", latitude: 47.9184, longitude: 106.9177, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ulan_Bator_Ulaanbaatar,_Mongolia_-_%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80_(6246187143).jpg?width=1280" },
      { day_number: 2, title: "Flight & Transfer to Bayanzag", description: "Domestic flight to Dalanzadgad and overland transfer to the ger camp at Bayanzag, arriving by evening.", latitude: 43.5708, longitude: 104.4258, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ger_or_Yurt_in_Gobi_Desert_-_Dornogovi_Province_-_Mongolia_(6247194121).jpg?width=1280" },
      { day_number: 3, title: "Fossil Identification Training", description: "Field training with Bat-Erdene Dorj on distinguishing bone and eggshell fragments from surrounding rock, practicing on known reference material near camp.", latitude: 44.13, longitude: 100.15, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/A_landscape_picture_of_the_Tost_Local_Protected_Area_in_South_Gobi,_Mongolia_02.JPG?width=1280" },
      { day_number: 4, title: "First Survey Grid: The Flaming Cliffs", description: "First full prospecting day walking survey grids across the main Flaming Cliffs formation, GPS-logging and photographing all finds in-situ.", latitude: 44.13, longitude: 100.13, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bayanzag_(Flaming_Cliffs).jpg?width=1280" },
      { day_number: 5, title: "Eastern Badlands", description: "Survey of the eastern badlands beyond the main cliffs, less-visited terrain with a different erosion profile and exposure history.", latitude: 44.15, longitude: 100.25, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Gobi_Desert,_Southeastern_Mongolia_02.JPG?width=1280" },
      { day_number: 6, title: "Dry Riverbed Survey", description: "Prospecting along a dry riverbed cut where seasonal flash floods expose new material each year, a historically productive search area.", latitude: 44.1, longitude: 100.08, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ongi_River,_Gobi_Desert,_Mongolia_2018_02.jpg?width=1280" },
      { day_number: 7, title: "Extended Range Survey", description: "Full-day vehicle-supported survey of formations further from camp, covering more ground than the walking-distance sites of prior days.", latitude: 44.2, longitude: 100.3, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Gobi_Desert_dunes.jpg?width=1280" },
      { day_number: 8, title: "Final Survey & Permit Documentation", description: "Final prospecting day focused on any promising sites flagged earlier in the week, and completion of official find documentation under Academy of Sciences protocol.", latitude: 44.13, longitude: 100.13, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Dinosaur's_Egg_fossil_03.jpg?width=1280" },
      { day_number: 9, title: "Departure", description: "Overland transfer to Dalanzadgad and flight back to Ulaanbaatar for the return journey. End of expedition.", latitude: 47.9184, longitude: 106.9177, image_url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ulan_Bator_Ulaanbaatar,_Mongolia_-_%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80_(6246187143).jpg?width=1280" },
    ],
    inclusions: [
      "Full-board ger camp accommodation at Bayanzag, Day 2 to Day 8",
      "Lead field technician Bat-Erdene Dorj for the full expedition",
      "Domestic flights between Ulaanbaatar and Dalanzadgad",
      "GPS units, field documentation kits, and prospecting equipment",
      "All Mongolian Academy of Sciences field permits",
    ],
    exclusions: [
      "International flights to Ulaanbaatar",
      "Travel insurance",
      "Personal desert gear: sun protection, dust protection, personal hydration systems",
    ],
    dates: [
      { id: "1", start_date: "2027-06-12", end_date: "2027-06-20", capacity_max: 8, spots_taken: 0, status: "open" },
    ],
  },
];
