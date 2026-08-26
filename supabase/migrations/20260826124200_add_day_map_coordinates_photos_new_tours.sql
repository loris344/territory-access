-- Backfill day-by-day latitude/longitude + a photo per day for the six new
-- tours seeded in 20260826124100_seed_six_new_tours.sql, so their
-- ItineraryMap (src/components/ItineraryMap.tsx) actually renders instead of
-- returning null for lack of coordinates. Same convention as the existing
-- backfill migrations (20260727180500_backfill_itinerary_day_coordinates.sql,
-- 20260826150000_add_itinerary_map_coordinates_and_photos.sql): coordinates
-- are an illustrative regional route, not surveyed GPS points. Photos are
-- real, freely-licensed Wikimedia Commons images (hotlinked via
-- Special:FilePath, not uploaded to our own Storage), matching each day's
-- location or subject. Every URL was checked for a 200 response before
-- being added here.

UPDATE public.expedition_days_itinerary AS d
SET latitude = v.lat,
    longitude = v.lng,
    image_url = v.image_url
FROM public.expeditions e
JOIN (VALUES
  -- Carpathians: Wolf Country
  ('carpathian-wolf-tracking', 1, 45.6427, 25.5887, $$https://commons.wikimedia.org/wiki/Special:FilePath/Piata_Sfatului_Brasov_Ro.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 2, 45.5333, 25.2833, $$https://commons.wikimedia.org/wiki/Special:FilePath/La_Zaplaz,_Piatra_Craiului.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 3, 45.5000, 25.2200, $$https://commons.wikimedia.org/wiki/Special:FilePath/01_Magura,_Romania_-_Piatra_Craiului_mountains.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 4, 45.4800, 25.2600, $$https://commons.wikimedia.org/wiki/Special:FilePath/Piatra_Craiului_-_La_Om_1.jpg?width=1280$$),
  ('carpathian-wolf-tracking', 5, 45.4000, 24.7000, $$https://commons.wikimedia.org/wiki/Special:FilePath/F%C4%83g%C4%83ra%C8%99_Mountains,_Romania_-_Panoramic_view_(cropped).jpg?width=1280$$),
  ('carpathian-wolf-tracking', 6, 45.5100, 25.2400, $$https://commons.wikimedia.org/wiki/Special:FilePath/Wolves_walk_in_the_beautiful_autumn_landscape_and_light_in_Kuhmo,_Finland._4K_HDR_01.png?width=1280$$),
  ('carpathian-wolf-tracking', 7, 45.6427, 25.5887, $$https://commons.wikimedia.org/wiki/Special:FilePath/Piata_Sfatului_Brasov_Ro.jpg?width=1280$$),

  -- Nyae Nyae: The Last Trackers
  ('kalahari-ancestral-tracking', 1, -22.5609, 17.0658, $$https://commons.wikimedia.org/wiki/Special:FilePath/Downtown_Windhoek,_Independence_Avenue.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 2, -19.6000, 20.5000, $$https://commons.wikimedia.org/wiki/Special:FilePath/116_Sunset_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 3, -19.6100, 20.5300, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_hunting.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 4, -19.6500, 20.6000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Gemsbok_(Oryx_gazella)_(6526128233).jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 5, -19.7000, 20.5500, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushman_demostrating_bow_hunting,_Northern_Cape_(6252672423).jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 6, -19.5800, 20.4800, $$https://commons.wikimedia.org/wiki/Special:FilePath/South_African_Cape_Porcupine,_Hystrix_africaeaustralis;_porcupine_quills_close_up.JPG?width=1280$$),
  ('kalahari-ancestral-tracking', 7, -19.6300, 20.5600, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bushmen_hunters.jpg?width=1280$$),
  ('kalahari-ancestral-tracking', 8, -22.5609, 17.0658, $$https://commons.wikimedia.org/wiki/Special:FilePath/Downtown_Windhoek,_Independence_Avenue.jpg?width=1280$$),

  -- Lapland: The Magnetic Storm
  ('lapland-magnetic-storm', 1, 69.0500, 20.7900, $$https://commons.wikimedia.org/wiki/Special:FilePath/Kilpisj%C3%A4rvi,_Finland_(51491978021).jpg?width=1280$$),
  ('lapland-magnetic-storm', 2, 69.0270, 20.8420, $$https://commons.wikimedia.org/wiki/Special:FilePath/Saana_at_Kilpisj%C3%A4rvi,_2012_March.jpg?width=1280$$),
  ('lapland-magnetic-storm', 3, 69.0558, 20.7908, $$https://commons.wikimedia.org/wiki/Special:FilePath/Wahlgren_Kilpisj%C3%A4rvi_Biological_Station.jpg?width=1280$$),
  ('lapland-magnetic-storm', 4, 69.0700, 20.7000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Finnish_national_road_21_%26_Saana,_Ala-Kilpisj%C3%A4rvi.JPG?width=1280$$),
  ('lapland-magnetic-storm', 5, 69.0270, 20.8420, $$https://commons.wikimedia.org/wiki/Special:FilePath/Aurora_borealis_over_Saana_fell.jpg?width=1280$$),
  ('lapland-magnetic-storm', 6, 67.6535, 24.8996, $$https://commons.wikimedia.org/wiki/Special:FilePath/Europe_road_8_in_Kilpisj%C3%A4rvi.JPG?width=1280$$),

  -- Sud Lipez: The Silent Crossing
  ('sud-lipez-blind-crossing', 1, -20.4597, -66.8250, $$https://commons.wikimedia.org/wiki/Special:FilePath/Town_Centre_Uyuni_Bolivia.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 2, -20.5000, -66.9000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_44.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 3, -21.5000, -67.3000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_31-33_HDR.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 4, -22.1500, -67.7500, $$https://commons.wikimedia.org/wiki/Special:FilePath/Desierto_de_Dal%C3%AD,_Bolivia,_2016-02-02,_DD_107.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 5, -22.0000, -67.6000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Isla_del_Pescado,_Salar_de_Uyuni,_Bolivia,_2016-02-04,_DD_39.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 6, -22.2000, -67.7800, $$https://commons.wikimedia.org/wiki/Special:FilePath/Flamingos_en_la_Laguna_Colorada,_Uyuni,_Bolivia.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 7, -22.7833, -67.8333, $$https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde_from_Licancabur.jpg?width=1280$$),
  ('sud-lipez-blind-crossing', 8, -22.7833, -67.8333, $$https://commons.wikimedia.org/wiki/Special:FilePath/Laguna_Verde,_Bolivia,_2016-02-02,_DD_79-82_PAN.JPG?width=1280$$),
  ('sud-lipez-blind-crossing', 9, -20.4597, -66.8250, $$https://commons.wikimedia.org/wiki/Special:FilePath/Town_Centre_Uyuni_Bolivia.jpg?width=1280$$),

  -- Torres del Paine: Puma Vigil
  ('patagonia-puma-vigil', 1, -51.7236, -72.4875, $$https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_Natales_-_Patagonia_Chile.jpg?width=1280$$),
  ('patagonia-puma-vigil', 2, -50.9800, -72.9500, $$https://commons.wikimedia.org/wiki/Special:FilePath/Torres_del_Paine,_Laguna_Azul_14.jpg?width=1280$$),
  ('patagonia-puma-vigil', 3, -51.0500, -72.8000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Guanaco_Patagonico.jpg?width=1280$$),
  ('patagonia-puma-vigil', 4, -50.9000, -73.0500, $$https://commons.wikimedia.org/wiki/Special:FilePath/Nothofagus_pumilio.jpg?width=1280$$),
  ('patagonia-puma-vigil', 5, -50.9500, -72.9000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Puma_(Puma_concolor).jpg?width=1280$$),
  ('patagonia-puma-vigil', 6, -51.0000, -73.0000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Cerro_Fortaleza_and_Cerro_Escudo_-_east_face_-_Torres_del_Paine_massif_-_01.jpg?width=1280$$),
  ('patagonia-puma-vigil', 7, -51.7236, -72.4875, $$https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_Natales_-_Patagonia_Chile.jpg?width=1280$$),

  -- Gobi: Bones of the Flaming Cliffs
  ('gobi-fossil-prospecting', 1, 47.9184, 106.9177, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ulan_Bator_Ulaanbaatar,_Mongolia_-_%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80_(6246187143).jpg?width=1280$$),
  ('gobi-fossil-prospecting', 2, 43.5708, 104.4258, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ger_or_Yurt_in_Gobi_Desert_-_Dornogovi_Province_-_Mongolia_(6247194121).jpg?width=1280$$),
  ('gobi-fossil-prospecting', 3, 44.1300, 100.1500, $$https://commons.wikimedia.org/wiki/Special:FilePath/A_landscape_picture_of_the_Tost_Local_Protected_Area_in_South_Gobi,_Mongolia_02.JPG?width=1280$$),
  ('gobi-fossil-prospecting', 4, 44.1300, 100.1300, $$https://commons.wikimedia.org/wiki/Special:FilePath/Bayanzag_(Flaming_Cliffs).jpg?width=1280$$),
  ('gobi-fossil-prospecting', 5, 44.1500, 100.2500, $$https://commons.wikimedia.org/wiki/Special:FilePath/The_Gobi_Desert,_Southeastern_Mongolia_02.JPG?width=1280$$),
  ('gobi-fossil-prospecting', 6, 44.1000, 100.0800, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ongi_River,_Gobi_Desert,_Mongolia_2018_02.jpg?width=1280$$),
  ('gobi-fossil-prospecting', 7, 44.2000, 100.3000, $$https://commons.wikimedia.org/wiki/Special:FilePath/Gobi_Desert_dunes.jpg?width=1280$$),
  ('gobi-fossil-prospecting', 8, 44.1300, 100.1300, $$https://commons.wikimedia.org/wiki/Special:FilePath/Dinosaur's_Egg_fossil_03.jpg?width=1280$$),
  ('gobi-fossil-prospecting', 9, 47.9184, 106.9177, $$https://commons.wikimedia.org/wiki/Special:FilePath/Ulan_Bator_Ulaanbaatar,_Mongolia_-_%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80_(6246187143).jpg?width=1280$$)
) AS v(slug, day_number, lat, lng, image_url) ON v.slug = e.slug
WHERE d.expedition_id = e.id AND d.day_number = v.day_number;
