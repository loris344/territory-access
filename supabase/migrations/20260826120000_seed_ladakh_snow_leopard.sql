-- New tour: Ladakh snow leopard winter tracking expedition. Wildlife category
-- (primary), Earth & Extreme Environments + Human & Wilderness as secondary
-- (extreme winter altitude conditions + local Ladakhi naturalist-led tracking).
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
  ('ladakh-snow-leopard-quest', $$Ladakh – Ghost of the Himalaya$$, 'Leh Valley, Uley, Saspoche & Hemis Shukpachan', 'India', 'Asia',
   '[77.6, 34.15]'::jsonb, '2027-01-15', '2027-01-22',
   8, 8, 0, 2990, 3250, 'Extreme', 'tracking', 'hard',
   'wildlife', ARRAY['earth-extreme', 'human-wilderness'], ARRAY['Tracking', 'Wildlife Photography', 'Big Mammals', 'Mountains', 'Indigenous Knowledge'],
   $$8 days tracking the snow leopard through Ladakh's winter valleys at -25°C, guided by a veteran Ladakhi naturalist and a network of ridge-top spotters.$$,
   $$8-day winter expedition into the high valleys of Ladakh in search of Panthera uncia, the snow leopard. Based out of Leh and the villages of Uley, Saspoche and Hemis Shukpachan, the mission is to identify the cat's travel corridors, read fresh signs in the snow (tracks, scent-marking, kill sites) and document its interaction with the blue sheep, ibex and Ladakh urial that share these slopes. Days are built around long vigils on tripods and spotting scopes, scanning rock faces from fixed observation posts while a network of local spotters relays sightings across the ridgelines. Nights are spent in traditional homestays heated by wood-burning bukhari stoves, with water managed by hand in a landscape that's frozen solid. Led by Rigzen Mingyur, a Ladakhi naturalist and tracker with over 13 years of winter fieldwork in the region, LMGA member and contributor to local conservation and Ice Stupa projects.$$,
   $$Every winter, as temperatures in Ladakh's high valleys drop past -25°C, the snow leopard becomes easier to find, not because it moves less, but because the snow finally tells you where it's been. This is not a wildlife safari with guaranteed sightings and a vehicle window between you and the animal. It's a tracking mission: reading fresh prints on a rock ledge at 4,000m, scanning a scree slope for hours through a shared spotting scope, learning to recognize scent-marks and kill sites the way Rigzen Mingyur and his spotters do.

You won't be a passenger. You'll take turns on the scopes, help interpret terrain with the guide team, and live at the pace the mountain and the cold impose: wood-stove evenings in a Ladakhi home, water hauled and managed by hand, layers on layers against the wind. What you're chasing is genuinely elusive. The reward isn't a guarantee, it's the chance to do the work that makes a sighting mean something.$$,
   'open', 'upcoming',
   '[{"question": "How likely am I to actually see a snow leopard?", "answer": "This is real wildlife tracking, not a zoo. Ladakh''s winter valleys have one of the highest sighting rates for snow leopards anywhere in the world thanks to snow-driven movement and Rigzen''s spotter network, but no sighting is ever guaranteed. Expect long, cold vigils and be honest with yourself about that going in."}, {"question": "How cold does it get, and what should I bring?", "answer": "Night temperatures in Uley and the surrounding valleys can drop to -25°C. We provide emergency oxygen and a high-altitude medical kit, but a proper expedition-grade sleeping bag and technical thermal layers are on you, we''ll send a detailed packing list once you''re confirmed."}, {"question": "Do I need mountaineering or photography experience?", "answer": "No technical climbing is required, this is walking and standing at altitude, not scrambling. Photography experience helps if you want to bring a long lens, but the expedition itself is built around patient observation, not a guided photo workshop."}, {"question": "What permits are needed for Ladakh?", "answer": "Uley, Saspoche and Hemis Shukpachan sit inside a restricted border zone requiring an Inner Line Permit. We handle the full application, all entry fees and local community taxes as part of your booking."}]'::jsonb)
ON CONFLICT (slug) DO NOTHING;

