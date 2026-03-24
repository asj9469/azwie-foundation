-- Azwie Foundation Database Schema (Single-Table Design)
-- Run this in the Supabase SQL Editor

-- ============================================================
-- WEBSITE TABLE (one row per section)
-- ============================================================

CREATE TABLE website (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page TEXT NOT NULL,              -- 'main' or 'founder'
  slug TEXT NOT NULL,              -- 'hero', 'publications', 'navigation', etc.
  title TEXT,                      -- Display title (for admin)
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  data JSONB DEFAULT '{}'::jsonb,  -- All section-specific content
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(page, slug)
);

-- Index for fast page lookups
CREATE INDEX idx_website_page ON website(page);
CREATE INDEX idx_website_page_visible ON website(page, is_visible, sort_order);

-- ============================================================
-- IMAGES TABLE (for Supabase Storage)
-- ============================================================

CREATE TABLE images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  alt_text TEXT,
  mime_type TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE website ENABLE ROW LEVEL SECURITY;
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Public SELECT
CREATE POLICY "Public read access" ON website FOR SELECT USING (true);
CREATE POLICY "Public read access" ON images FOR SELECT USING (true);

-- Authenticated INSERT/UPDATE/DELETE
CREATE POLICY "Authenticated insert" ON website FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update" ON website FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated delete" ON website FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated insert" ON images FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update" ON images FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated delete" ON images FOR DELETE TO authenticated USING (true);

-- ============================================================
-- STORAGE BUCKET
-- ============================================================

INSERT INTO storage.buckets (id, name, public) VALUES ('public-images', 'public-images', true);

CREATE POLICY "Public read access" ON storage.objects FOR SELECT USING (bucket_id = 'public-images');
CREATE POLICY "Authenticated upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'public-images');
CREATE POLICY "Authenticated update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'public-images');
CREATE POLICY "Authenticated delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'public-images');

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_website_updated_at BEFORE UPDATE ON website FOR EACH ROW EXECUTE FUNCTION update_updated_at();
