-- New tour: Borneo primate behavioral-study expedition. Wildlife category
-- (primary), Ecosystems & Conservation as secondary (Kinabatangan Wildlife
-- Sanctuary + Tabin Wildlife Reserve are protected rainforest habitat).
-- price_eur kept at ~0.92x price_usd, same convention as prior seed migrations.

-- 1) Parent expedition row ----------------------------------------------------
INSERT INTO public.expeditions
  (slug, name, location, country, continent, coordinates, start_date, end_date,
   duration_days, capacity_max, spots_taken, price_eur, price_usd,
   intensity_level, intensity_type, difficulty_level,
   category_primary, category_secondary, tags,
   short_description, long_description, storytelling, status, expedition_status,
   faqs)
VALUES
  ('borneo-primates-canopy-dynamics', $$Primates & Canopy Dynamics$$, 'Kinabatangan River & Tabin Wildlife Reserve', 'Malaysia', 'Asia',
   '[118.35, 5.5]'::jsonb, '2027-03-06', '2027-03-14',
   9, 8, 0, 3956, 4300, 'Medium', 'tracking', 'medium',
   'wildlife', ARRAY['ecosystems-conservation'], ARRAY['Tracking', 'Wildlife Photography', 'Big Mammals', 'Forests', 'Conservation'],
   $$9 days studying 10 sympatric primate species, wild orangutans, proboscis monkeys, Müller's gibbons, Hose's langurs, and pygmy elephants, along Borneo's Kinabatangan River and Tabin forest, by silent electric boat and fixed hide.$$,
   $$9-day behavioral-study expedition through the lower Kinabatangan floodplain and Tabin Wildlife Reserve in Sabah, Malaysian Borneo, tracking one of the densest concentrations of sympatric primates on Earth: wild orangutans, proboscis monkeys, Müller's Bornean gibbons and Hose's langurs, alongside six further species sharing the same canopy, plus Borneo's pygmy elephants moving through Tabin's forest corridors. Movement is by silent electric boat along the Kinabatangan's secondary tributaries and oxbow lakes, where a combustion engine would scatter wildlife before it's ever seen, supplemented by long sessions in fixed hides positioned on known feeding and crossing routes. Days are structured around dawn and dusk activity windows, when primate troops move and vocalize most, with data logged on individual identification, canopy-layer use and interspecies proximity. Led by Dr. Aisyah Rahman, a Sabah-based primatologist and field eco-ethologist with 11 years studying sympatric primate communities along the Kinabatangan, and a research affiliate of the Danau Girang Field Centre.$$,
   $$Ten primate species share this stretch of forest, which is rare anywhere on Earth, and the question this expedition asks is simple: how do they divide up the same canopy without competing each other out. You'll spend your mornings on a silent electric boat easing along tributaries too narrow for engine traffic, watching a proboscis monkey troop cross the water in front of a gibbon's dawn call, and your afternoons in a fixed hide, still and patient, while pygmy elephants move through Tabin's undergrowth on their own schedule, not yours.

You won't be a passenger. You'll help log which individuals you're seeing, track canopy-height use between species, and learn to read the forest the way Dr. Rahman's team does after a decade of fieldwork here, orangutan nests, feeding scars, the specific alarm calls that mean something is moving nearby. Sightings are excellent on the Kinabatangan, among the best in Borneo, but this is fieldwork, not a drive-by safari: the reward is understanding how this canopy actually works, not just a checklist of animals seen.$$,
   'open', 'upcoming',
   '[{"question": "Will I actually see all 10 primate species?", "answer": "The lower Kinabatangan has one of the highest densities of sympatric primates anywhere in Borneo, and most groups see the large majority across 9 days, but wild animals are never guaranteed. Orangutans, proboscis monkeys, gibbons and Hose''s langurs are the headline four; the other six (macaques, langurs, tarsiers, slow loris) turn up through the boat and hide sessions as the days progress."}, {"question": "What are the silent electric boats and fixed hides actually like?", "answer": "The electric boats replace the diesel longtails most river tours use, they''re quieter, so wildlife doesn''t scatter before you''re close enough to observe behavior rather than just a fleeing silhouette. Fixed hides are simple covered platforms positioned on known feeding or crossing routes, sessions typically run 2-3 hours at dawn or dusk when activity peaks."}, {"question": "Do I need prior wildlife-tracking or photography experience?", "answer": "No. Dr. Rahman''s team briefs every session and teaches identification and behavioral logging as you go. A telephoto lens helps if you want strong photos, but the expedition is built around observation and data-logging, not a guided photo workshop."}, {"question": "What permits are needed for Kinabatangan and Tabin?", "answer": "Both sit inside Sabah Wildlife Department-protected reserves requiring entry permits. We handle the full application, all reserve entry fees and boat/hide access as part of your booking."}]'::jsonb)
