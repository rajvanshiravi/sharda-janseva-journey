CREATE TABLE public.timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  year text NOT NULL,
  title_hi text NOT NULL,
  title_en text NOT NULL,
  description_hi text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  image_url text,
  display_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.timeline TO authenticated;
GRANT SELECT ON public.timeline TO anon;
GRANT ALL ON public.timeline TO service_role;
ALTER TABLE public.timeline ENABLE ROW LEVEL SECURITY;
CREATE POLICY timeline_published_read ON public.timeline FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.initiatives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_hi text NOT NULL,
  title_en text NOT NULL,
  description_hi text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  category text NOT NULL CHECK (category IN ('social-justice', 'women-empowerment', 'education-awareness', 'public-welfare', 'community-engagement')),
  image_url text,
  published boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.initiatives TO authenticated;
GRANT SELECT ON public.initiatives TO anon;
GRANT ALL ON public.initiatives TO service_role;
ALTER TABLE public.initiatives ENABLE ROW LEVEL SECURITY;
CREATE POLICY initiatives_published_read ON public.initiatives FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_hi text NOT NULL,
  title_en text NOT NULL,
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  excerpt_hi text NOT NULL DEFAULT '',
  excerpt_en text NOT NULL DEFAULT '',
  content_hi text NOT NULL DEFAULT '',
  content_en text NOT NULL DEFAULT '',
  featured_image text,
  category text NOT NULL CHECK (category IN ('press-releases', 'public-statements', 'news-coverage', 'events', 'announcements')),
  author text NOT NULL DEFAULT 'Sharda Raj',
  language text NOT NULL DEFAULT 'both' CHECK (language IN ('hi', 'en', 'both')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at timestamptz,
  seo_title_hi text NOT NULL DEFAULT '',
  seo_title_en text NOT NULL DEFAULT '',
  seo_description_hi text NOT NULL DEFAULT '',
  seo_description_en text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.news TO authenticated;
GRANT SELECT ON public.news TO anon;
GRANT ALL ON public.news TO service_role;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
CREATE POLICY news_published_read ON public.news FOR SELECT TO anon, authenticated USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());

CREATE TABLE public.gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_hi text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  description_hi text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  image_url text,
  video_url text,
  media_type text NOT NULL DEFAULT 'photo' CHECK (media_type IN ('photo', 'video')),
  alt_text_hi text NOT NULL DEFAULT '',
  alt_text_en text NOT NULL DEFAULT '',
  category text NOT NULL CHECK (category IN ('photographs', 'events', 'public-meetings', 'videos')),
  event_date date,
  published boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT gallery_media_source_check CHECK ((media_type = 'photo' AND image_url IS NOT NULL) OR (media_type = 'video' AND video_url IS NOT NULL))
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gallery TO authenticated;
GRANT SELECT ON public.gallery TO anon;
GRANT ALL ON public.gallery TO service_role;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY gallery_published_read ON public.gallery FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_hi text NOT NULL,
  title_en text NOT NULL,
  description_hi text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  event_date date,
  location text NOT NULL DEFAULT '',
  featured_image text,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.events TO authenticated;
GRANT SELECT ON public.events TO anon;
GRANT ALL ON public.events TO service_role;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
CREATE POLICY events_published_read ON public.events FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.public_statements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_hi text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  content_hi text NOT NULL,
  content_en text NOT NULL,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.public_statements TO authenticated;
GRANT SELECT ON public.public_statements TO anon;
GRANT ALL ON public.public_statements TO service_role;
ALTER TABLE public.public_statements ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_statements_published_read ON public.public_statements FOR SELECT TO anon, authenticated USING (published = true AND (published_at IS NULL OR published_at <= now()));

