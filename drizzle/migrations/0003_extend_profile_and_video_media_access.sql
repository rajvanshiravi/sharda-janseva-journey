ALTER TABLE public.profiles ADD COLUMN education_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN education_en text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN early_life_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN early_life_en text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN public_life_entry_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN public_life_entry_en text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN institutional_experience_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN institutional_experience_en text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN social_engagement_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN social_engagement_en text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN vision_hi text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN vision_en text NOT NULL DEFAULT '';

CREATE POLICY published_media_video_objects_read ON storage.objects FOR SELECT TO anon, authenticated
USING (
  bucket_id = 'sharda-public-media'
  AND EXISTS (
    SELECT 1 FROM public.gallery g
    WHERE g.published = true AND g.media_type = 'video' AND g.video_url = storage.objects.name
  )
);