-- Populate expedition_gallery for every currently-live tour so the
-- GalleryCarousel (src/components/GalleryCarousel.tsx, rendered in
-- ExpeditionDetail.tsx right below the Overview section) has something to
-- show. This table existed but had zero rows for any of the 8 tours seeded
-- since the 2026-08-24 catalog wipe (Ladakh, Borneo, and the 6 tours seeded
-- in 20260826124100_seed_six_new_tours.sql), so the carousel was silently
-- rendering nothing (ExpeditionDetail.tsx only renders it when
-- galleryImages.length > 0).
--
-- Images are hotlinked directly from Wikimedia Commons via Special:FilePath
-- (same convention as 20260826124200_add_day_map_coordinates_photos_new_
-- tours.sql and the peer migration 20260826150000_add_itinerary_map_
-- coordinates_and_photos.sql), not uploaded to our own Storage bucket. For
-- Ladakh and Borneo, these are literally the same already-verified-live URLs
-- those two migrations already use for the day-by-day itinerary map photos
-- (reused here as full-resolution 1280px thumbs, already proven to resolve).
-- For the 6 new tours, these are the same day-photo URLs added in this
-- session's own coordinates migration. Every URL was HTTP-200-checked before
-- being added to either migration.

INSERT INTO public.expedition_gallery (expedition_id, image_url, display_order)
SELECT e.id, v.image_url, v.display_order
FROM public.expeditions e
JOIN (VALUES
  -- Ladakh: Ghost of the Himalaya
  ('ladakh-snow-leopard-quest', 0, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg/1280px-India_-_Ladakh_-_Leh_-_028_-_Old_Town_%283843246128%29.jpg$$),
  ('ladakh-snow-leopard-quest', 1, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Thiksey_Monastery%2C_Ladakh_02.jpg/1280px-Thiksey_Monastery%2C_Ladakh_02.jpg$$),
  ('ladakh-snow-leopard-quest', 2, $$https://upload.wikimedia.org/wikipedia/commons/5/50/Sham_Valley_Ladakh.jpg$$),
  ('ladakh-snow-leopard-quest', 3, $$https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg/1280px-A_snow_leopard_wild_Ladakh_DSCN4780_02.jpg$$),
  ('ladakh-snow-leopard-quest', 4, $$https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Pseudois_nayaur_137331313.jpg/1280px-Pseudois_nayaur_137331313.jpg$$),
  ('ladakh-snow-leopard-quest', 5, $$https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Chadar_trek_01.jpg/1280px-Chadar_trek_01.jpg$$),
  ('ladakh-snow-leopard-quest', 6, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Schneeleopardenspur.jpg/1280px-Schneeleopardenspur.jpg$$),
  ('ladakh-snow-leopard-quest', 7, $$https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Leh_Market_Square_%2848975337958%29.jpg/1280px-Leh_Market_Square_%2848975337958%29.jpg$$),

  -- Borneo: Primates & Canopy Dynamics
  ('borneo-primates-canopy-dynamics', 0, $$https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sandakan_Sabah_View-from-Harbour-Mall-01.jpg/1280px-Sandakan_Sabah_View-from-Harbour-Mall-01.jpg$$),
  ('borneo-primates-canopy-dynamics', 1, $$https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/View_from_our_hut_%2811464992416%29.jpg/1280px-View_from_our_hut_%2811464992416%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 2, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg/1280px-Proboscis_monkey_%28Kinabatangan_River%2C_July_2025%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 3, $$https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Kutai_Orangutan_2008.jpg/1280px-Kutai_Orangutan_2008.jpg$$),
  ('borneo-primates-canopy-dynamics', 4, $$https://upload.wikimedia.org/wikipedia/commons/b/ba/Stavenn_Tarsius_bancanus_00.jpg$$),
  ('borneo-primates-canopy-dynamics', 5, $$https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Tabin_Wildlife_Reserve_%2814839986368%29.jpg/1280px-Tabin_Wildlife_Reserve_%2814839986368%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 6, $$https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg/1280px-Bornean_Pygmy_Elephant_by_Anette-Mossbacher.jpg$$),
  ('borneo-primates-canopy-dynamics', 7, $$https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg/1280px-Mamma_Silvered_Leaf_Monkey_with_baby_%2811113558713%29.jpg$$),
  ('borneo-primates-canopy-dynamics', 8, $$https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg/1280px-Sandakan_Sabah_Buildings-at-Jalan-Singapora-01.jpg$$),

  -- Carpathians: Wolf Country
  ('carpathian-wolf-tracking', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/carpathian-wolves-hero.jpg$$),
  ('carpathian-wolf-tracking', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Piata_Sfatului_Brasov_Ro.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/La_Zaplaz,_Piatra_Craiului.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/01_Magura,_Romania_-_Piatra_Craiului_mountains.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/Piatra_Craiului_-_La_Om_1.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 5, $$https://commons.wikimedia.org/wiki/Special:FilePath/F%C4%83g%C4%83ra%C8%99_Mountains,_Romania_-_Panoramic_view_(cropped).jpg?width=1280$$),
  ('carpathian-wolf-tracking', 6, $$https://commons.wikimedia.org/wiki/Special:FilePath/Wolves_walk_in_the_beautiful_autumn_landscape_and_light_in_Kuhmo,_Finland._4K_HDR_01.png?width=1280$$),

  -- Nyae Nyae: The Last Trackers
  ('kalahari-ancestral-tracking', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/kalahari-san-tracking-hero.jpg$$),
  ('kalahari-ancestral-tracking', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Downtown_Windhoek,_Independence_Avenue.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/116_Sunset_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_hunting.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/Gemsbok_(Oryx_gazella)_(6526128233).jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 5, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_demostrating_bow_hunting,_Northern_Cape_(6252672423).jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 6, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushmen_hunters.jpg?width=1280$$),

  -- Lapland: The Magnetic Storm
  ('lapland-magnetic-storm', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/lapland-aurora-hero.jpg$$),
  ('lapland-magnetic-storm', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Kilpisj%C3%A4rvi,_Finland_(51491978021).jpg?width=1280$$),
  ('lapland-magnetic-storm', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/Saana_at_Kilpisj%C3%A4rvi,_2012_March.jpg?width=1280$$),
  ('lapland-magnetic-storm', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/Wahlgren_Kilpisj%C3%A4rvi_Biological_Station.jpg?width=1280$$),
  ('lapland-magnetic-storm', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/Finnish_national_road_21_%26_Saana,_Ala-Kilpisj%C3%A4rvi.JPG?width=1280$$),

  -- Sud Lipez: The Silent Crossing
  ('sud-lipez-blind-crossing', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/sud-lipez-hero.jpg$$),
  ('sud-lipez-blind-crossing', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Town_Centre_Uyuni_Bolivia.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_44.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/Isla_del_Pescado,_Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_39.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/Flamingos_en_la_Laguna_Colorada,_Uyuni,_Bolivia.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 5, $$https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde_from_Licancabur.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 6, $$https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde,_Bolivia,_2016-02-02,_DD_79-82_PAN.JPG?width=1280$$),

  -- Torres del Paine: Puma Vigil
  ('patagonia-puma-vigil', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/patagonia-puma-hero.jpg$$),
  ('patagonia-puma-vigil', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_Natales_-_Patagonia_Chile.jpg?width=1280$$),
  ('patagonia-puma-vigil', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/Torres_del_Paine,_Laguna_Azul_14.jpg?width=1280$$),
  ('patagonia-puma-vigil', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/Guanaco_Patagonico.jpg?width=1280$$),
  ('patagonia-puma-vigil', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/Nothofagus_pumilio.jpg?width=1280$$),
  ('patagonia-puma-vigil', 5, $$https://commons.wikimedia.org/wiki/Special:FilePath/Puma_(Puma_concolor).jpg?width=1280$$),
  ('patagonia-puma-vigil', 6, $$https://commons.wikimedia.org/wiki/Special:FilePath/Cerro_Fortaleza_and_Cerro_Escudo_-_east_face_-_Torres_del_Paine_massif_-_01.jpg?width=1280$$),

  -- Gobi: Bones of the Flaming Cliffs
  ('gobi-fossil-prospecting', 0, $$https://hyeqshzcujnupxxeocfy.supabase.co/storage/v1/object/public/expedition-images/gobi-fossils-hero.jpg$$),
  ('gobi-fossil-prospecting', 1, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ger_or_Yurt_in_Gobi_Desert_-_Dornogovi_Province_-_Mongolia_(6247194121).jpg?width=1280$$),
  ('gobi-fossil-prospecting', 2, $$https://commons.wikimedia.org/wiki/Special:FilePath/A_landscape_picture_of_the_Tost_Local_Protected_Area_in_South_Gobi,_Mongolia_02.JPG?width=1280$$),
  ('gobi-fossil-prospecting', 3, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bayanzag_(Flaming_Cliffs).jpg?width=1280$$),
  ('gobi-fossil-prospecting', 4, $$https://commons.wikimedia.org/wiki/Special:FilePath/The_Gobi_Desert,_Southeastern_Mongolia_02.JPG?width=1280$$),
  ('gobi-fossil-prospecting', 5, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ongi_River,_Gobi_Desert,_Mongolia_2018_02.jpg?width=1280$$),
  ('gobi-fossil-prospecting', 6, $$https://commons.wikimedia.org/wiki/Special:FilePath/Gobi_Desert_dunes.jpg?width=1280$$),
  ('gobi-fossil-prospecting', 7, $$https://commons.wikimedia.org/wiki/Special:FilePath/Dinosaur's_Egg_fossil_03.jpg?width=1280$$)
) AS v(slug, display_order, image_url) ON v.slug = e.slug;
