-- Migration: Initial schema for Gramathu Kalam (Barter Trade & Inquiries)
CREATE TABLE IF NOT EXISTS barter_listings (
  id SERIAL PRIMARY KEY,
  member_name TEXT NOT NULL,
  member_phone TEXT NOT NULL,
  member_location TEXT NOT NULL,
  product_name TEXT NOT NULL,
  quality TEXT NOT NULL DEFAULT 'முதல் தரம்',
  quantity NUMERIC(12, 2) NOT NULL CHECK (quantity > 0),
  unit TEXT NOT NULL DEFAULT 'கிலோ',
  rate NUMERIC(12, 2),
  exchange_item TEXT,
  trade_mode TEXT NOT NULL DEFAULT 'பண்டமாற்று',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_barter_listings_created_at
  ON barter_listings (created_at DESC);

CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_type TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
  ON inquiries (created_at DESC);