ON CONFLICT (slug) DO NOTHING;

-- 2) Day-by-day itinerary ----------------------------------------------------
INSERT INTO public.expedition_days_itinerary (expedition_id, day_number, title, description)
SELECT e.id, v.day_number, v.title, v.description
FROM public.expeditions e
JOIN (VALUES
  ('borneo-primates-canopy-dynamics', 1, $$Arrival in Sandakan$$, $$Airport pickup in Sandakan and transfer to the hotel. Evening mission briefing on the 10-species survey and the study protocol.$$),
  ('borneo-primates-canopy-dynamics', 2, $$Into the Kinabatangan floodplain$$, $$Drive to Sukau on the lower Kinabatangan River. First silent electric boat session on the main river at dusk, orangutan and proboscis monkey sightings along the fringing forest.$$),
  ('borneo-primates-canopy-dynamics', 3, $$Secondary tributaries: first full tracking day$$, $$Dawn and dusk boat sessions on the narrow Menanggul and Resang tributaries, individual identification of proboscis monkey troops and Müller's gibbon call-tracking.$$),
  ('borneo-primates-canopy-dynamics', 4, $$Oxbow lakes & fixed hides$$, $$Full-day fixed hide session on an oxbow lake known for orangutan feeding activity, logging canopy-layer use and interspecies proximity between species sharing the same trees.$$),
  ('borneo-primates-canopy-dynamics', 5, $$Deep Kinabatangan & night walk$$, $$Boat deployment into the deepest accessible tributaries with Dr. Rahman's team, followed by a guided night walk for nocturnal primates: western tarsier and slow loris.$$),
  ('borneo-primates-canopy-dynamics', 6, $$Transfer to Tabin Wildlife Reserve$$, $$Overland transfer to Tabin, Sabah's largest wildlife reserve. Afternoon forest walk to Tabin's mud volcano, a mineral site that draws pygmy elephants and other mammals.$$),
  ('borneo-primates-canopy-dynamics', 7, $$Tabin: pygmy elephant tracking$$, $$Full day tracking pygmy elephant herds through Tabin's forest corridors on foot with local trackers, reading trail signs, dung analysis and feeding damage to estimate herd movement.$$),
  ('borneo-primates-canopy-dynamics', 8, $$Tabin: Hose's langur & final data session$$, $$Dawn fixed hide session at a known waterhole for Hose's langur and other canopy species, followed by an afternoon data-compilation debrief with Dr. Rahman on the week's sympatric-species findings.$$),
  ('borneo-primates-canopy-dynamics', 9, $$Departure$$, $$Transfer to Sandakan airport. End of expedition.$$)
) AS v(slug, day_number, title, description) ON v.slug = e.slug;

-- 3) Inclusions ---------------------------------------------------------------
INSERT INTO public.expedition_inclusions (expedition_id, item_text)
SELECT e.id, inc.item_text
FROM public.expeditions e
CROSS JOIN (VALUES
  ('Full-board accommodation (shared twin room), Day 1 to Day 9: riverside lodge in Kinabatangan and Tabin Wildlife Reserve lodge'),
  ('Lead primatologist Dr. Aisyah Rahman and local boat/tracking spotters'),
  ('Silent electric boat river sessions and fixed hide access'),
  ('Private group ground transport for the 8-person group, Sandakan to Kinabatangan to Tabin and return'),
  ('All Sabah Wildlife Department permits and reserve entry fees'),
  ('Shared field kit: binoculars and species identification guides')
) AS inc(item_text)
WHERE e.slug = 'borneo-primates-canopy-dynamics';

-- 4) Exclusions -----------------------------------------------------------------
INSERT INTO public.expedition_exclusions (expedition_id, item_text)
SELECT e.id, exc.item_text
FROM public.expeditions e
CROSS JOIN (VALUES
  ('International and domestic flights to Sandakan'),
  ('Travel insurance'),
  ('Alcoholic drinks'),
  ('Personal photography equipment (telephoto lenses)'),
  ('Tips')
) AS exc(item_text)
WHERE e.slug = 'borneo-primates-canopy-dynamics';

-- 5) Departure date (status drives the parent status) ------------------------
INSERT INTO public.expedition_dates (expedition_id, start_date, end_date, capacity_max, spots_taken, status)
SELECT e.id, '2027-03-06'::date, '2027-03-14'::date, 8, 0, 'open'
FROM public.expeditions e
WHERE e.slug = 'borneo-primates-canopy-dynamics';
