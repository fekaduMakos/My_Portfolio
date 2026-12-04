-- ============================================================
-- 002_fix_grants_and_channels.sql
-- Run this in Supabase Dashboard > SQL Editor before Vercel deploy
-- ============================================================

-- 1. Create channels table if missing
CREATE TABLE IF NOT EXISTS public.channels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    url TEXT NOT NULL,
    icon_key VARCHAR(100) NOT NULL DEFAULT 'telegram',
    custom_image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.channels ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'channels' AND policyname = 'Public can view channels'
  ) THEN
    CREATE POLICY "Public can view channels" ON public.channels FOR SELECT USING (is_active = true);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'channels' AND policyname = 'Admin full access channels'
  ) THEN
    CREATE POLICY "Admin full access channels" ON public.channels FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;

-- 2. Grant API role permissions so anon, authenticated, and service_role can access tables
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- 3. Ensure public media/resumes buckets exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true), ('resumes', 'resumes', true)
ON CONFLICT (id) DO NOTHING;
