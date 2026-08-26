-- Backfill day-by-day latitude/longitude + a photo per day for the two tours
-- seeded earlier today (borneo-primates-canopy-dynamics, ladakh-snow-leopard-quest),
-- same as the existing older-catalog backfill pattern
-- (20260727180500_backfill_itinerary_day_coordinates.sql /
-- 20260725163811_day_photos_and_travelers_count.sql), so their ItineraryMap
-- (src/components/ItineraryMap.tsx) actually renders instead of returning
-- null for lack of coordinates. Coordinates are an illustrative regional
-- route, not surveyed GPS points, matching the component's existing
-- convention. Photos are real, freely-licensed Wikimedia Commons images
-- (hotlinked, not uploaded to our own Storage) matching each day's subject.

UPDATE public.expedition_days_itinerary AS d
SET latitude = v.lat,
    longitude = v.lng,
    image_url = v.image_url
FROM public.expeditions e
JOIN (VALUES
  -- Borneo: Primates & Canopy Dynamics
  ('borneo-primates-canopy-dynamics', 1, 5.8402, 118.1179, $$https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sandakan_Sabah_View-from-Harbour-Mall-01.jpg/1280px-Sandakan_Sabah_View-from-Harbour-Mall-01.jpg$$),
  ('borneo-primates-canopy-dynamics', 2, 5.5088, 118.3746, $$https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/View_from_our_hut_%2811464992416%29.jpg/1280px-View_from_our_hut_%2811464992416%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 3, 5.4700, 118.3200, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg/1280px-Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 4, 5.4160, 118.0330, $$https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Kutai_Orangutan_2008.jpg/1280px-Kutai_Orangutan_2008.jpg$$),
  ('borneo-primates-canopy-dynamics', 5, 5.4500, 118.1500, $$https://upload.wikimedia.org/wikipedia/commons/b/ba/Stavenn_Tarsius_bancanus_00.jpg$$),
  ('borneo-primates-canopy-dynamics', 6, 5.3500, 118.5000, $$https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Tabin_Wildlife_Reserve_%2814839986368%29.jpg/1280px-Tabin_Wildlife_Reserve_%2814839986368%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 7, 5.2000, 118.6500, $$https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg/1280px-Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg$$),
  ('borneo-primates-canopy-dynamics', 8, 5.2300, 118.6200, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg/1280px-Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 9, 5.8402, 118.1179, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg/1280px-Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg$$),

  -- Ladakh: Ghost of the Himalaya
  ('ladakh-snow-leopard-quest', 1, 34.1526, 77.5771, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg/1280px-India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg$$),
  ('ladakh-snow-leopard-quest', 2, 34.0559, 77.6837, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Thiksey_Monastery%2C_Ladakh_02.jpg/1280px-Thiksey_Monastery%2C_Ladakh_02.jpg$$),
  ('ladakh-snow-leopard-quest', 3, 34.2300, 77.2800, $$https://upload.wikimedia.org/wikipedia/commons/5/50/Sham_Valley_Ladakh.jpg$$),
  ('ladakh-snow-leopard-quest', 4, 34.2350, 77.2750, $$https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg/1280px-A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg$$),
  ('ladakh-snow-leopard-quest', 5, 34.2000, 77.3200, $$https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Pseudois_nayaur_137331313.jpg/1280px-Pseudois_nayaur_137331313.jpg$$),
  ('ladakh-snow-leopard-quest', 6, 34.2800, 77.1500, $$https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chadar_trek_01.jpg/1280px-Chadar_trek_01.jpg$$),
  ('ladakh-snow-leopard-quest', 7, 34.2320, 77.2780, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Schneeleopardenspur.jpg/1280px-Schneeleopardenspur.jpg$$),
  ('ladakh-snow-leopard-quest', 8, 34.1526, 77.5771, $$https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Leh_Market_Square_%2848975337958%29.jpg/1280px-Leh_Market_Square_%2848975337958%29.jpg$$)
) AS v(slug, day_number, lat, lng, image_url) ON v.slug = e.slug
WHERE d.expedition_id = e.id AND d.day_number = v.day_number;
