-- ============================================
-- MATMAS KIDDIES STORE — DATABASE SCHEMA
-- ============================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- STORE SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS store_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default settings
INSERT INTO store_settings (key, value) VALUES
  ('business_name', 'Matmas Kiddies Store'),
  ('phone', '09138740412'),
  ('whatsapp', '+2349138740412'),
  ('email', ''),
  ('location', 'Ilorin, Kwara State, Nigeria'),
  ('opening_hours', 'Monday–Saturday, 9:00 AM–5:00 PM'),
  ('instagram', ''),
  ('facebook', ''),
  ('tiktok', '')
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- CATEGORIES
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_active ON categories(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort_order);

-- ============================================
-- AGE GROUPS
-- ============================================
CREATE TABLE IF NOT EXISTS age_groups (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE,
  min_age INTEGER NOT NULL,
  max_age INTEGER NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_age_groups_slug ON age_groups(slug);
CREATE INDEX IF NOT EXISTS idx_age_groups_active ON age_groups(is_active);

-- Seed default age groups
INSERT INTO age_groups (name, slug, min_age, max_age, sort_order, description) VALUES
  ('Newborn & Baby', 'newborn-baby', 0, 2, 1, 'For your tiniest arrivals'),
  ('Little Kids', 'little-kids', 3, 5, 2, 'For curious explorers'),
  ('Kids', 'kids', 6, 9, 3, 'For growing adventurers'),
  ('Big Kids', 'big-kids', 10, 12, 4, 'For young trendsetters')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  age_group_id UUID REFERENCES age_groups(id) ON DELETE SET NULL,
  availability TEXT DEFAULT 'available' CHECK (availability IN ('available', 'out_of_stock')),
  is_featured BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  is_gift BOOLEAN DEFAULT false,
  sizes TEXT[],
  colors TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_age_group ON products(age_group_id);
CREATE INDEX IF NOT EXISTS idx_products_availability ON products(availability);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_new_arrival ON products(is_new_arrival);
CREATE INDEX IF NOT EXISTS idx_products_gift ON products(is_gift);
CREATE INDEX IF NOT EXISTS idx_products_created ON products(created_at DESC);

-- ============================================
-- PRODUCT IMAGES
-- ============================================
CREATE TABLE IF NOT EXISTS product_images (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_images_sort ON product_images(sort_order);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE age_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;

-- Grant base table permissions to authenticated and anon roles
-- Without these GRANTs, RLS policies cannot work even if they are correct
GRANT SELECT, INSERT, UPDATE, DELETE ON store_settings TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON categories TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON age_groups TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON products TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON product_images TO authenticated;

GRANT SELECT ON store_settings TO anon;
GRANT SELECT ON categories TO anon;
GRANT SELECT ON age_groups TO anon;
GRANT SELECT ON products TO anon;
GRANT SELECT ON product_images TO anon;

-- Also grant usage on sequences (needed for INSERT with UUID defaults)
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Drop old policies if they exist (to allow re-running)
DO $$ BEGIN
  DROP POLICY IF EXISTS "Public can read store settings" ON store_settings;
  DROP POLICY IF EXISTS "Admins can manage store settings" ON store_settings;
  DROP POLICY IF EXISTS "Public can read active categories" ON categories;
  DROP POLICY IF EXISTS "Admins can manage categories" ON categories;
  DROP POLICY IF EXISTS "Public can read active age groups" ON age_groups;
  DROP POLICY IF EXISTS "Admins can manage age groups" ON age_groups;
  DROP POLICY IF EXISTS "Public can read products" ON products;
  DROP POLICY IF EXISTS "Admins can manage products" ON products;
  DROP POLICY IF EXISTS "Public can read product images" ON product_images;
  DROP POLICY IF EXISTS "Admins can manage product images" ON product_images;
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

-- Public read policies (anyone can view)
CREATE POLICY "Public can read store settings"
  ON store_settings FOR SELECT
  USING (true);

CREATE POLICY "Public can read active categories"
  ON categories FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can read all categories for admin"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Public can read active age groups"
  ON age_groups FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can read all age groups"
  ON age_groups FOR SELECT
  USING (true);

CREATE POLICY "Public can read products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Public can read product images"
  ON product_images FOR SELECT
  USING (true);

-- Admin policies — using auth.uid() IS NOT NULL (authenticated user)
CREATE POLICY "Authenticated users can manage categories"
  ON categories FOR ALL
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can manage age groups"
  ON age_groups FOR ALL
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can manage product images"
  ON product_images FOR ALL
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can manage store settings"
  ON store_settings FOR ALL
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- ============================================
-- STORAGE BUCKET
-- ============================================
-- Create bucket (ignore if already exists)
DO $$ BEGIN
  INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

-- Drop old storage policies
DO $$ BEGIN
  DROP POLICY IF EXISTS "Public read access for product images" ON storage.objects;
  DROP POLICY IF EXISTS "Authenticated users can upload" ON storage.objects;
  DROP POLICY IF EXISTS "Authenticated users can update product images" ON storage.objects;
  DROP POLICY IF EXISTS "Authenticated users can delete product images" ON storage.objects;
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

-- Storage policies
CREATE POLICY "Public read access for product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);
