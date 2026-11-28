CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_key text NOT NULL UNIQUE DEFAULT 'official',
  name_hi text NOT NULL DEFAULT 'शारदा राज',
  name_en text NOT NULL DEFAULT 'Sharda Raj',
  biography_hi text NOT NULL DEFAULT '',
  biography_en text NOT NULL DEFAULT '',
  education text,
  public_designations text[] NOT NULL DEFAULT '{}',
  profile_image text,
  contact_email text,
  contact_phone text,
  office_address text,
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  published boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT ON public.profiles TO anon;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profile_published_read ON public.profiles FOR SELECT TO anon, authenticated USING (published = true);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY user_roles_self_read ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.admin_allowlist (
  email text PRIMARY KEY,
  enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_allowlist TO service_role;
ALTER TABLE public.admin_allowlist ENABLE ROW LEVEL SECURITY;
INSERT INTO public.admin_allowlist (email) VALUES ('ravirajvvanshi@gmail.com') ON CONFLICT (email) DO UPDATE SET enabled = true;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

CREATE OR REPLACE FUNCTION public.sync_allowlisted_admin_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  is_allowed boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM public.admin_allowlist
    WHERE pg_catalog.lower(email) = pg_catalog.lower(COALESCE(NEW.email, ''))
      AND enabled = true
  ) INTO is_allowed;

  IF is_allowed THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin'::public.app_role)
    ON CONFLICT (user_id, role) DO NOTHING;
  ELSE
    DELETE FROM public.user_roles
    WHERE user_id = NEW.id AND role = 'admin'::public.app_role;
  END IF;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.sync_allowlisted_admin_role() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER sync_allowlisted_admin_role_after_auth_change
AFTER INSERT OR UPDATE OF email ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.sync_allowlisted_admin_role();

INSERT INTO public.user_roles (user_id, role)
SELECT u.id, 'admin'::public.app_role
FROM auth.users AS u
JOIN public.admin_allowlist AS a ON pg_catalog.lower(a.email) = pg_catalog.lower(u.email)
WHERE a.enabled = true
ON CONFLICT (user_id, role) DO NOTHING;

CREATE POLICY admin_manage_profiles ON public.profiles FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_timeline ON public.timeline FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_initiatives ON public.initiatives FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_news ON public.news FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_gallery ON public.gallery FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_events ON public.events FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_statements ON public.public_statements FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_website_settings ON public.website_settings FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY admin_manage_contact_submissions ON public.contact_submissions FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY published_media_objects_read ON storage.objects FOR SELECT TO anon, authenticated
USING (
  bucket_id = 'sharda-public-media'
  AND (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.published = true AND p.profile_image = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.timeline t WHERE t.published = true AND t.image_url = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.initiatives i WHERE i.published = true AND i.image_url = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.news n WHERE n.status = 'published' AND n.published_at IS NOT NULL AND n.published_at <= now() AND n.featured_image = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.gallery g WHERE g.published = true AND g.image_url = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.events e WHERE e.published = true AND e.featured_image = storage.objects.name)
  )
);
CREATE POLICY admin_manage_media_objects ON storage.objects FOR ALL TO authenticated
USING (bucket_id = 'sharda-public-media' AND public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (bucket_id = 'sharda-public-media' AND public.has_role(auth.uid(), 'admin'::public.app_role));