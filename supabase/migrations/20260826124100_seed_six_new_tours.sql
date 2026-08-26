-- Six new expeditions, one per new nature category theme:
-- 1) Carpathian wolf winter tracking (Romania) - wildlife
-- 2) Ju/'hoansi ancestral tracking in the Kalahari (Namibia) - human-wilderness
-- 3) Geomagnetic storm / aurora chasing in Finnish Lapland - natural-phenomena
-- 4) Self-sufficient navigation crossing of the Sud Lipez desert (Bolivia) - human-wilderness
-- 5) Nocturnal puma vigil and monitoring in Torres del Paine (Chile) - wildlife
-- 6) Paleontological fieldwork at the Flaming Cliffs, Gobi desert (Mongolia) - ecosystems-conservation
--
-- Hero images uploaded to the expedition-images storage bucket beforehand
-- (Wikimedia Commons, public domain / CC BY / CC BY-SA, commercial use ok):
-- carpathian-wolves-hero.jpg, kalahari-san-tracking-hero.jpg, lapland-aurora-hero.jpg,
-- sud-lipez-hero.jpg, patagonia-puma-hero.jpg, gobi-fossils-hero.jpg.
--
-- price_eur kept at ~0.92x price_usd, same convention as prior seed migrations.

-- 1) Parent expedition rows -----------------------------------------------
INSERT INTO public.expeditions
  (slug, name, location, country, continent, coordinates, start_date, end_date,
   duration_days, capacity_max, spots_taken, price_eur, price_usd,
   intensity_level, intensity_type, difficulty_level,
   category_primary, category_secondary, tags,
   short_description, long_description, storytelling, status, expedition_status,
   hero_image_url, faqs)
