DROP POLICY IF EXISTS "Anyone can log a click" ON public.click_events;
CREATE POLICY "Anyone can log a valid click" ON public.click_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(event_name) BETWEEN 1 AND 60
  AND (target IS NULL OR char_length(target) <= 120)
);