-- 2) Day-by-day itinerary ----------------------------------------------------
INSERT INTO public.expedition_days_itinerary (expedition_id, day_number, title, description)
SELECT e.id, v.day_number, v.title, v.description
FROM public.expeditions e
JOIN (VALUES
  ('ladakh-snow-leopard-quest', 1, $$Arrival & Acclimatization in Leh (3,500m)$$, $$Airport pickup in Leh and transfer to the hotel, followed by a strict rest-and-acclimatization protocol for the first day at altitude. Mission briefing in the evening, then a short walk through Leh's old town.$$),
  ('ladakh-snow-leopard-quest', 2, $$Valley Morphology & Cultural Immersion$$, $$Visit to the 17th-century Thiksey Gompa monastery and the Shanti Stupa, alongside a topographic reading of the Ladakh range to understand the leopard's likely corridors. Second day of physiological acclimatization before heading into the field.$$),
  ('ladakh-snow-leopard-quest', 3, $$Ascent to the Quest Zone: Uley (4,000m)$$, $$Drive into the steep Uley valley, historic territory of the snow leopard, and deployment of the first spotting sessions with the local team. Settling into traditional village homestays, with an evening debrief around the wood-burning bukhari stove.$$),
  ('ladakh-snow-leopard-quest', 4, $$Uley: First Full Tracking Day$$, $$Dawn glassing session on Uley's rock faces, reading fresh tracks and scent-marks in the snow, and observation of the blue sheep herds that graze the corniches the leopard hunts.$$),
  ('ladakh-snow-leopard-quest', 5, $$Saspoche Ridge$$, $$Move to the neighboring Saspoche valley for an extended vigil from a fixed observation post, with the spotter network relaying sightings by radio along the ridgeline.$$),
  ('ladakh-snow-leopard-quest', 6, $$Hemis Shukpachan$$, $$Trek into the side valleys around Hemis Shukpachan, long tripod-mounted scanning sessions, and analysis of predation remains and territorial markings found along the way.$$),
  ('ladakh-snow-leopard-quest', 7, $$Uley: Final Push$$, $$Return to Uley's known corridors for one last concentrated search, with an extended dusk-to-dawn watch timed to the leopard's peak activity window.$$),
  ('ladakh-snow-leopard-quest', 8, $$Mission Close & Departure$$, $$Transfer to Leh airport for the return flight. End of expedition.$$)
) AS v(slug, day_number, title, description) ON v.slug = e.slug;

-- 3) Inclusions ---------------------------------------------------------------
INSERT INTO public.expedition_inclusions (expedition_id, item_text)
SELECT e.id, inc.item_text
FROM public.expeditions e
CROSS JOIN (VALUES
  ('Full-board accommodation (shared double room), Day 1 to Day 8: all meals, field snacks and tea included'),
  ('Lead naturalist Rigzen Mingyur and his team of local ridge spotters'),
  ('Shared observation gear: professional spotting scopes and high-precision binoculars'),
  ('Private group ground transport for the 8-person group, Day 1 to Day 8'),
  ('High-altitude medical safety: emergency oxygen bottles and a high-altitude medical kit'),
  ('All restricted-area permits (Inner Line Permits), entry fees and local community taxes')
) AS inc(item_text)
WHERE e.slug = 'ladakh-snow-leopard-quest';

-- 4) Exclusions -----------------------------------------------------------------
INSERT INTO public.expedition_exclusions (expedition_id, item_text)
SELECT e.id, exc.item_text
FROM public.expeditions e
CROSS JOIN (VALUES
  ('International and domestic flights to Leh'),
  ('Mandatory high-altitude travel insurance / medical evacuation cover'),
  ('Personal porters for heavy photo equipment (available on request)'),
  ('Personal cold-weather gear: expedition-grade sleeping bag, technical thermal clothing, telephoto lenses >= 400mm')
) AS exc(item_text)
WHERE e.slug = 'ladakh-snow-leopard-quest';

-- 5) Departure date (status drives the parent status) ------------------------
INSERT INTO public.expedition_dates (expedition_id, start_date, end_date, capacity_max, spots_taken, status)
SELECT e.id, '2027-01-15'::date, '2027-01-22'::date, 8, 0, 'open'
FROM public.expeditions e
WHERE e.slug = 'ladakh-snow-leopard-quest';
