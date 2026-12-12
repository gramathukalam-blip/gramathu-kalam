-- Migration: Add public marketplace fields and phone consent to barter_listings
ALTER TABLE barter_listings
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'தானியங்கள்',
  ADD COLUMN IF NOT EXISTS product_description TEXT,
  ADD COLUMN IF NOT EXISTS district TEXT,
  ADD COLUMN IF NOT EXISTS village TEXT,
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS share_phone_consent BOOLEAN NOT NULL DEFAULT FALSE;

-- Backfill district/village from legacy member_location where missing
UPDATE barter_listings
SET
  village = COALESCE(village, NULLIF(TRIM(SPLIT_PART(member_location, ',', 1)), '')),
  district = COALESCE(
    district,
    NULLIF(TRIM(SPLIT_PART(member_location, ',', 2)), ''),
    NULLIF(TRIM(member_location), '')
  )
WHERE district IS NULL OR village IS NULL;

CREATE INDEX IF NOT EXISTS idx_barter_listings_status_created
  ON barter_listings (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_barter_listings_category
  ON barter_listings (category);

CREATE INDEX IF NOT EXISTS idx_barter_listings_district
  ON barter_listings (district);