VALUES
  ('carpathian-wolf-tracking', $$Carpathians – Wolf Country$$, 'Piatra Craiului & Făgăraș foothills, Zărnești', 'Romania', 'Europe',
   '[25.29, 45.53]'::jsonb, '2027-02-05', '2027-02-11',
   7, 8, 0, 2208, 2400, 'Hard', 'tracking', 'medium',
   'wildlife', ARRAY['human-wilderness', 'earth-extreme'], ARRAY['Tracking', 'Big Mammals', 'Wildlife Photography', 'Mountains', 'Field Techniques'],
   $$7 days on foot in the snowbound foothills of the Piatra Craiului and Făgăraș ranges, reading fresh wolf sign with a Romanian field biologist who has followed these packs for 15 years.$$,
   $$7-day winter tracking expedition through the forested foothills of the southern Carpathians, home to one of Europe's largest surviving wolf populations. Based out of Zărnești, the mission is to locate the territorial boundaries of two known packs, read tracks, scat, and scent-marking posts in fresh snow, and set up trail cameras along the game corridors linking the Piatra Craiului and Făgăraș massifs. Days are spent moving quietly through beech and spruce forest on snowshoes, checking camera traps placed on prior visits, and building a picture of pack movement from sign alone, no baiting, no playback calls. Evenings are spent in a mountain guesthouse reviewing the day's camera trap footage and GPS tracks. Led by Andrei Comșa, a Romanian wildlife biologist and field tracker with 15 years documenting wolf, lynx, and brown bear movement in this range, and a long-standing field contact of the local carnivore monitoring network.$$,
   $$Romania holds more wild wolves than almost anywhere else in Europe, and almost none of them are ever seen. What you can see, if you know how to look, is everything they leave behind: a print pressed into fresh snow before the wind fills it in, a scent post scratched into the base of a fir tree, a deer carcass picked over and abandoned in a streambed. Andrei Comșa has spent fifteen winters reading exactly this kind of evidence, and for a week you'll learn to read it with him.

This isn't a hide-and-wait wildlife watch. You'll be moving on snowshoes for hours at a stretch, checking trail cameras placed weeks earlier, cross-referencing fresh sign against known territory maps, and helping decide where the pack has likely moved next. The forest is cold, the pace is real, and a sighting is never promised. What is certain is that you'll leave understanding a landscape most visitors only drive past, and knowing exactly what a healthy wolf population's fingerprint looks like on snow.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/carpathian-wolves-hero.jpg',
   '[{"question": "Will I actually see a wolf?", "answer": "Direct sightings are rare and never guaranteed, wolves in this region are shy and mostly nocturnal. What is near-certain is fresh tracks, scat, scent posts, and trail camera footage. Some groups do get a distant visual, treat it as a bonus, not the goal."}, {"question": "How physically demanding is this?", "answer": "You will snowshoe 8-12km on most days over uneven forest terrain at moderate elevation (up to 1,600m). No technical climbing, but you should be comfortable being on your feet in the cold for a full day."}, {"question": "What is the coldest it gets?", "answer": "Daytime temperatures in the foothills typically sit between -5 and -12°C in February, colder at higher elevation. A detailed cold-weather packing list is sent once you are confirmed."}, {"question": "Do you use bait or calls to attract the wolves?", "answer": "No. This is sign-based tracking and passive trail camera monitoring only, consistent with the local conservation network''s field protocols. We do not use bait, calls, or scent lures."}]'::jsonb),

  ('kalahari-ancestral-tracking', $$Nyae Nyae – The Last Trackers$$, 'Nyae Nyae Conservancy, Tsumkwe', 'Namibia', 'Africa',
   '[20.58, -19.60]'::jsonb, '2027-08-10', '2027-08-17',
   8, 8, 0, 3312, 3600, 'Medium', 'ancestral', 'medium',
   'human-wilderness', ARRAY['wildlife', 'earth-extreme'], ARRAY['Indigenous Knowledge', 'Tracking', 'Field Techniques', 'Deserts', 'Big Mammals'],
   $$8 days learning persistence tracking on foot with Ju/'hoansi trackers in the Nyae Nyae Conservancy, one of the last places this skill is still taught and practiced daily.$$,
   $$8-day immersion into persistence tracking with Ju/'hoansi trackers of the Nyae Nyae Conservancy in Namibia's eastern Kalahari, among the last communities where this skill is still transmitted from elder to child rather than reconstructed from books. Based out of a bush camp near Tsumkwe, days are spent on foot in the dry Kalahari scrubland, following kudu, gemsbok, and porcupine spoor across sand that holds a track for hours, and learning to read gait, age, and direction of travel the way the trackers themselves were taught as children. The trip is built around Gao Xontae, a Ju/'hoansi master tracker and certified CyberTracker evaluator who has spent over 20 years both practicing and formally teaching this tradition to visiting researchers and conservation staff. Nights are spent around a fire at the community-run camp, with translated conversation about the tracking tradition and its place in Ju/'hoansi life today.$$,
   $$A track in dry Kalahari sand tells a Ju/'hoansi tracker almost everything: what animal, how long ago, how fast it was moving, whether it was alarmed. This is not folklore, it's a rigorous, testable skill, formal enough that international conservation programs now certify trackers through the CyberTracker system, and Gao Xontae is one of the people doing the certifying.

For eight days you'll walk with him and his fellow trackers across the Nyae Nyae Conservancy's communal land, not as a spectator on a game drive but as someone learning to actually see what they see: the difference between a walking and a running gait, how wind and heat age a print, how to guess an animal's next move from the shape of the ground ahead. It's slow, precise, physically real work, done on foot in Kalahari heat, and it puts you inside a knowledge system that very few outsiders ever get access to on its own terms.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/kalahari-san-tracking-hero.jpg',
   '[{"question": "Is this trip run with the consent and benefit of the Ju/''hoansi community?", "answer": "Yes. The Nyae Nyae Conservancy is community-owned and community-run land, the trackers are conservancy members working in their professional capacity, and camp fees and guiding fees are paid directly into the conservancy structure."}, {"question": "How much walking is involved, and in what conditions?", "answer": "Expect 10-15km of walking most days on sand and light scrub, in dry-season daytime heat that can reach 30°C plus. Early starts keep the hardest walking in the cooler morning hours."}, {"question": "Do I need prior tracking experience?", "answer": "No. The trip is designed to teach tracking from the ground up. You will start by learning to identify basic prints and gaits and build from there over the week."}, {"question": "What language do the trackers speak, and how does communication work?", "answer": "Ju/''hoansi trackers speak Ju/''hoan, a language with distinctive click consonants. A conservancy-employed translator accompanies the group throughout to translate tracking commentary and evening conversation."}]'::jsonb),

  ('lapland-magnetic-storm', $$Lapland – The Magnetic Storm$$, 'Kilpisjärvi, Finnish Lapland', 'Finland', 'Europe',
   '[20.79, 69.05]'::jsonb, '2027-03-10', '2027-03-15',
   6, 8, 0, 2576, 2800, 'Medium', 'celestial', 'medium',
   'natural-phenomena', ARRAY['earth-extreme'], ARRAY['Auroras', 'Rare Phenomena', 'Ice & Glaciers', 'Field Science'],
   $$6 days in Kilpisjärvi at the peak of the equinox storm season, forecasting and chasing the aurora with a Finnish geophysicist who has tracked geomagnetic activity in this sky for over a decade.$$,
   $$6-day expedition to Kilpisjärvi, a village at the northwestern tip of Finland ringed by fells and sitting directly under the auroral oval, timed to the March equinox when geomagnetic storm activity peaks. Days are built around real space-weather forecasting: reading solar wind data, Kp-index forecasts, and magnetometer readings each afternoon to decide where and when to position for the night's activity, then moving by snowmobile-supported convoy to the clearest vantage point, often the slopes of Saana fell. The group works alongside Elina Räisänen, an aurora forecaster and geophysicist who has monitored geomagnetic storm activity across Finnish Lapland for over a decade, learning to distinguish a minor substorm from the kind of major geomagnetic event that turns the whole sky green and red. Days off-shift are spent snowshoeing the fells and visiting the regional geophysical observatory.$$,
   $$Most aurora trips sell you a lucky evening and a heated glass igloo. This one teaches you to read the data that tells you a storm is coming hours before the sky does anything at all: solar wind speed, interplanetary magnetic field orientation, the Kp index climbing on a screen while Elina Räisänen decides whether tonight is worth the drive out to Saana fell.

You'll be part of that decision-making, not just along for it, checking forecasts, watching the magnetometer trace in real time, and helping the group choose where to be positioned when, or if, the sky opens up. Nights are long and cold, camped out on a fell slope waiting on a storm with no guaranteed schedule. When it comes, and Kilpisjärvi's position under the auroral oval gives it some of the best odds in Europe, you'll understand exactly why it's happening over your head.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/lapland-aurora-hero.jpg',
   '[{"question": "What are my actual odds of seeing a strong aurora?", "answer": "Kilpisjärvi sits directly under the auroral oval, one of the highest-probability locations in Europe, and March equinox storms tend to run stronger than midwinter ones. Multiple viewing nights and mobile positioning maximize your odds, but geomagnetic activity is never guaranteed on any single night."}, {"question": "How cold will it be at night?", "answer": "Expect -10 to -20°C on clear viewing nights, colder with wind chill on the fells. Full expedition-grade cold weather gear is required, a packing list is sent after booking."}, {"question": "Do I need any science background?", "answer": "No. Elina walks the group through the forecasting basics from scratch, no physics or astronomy background is assumed."}, {"question": "What happens if a whole trip has weak geomagnetic activity?", "answer": "It happens occasionally, space weather is genuinely unpredictable. On quieter nights the group still reviews real forecast data and may catch a fainter display; there is no guarantee or refund tied to storm strength, this is real field science, not a staged show."}]'::jsonb),

  ('sud-lipez-blind-crossing', $$Sud Lípez – The Silent Crossing$$, 'Sud Lípez Province, Eduardo Avaroa Reserve', 'Bolivia', 'South America',
   '[-67.78, -22.20]'::jsonb, '2027-09-05', '2027-09-13',
   9, 8, 0, 2944, 3200, 'Extreme', 'navigation', 'hard',
   'human-wilderness', ARRAY['earth-extreme'], ARRAY['Expedition Skills', 'Field Techniques', 'Deserts', 'Mountains'],
   $$9 days crossing the high-altitude Sud Lípez desert on map, compass, and altimeter alone, no GPS, navigating between the Dalí Desert's rock formations and the coloured lagoons of the Eduardo Avaroa reserve.$$,
   $$9-day self-sufficient traverse of the Sud Lípez desert in southwestern Bolivia, a 4,000 to 5,000m high-altitude plateau of volcanic cones, mineral lagoons, and wind-carved rock. The mission is dead-reckoning navigation: each day the group is handed a paper map, a target waypoint, and a compass bearing, and must plan and walk the route itself, cross-checking progress against terrain features and altimeter readings, GPS units are carried sealed for emergency use only. The route runs from the Salvador Dalí Desert's isolated rock formations to the mineral-stained shores of Laguna Colorada and Laguna Verde. Led by Freddy Mamani, a Bolivian high-altitude guide based in Uyuni who has led self-sufficient navigation crossings of this desert for over a decade, with a support vehicle carrying water, fuel, and emergency supplies shadowing the route at a distance.$$,
   $$At 4,500m in the Sud Lípez, the horizon does the same trick every day: it looks featureless until you actually have to walk across it with only a compass bearing to trust. That's the whole exercise. Freddy Mamani hands the group a map and a target each morning, and from there the navigation, the pacing, the decision to detour around a ridge or push straight over it, is yours.

The terrain does the teaching. A volcanic cone that looked close on the map turns out to be three hours away. A bearing that felt right drifts you off course if you don't correct for it. You'll make real navigation mistakes here, in a landscape empty enough that a mistake costs you hours, not your safety, with a support vehicle never far off. By the time you reach Laguna Colorada's red mineral shoreline on the last stretch, you'll have actually earned the read of that map, not just followed someone who already had.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/sud-lipez-hero.jpg',
   '[{"question": "Is this genuinely without GPS, or is that just marketing?", "answer": "The navigation itself is done by map, compass, and altimeter. GPS units are carried by the guide team sealed for genuine emergencies only, and are not used to check or correct the group''s route-finding during the day."}, {"question": "What happens with altitude? Is acclimatization built in?", "answer": "Yes. The first two days are spent at a lower staging altitude around Uyuni before moving up onto the Sud Lípez plateau, with a conservative daily altitude gain after that. A high-altitude medical kit and oxygen are carried by the support vehicle."}, {"question": "Do I need prior navigation experience?", "answer": "Basic map and compass literacy helps but isn''t required, Freddy teaches the core technique on day one on easy terrain before the real navigation legs begin. You do need to be comfortable making decisions under uncertainty."}, {"question": "How physically hard is the walking?", "answer": "Daily legs run 12-18km at 4,000-5,000m altitude over uneven volcanic and desert terrain. This is the hardest trip in our catalog physically, a good base level of hiking fitness at altitude is expected."}]'::jsonb),

  ('patagonia-puma-vigil', $$Torres del Paine – Puma Vigil$$, 'Torres del Paine National Park', 'Chile', 'South America',
   '[-72.98, -50.98]'::jsonb, '2027-10-03', '2027-10-09',
   7, 8, 0, 3588, 3900, 'Hard', 'tracking', 'medium',
   'wildlife', ARRAY['earth-extreme'], ARRAY['Tracking', 'Big Mammals', 'Wildlife Photography', 'Mountains'],
   $$7 days of dawn and dusk vigils tracking Torres del Paine's puma population with a Chilean field biologist, timed to the spring guanaco calving season when puma activity peaks.$$,
   $$7-day wildlife monitoring expedition into Torres del Paine, home to what researchers believe is the highest density of wild pumas anywhere on Earth. Timed to the austral spring guanaco calving season, when puma hunting activity is at its most visible, the mission is to locate and follow known female pumas and their territories across the park's steppe and lenga forest edges, working from a shared radio network with local trackers who monitor the cats daily. Days are structured around dawn and dusk vigils from fixed glassing points, when pumas are most active, with midday spent analyzing kill sites, scat, and scent-marking trees to update the group's understanding of each cat's territory. Led by Rodrigo Silva, a Chilean field biologist who has monitored the Torres del Paine puma population for over a decade and contributes sighting and behavior data to regional big-cat research.$$,
   $$Torres del Paine has more wild pumas per square kilometer than almost anywhere on the planet, and the local trackers who watch them daily know most of the resident females by sight, their territories, their cubs, their habits. For a week you plug into that network, radios crackling at dawn with another team's sighting, guanacos suddenly going still on a ridge line that tells you a cat is near before anyone spots it.

This isn't a static hide with a guaranteed photo op. You'll hike into position before first light, glass steppe and scrubland for hours with Rodrigo Silva and the local tracking team, and adjust position through the day as reports come in. Spring calving season means real hunting pressure and real puma activity, which also means real patience: some vigils turn up nothing but wind and guanaco alarm calls. When it does come together, watching a wild puma work a herd in open Patagonian light is unlike anything a zoo enclosure or a nature documentary can give you.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/patagonia-puma-hero.jpg',
   '[{"question": "What are the actual odds of seeing a puma?", "answer": "Torres del Paine has an unusually high puma density and an active local tracker network, sighting odds here are among the best in the world for wild big cats, but no individual vigil is guaranteed a sighting. Most groups get multiple sightings over the week."}, {"question": "How does the shared tracker network work?", "answer": "Local trackers who monitor the park''s resident pumas daily share real-time radio updates with the group, so vigils can reposition toward recent activity rather than waiting blind at a single spot."}, {"question": "How much hiking and how cold does it get?", "answer": "Daily hikes run 8-14km over steppe and forest-edge terrain, with pre-dawn starts. October spring weather in Torres del Paine is highly changeable, expect anywhere from near freezing to mild, and strong Patagonian wind."}, {"question": "Is this trip disruptive to the pumas or their hunting?", "answer": "No. Vigils are conducted from a distance with binoculars and spotting scopes following the park''s wildlife viewing protocols, there is no baiting, calling, or close approach to hunting animals."}]'::jsonb),

  ('gobi-fossil-prospecting', $$Gobi – Bones of the Flaming Cliffs$$, 'Bayanzag (Flaming Cliffs), Ömnögovi Province', 'Mongolia', 'Asia',
   '[100.13, 44.13]'::jsonb, '2027-06-12', '2027-06-20',
   9, 8, 0, 2852, 3100, 'Hard', 'paleontology', 'medium',
   'ecosystems-conservation', ARRAY['earth-extreme'], ARRAY['Field Science', 'Deserts', 'Conservation'],
   $$9 days of surface fossil prospecting across the Flaming Cliffs and surrounding Gobi badlands with a Mongolian paleontology field technician, in the formation that produced the first dinosaur eggs ever found.$$,
   $$9-day paleontological fieldwork expedition to Bayanzag, the Flaming Cliffs, and the surrounding red badlands of the Gobi Desert's Djadokhta Formation, the site where the first confirmed dinosaur eggs were discovered in 1923 and still one of the most productive fossil-bearing formations on Earth. Days are spent walking survey grids across eroding cliff faces and dry riverbeds, learning to distinguish fossil bone and eggshell fragments from ordinary rock, GPS-logging every find, and photographing in-situ material for the field record before anything is collected under permit. The group works under Bat-Erdene Dorj, a Mongolian paleontology field technician who has worked seasonal excavations at Bayanzag for over a decade under the Mongolian Academy of Sciences, and camps in gers set up near the formation, with a support vehicle for water and supply runs across the surrounding desert track.$$,
   $$Every rainy season strips a little more sand off the Flaming Cliffs and exposes something that has been buried since the Cretaceous. Bat-Erdene Dorj has spent ten field seasons here, and he can still find something new most mornings: a curve of eggshell catching the light differently than the rock around it, a fragment of bone with the wrong texture for stone. That eye is what you're here to borrow.

You'll walk survey lines across the same red badlands where Roy Chapman Andrews's 1923 expedition found the first dinosaur eggs ever confirmed, learning to read texture and weathering the way Bat-Erdene does, logging GPS coordinates and photographs on anything promising before it's ever touched. All fieldwork runs under official permit alongside Mongolian Academy of Sciences protocols, nothing leaves the site without authorization. It's slow, exposed, sun-and-wind work. It's also as close as most people will ever get to the actual discipline of paleontology, not a museum case, but the desert floor it came out of.$$,
   'open', 'upcoming',
   'https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/gobi-fossils-hero.jpg',
   '[{"question": "Can I keep a fossil if I find one?", "answer": "No. All fossil finds are logged, photographed in-situ, and handled under official permit and Mongolian Academy of Sciences protocol. Fossils are Mongolian national heritage and cannot legally be removed or kept by participants."}, {"question": "Do I need any paleontology background?", "answer": "No. Bat-Erdene trains the group on-site in how to visually identify bone and eggshell fragments against surrounding rock, most participants start with zero field experience."}, {"question": "What are conditions like in the Gobi in June?", "answer": "Daytime temperatures typically run 25-32°C with intense sun and little shade, nights can drop close to freezing. Wind and occasional dust are common; a detailed desert-specific packing list is sent after booking."}, {"question": "Where do we sleep?", "answer": "In traditional gers set up in a fixed camp near Bayanzag for the duration of the fieldwork, with a support vehicle handling water and supply runs from the nearest town."}]'::jsonb)