CREATE TABLE public.website_settings (
  setting_key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.website_settings TO authenticated;
GRANT SELECT ON public.website_settings TO anon;
GRANT ALL ON public.website_settings TO service_role;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY website_settings_public_read ON public.website_settings FOR SELECT TO anon, authenticated USING (is_public = true);

CREATE TABLE public.contact_rate_limits (
  client_hash text PRIMARY KEY,
  window_started_at timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 1
);
GRANT ALL ON public.contact_rate_limits TO service_role;
ALTER TABLE public.contact_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  subject text NOT NULL,
  message text NOT NULL,
  website text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'responded', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_submissions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY contact_submissions_anon_create ON public.contact_submissions FOR INSERT TO anon WITH CHECK (
  status = 'new'
  AND website = ''
  AND length(btrim(name)) BETWEEN 2 AND 120
  AND phone ~ '^[+0-9() .-]{7,20}$'
  AND (email IS NULL OR email = '' OR email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')
  AND length(btrim(subject)) BETWEEN 3 AND 120
  AND length(btrim(message)) BETWEEN 10 AND 3000
);

CREATE OR REPLACE FUNCTION public.enforce_contact_submission_limits()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  request_headers jsonb;
  client_address text;
  client_fingerprint text;
  current_count integer;
BEGIN
  IF length(pg_catalog.btrim(NEW.name)) NOT BETWEEN 2 AND 120
    OR NEW.phone !~ '^[+0-9() .-]{7,20}$'
    OR (NEW.email IS NOT NULL AND NEW.email <> '' AND NEW.email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')
    OR length(pg_catalog.btrim(NEW.subject)) NOT BETWEEN 3 AND 120
    OR length(pg_catalog.btrim(NEW.message)) NOT BETWEEN 10 AND 3000
    OR NEW.website <> ''
    OR NEW.status <> 'new' THEN
    RAISE EXCEPTION 'Invalid enquiry details' USING ERRCODE = '22023';
  END IF;

  request_headers := COALESCE(NULLIF(pg_catalog.current_setting('request.headers', true), '')::jsonb, '{}'::jsonb);
  client_address := COALESCE(request_headers ->> 'cf-connecting-ip', pg_catalog.split_part(request_headers ->> 'x-forwarded-for', ',', 1), 'unavailable');
  client_fingerprint := pg_catalog.md5(client_address);

  INSERT INTO public.contact_rate_limits (client_hash, window_started_at, request_count)
  VALUES (client_fingerprint, pg_catalog.now(), 1)
  ON CONFLICT (client_hash) DO UPDATE SET
    window_started_at = CASE WHEN public.contact_rate_limits.window_started_at < pg_catalog.now() - interval '15 minutes' THEN pg_catalog.now() ELSE public.contact_rate_limits.window_started_at END,
    request_count = CASE WHEN public.contact_rate_limits.window_started_at < pg_catalog.now() - interval '15 minutes' THEN 1 ELSE public.contact_rate_limits.request_count + 1 END
  RETURNING request_count INTO current_count;

  IF current_count > 5 THEN
    RAISE EXCEPTION 'Enquiry limit reached. Please try again later.' USING ERRCODE = 'P0001';
  END IF;

  NEW.name := pg_catalog.btrim(NEW.name);
  NEW.phone := pg_catalog.btrim(NEW.phone);
  NEW.email := NULLIF(pg_catalog.lower(pg_catalog.btrim(NEW.email)), '');
  NEW.subject := pg_catalog.btrim(NEW.subject);
  NEW.message := pg_catalog.btrim(NEW.message);
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.enforce_contact_submission_limits() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER contact_submission_validation_and_rate_limit
BEFORE INSERT ON public.contact_submissions
FOR EACH ROW EXECUTE FUNCTION public.enforce_contact_submission_limits();

CREATE INDEX timeline_published_order_idx ON public.timeline (published, display_order, year);
CREATE INDEX initiatives_published_order_idx ON public.initiatives (published, display_order);
CREATE INDEX news_published_date_idx ON public.news (status, published_at DESC);
CREATE INDEX gallery_published_order_idx ON public.gallery (published, display_order, event_date DESC);
CREATE INDEX events_published_date_idx ON public.events (published, event_date DESC);
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);