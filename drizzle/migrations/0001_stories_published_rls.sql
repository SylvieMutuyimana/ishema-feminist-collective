ALTER TABLE public.stories
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

DROP POLICY IF EXISTS "public read" ON public.stories;

CREATE POLICY "public read published"
  ON public.stories
  FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "authenticated read stories"
  ON public.stories
  FOR SELECT
  TO authenticated
  USING (is_published = true OR public.has_role(auth.uid(), 'admin'));