-- New wildlife/nature category taxonomy, replacing the continent-grouped
-- homepage grid with 5 category tabs + free-form subcategory tag filters
-- (see src/data/categories.ts for the canonical list). Each tour gets one
-- primary category, up to 2 secondary categories (so it can surface under
-- more than one tab), and any number of tags.
--
-- Additive/nullable so tour creation in /admin still works before a tour is
-- tagged. The old intensity_type column (mountain/desert/political/etc,
-- previously shown as the card's theme badge) is superseded by
-- category_primary for that badge, but left in place untouched — not worth
-- a DROP COLUMN on an already-empty table.

ALTER TABLE public.expeditions
  ADD COLUMN category_primary text,
  ADD COLUMN category_secondary text[] NOT NULL DEFAULT '{}',
  ADD COLUMN tags text[] NOT NULL DEFAULT '{}';

ALTER TABLE public.expeditions
  ADD CONSTRAINT expeditions_category_primary_check
    CHECK (category_primary IS NULL OR category_primary IN (
      'wildlife', 'earth-extreme', 'natural-phenomena', 'ecosystems-conservation', 'human-wilderness'
    ));

ALTER TABLE public.expeditions
  ADD CONSTRAINT expeditions_category_secondary_check
    CHECK (
      category_secondary <@ ARRAY['wildlife', 'earth-extreme', 'natural-phenomena', 'ecosystems-conservation', 'human-wilderness']::text[]
      AND (array_length(category_secondary, 1) IS NULL OR array_length(category_secondary, 1) <= 2)
    );

ALTER TABLE public.expeditions
  ADD CONSTRAINT expeditions_category_secondary_excludes_primary_check
    CHECK (category_primary IS NULL OR NOT (category_primary = ANY(category_secondary)));
