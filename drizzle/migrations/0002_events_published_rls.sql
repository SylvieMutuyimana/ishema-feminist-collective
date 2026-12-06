ALTER TABLE public.events
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

DROP POLICY IF EXISTS "public read" ON public.events;

CREATE POLICY "public read published"
  ON public.events
  FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "authenticated read events"
  ON public.events
  FOR SELECT
  TO authenticated
  USING (is_published = true OR public.has_role(auth.uid(), 'admin'));