ON CONFLICT (slug) DO NOTHING;

-- 2) Day-by-day itineraries ---------------------------------------------
INSERT INTO public.expedition_days_itinerary (expedition_id, day_number, title, description)
SELECT e.id, v.day_number, v.title, v.description
FROM public.expeditions e
JOIN (VALUES
  -- Carpathian wolf tracking
  ('carpathian-wolf-tracking', 1, $$Arrival in Brașov & Transfer to Zărnești$$, $$Airport pickup in Brașov and transfer to the mountain guesthouse in Zărnești, gateway to the Piatra Craiului range. Evening mission briefing with Andrei Comșa and gear check for snowshoes and cold-weather layers.$$),
  ('carpathian-wolf-tracking', 2, $$Tracking Fundamentals & First Sign$$, $$Field session on identifying wolf, lynx, and fox tracks in snow, followed by a first outing along known travel corridors on the valley floor to find fresh sign and place the trip's first trail cameras.$$),
  ('carpathian-wolf-tracking', 3, $$Piatra Craiului Foothills$$, $$Full day snowshoeing the forested foothills of Piatra Craiului, checking trail cameras placed on prior surveys and mapping territorial scent-marking posts found along the route.$$),
  ('carpathian-wolf-tracking', 4, $$Reading a Kill Site$$, $$Investigation of a recent predation site reported by local shepherds, assessing species, timing, and pack size from remains and surrounding tracks. Afternoon camera trap retrieval and footage review.$$),
  ('carpathian-wolf-tracking', 5, $$Făgăraș Corridor$$, $$Move to the wildlife corridor linking Piatra Craiului to the Făgăraș range, historically used by dispersing wolves, and a full day of sign-based survey along the connecting ridgeline.$$),
  ('carpathian-wolf-tracking', 6, $$Final Push & Camera Retrieval$$, $$Return to the two most active camera sites for final footage retrieval and a last full day tracking, followed by an evening review of the week's complete sign map with Andrei.$$),
  ('carpathian-wolf-tracking', 7, $$Departure$$, $$Transfer to Brașov airport for the return flight. End of expedition.$$),

  -- Kalahari ancestral tracking
  ('kalahari-ancestral-tracking', 1, $$Arrival in Windhoek$$, $$Arrival and overnight in Windhoek, briefing on the Nyae Nyae Conservancy and the week ahead.$$),
  ('kalahari-ancestral-tracking', 2, $$Transfer to Tsumkwe & Bush Camp$$, $$Full-day drive east to Tsumkwe and the Nyae Nyae Conservancy, arriving at the community-run bush camp by evening. Welcome and introductions with Gao Xontae and the tracking team.$$),
  ('kalahari-ancestral-tracking', 3, $$Reading Ground: The Basics$$, $$Foundational field session on gait, print anatomy, and aging tracks in Kalahari sand, practicing on known local animal trails near camp.$$),
  ('kalahari-ancestral-tracking', 4, $$First Follow: Kudu & Gemsbok$$, $$First full tracking follow of kudu and gemsbok spoor across open scrubland, working in pairs with a tracker to interpret direction, speed, and likely destination.$$),
  ('kalahari-ancestral-tracking', 5, $$Persistence Tracking Technique$$, $$Extended session on persistence tracking, the technique of following an animal over hours by continuously re-reading sign, applied to a live follow through mixed terrain.$$),
  ('kalahari-ancestral-tracking', 6, $$Porcupine & Small Game Sign$$, $$Focus on smaller, more subtle sign: porcupine, honey badger, and ground-nesting bird tracks, sharpening the group's eye for detail before the harder tracks ahead.$$),
  ('kalahari-ancestral-tracking', 7, $$Full-Day Independent Follow$$, $$Groups attempt an extended follow with minimal guidance from the trackers, applying the week's technique before a debrief comparing the group's read against the trackers' own.$$),
  ('kalahari-ancestral-tracking', 8, $$Departure$$, $$Transfer back to Windhoek for the return flight. End of expedition.$$),

  -- Lapland magnetic storm
  ('lapland-magnetic-storm', 1, $$Arrival in Kilpisjärvi$$, $$Transfer from Kittilä or Tromsø to Kilpisjärvi and check-in. Evening briefing on space weather basics and the week's forecasting routine with Elina Räisänen.$$),
  ('lapland-magnetic-storm', 2, $$Forecasting Fundamentals$$, $$Introduction to solar wind data, the Kp index, and magnetometer readings, followed by the first night's positioning decision and viewing session on the slopes of Saana fell.$$),
  ('lapland-magnetic-storm', 3, $$Geophysical Observatory Visit$$, $$Daytime visit to the regional geophysical observatory to see live magnetometer instrumentation, followed by snowshoeing on the fells and a second night's forecast-driven viewing session.$$),
  ('lapland-magnetic-storm', 4, $$Mobile Positioning Night$$, $$Full afternoon forecast review followed by snowmobile-supported convoy to reposition toward the clearest forecast sector for that night's viewing.$$),
  ('lapland-magnetic-storm', 5, $$Peak Window Night$$, $$Final full forecasting and viewing cycle timed to the strongest predicted activity window of the week, with the group leading the go/no-go call themselves.$$),
  ('lapland-magnetic-storm', 6, $$Departure$$, $$Transfer back to Kittilä or Tromsø for the return flight. End of expedition.$$),

  -- Sud Lipez blind crossing
  ('sud-lipez-blind-crossing', 1, $$Arrival in Uyuni & Staging$$, $$Arrival in Uyuni and transfer to the staging lodge for altitude acclimatization. Gear check and issue of maps, compasses, and altimeters.$$),
  ('sud-lipez-blind-crossing', 2, $$Navigation Fundamentals$$, $$Full day of map and compass training on gentle terrain near Uyuni: bearing-taking, pacing, and terrain association, plus a second acclimatization night.$$),
  ('sud-lipez-blind-crossing', 3, $$Ascent to the Sud Lípez Plateau$$, $$Drive up onto the Sud Lípez plateau (4,200m) and the first self-navigated leg of the crossing toward the Salvador Dalí Desert.$$),
  ('sud-lipez-blind-crossing', 4, $$The Dalí Desert$$, $$Full navigation day across the Dalí Desert's isolated volcanic rock formations, group-led route-finding between waypoints with the support vehicle shadowing at a distance.$$),
  ('sud-lipez-blind-crossing', 5, $$High Plateau Traverse$$, $$Longest navigation leg of the crossing across open high-altitude plateau, testing pacing and bearing accuracy over featureless terrain.$$),
  ('sud-lipez-blind-crossing', 6, $$Approach to Laguna Colorada$$, $$Navigation leg descending toward Laguna Colorada, correcting for a full day's accumulated drift and confirming position against the lagoon's mineral-red shoreline.$$),
  ('sud-lipez-blind-crossing', 7, $$Laguna Colorada to Laguna Verde$$, $$Final long navigation leg linking Laguna Colorada to Laguna Verde at the foot of Licancabur volcano, the hardest terrain day of the crossing.$$),
  ('sud-lipez-blind-crossing', 8, $$Debrief & Rest Day$$, $$Rest day at Laguna Verde with a full route debrief comparing each day's actual GPS track (sealed until now) against the group's navigated path.$$),
  ('sud-lipez-blind-crossing', 9, $$Departure$$, $$Transfer back to Uyuni for the return flight. End of expedition.$$),

  -- Patagonia puma vigil
  ('patagonia-puma-vigil', 1, $$Arrival in Puerto Natales$$, $$Arrival in Puerto Natales and transfer into Torres del Paine National Park. Evening briefing with Rodrigo Silva and the local tracker network.$$),
  ('patagonia-puma-vigil', 2, $$First Dawn Vigil$$, $$Pre-dawn hike to a fixed glassing point for the first vigil, followed by a midday session reading a known territory's scent-marking trees and scat.$$),
  ('patagonia-puma-vigil', 3, $$Steppe Territories$$, $$Full day following radio updates from the tracker network across open steppe territory, repositioning as guanaco alarm behavior signals possible puma activity.$$),
  ('patagonia-puma-vigil', 4, $$Lenga Forest Edge$$, $$Dawn and dusk vigils along the lenga forest edge, a preferred ambush zone, with midday analysis of a recent kill site.$$),
  ('patagonia-puma-vigil', 5, $$Known Female Territory$$, $$Full day focused on the range of a known resident female and her cubs, working closely with the tracker who has monitored her for several seasons.$$),
  ('patagonia-puma-vigil', 6, $$Final Vigils$$, $$Last dawn and dusk vigils at the week's most productive locations, with a closing session reviewing the group's sighting log and territory map with Rodrigo.$$),
  ('patagonia-puma-vigil', 7, $$Departure$$, $$Transfer back to Puerto Natales for the return flight. End of expedition.$$),

  -- Gobi fossil prospecting
  ('gobi-fossil-prospecting', 1, $$Arrival in Ulaanbaatar$$, $$Arrival in Ulaanbaatar, briefing on fieldwork protocol and permit requirements for the week ahead.$$),
  ('gobi-fossil-prospecting', 2, $$Flight & Transfer to Bayanzag$$, $$Domestic flight to Dalanzadgad and overland transfer to the ger camp at Bayanzag, arriving by evening.$$),
  ('gobi-fossil-prospecting', 3, $$Fossil Identification Training$$, $$Field training with Bat-Erdene Dorj on distinguishing bone and eggshell fragments from surrounding rock, practicing on known reference material near camp.$$),
  ('gobi-fossil-prospecting', 4, $$First Survey Grid: The Flaming Cliffs$$, $$First full prospecting day walking survey grids across the main Flaming Cliffs formation, GPS-logging and photographing all finds in-situ.$$),
  ('gobi-fossil-prospecting', 5, $$Eastern Badlands$$, $$Survey of the eastern badlands beyond the main cliffs, less-visited terrain with a different erosion profile and exposure history.$$),
  ('gobi-fossil-prospecting', 6, $$Dry Riverbed Survey$$, $$Prospecting along a dry riverbed cut where seasonal flash floods expose new material each year, a historically productive search area.$$),
  ('gobi-fossil-prospecting', 7, $$Extended Range Survey$$, $$Full-day vehicle-supported survey of formations further from camp, covering more ground than the walking-distance sites of prior days.$$),
  ('gobi-fossil-prospecting', 8, $$Final Survey & Permit Documentation$$, $$Final prospecting day focused on any promising sites flagged earlier in the week, and completion of official find documentation under Academy of Sciences protocol.$$),
  ('gobi-fossil-prospecting', 9, $$Departure$$, $$Overland transfer to Dalanzadgad and flight back to Ulaanbaatar for the return journey. End of expedition.$$)
) AS v(slug, day_number, title, description) ON v.slug = e.slug;

-- 3) Inclusions -----------------------------------------------------------
INSERT INTO public.expedition_inclusions (expedition_id, item_text)
SELECT e.id, inc.item_text
FROM public.expeditions e
JOIN (VALUES
  ('carpathian-wolf-tracking', 'Full-board accommodation (shared double room) in a Zărnești mountain guesthouse, Day 1 to Day 7'),
  ('carpathian-wolf-tracking', 'Lead field biologist Andrei Comșa for the full expedition'),
  ('carpathian-wolf-tracking', 'Snowshoes, trail cameras, and GPS tracking equipment'),
  ('carpathian-wolf-tracking', 'Private ground transport for the 8-person group, Day 1 to Day 7'),
  ('carpathian-wolf-tracking', 'All local carnivore monitoring network access and field permits'),

  ('kalahari-ancestral-tracking', 'Full-board accommodation at the Nyae Nyae community bush camp, Day 2 to Day 8'),
  ('kalahari-ancestral-tracking', 'Lead tracker Gao Xontae and conservancy tracking team for the full field program'),
  ('kalahari-ancestral-tracking', 'Dedicated Ju/''hoan-English translator throughout'),
  ('kalahari-ancestral-tracking', 'Private ground transport including the Windhoek to Tsumkwe transfer'),
  ('kalahari-ancestral-tracking', 'All Nyae Nyae Conservancy access and community guiding fees'),

  ('lapland-magnetic-storm', 'Full-board accommodation in Kilpisjärvi, Day 1 to Day 6'),
  ('lapland-magnetic-storm', 'Lead forecaster Elina Räisänen for the full expedition'),
  ('lapland-magnetic-storm', 'Snowmobile-supported positioning for all night viewing sessions'),
  ('lapland-magnetic-storm', 'Geophysical observatory visit and access to live magnetometer data'),
  ('lapland-magnetic-storm', 'Full expedition-grade cold weather outer layers (jacket, salopettes, boots)'),

  ('sud-lipez-blind-crossing', 'Full-board accommodation and camping, Day 1 to Day 9'),
  ('sud-lipez-blind-crossing', 'Lead guide Freddy Mamani for the full crossing'),
  ('sud-lipez-blind-crossing', 'Maps, compasses, and altimeters for all participants'),
  ('sud-lipez-blind-crossing', 'Support vehicle carrying water, fuel, and emergency supplies'),
  ('sud-lipez-blind-crossing', 'High-altitude medical kit and emergency oxygen'),
  ('sud-lipez-blind-crossing', 'All Eduardo Avaroa Reserve entry fees'),

  ('patagonia-puma-vigil', 'Full-board accommodation (shared double room) in and around Torres del Paine, Day 1 to Day 7'),
  ('patagonia-puma-vigil', 'Lead field biologist Rodrigo Silva and access to the local tracker radio network'),
  ('patagonia-puma-vigil', 'Shared observation gear: spotting scopes and high-precision binoculars'),
  ('patagonia-puma-vigil', 'Private ground transport for the 8-person group, Day 1 to Day 7'),
  ('patagonia-puma-vigil', 'All Torres del Paine National Park entry fees'),

  ('gobi-fossil-prospecting', 'Full-board ger camp accommodation at Bayanzag, Day 2 to Day 8'),
  ('gobi-fossil-prospecting', 'Lead field technician Bat-Erdene Dorj for the full expedition'),
  ('gobi-fossil-prospecting', 'Domestic flights between Ulaanbaatar and Dalanzadgad'),
  ('gobi-fossil-prospecting', 'GPS units, field documentation kits, and prospecting equipment'),
  ('gobi-fossil-prospecting', 'All Mongolian Academy of Sciences field permits')
) AS inc(slug, item_text) ON inc.slug = e.slug;

-- 4) Exclusions -------------------------------------------------------------
INSERT INTO public.expedition_exclusions (expedition_id, item_text)
SELECT e.id, exc.item_text
FROM public.expeditions e
JOIN (VALUES
  ('carpathian-wolf-tracking', 'International flights to Brașov / Bucharest'),
  ('carpathian-wolf-tracking', 'Travel insurance'),
  ('carpathian-wolf-tracking', 'Personal cold-weather gear and telephoto camera equipment'),

  ('kalahari-ancestral-tracking', 'International flights to Windhoek'),
  ('kalahari-ancestral-tracking', 'Travel insurance'),
  ('kalahari-ancestral-tracking', 'Personal sun protection, hydration gear, and camera equipment'),

  ('lapland-magnetic-storm', 'International flights to Kittilä or Tromsø'),
  ('lapland-magnetic-storm', 'Travel insurance'),
  ('lapland-magnetic-storm', 'Personal camera equipment and tripods for aurora photography'),

  ('sud-lipez-blind-crossing', 'International flights to Uyuni / La Paz'),
  ('sud-lipez-blind-crossing', 'Mandatory high-altitude travel insurance / medical evacuation cover'),
  ('sud-lipez-blind-crossing', 'Personal cold-weather gear: expedition-grade sleeping bag, technical layers'),

  ('patagonia-puma-vigil', 'International flights to Punta Arenas / Puerto Natales'),
  ('patagonia-puma-vigil', 'Travel insurance'),
  ('patagonia-puma-vigil', 'Personal telephoto camera equipment (lenses >= 400mm)'),

  ('gobi-fossil-prospecting', 'International flights to Ulaanbaatar'),
  ('gobi-fossil-prospecting', 'Travel insurance'),
  ('gobi-fossil-prospecting', 'Personal desert gear: sun protection, dust protection, personal hydration systems')
) AS exc(slug, item_text) ON exc.slug = e.slug;

-- 5) Departure dates (status drives the parent status) ----------------------
INSERT INTO public.expedition_dates (expedition_id, start_date, end_date, capacity_max, spots_taken, status)
SELECT e.id, d.start_date::date, d.end_date::date, 8, 0, 'open'
FROM public.expeditions e
JOIN (VALUES
  ('carpathian-wolf-tracking', '2027-02-05', '2027-02-11'),
  ('kalahari-ancestral-tracking', '2027-08-10', '2027-08-17'),
  ('lapland-magnetic-storm', '2027-03-10', '2027-03-15'),
  ('sud-lipez-blind-crossing', '2027-09-05', '2027-09-13'),
  ('patagonia-puma-vigil', '2027-10-03', '2027-10-09'),
  ('gobi-fossil-prospecting', '2027-06-12', '2027-06-20')
) AS d(slug, start_date, end_date) ON d.slug = e.slug;
