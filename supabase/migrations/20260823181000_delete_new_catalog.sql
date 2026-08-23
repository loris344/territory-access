-- Delete the 9-tour adventure catalog seeded 2026-08-20 (Namibia, Kilimanjaro,
-- Annapurna, Ausangate, Patagonia, Kyrgyzstan, Lapland, Iceland, Toubkal),
-- per explicit request. Keeps altai-mongolia-eagle-hunters and
-- transnistria-soviet-ghost-state alive — deleting either would cascade-
-- delete its landing page (is_hidden gates both, see
-- 20260725171133_hide_expeditions.sql), and both /lp/mongolia and
-- /lp/transnistria must keep working. No photos existed for any of the 9
-- (confirmed via 20260823180000_list_new_catalog_storage_paths.sql), so no
-- Storage cleanup is needed this time. Applications/waitlist tied to these
-- tours are preserved automatically — expedition_id is already nullable
-- with ON DELETE SET NULL (see 20260820150000_protect_user_data_before_
-- tour_cleanup.sql).
DELETE FROM public.expeditions
WHERE slug NOT IN ('altai-mongolia-eagle-hunters', 'transnistria-soviet-ghost-state');
